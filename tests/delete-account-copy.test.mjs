/**
 * The deletion page's copy has to match what the flow and the backend do
 * (VELES V-PRIV-33, V-PRIV-26, V-BE-N8):
 *  - the second step asks for the account password as well as the code, so
 *    the page says so before the user gets there;
 *  - a failed confirm cannot say which of the two was wrong (production
 *    answers a wrong password with 401, and after the backend's single
 *    generic answer every failure is the same 400), so it names both;
 *  - deleted data stays in the encrypted backups until they expire, so
 *    neither the warning nor the confirmation may say it is gone for good
 *    without saying when;
 *  - the code request is answered the same whether or not an e-mail went
 *    out, so the next step may not say a code was sent; and a rate limit
 *    names its own wait rather than "a minute".
 *
 * Checked against the built pages, in every locale. Run: node --test tests/
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

const EXPECT = {
  '': {
    password: /потврђујете тим кодом и лозинком налога/,
    backups: /резервним копијама нестају са тим копијама, по правилу у року од 60 дана/,
    allGone: ['Сви ваши подаци', 'Ваш налог и сви подаци су обрисани'],
    exceptions: 'осим онога што',
    error: 'Код или лозинка нису тачни, или је код истекао.',
    stale: 'Нетачан или истекао код',
    sent: 'Послали смо шестоцифрени код',
    neutral: 'Ако за ову адресу постоји налог',
    minute: 'Сачекајте минут',
  },
  'sr-Latn/': {
    password: /potvrđujete tim kodom i lozinkom naloga/,
    backups: /rezervnim kopijama nestaju sa tim kopijama, po pravilu u roku od 60 dana/,
    allGone: ['Svi vaši podaci', 'Vaš nalog i svi podaci su obrisani'],
    exceptions: 'osim onoga što',
    error: 'Kod ili lozinka nisu tačni, ili je kod istekao.',
    stale: 'Netačan ili istekao kod',
    sent: 'Poslali smo šestocifreni kod',
    neutral: 'Ako za ovu adresu postoji nalog',
    minute: 'Sačekajte minut',
  },
  'en/': {
    password: /confirm with that code and your account password/,
    backups: /our backups disappears with those backups, normally within 60 days/,
    allGone: ['All your data (', 'Your account and all its data have been deleted'],
    exceptions: 'apart from what the privacy policy lists',
    error: 'The code or the password is incorrect, or the code has expired.',
    stale: 'Incorrect or expired code',
    sent: 'We sent a six-digit code',
    neutral: 'If this address has an account',
    minute: 'wait a minute',
  },
  'ru/': {
    password: /подтверждаете удаление этим кодом и паролем аккаунта/,
    backups: /резервных копиях исчезнут вместе с этими копиями, как правило, в течение 60 дней/,
    allGone: ['Все ваши данные', 'Ваш аккаунт и все данные удалены'],
    exceptions: 'кроме того, что перечислено в политике конфиденциальности',
    error: 'Неверный код или пароль, либо срок действия кода истёк.',
    stale: 'Неверный или истёкший код',
    sent: 'Мы отправили шестизначный код',
    neutral: 'Если с этим адресом связан аккаунт',
    minute: 'Подождите минуту',
  },
};

function load(prefix) {
  return readFileSync(join(DIST, prefix, 'delete-account', 'index.html'), 'utf8');
}

/** Visible text, scripts removed. */
function text(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

for (const [prefix, want] of Object.entries(EXPECT)) {
  const name = `/${prefix}delete-account/`;

  test(`${name} says the password is needed before asking for it`, () => {
    assert.match(text(load(prefix)), want.password);
  });

  test(`${name} says when backups lose the deleted data, in the warning and the confirmation`, () => {
    const body = text(load(prefix));
    const hits = body.match(new RegExp(want.backups.source, 'g')) ?? [];
    assert.equal(hits.length, 2, `${name}: expected the backup note in the warning and in the success message`);
  });

  test(`${name} does not claim a code was sent, nor that one minute is the wait`, () => {
    // The API gives the same answer whether or not an e-mail went out, and a
    // 429 carries its own wait.
    const html = load(prefix);
    assert.ok(!html.includes(want.sent), `${name}: still says the code was sent`);
    assert.ok(html.includes(want.neutral), `${name}: the neutral code-request wording is missing`);
    assert.ok(!html.includes(want.minute), `${name}: still tells everyone to wait a minute`);
  });

  test(`${name} does not promise that every trace is erased`, () => {
    // Deletion leaves a few things behind for a while, which the privacy
    // policy lists; the warning and the confirmation point there instead of
    // saying all data is gone.
    const body = text(load(prefix));
    for (const phrase of want.allGone) {
      assert.ok(!body.includes(phrase), `${name}: still says ${phrase}`);
    }
    const hits = body.split(want.exceptions).length - 1;
    assert.equal(hits, 2, `${name}: expected the pointer to the policy in the warning and in the success message`);
  });

  test(`${name} names both the code and the password when a confirm is refused`, () => {
    const html = load(prefix);
    // The message lives in the inline script's define:vars payload, as JSON.
    assert.ok(html.includes(JSON.stringify(want.error).slice(1, -1)), `${name}: the code-or-password message is missing`);
    assert.ok(!html.includes(want.stale), `${name}: still blames the code alone`);
  });
}
