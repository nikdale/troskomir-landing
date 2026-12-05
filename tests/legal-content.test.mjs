/**
 * Guards the canonical legal documents against silent regressions.
 *
 * Every disclosure asserted here is one a store submission or a supervisory
 * authority depends on. The Play Data Safety form declares crash logs and
 * push tokens; if the policy stops mentioning Firebase, the two disagree and
 * that mismatch is the single most common rejection for an app like this.
 * These are string assertions on purpose — a future edit that quietly drops a
 * required disclosure fails here rather than at review.
 *
 * Run: node --test tests/
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const LOCALE_PREFIXES = ['', 'en/', 'ru/', 'sr-Latn/'];

function page(path) {
  const file = join(DIST, path, 'index.html');
  assert.ok(existsSync(file), `${path} was not built — run \`npm run build\` first`);
  return readFileSync(file, 'utf8');
}

/** Visible text, with tags and entities removed. */
function text(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#\d+;/g, ' ')
    .replace(/\s+/g, ' ');
}

test('the canonical policy and terms exist in every locale', () => {
  for (const prefix of LOCALE_PREFIXES) {
    for (const doc of ['privacy', 'terms']) {
      const body = text(page(`${prefix}${doc}`));
      assert.ok(body.length > 1500, `${prefix}${doc} is suspiciously short`);
    }
  }
});

test('the policy discloses every third party and data flow', () => {
  // Each of these was missing from all three of the old, divergent policies.
  const required = [
    'Crashlytics',
    'Firebase Cloud Messaging',
    'Hugging Face',
    'suf.purs.gov.rs',
    'suf.poreskaupravars.org',
    'mapr.tax.gov.me',
    'mydatapi.aade.gr',
    'ec.europa.eu',
    'IP',
    'user-agent',
    'nikdale@duck.com',
    'troskomir.stryna.com/delete-account/',
  ];
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    for (const needle of required) {
      assert.ok(
        body.includes(needle),
        `${prefix}privacy does not mention ${needle}`,
      );
    }
  }
});

test('the policy describes the encryption the app actually has', () => {
  // The old backend policy said the app "is not designed around custom
  // cryptographic services", which is false — and read like it was written to
  // justify ITSAppUsesNonExemptEncryption = false.
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    for (const needle of ['AES-256-GCM', 'Argon2id', 'X25519']) {
      assert.ok(body.includes(needle), `${prefix}privacy omits ${needle}`);
    }
  }
});

test('the policy admits the offline cache is not behind the vault lock', () => {
  // The app lock protects the encryption vault, not the offline cache — those
  // are separate keys, so cached amounts and descriptions stay readable while
  // the app is "locked". A user reading "lock private data" will assume
  // otherwise, and a privacy policy that lets them is the problem.
  const separateKey = {
    '': /засебним кључем уређаја/,
    'en/': /separate device key/i,
    'ru/': /отдельным ключом устройства/,
    'sr-Latn/': /zasebnim ključem uređaja/,
  };
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    assert.ok(
      separateKey[prefix].test(body),
      `${prefix}privacy does not disclose that the offline cache uses a key of its own`,
    );
  }
});

test('the policy does not repeat claims that were found untrue', () => {
  // Each pair: a phrase that must be gone, and the corrected statement that
  // must be there, per locale. Each was corrected after a review of what the app and server do.
  const claims = {
    'en/': {
      gone: ['before an update for at most 15 days', 'send nothing to any other company', 'neither can be linked to your account', 'whichever of three optional local models', 'The photo and the recognised text stay on the device', 'Only the expense you create from it is sent'],
      present: ['newest one is kept until the nightly clean-up', 'kurs.resenje.org', 'GitHub Pages', 'Cloudflare', 'reCAPTCHA', 'E-mail delivery', 'technically possible for us to link statistics', 'plain, unencrypted file', 'vision model of about 2.6 GB', 'Settings > On-device AI', 'signing out no longer deletes the Data Protection key'],
    },
    '': {
      gone: ['ажурирања највише 15 дана', 'не шаљу ништа другим компанијама', 'не може се повезати са вашим налогом', 'за коју год од три опционе', 'Фотографија и препознати текст остају на уређају', 'На сервер одлази само трошак који из ње направите'],
      present: ['најновија се чува док је ноћно чишћење', 'kurs.resenje.org', 'GitHub Pages', 'Cloudflare', 'reCAPTCHA', 'Слање е-поште', 'технички бисмо могли да повежемо статистику', 'нешифрована датотека', 'визуелни модел од око 2,6 GB', 'Подешавања > Локални АИ', 'одјава више не брише кључ заштите података'],
    },
    'sr-Latn/': {
      gone: ['ažuriranja najviše 15 dana', 'ne šalju ništa drugim kompanijama', 'ne može se povezati sa vašim nalogom'],
      present: ['najnovija se čuva dok je noćno čišćenje', 'tehnički bismo mogli da povežemo statistiku', 'nešifrovana datoteka', 'Podešavanja > Lokalni AI', 'odjava više ne briše ključ zaštite podataka'],
    },
    'ru/': {
      gone: ['— не более 15 дней, а', 'ничего не передают другим компаниям', 'их данные нельзя связать', 'любой из трёх опциональных', 'Фото и распознанный текст остаются на устройстве', 'На сервер отправляется только созданный из него расход'],
      present: ['самая новая хранится, пока её не удалит ночная очистка', 'kurs.resenje.org', 'GitHub Pages', 'Cloudflare', 'reCAPTCHA', 'Доставка электронной почты', 'технически мы могли бы связать статистику', 'незашифрованный файл', 'визуальная модель размером около 2,6 ГБ', 'Настройки > Локальный ИИ', 'выход из аккаунта больше не удаляет ключ защиты данных'],
    },
  };
  for (const [prefix, {gone, present}] of Object.entries(claims)) {
    const body = text(page(`${prefix}privacy`));
    for (const phrase of gone) {
      assert.ok(!body.includes(phrase), `${prefix}privacy still says: ${phrase}`);
    }
    for (const phrase of present) {
      assert.ok(body.includes(phrase), `${prefix}privacy is missing: ${phrase}`);
    }
  }
});

test('the policy describes what the app and server do today, field by field', () => {
  // Each pair: a phrase that must be gone, and the corrected statement that
  // must be there, per locale. Checked against the backend and app versions 1.4.43,
  // 1.4.47 and 1.4.48 in December 2026: what stays readable with Data
  // Protection on, what the server fetches by itself, what push notifications
  // carry, how long sessions and the other stores are kept, and what deletion
  // leaves behind.
  const claims = {
    'en/': {
      gone: ['Financial records you enter:', 'Copies of the e-mails we send,', 'Android 11 or newer, and iPhone', 'it does not contain your name or e-mail address', 'deleted at the latest 35 days after its last use', 'version 1.4.43 only saves that link', 'It is erased on logout', 'at the latest 60 days after the deletion', 'which the app sends to our server before you save'],
      present: ['password in hashed form', 'backs up its apps to your Google or Apple account', 'in app version 1.4.43, this offline copy', 'the record of their delivery for 60 days', 'loyalty cards, currency pools, exchange rates', 'Record of security changes', 'except your public key', 'Record Payment', 'Adjust balance', 'receipts confirmed on the tax authority', 'receipt scanned without a connection syncs', 'Its records are deleted on logout', 'follows deleting your account', 'some reports also include the error', 'the identifier of the record it is about', 'before you turn notifications on', 'tries again by itself for up to 7 days', 'Android 11 or newer only', 'currency and date are sent to look up the exchange rate', 'notification inbox', 'Server logs', 'message history', 'normally within 60 days of the deletion', 'trip settlement entry', 'your former account ID'],
    },
    '': {
      gone: ['Финансијски записи које уносите:', 'Копије е-порука које шаљемо,', 'Android 11 или новији, и iPhone', 'не садржи ваше име ни адресу е-поште', 'брише најкасније 35 дана после последњег коришћења', 'тај линк само чува уз трошак', 'Брише се при одјави', 'најкасније 60 дана после брисања', 'шаље нашем серверу пре чувања'],
      present: ['лозинка у хешираном облику', 'прави резервну копију апликација на ваш Google или Apple налог', 'у верзији апликације 1.4.43 и ова офлајн копија', 'запис о њиховој испоруци 60 дана', 'лојалти картице, валутни базени, курсеви', 'Евиденција безбедносних измена', 'осим вашег јавног кључа', '„Евидентирај уплату“', '„Измени стање“', 'рачуни потврђени на страници пореске управе', 'рачун скениран без интернета', 'Њени записи се бришу при одјави', 'одјава која следи после брисања налога', 'неки извештаји садрже и сам текст грешке', 'идентификатор записа на који се односи', 'пре него што укључите обавештења', 'покушава поново до 7 дана', 'само Android 11 или новији', 'шаљу се и његова валута и датум', 'списку обавештења', 'Серверски дневници', 'историји порука', 'по правилу у року од 60 дана после брисања', 'ставку поравнања путовања', 'бивши идентификатор налога'],
    },
    'sr-Latn/': {
      gone: ['Finansijski zapisi koje unosite:', 'Kopije e-poruka koje šaljemo,', 'Android 11 ili noviji, i iPhone', 'ne sadrži vaše ime ni adresu e-pošte', 'briše najkasnije 35 dana posle poslednjeg korišćenja', 'taj link samo čuva uz trošak', 'Briše se pri odjavi', 'najkasnije 60 dana posle brisanja', 'šalje našem serveru pre čuvanja'],
      present: ['lozinka u heširanom obliku', 'pravi rezervnu kopiju aplikacija na vaš Google ili Apple nalog', 'u verziji aplikacije 1.4.43 i ova oflajn kopija', 'zapis o njihovoj isporuci 60 dana', 'lojalti kartice, valutni bazeni, kursevi', 'Evidencija bezbednosnih izmena', 'osim vašeg javnog ključa', '„Evidentiraj uplatu“', '„Izmeni stanje“', 'računi potvrđeni na stranici poreske uprave', 'račun skeniran bez interneta', 'Njeni zapisi se brišu pri odjavi', 'odjava koja sledi posle brisanja naloga', 'neki izveštaji sadrže i sam tekst greške', 'identifikator zapisa na koji se odnosi', 'pre nego što uključite obaveštenja', 'pokušava ponovo do 7 dana', 'samo Android 11 ili noviji', 'šalju se i njegova valuta i datum', 'spisku obaveštenja', 'Serverski dnevnici', 'istoriji poruka', 'po pravilu u roku od 60 dana posle brisanja', 'stavku poravnanja putovanja', 'bivši identifikator naloga'],
    },
    'ru/': {
      gone: ['Финансовые записи, которые вы вводите:', 'Копии отправленных нами писем', 'Android 11 или новее, а также iPhone', 'ваше имя и адрес почты в него не входят', 'удаляется не позднее чем через 35 дней после последнего использования', 'только сохраняет эту ссылку', 'Она удаляется при выходе', 'не позднее чем через 60 дней после удаления', 'отправляет на наш сервер до сохранения'],
      present: ['пароль в хешированном виде', 'делает резервную копию приложений в ваш аккаунт Google или Apple', 'в версии приложения 1.4.43 и эта офлайн-копия', 'запись об их доставке — 60 дней', 'карты лояльности, валютные пулы, курсы валют', 'Журнал изменений безопасности', 'кроме вашего открытого ключа', '«Записать платёж»', '«Изменить баланс»', 'чеки, подтверждённые на странице проверки', 'чек, отсканированный без интернета', 'Её записи удаляются при выходе', 'выход, который следует за удалением учётной записи', 'некоторые отчёты содержат и сам текст ошибки', 'идентификатор записи, к которой оно относится', 'до того, как вы включите уведомления', 'повторяет попытки до 7 дней', 'только Android 11 или новее', 'отправляются также его валюта и дата', 'Входящие уведомления', 'Серверные журналы', 'истории сообщений', 'как правило, в течение 60 дней после удаления', 'запись о расчёте по поездке', 'прежний идентификатор учётной записи'],
    },
  };
  for (const [prefix, {gone, present}] of Object.entries(claims)) {
    const body = text(page(`${prefix}privacy`));
    for (const phrase of gone) {
      assert.ok(!body.includes(phrase), `${prefix}privacy still says: ${phrase}`);
    }
    for (const phrase of present) {
      assert.ok(body.includes(phrase), `${prefix}privacy is missing: ${phrase}`);
    }
  }
});

test('the homepage summary matches the policy on encryption, sharing and offline use', () => {
  const claims = {
    'en/': {
      gone: ['Two exceptions', 'Every member sees the same data', 'all work fully offline', 'and the on-device AI can each be switched off', 'Android 11 or newer and iPhone', 'The expense itself is stored only after you review and save it'],
      present: ['you save from then on', 'everything in group trips', 'one record at a time', 'editing or deleting most records needs a connection', 'sign up and accept', 'saved without a review screen'],
    },
    '': {
      gone: ['Два изузетка', 'Сваки члан види исте податке', 'раде потпуно офлајн', 'увоз извода и локални AI', 'Android 11 или новији и iPhone', 'Сам трошак се чува тек када га прегледате'],
      present: ['које сачувате од тада', 'све у групним путовањима', 'запис по запис', 'за измену или брисање већине записа потребна је веза', 'и прихвати позив', 'чува без екрана за преглед'],
    },
    'sr-Latn/': {
      gone: ['Dva izuzetka', 'Svaki član vidi iste podatke', 'rade potpuno oflajn', 'uvoz izvoda i lokalni AI', 'Android 11 ili noviji i iPhone', 'Sam trošak se čuva tek kada ga pregledate'],
      present: ['koje sačuvate od tada', 'sve u grupnim putovanjima', 'zapis po zapis', 'za izmenu ili brisanje većine zapisa potrebna je veza', 'i prihvati poziv', 'čuva bez ekrana za pregled'],
    },
    'ru/': {
      gone: ['Два исключения', 'Каждый участник видит одни и те же данные', 'полностью работают офлайн', 'импорт выписки и локальный ИИ', 'Android 11 или новее и iPhone', 'Сам расход сохраняется только после вашей проверки'],
      present: ['которые вы сохраните после этого', 'всё в групповых поездках', 'по одной записи', 'для изменения или удаления большинства записей нужна связь', 'примет приглашение', 'сохраняется без экрана проверки'],
    },
  };
  for (const [prefix, {gone, present}] of Object.entries(claims)) {
    const body = text(page(prefix));
    for (const phrase of gone) {
      assert.ok(!body.includes(phrase), `/${prefix} still says: ${phrase}`);
    }
    for (const phrase of present) {
      assert.ok(body.includes(phrase), `/${prefix} is missing: ${phrase}`);
    }
  }
});

test('the policy states data-subject rights and the supervisory authority', () => {
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    assert.ok(body.includes('GDPR'), `${prefix}privacy omits GDPR`);
    assert.ok(body.includes('poverenik.rs'), `${prefix}privacy omits the Commissioner`);
    assert.ok(/\b16\b/.test(body), `${prefix}privacy omits a minimum age`);
  }
});

test('the terms carry the disclaimers a finance app needs', () => {
  const en = text(page('en/terms'));
  assert.ok(/not financial, tax, accounting or legal advice/i.test(en));
  assert.ok(/Republic of Serbia/i.test(en), 'no governing law clause');
  assert.ok(/Belgrade/i.test(en), 'no jurisdiction clause');
});

test('every page links the policy, terms and account deletion', () => {
  // Matched without a trailing slash: Astro's directory build emits
  // `href="/privacy"` and GitHub Pages 301s that to `/privacy/`. The canonical
  // URL handed to the stores (legal.ts) does carry the slash.
  for (const prefix of LOCALE_PREFIXES) {
    for (const path of ['', `${prefix}about`]) {
      const html = page(path);
      for (const doc of ['privacy', 'terms', 'delete-account']) {
        assert.ok(
          new RegExp(`href="[^"]*/${doc}/?"`).test(html),
          `/${path} does not link ${doc} — both stores require a reachable policy and support path`,
        );
      }
    }
  }
});

test('a support contact is reachable from the footer', () => {
  const html = page('');
  assert.ok(html.includes('mailto:nikdale@duck.com'));
});

test('the about bio greets in character and fills in a live age', () => {
  const sr = text(page('about'));
  assert.match(sr, /Помаже Бог/);
  assert.match(sr, /\d{2}-годишњи/);
  assert.doesNotMatch(sr, /\{age\}/);
  assert.match(sr, /креатина/);
  assert.match(sr, /Пролом/);
  assert.match(sr, /Аде Циганлије/);

  const en = text(page('en/about'));
  assert.match(en, /God helps/);
  assert.match(en, /\d{2}-year-old/);
});

test('no page loads a resource from another origin', () => {
  // Catches a regression back to Google Fonts, which sent every visitor's IP
  // to Google — on the privacy pages of a privacy-branded app.
  const attributes = /(?:src|href)\s*=\s*"(https?:\/\/[^"]+)"/g;
  const allowedAsLinks = [
    'https://t.me/',
    'https://www.linkedin.com/',
    'https://troskomir.stryna.com',
    'https://play.google.com/',
    'https://apps.apple.com/',
    // Self-hosted Umami (troskomir-bekend/deploy/analytics) — only present
    // when PUBLIC_ANALYTICS_URL is set at build time, see src/site-config.ts.
    'https://analytics.troskomir.stryna.com',
  ];
  for (const prefix of LOCALE_PREFIXES) {
    for (const path of ['', `${prefix}privacy`, `${prefix}terms`, `${prefix}about`]) {
      const html = page(path);
      for (const match of html.matchAll(attributes)) {
        const url = match[1];
        const isPlainLink = allowedAsLinks.some((allowed) => url.startsWith(allowed));
        assert.ok(isPlainLink, `/${path} loads ${url} from another origin`);
      }
    }
  }
});

test('robots.txt and the sitemap exist and point at each other', () => {
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/troskomir\.stryna\.com\/sitemap-index\.xml/);
  assert.ok(existsSync(join(DIST, 'sitemap-index.xml')));
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  for (const prefix of LOCALE_PREFIXES) {
    assert.ok(
      sitemap.includes(`https://troskomir.stryna.com/${prefix}privacy/`),
      `sitemap omits /${prefix}privacy/`,
    );
  }
});

// VELES (V-PRIV-24, -26, -27, -29): the policy has to describe what the code
// does today, not what it did when it was written. Each needle below is a
// data flow that exists in the backend or the app and that an earlier version
// of the policy left out or contradicted.
const PRIVACY_TRUTH = {
  '': {
    crashToggle: 'Подешавања > Приватност података > Шаљи извештаје о падовима',
    analyticsToggle: 'Подешавања > Приватност података > Шаљи анонимну статистику коришћења',
    onByDefault: /Подразумевано укључено/,
    backups: /резервне копије базе \(шифроване\) чувају се 31 дан.*недељне слике целог сервера.*4 недеље/,
    backupsAfterDeletion: /по правилу у року од 60 дана после брисања/,
    websitePassword: /на веб страници су потребни и код и лозинка налога/,
  },
  'sr-Latn/': {
    crashToggle: 'Podešavanja > Privatnost podataka > Šalji izveštaje o padovima',
    analyticsToggle: 'Podešavanja > Privatnost podataka > Šalji anonimnu statistiku korišćenja',
    onByDefault: /Podrazumevano uključeno/,
    backups: /rezervne kopije baze \(šifrovane\) čuvaju se 31 dan.*nedeljne slike celog servera.*4 nedelje/,
    backupsAfterDeletion: /po pravilu u roku od 60 dana posle brisanja/,
    websitePassword: /na veb stranici su potrebni i kod i lozinka naloga/,
  },
  'en/': {
    crashToggle: 'Settings > Data privacy > Send crash reports',
    analyticsToggle: 'Settings > Data privacy > Send anonymous usage statistics',
    onByDefault: /On by default/,
    backups: /nightly database backups \(encrypted\) for 31 days.*weekly images of the whole server.*for 4 weeks/,
    backupsAfterDeletion: /normally within 60 days of the deletion/,
    websitePassword: /on the website you need both the code and your account password/,
  },
  'ru/': {
    crashToggle: 'Настройки > Конфиденциальность данных > Отправлять отчёты о сбоях',
    analyticsToggle: 'Настройки > Конфиденциальность данных > Отправлять анонимную статистику использования',
    onByDefault: /Включено по умолчанию/,
    backups: /ночные резервные копии базы данных \(зашифрованные\) хранятся 31 день.*еженедельные образы всего сервера.*4 недели/,
    backupsAfterDeletion: /как правило, в течение 60 дней после удаления/,
    websitePassword: /на сайте нужны и код, и пароль учётной записи/,
  },
};

test('the policy names the geo-IP lookup and what it is sent (V-PRIV-24)', () => {
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    assert.ok(body.includes('ipwho.is'), `${prefix}privacy does not disclose ipwho.is`);
  }
});

test('the policy says how long backups keep data, including after deletion (V-PRIV-26)', () => {
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    const want = PRIVACY_TRUTH[prefix];
    assert.match(body, want.backups, `${prefix}privacy omits the backup retention`);
    assert.match(body, want.backupsAfterDeletion, `${prefix}privacy omits what deletion leaves in backups`);
    assert.match(body, /\b15\b/, `${prefix}privacy omits the pre-update snapshot limit`);
  }
});

test('analytics and crash reports are disclosed as on by default, with the switch to turn them off (V-PRIV-29)', () => {
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    const want = PRIVACY_TRUTH[prefix];
    assert.ok(body.includes(want.crashToggle), `${prefix}privacy does not say how to turn crash reports off`);
    assert.ok(body.includes(want.analyticsToggle), `${prefix}privacy does not say how to turn usage statistics off`);
    assert.ok(body.match(new RegExp(want.onByDefault.source, 'g'))?.length >= 1, `${prefix}privacy does not say crash reports are on by default`);
  }
});

test('the policy explains the website deletion needs the code and the password (V-PRIV-33)', () => {
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(`${prefix}privacy`));
    assert.match(body, PRIVACY_TRUTH[prefix].websitePassword, `${prefix}privacy does not explain the password step`);
  }
});

test('the homepage summary no longer claims the data is never shared (V-PRIV-27)', () => {
  // Crash reports go to Google, push text through Google and Apple, sign-in
  // IPs to ipwho.is and receipt lookups to tax portals: "never share it with
  // anyone" was false the day it was written.
  const falseClaims = [
    /никада их не делим ни са ким/,
    /nikada ih ne delim ni sa kim/,
    /never share it with anyone/,
    /don't share it with anyone/,
    /никогда никому их не передаю/,
    /никому не передаю/,
    /Не дели податке са трећим странама, осим/,
    /Ne deli podatke sa trećim stranama, osim/,
    /Share data with third parties, except when you trigger/,
    /Не передаёт данные третьим лицам, кроме случаев/,
  ];
  for (const prefix of LOCALE_PREFIXES) {
    const body = text(page(prefix));
    for (const claim of falseClaims) {
      assert.doesNotMatch(body, claim, `/${prefix} still says ${claim}`);
    }
  }
});

test('the policy names the off-site backup copy and no longer says backups stay at home', () => {
  // The nightly backup can also upload an encrypted copy to a Backblaze B2
  // bucket. The policy has to say so before the first upload, both where it
  // says where data is stored and in the list of third-party services.
  const want = {
    '': {
      gone: 'И резервне копије се чувају само на опреми',
      present: ['Backblaze (услуга B2 Cloud Storage, регион EU Central, Амстердам, Холандија)', 'чува шифровану копију ноћних резервних копија базе ван наших просторија', 'нестаје најкасније 34 дана после отпремања', '(Backblaze B2, Амстердам): закључана 30 дана'],
    },
    'sr-Latn/': {
      gone: 'I rezervne kopije se čuvaju samo na opremi',
      present: ['Backblaze (usluga B2 Cloud Storage, region EU Central, Amsterdam, Holandija)', 'čuva šifrovanu kopiju noćnih rezervnih kopija baze van naših prostorija', 'nestaje najkasnije 34 dana posle otpremanja', '(Backblaze B2, Amsterdam): zaključana 30 dana'],
    },
    'en/': {
      gone: 'Backups, too, are kept only on equipment',
      present: ['Backblaze (B2 Cloud Storage, EU Central region, Amsterdam, the Netherlands)', 'keeps the encrypted off-site copy of the nightly database backups', 'gone within 34 days of upload', '(Backblaze B2, Amsterdam): locked for 30 days'],
    },
    'ru/': {
      gone: 'Резервные копии тоже хранятся только на оборудовании',
      present: ['Backblaze (сервис B2 Cloud Storage, регион EU Central, Амстердам, Нидерланды)', 'хранит зашифрованную копию ночных резервных копий базы данных за пределами нашей площадки', 'не позднее чем через 34 дня после загрузки', '(Backblaze B2, Амстердам): защищена от удаления 30 дней'],
    },
  };
  for (const [prefix, {gone, present}] of Object.entries(want)) {
    const body = text(page(`${prefix}privacy`));
    assert.ok(!body.includes(gone), `${prefix}privacy still says backups stay on the controller's own equipment`);
    for (const phrase of present) {
      assert.ok(body.includes(phrase), `${prefix}privacy is missing: ${phrase}`);
    }
  }
});

test('the effective date is a real date, not the placeholder', () => {
  // The off-site paragraph was prepared before its publication date was known,
  // so the date was left as a "[[ … ]]" placeholder. This keeps the build red
  // (and the deploy, which runs these tests) until a date is filled in.
  for (const prefix of LOCALE_PREFIXES) {
    for (const doc of ['privacy', 'terms']) {
      const body = text(page(`${prefix}${doc}`));
      assert.ok(!body.includes('[['), `${prefix}${doc} still shows the effective-date placeholder`);
    }
  }
});
