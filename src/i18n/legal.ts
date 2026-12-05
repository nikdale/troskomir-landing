import type { Lang } from "./translations";

/**
 * The canonical privacy policy and terms of use.
 *
 * ## Why this file exists
 *
 * There used to be three of these, and they disagreed. The backend served an
 * English-only pair at `/api/privacy` and `/api/terms`; the mobile app shipped
 * its own copy in five ARB locales; this site had marketing prose under
 * `#privatnost` doing duty as a policy. Only the app copy mentioned the
 * on-device AI, only the backend copy had a retention section, only the
 * landing copy admitted the server is a home lab, and none of the three
 * mentioned Firebase, the fiscal portals, IP logging or how to delete an
 * account.
 *
 * A store submission needs one authoritative URL. This is it. The backend now
 * 301-redirects its old paths here so already-installed builds keep working,
 * and the app's Settings screens link out rather than rendering a local copy.
 *
 * ## Why it lives on the landing site
 *
 * The policy URL must stay reachable when the API is down. Play re-crawls it
 * periodically and flags unreachable policies; the API is a single home-lab
 * host, while this site is static on GitHub Pages with independent uptime.
 *
 * ## Editing rules
 *
 * Every disclosure here is load-bearing against the Play Data Safety form and
 * the App Store privacy nutrition label. Adding a third-party service, a
 * permission, or a new stored field means editing this file in the same
 * change — `tests/legal-content.test.mjs` asserts the required disclosures are
 * present so a future edit can't silently drop one.
 *
 * Facts this text states that live outside this repository, and must be
 * changed here when they change there:
 *  - backup retention: troskomir-bekend `scripts/backup-db.sh`
 *    (BACKUP_RETENTION_DAYS 30, pruned with `-mtime +30`, so 31 days;
 *    pre-deploy snapshots 2, older ones pruned nightly past 14 days, but the
 *    newest one is exempt from that and leaves only through the 30-day
 *    prune, so up to about a month),
 *    the weekly Proxmox image of VM 604 (keep-last=4, about 4 weeks, holds the
 *    nightly dumps too) and any off-host copy: together they must normally be
 *    gone within 60 days of a deletion or the deletion section becomes
 *    untrue. The margin is zero, and a night whose dump fails prunes nothing,
 *    which is why that section says "normally".
 *    Only the nightly dumps are encrypted; the VM images are not;
 *  - the off-site copy: `upload_backup` in `scripts/backup-db.sh` uploads
 *    only the encrypted nightly files (`.gpg`); how long they stay is set on
 *    the Backblaze B2 bucket, not in any repository (locked 30 days, gone
 *    within 34). The "Where data is stored" paragraph and the retention line
 *    say so and must be live before the first upload;
 *  - the geo-IP lookup: `src/auth/geo-ip.service.ts` (ipwho.is, IP only);
 *  - push text sent through FCM: `src/notifications/notification-content.ts`;
 *  - the shared QR-receipt cache: `src/fiscal-receipt/fiscal-receipt.service.ts`
 *    (24 h);
 *  - sign-in records: `auth-audit-retention.scheduler.ts` (90 days) and
 *    `sessions.service.ts` (sessions expire 35 days after last use; a
 *    signed-out row stays until then and the 04:00 job deletes it, so up to
 *    a day later);
 *  - idempotency responses: `idempotency-cleanup.scheduler.ts` (90 days);
 *  - the notification inbox: `notification-log-entry.entity.ts` (no job;
 *    deleted with the account);
 *  - the record of security changes: `src/restore/restore-ledger-retention.ts`
 *    (60 days; one `account_deleted` row with the old id survives a
 *    deletion), its hourly encrypted exports (48 h on the VM, about 30 days
 *    on the PC);
 *  - server fetches of receipts without a scan: `expenses.service.ts` (a
 *    plaintext receipt link at save) and `receipt-verification.service.ts`
 *    (retries for up to 7 days);
 *  - what deletion leaves: `user-data.service.ts`, the website-deletion log
 *    row in `account-deletion-request.service.ts` (e-mail, IP, user-agent,
 *    old id), `LOGIN_BLOCKED` rows in `auth.service.ts`, and the settlement
 *    copies in `trips.service.ts` that carry the member's name;
 *  - analytics and crash defaults: troskomir-mobile
 *    `analytics_settings.dart` / `crash_reporting.dart` (both on by default),
 *    and the toggle labels in the app's ARB files, quoted verbatim below;
 *  - text the app sends before a receipt is saved: troskomir-mobile
 *    `merchant_tag_history.dart` (merchant name) and `duplicate_receipt.dart`
 *    (receipt link or number), both as an expense search;
 *  - the local models: `local_receipt_intelligence.dart` (three text tiers
 *    in 1.4.43; a fourth, photo-reading tier from 1.4.47) and the sizes in
 *    the app's ARB files;
 *  - the Data Protection key kept after sign-out: `session_seal.dart`
 *    (from 1.4.48, 30 days, wiped when another account signs in; account
 *    deletion signs out the same way);
 *  - text that stays readable with Data Protection on:
 *    `field_encryption_mapper.dart` (no kind for trips; the recurring-income
 *    payment note and the debit-card balance note fall outside their kinds;
 *    nothing is re-encrypted when it is turned on);
 *  - crash-report text: `error_handler.dart` (sanitised from 1.4.47; 1.4.43
 *    sends the raw message from two handlers);
 *  - the vision model: `device_info.dart` (Android 11+ only; iOS gated off);
 *  - the backup export: `backup_restore_screen.dart` (plain JSON/TXT);
 *  - the phone's own backups: `android/app/src/main/res/xml/backup_rules.xml`
 *    and `data_extraction_rules.xml` (1.4.43 leaves the offline database in;
 *    1.4.47 and later exclude it; secure storage and the widget files are
 *    excluded in every version, the plain preferences and the notification
 *    plugin's reminder cache in none) and `database.dart` (iOS exclusion
 *    from 1.4.47);
 *  - the mail server's history: set in the mail server itself, not in any
 *    repository (its defaults: message content 30 days, delivery records
 *    60 days; opens and clicks are tracked only for a sending domain that
 *    has a tracking domain set up there).
 */

export interface LegalSection {
  heading: string;
  /** Paragraphs. HTML is allowed for links only. */
  body?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  effective: string;
  intro: string[];
  sections: LegalSection[];
}

/** Published contact for privacy questions and support. Both stores require a
 *  reachable one, and GDPR Art. 13 requires it of the controller. */
export const PRIVACY_CONTACT_EMAIL = "nikdale@duck.com";

/** The data controller, named as GDPR Art. 13 requires. */
export const DATA_CONTROLLER = "Nikola Dašić";

/** The same name in the script of the Cyrillic documents (VELES V-L10N-05).
 *  Serbian writes it natively in Cyrillic, and transliterateToLatin() turns it
 *  back into exactly DATA_CONTROLLER for sr-Latn. Russian transliterates the
 *  surname differently, so the legal Latin spelling follows in brackets to
 *  keep the controller unambiguous. */
const DATA_CONTROLLER_SR = "Никола Дашић";
const DATA_CONTROLLER_RU = `Никола Дашич (${DATA_CONTROLLER})`;

/** Minimum age. Serbia's ZZPL follows GDPR Art. 8; 16 is the ceiling and needs
 *  no parental-consent machinery, which this app has none of. */
export const MINIMUM_AGE = 16;

export const DELETE_ACCOUNT_URL =
  "https://troskomir.stryna.com/delete-account/";

const FISCAL_PORTALS =
  "suf.purs.gov.rs, suf.poreskaupravars.org, mapr.tax.gov.me, mydatapi.aade.gr";

/**
 * Serbian Cyrillic → Latin, applied to the `sr` documents to produce `sr-Latn`.
 *
 * Derived rather than hand-written because the two scripts are a strict
 * one-to-one mapping in Serbian, and keeping two hand-edited copies of a legal
 * document is how the app ended up with three divergent privacy policies in
 * the first place. Only Cyrillic codepoints are touched, so embedded HTML,
 * e-mail addresses, "Google Firebase" and "AES-256-GCM" pass through unchanged.
 */
const CYRILLIC_TO_LATIN: Record<string, string> = {
  А: "A",
  Б: "B",
  В: "V",
  Г: "G",
  Д: "D",
  Ђ: "Đ",
  Е: "E",
  Ж: "Ž",
  З: "Z",
  И: "I",
  Ј: "J",
  К: "K",
  Л: "L",
  Љ: "Lj",
  М: "M",
  Н: "N",
  Њ: "Nj",
  О: "O",
  П: "P",
  Р: "R",
  С: "S",
  Т: "T",
  Ћ: "Ć",
  У: "U",
  Ф: "F",
  Х: "H",
  Ц: "C",
  Ч: "Č",
  Џ: "Dž",
  Ш: "Š",
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  ђ: "đ",
  е: "e",
  ж: "ž",
  з: "z",
  и: "i",
  ј: "j",
  к: "k",
  л: "l",
  љ: "lj",
  м: "m",
  н: "n",
  њ: "nj",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  ћ: "ć",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "č",
  џ: "dž",
  ш: "š",
};

export function transliterateToLatin(text: string): string {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const mapped = CYRILLIC_TO_LATIN[char];
    if (mapped === undefined) {
      out += char;
      continue;
    }
    // A digraph written after an uppercase letter belongs to an all-caps word
    // ("ЊЕГОВ" → "NJEGOV", not "NjEGOV").
    if (mapped.length === 2 && /\p{Lu}/u.test(mapped[0])) {
      const next = text[i + 1];
      const nextIsUpper =
        next !== undefined &&
        CYRILLIC_TO_LATIN[next] !== undefined &&
        /\p{Lu}/u.test(CYRILLIC_TO_LATIN[next][0]);
      out += nextIsUpper ? mapped.toUpperCase() : mapped;
      continue;
    }
    out += mapped;
  }
  return out;
}

function toLatinDocument(doc: LegalDocument): LegalDocument {
  return {
    title: transliterateToLatin(doc.title),
    effective: transliterateToLatin(doc.effective),
    intro: doc.intro.map(transliterateToLatin),
    sections: doc.sections.map((section) => ({
      heading: transliterateToLatin(section.heading),
      body: section.body?.map(transliterateToLatin),
      bullets: section.bullets?.map(transliterateToLatin),
    })),
  };
}

const privacyPolicySr: LegalDocument = {
  title: "Политика приватности",
  effective: "Важи од: 4. децембар 2026.",
  intro: [
    "Трошкомир је апликација за праћење личних финансија: трошкова, прихода, позајмица, штедње, буџета, путовања и подсетника.",
    `Руковалац подацима је ${DATA_CONTROLLER_SR} (Србија). За сва питања о приватности пишите на <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>.`,
  ],
  sections: [
    {
      heading: "Које податке чувамо",
      bullets: [
        "Подаци о налогу: име, адреса е-поште, лозинка у хешираном облику и подаци о сесији.",
        "Финансијски записи и други подаци које уносите у апликацију, као што су трошкови и приходи (и стални), позајмице, штедња, буџети, картице, лојалти картице, валутни базени, курсеви, категорије, ознаке, домаћинства и записи везани за путовања.",
        "Подаци са скенираних фискалних рачуна: продавац, износ, датум и ставке рачуна, као и остало што рачун садржи, на пример порески број и адреса продавца, начин плаћања и линк рачуна.",
        "Подсетници и подешавања апликације.",
        "Обавештења на списку обавештења у апликацији и push токен вашег уређаја, ако укључите push обавештења.",
        "Имена и адресе е-поште других особа које унесете када их додате у путовање или позајмицу.",
        "Када је заштита података укључена: ваши кључеви за шифровање, сачувани само у шифрованом облику, и ваш јавни кључ (види „Заштита података“).",
        "Технички подаци о пријављивању: IP адреса, идентификатор прегледача или уређаја (user-agent), назив и метаподаци уређаја и приближна локација (град и држава) одређена према IP адреси.",
        "Евиденција безбедносних измена на налогу, на пример нове лозинке или одјављеног уређаја (види „Колико дуго чувамо податке“).",
      ],
    },
    {
      heading: "Заштита података (шифровање с краја на крај)",
      body: [
        "Трошкомир нуди опциону заштиту података. Када је укључите, осетљива текстуална поља — описи, белешке и детаљи рачуна — шифрују се на вашем уређају пре него што стигну до сервера, алгоритмом AES-256-GCM. Шифрују се насумичним кључем, који сервер чува само шифрован: на уређају се шифрује кључем изведеним из ваше лозинке за заштиту података помоћу Argon2id, а друга копија кључем изведеним из вашег кода за опоравак, да бисте могли да га откључате и на другом уређају. Лозинка за заштиту података, код за опоравак, кључеви изведени из њих и сам кључ у нешифрованом облику никада не напуштају уређај. Дељење унутар домаћинства користи размену кључева X25519/HKDF; и кључеви за то дељење стижу до сервера само у шифрованом облику, осим вашег јавног кључа, који је и намењен да буде јаван.",
        "То значи да сервер те садржаје не може прочитати. Значи и да их нико, укључујући нас, не може повратити ако изгубите и лозинку и код за опоравак, који се приказује само једном, када укључите заштиту података.",
        "Износи, датуми, валуте, категорије, ознаке, називи валутних базена и веза са налогом нису шифровани на овај начин — потребни су серверу за обрачун. Нису шифрована ни путовања ни заједничке позајмице, укључујући имена особа у њима, јер остали учесници немају ваш кључ. Нису шифровани ни име вашег налога, називи ваших уређаја и домаћинстава, ни белешка коју можете да додате преко „Евидентирај уплату“ код сталног прихода или преко „Измени стање“ код дебитне картице. Заштита података је подразумевано искључена; док је искључена, сервер види све ваше уносе. Њено укључивање не шифрује оно што је раније сачувано: описи, белешке и детаљи рачуна сачувани пре тога остају читљиви серверу док тај текст не измените.",
        "Изузетак су и рачуни скенирани преко QR кода, а од верзије апликације 1.4.47 и рачуни потврђени на страници пореске управе за проверу. Да би рачун преузео са пореског портала, наш сервер мора да га прочита, па види садржај рачуна и када је заштита података укључена, и чува га у привременој меморији (кешу) 24 сата, да поновно скенирање истог рачуна не би поново ишло на портал.",
        "Део текста са рачуна стиже до сервера у читљивом облику и када је заштита података укључена. Док скенирате или фотографишете рачун и проверавате га пре чувања, као и када се синхронизује рачун скениран без интернета, апликација нашем серверу шаље назив продавца и, зависно од верзије апликације, број рачуна или линк рачуна, да би пронашла ваше раније трошкове код тог продавца и упозорила вас на дупликат (види „Камера и фотографије“).",
        "Резервна копија коју извезете из апликације је обична, нешифрована датотека, и када је заштита података укључена. Свако ко дође до те датотеке, или до копије коју задржи апликација преко које је делите, може да је прочита.",
        "Апликација чува и офлајн копију ваших података на самом телефону, како бисте их видели без интернета. Та копија је шифрована засебним кључем уређаја, а не вашом лозинком за заштиту података — што значи да остаје читљива и док је апликација закључана. Њени записи се бришу при одјави и при брисању налога; после брисања преко веб странице, онда када се апликација следећи пут повеже са сервером. Ако телефон прави резервну копију апликација на ваш Google или Apple налог или на рачунар, или их преноси на нови телефон, у тој копији или преносу могу да се нађу и подешавања апликације, статистика коришћења која још није послата, оно што приказују њени заказани подсетници и виџети (на пример стални трошак и његов износ или назив лојалти картице), а у верзији апликације 1.4.43 и ова офлајн копија, чији садржај остаје шифрован кључем уређаја који с њом не прелази на други телефон.",
        "Од верзије апликације 1.4.48 одјава више не брише кључ заштите података са телефона, па ни одјава која следи после брисања налога. Он остаје у безбедном складишту телефона, закључан и везан за налог који се одјавио, да би се, ако се исти налог поново пријави у року од 30 дана, заштита података наставила чим је откључате. Кључ се брише чим се на телефону пријави други налог, а иначе после тих 30 дана; та провера се обавља при покретању апликације, па ако се апликација не отвара, кључ остаје до њеног следећег покретања. Раније верзије бришу кључ при одјави.",
      ],
    },
    {
      heading: "Где се подаци чувају",
      body: [
        "Сервер се налази у Србији, на приватној инфраструктури којом управља руковалац, а не у комерцијалном облаку. Комуникација иде преко HTTPS-а. Резервне копије се чувају на опреми којом руковалац сам управља; ноћне резервне копије базе су шифроване, а њихова шифрована копија чува се и ван наших просторија, како је описано испод.",
        "Резервна копија ван наших просторија. Поред тога, шифрована копија ноћних резервних копија базе чува се код компаније Backblaze (услуга B2 Cloud Storage, регион EU Central, Амстердам, Холандија). Отпремају се само већ шифроване датотеке; Backblaze их не може прочитати. Свака копија је 30 дана закључана од брисања и нестаје најкасније 34 дана после отпремања. Правни основ за овај пренос је уговор о обради података компаније Backblaze, са стандардним уговорним клаузулама.",
      ],
    },
    {
      heading: "Услуге трећих страна",
      body: [
        "Трошкомир не користи рекламне SDK-ове нити праћење између апликација. Користи следеће услуге, свака за наведену сврху:",
      ],
      bullets: [
        "Google Firebase Crashlytics — извештаји о падовима, како би се грешке исправиле. Подразумевано укључено; можете искључити у апликацији: Подешавања > Приватност података > Шаљи извештаје о падовима. Извештај садржи грешку и место у апликацији где се десила, модел уређаја, верзије оперативног система и апликације и насумични идентификатор инсталације који прави Firebase. Апликација у њега не додаје име, адресу е-поште ни идентификатор налога. Од верзије апликације 1.4.47 извештај наводи само врсту грешке; у верзији 1.4.43 неки извештаји садрже и сам текст грешке, у коме може бити део података које је апликација тада обрађивала. Извештаји се шаљу компанији Google.",
        "Google Firebase Cloud Messaging — доставља обавештења која укључите. Google добија токен вашег уређаја и, за свако обавештење, његов наслов и текст и идентификатор записа на који се односи, ако постоји. Текст може садржати износ, продавца, категорију, датум, почетак описа трошка, назив путовања или име особе у позајмици, путовању или домаћинству; називи путовања, имена особа и називи категорија шаљу се и када је заштита података укључена. На iPhone-у обавештење преноси и Apple-ова услуга за push обавештења. Firebase библиотека у апликацији може да региструје уређај код компаније Google при покретању апликације, и пре него што укључите обавештења; наш сервер добија push токен тек када их укључите.",
        "ipwho.is — када се пријавите и када се промени IP адреса пријављеног уређаја, наш сервер шаље ту IP адресу услузи ipwho.is (ништа друго: ни име, ни адресу е-поште, ни идентификатор налога) да би одредио приближан град и државу. Резултат се чува уз сесију тог уређаја и приказује вам се у апликацији на списку пријављених уређаја, да бисте приметили пријаву која није ваша.",
        `Државни фискални портали (${FISCAL_PORTALS}) — када скенирате QR код са фискалног рачуна, наш сервер у ваше име преузима садржај рачуна са портала надлежне пореске управе. То чини и када се сачува трошак са линком рачуна док је заштита података искључена; ако то не успе одмах, сервер сам покушава поново до 7 дана и рачун који добије чува уз трошак.`,
        "Провера рачуна код пореске управе (suf.purs.gov.rs) — ако одлучите да проверите скенирани рачун, апликација отвара званичну страницу пореске управе за проверу директно на вашем уређају, у прегледачу унутар апликације, и попуњава број рачуна, бројач рачуна, износ и датум/време које је већ прочитала са вашег скенирања. Сама провера иде директно између вашег уређаја и пореске управе; наш сервер у њој не учествује. Када страница потврди рачун, апликација од верзије 1.4.47 шаље нашем серверу линк рачуна који је страница вратила, а сервер затим преузима рачун са портала, као код QR кода; верзија 1.4.43 уместо тога чува тај линк уз трошак (види претходну ставку). Страница пореске управе користи Google reCAPTCHA, па и Google добија податке са вашег уређаја (на пример IP адресу и податке о прегледачу) док је страница отворена.",
        "EU VIES (ec.europa.eu) — када грчки рачун нема назив продавца, тражимо порески број (ΑΦΜ) на европском VIES сервису да бисмо добили званичан назив предузећа.",
        "Курсеви валута (kurs.resenje.org) — за прерачунавање између валута наш сервер од ове услуге тражи курс одређене валуте на одређени датум. Шаљу се само валута и датум, ништа о вама.",
        "Слање е-поште — кодови за потврду, позивнице и обавештења е-поштом шаљу се са нашег сопственог сервера за е-пошту пружаоцу е-поште примаоца, који добија адресу и име примаоца и саму поруку; порука може садржати износ или збир, продавца, категорију, опис трошка, назив путовања, име које сте дали особи у позајмици или име друге особе у заједничком путовању, позајмици или домаћинству.",
        "Хостинг веб странице и DNS — ову веб страницу служи GitHub Pages, који добија IP адресу сваког посетиоца, податке о прегледачу (user-agent) и адресу тражене странице. На упите за имена домена веб странице и нашег сервера одговара DNS услуга компаније Cloudflare.",
        "Hugging Face — извор опционог локалног модела који изаберете (у апликацији, Подешавања > Локални АИ) ако укључите обраду рачуна на уређају. Верзија апликације 1.4.43 нуди три текстуална модела; од верзије 1.4.47 постоји и четврти, визуелни модел од око 2,6 GB (само Android 11 или новији), који на самом уређају чита фотографију рачуна. Hugging Face види захтев за преузимање, укључујући вашу IP адресу и модел који сте изабрали. На уређају се чува само један модел одједном; изабрани модел ради локално, а слике рачуна се не шаљу никоме.",
        "Google ML Kit — библиотеке које на уређају читају QR кодове, бар-кодове и текст са фотографија рачуна. Фотографија остаје на уређају, као и већина препознатог текста; изузетак су назив продавца и, зависно од верзије апликације, број или линк рачуна, које апликација шаље нашем серверу (види „Камера и фотографије“). Према наводима компаније Google, библиотеке шаљу компанији Google техничке податке о сопственом раду (модел уређаја, верзије оперативног система и апликације, учинак библиотеке).",
        "Статистика коришћења функција апликације (Aptabase) и посета веб страници (Umami) — обе услуге раде на нашем серверу. Статистика у апликацији је подразумевано укључена; можете је искључити у апликацији: Подешавања > Приватност података > Шаљи анонимну статистику коришћења. Сваки догађај у апликацији садржи назив коришћене функције или екрана, верзију и број издања (build) апликације, оперативни систем и његову верзију, језик и регион и насумични идентификатор сесије који се мења после сат времена неактивности. Свака посета веб страници бележи адресу странице (укључујући све што у њој стоји после знака „?“ или „#“), страницу са које сте дошли, наслов странице, величину екрана и језик. Ниједна од две услуге не користи колачиће нити добија ваш идентификатор налога, име, адресу е-поште или идентификатор уређаја. Оба сервера ипак уз сваки захтев добијају вашу IP адресу и user-agent: користе их да одреде приближну локацију и идентификатор посетиоца или сесије, а статистика веб странице чува и град. Пошто и наши записи о пријављивању садрже IP адресе и user-agent, технички бисмо могли да повежемо статистику са одређеном особом. Нисмо проверили да ови алати не успостављају везе са другим компанијама, а њихове контролне табле, када их отворимо, учитавају садржај са услуга других компанија (на пример иконице домена веб страница који се појављују у статистици).",
        "Backblaze (услуга B2 Cloud Storage, регион EU Central, Амстердам, Холандија) — чува шифровану копију ноћних резервних копија базе ван наших просторија (види „Где се подаци чувају“). Добија само већ шифроване датотеке и не може да их прочита.",
      ],
    },
    {
      heading: "Камера и фотографије",
      body: [
        "Приступ камери користи се за скенирање QR кодова са рачуна и бар-кодова картица лојалности. Приступ галерији користи се да изаберете фотографију рачуна. Обрада слике и препознавање текста одвијају се на уређају; сама слика се не отпрема на сервер. Ни препознати текст се не шаље у целини, али апликација шаље серверу назив продавца и, зависно од верзије апликације, број рачуна или линк рачуна, да би пронашла ваше раније трошкове код тог продавца (за предлог категорије и ознака) и проверила да ли је рачун већ сачуван. То чини пре чувања, а за рачун скениран без интернета када се синхронизује. То се дешава и када је заштита података укључена. Шаље се и линк рачуна, прочитан из његовог QR кода или, од верзије апликације 1.4.47, добијен провером на страници пореске управе, да би наш сервер преузео рачун (види „Услуге трећих страна“). За рачун у страној валути шаљу се и његова валута и датум, да би се нашао курс. Осим тога, на сервер одлази само трошак који сачувате.",
      ],
    },
    {
      heading: "Колико дуго чувамо податке",
      bullets: [
        "Подаци налога и финансијски записи: док не обришете запис или налог.",
        "Безбедносни дневник пријављивања и измена налога (адреса е-поште, IP адреса, user-agent): 90 дана.",
        "Пријављени уређаји (назив уређаја, IP адреса и приближна локација прве и последње пријаве): док се сесија користи. Сесија се завршава када се одјавите или после 35 дана некоришћења. Њен запис се чува, и после одјаве, до 35 дана после последњег коришћења, а брише се најкасније дан касније.",
        "Сачувани одговори на захтеве апликације (чувају се да захтев који апликација понови после прекида везе не би био примењен двапут): садржај одговора 90 дана; после тога само белешка да је захтев обрађен, без садржаја, док налог постоји.",
        "Обавештења на списку обавештења у апликацији: док налог постоји.",
        "Евиденција безбедносних измена на налогу (на пример нове лозинке или одјављеног уређаја), која се чува да враћање базе из резервне копије не би поништило те измене: 60 дана, а њене шифроване копије око 30 дана дуже.",
        "Рачуни преузети са пореског портала: у кешу сервера 24 сата (трошак који сачувате чува се као и сваки други запис).",
        "Резервне копије: ноћне резервне копије базе (шифроване) чувају се 31 дан; копије направљене непосредно пре ажурирања до око месец дана (раније копије највише 15 дана, али најновија се чува док је ноћно чишћење не уклони, око 31 дан након што је направљена); недељне слике целог сервера, које садрже и ноћне копије, 4 недеље; после тога се бришу.",
        "Шифрована копија ван наших просторија (Backblaze B2, Амстердам): закључана 30 дана, брише се најкасније 34 дана после отпремања.",
        "Извештаји о падовима: 90 дана, према правилима задржавања услуге Firebase Crashlytics.",
        "Серверски дневници (логови), у којима се бележе IP адресе, а понекад и име које сте унели: док их сервер не препише према својим подешавањима; не бришу се са вашим налогом.",
        "Е-поруке које шаљемо: њихов садржај до 30 дана, а запис о њиховој испоруци 60 дана, у историји порука нашег сервера за е-пошту; не бришу се са вашим налогом.",
        "Статистика коришћења: чува се на нашем серверу; није одређен краћи рок за брисање, па може да се чува годинама. Не садржи идентификатор налога, па се не брише заједно са вашим налогом.",
      ],
    },
    {
      heading: "Брисање налога",
      body: [
        `Налог можете обрисати из саме апликације или преко веб странице <a href="${DELETE_ACCOUNT_URL}">${DELETE_ACCOUNT_URL}</a>. У апликацији потврђујете лозинком налога или кодом послатим на вашу адресу е-поште; на веб страници су потребни и код и лозинка налога.`,
        "Брисање одмах уклања из базе ваш налог и све финансијске записе везане за њега, ваше чланство у домаћинствима, сачуване одговоре на захтеве и техничке записе о пријављивању. Брисање се не може опозвати.",
        "Неки трагови остају и после брисања, већином ограничено време или у облику који вас више не идентификује:",
      ],
      bullets: [
        "Подаци у резервним копијама направљеним пре брисања, док се те копије не обришу, по правилу у року од 60 дана после брисања (ако ноћна резервна копија не успе, чишћење чека следећу успешну).",
        "Путовања и заједничке позајмице у којима сте учествовали остају осталим учесницима, јер је то и њихова евиденција; ваше име и адреса е-поште уклањају се са њихових спискова чланова и приказујете се као обрисан члан. Оно што сте у њима написали (на пример назив и опис путовања или белешка уз позајмицу) остаје, као и ваше име тамо где је већ преписано у записе других особа, на пример у ставку поравнања путовања или у обавештење на њиховом списку обавештења.",
        "Ако налог обришете преко веб странице, запис о брисању у безбедносном дневнику (ваша адреса е-поште, IP адреса са које је брисање тражено, user-agent прегледача и ваш бивши идентификатор налога) чува се 90 дана.",
        "Записи о блокираним или неуспелим покушајима пријаве који су забележени без идентификатора налога (адреса е-поште, IP адреса, user-agent) остају у безбедносном дневнику 90 дана, а бројачи покушаја везани за вашу адресу е-поште најдуже 7 дана.",
        "Белешка о брисању са вашим бившим идентификатором налога, али без имена и адресе е-поште, остаје у евиденцији безбедносних измена 60 дана.",
        "Копије е-порука које смо вам послали и серверски дневници, како је описано под „Колико дуго чувамо податке“.",
        "Статистика коришћења и извештаји о падовима не садрже идентификатор налога и не бришу се са њим (види „Колико дуго чувамо податке“). Статистика коришћења ипак садржи податке изведене из IP адресе, описане под „Услуге трећих страна“.",
        "Записи са овог списка који се чувају после брисања налазе се и у резервним копијама направљеним у том периоду, док се те копије не обришу.",
      ],
    },
    {
      heading: "Ваша права",
      body: [
        "У складу са Општом уредбом о заштити података (GDPR) и Законом о заштити података о личности имате право на: приступ својим подацима, исправку нетачних података, брисање, ограничење обраде, преносивост података и приговор на обраду.",
        `Захтев пошаљите на <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>. Имате и право да поднесете притужбу Поверенику за информације од јавног значаја и заштиту података о личности (poverenik.rs), односно надзорном органу у својој земљи.`,
      ],
    },
    {
      heading: "Узраст",
      body: [
        `Трошкомир није намењен деци. Морате имати најмање ${MINIMUM_AGE} година да бисте направили налог. Ако сазнамо да смо прикупили податке о млађој особи, обрисаћемо их.`,
      ],
    },
    {
      heading: "Праћење и оглашавање",
      body: [
        "Трошкомир не приказује огласе, не користи рекламне SDK-ове и не повезује ваше податке са подацима трећих страна ради оглашавања или мерења.",
        "Статистика о коришћењу функција (види „Услуге трећих страна“) посматра се збирно, искључиво да бисмо разумели шта је корисно — никада за оглашавање нити за препознавање појединачног корисника.",
      ],
    },
    {
      heading: "Измене политике",
      body: [
        "Ову политику можемо изменити због промена у производу, закону или безбедности. Датум важења на врху увек показује последњу верзију.",
      ],
    },
    {
      heading: "Контакт",
      body: [
        `${DATA_CONTROLLER_SR}, Србија — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

const privacyPolicyEn: LegalDocument = {
  title: "Privacy Policy",
  effective: "Effective: 4 December 2026",
  intro: [
    "Troškomir is a personal finance app for tracking expenses, incomes, loans, savings, budgets, trips and reminders.",
    `The data controller is ${DATA_CONTROLLER} (Serbia). For any privacy question, write to <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>.`,
  ],
  sections: [
    {
      heading: "What we store",
      bullets: [
        "Account details: name, e-mail address, your password in hashed form and session data.",
        "Financial records and other entries you make in the app, such as expenses and incomes (recurring ones too), loans, savings, budgets, cards, loyalty cards, currency pools, exchange rates, categories, tags, households and trip-related entries.",
        "Data from scanned fiscal receipts: merchant, amount, date and line items, and the rest of what the receipt shows, such as the seller's tax number and address, the payment method and the receipt's link.",
        "Reminders and app preferences.",
        "The notifications listed in the app's notification inbox, and your device's push token if you turn on push notifications.",
        "Names and e-mail addresses of other people that you enter when you add them to a trip or a loan.",
        "With Data Protection on: your encryption keys, stored only in encrypted form, and your public key (see “Data Protection”).",
        "Technical sign-in records: IP address, user-agent, device name and metadata, and the approximate location (city and country) worked out from the IP address.",
        "A record of security changes to your account, such as a new password or a signed-out device (see “How long we keep data”).",
      ],
    },
    {
      heading: "Data Protection (end-to-end encryption)",
      body: [
        "Troškomir offers optional Data Protection. With it on, sensitive text fields — descriptions, notes and receipt details — are encrypted on your device with AES-256-GCM before they reach the server. They are encrypted with a random key, which the server stores only in encrypted form: on your device it is encrypted with a key derived from your Data Protection password using Argon2id, and a second copy with a key derived from your recovery code, so that you can unlock it on another device too. Your Data Protection password, your recovery code, the keys derived from them and the unencrypted key never leave the device. Household sharing uses X25519/HKDF key exchange; its keys, too, reach the server only in encrypted form, except your public key, which is meant to be public.",
        "This means the server cannot read that content. It also means nobody, including us, can recover it if you lose both your password and your recovery code, which is shown only once, when you turn Data Protection on.",
        "Amounts, dates, currencies, categories, tags, currency-pool names and the link to your account are not encrypted this way — the server needs them to calculate. Neither are trips and shared loans, including the names of the people in them, because the other people in them do not hold your key. Your account name, the names of your devices and households, and the note you can add with Record Payment on a recurring income or with Adjust balance on a debit card are not encrypted either. Data Protection is off by default; while it is off, the server can see everything you enter. Turning it on does not encrypt what was saved before: descriptions, notes and receipt details saved earlier stay readable to the server until you change that text.",
        "Receipts scanned from a QR code are an exception too, and from app version 1.4.47 so are receipts confirmed on the tax authority's verification page. To fetch a receipt from the tax portal our server has to read it, so it sees the receipt's contents even with Data Protection on, and keeps them in a short-lived cache for 24 hours so that scanning the same receipt again does not ask the portal twice.",
        "Some receipt text also reaches the server in readable form with Data Protection on. While you scan or photograph a receipt and check it before saving, and when a receipt scanned without a connection syncs, the app sends the merchant name and, depending on the app version, the receipt number or the receipt's link to our server, to find your earlier expenses from that merchant and to warn you about a duplicate (see “Camera and photos”).",
        "A backup you export from the app is a plain, unencrypted file, even with Data Protection on. Anyone who gets the file, or a copy kept by the app you share it with, can read it.",
        "The app also keeps an offline copy of your data on the phone itself, so you can read it with no connection. That copy is encrypted under a separate device key rather than your Data Protection password — which means it stays readable while the app is locked. Its records are deleted on logout and on account deletion; after a deletion on the website, that happens the next time the app reaches the server. If your phone backs up its apps to your Google or Apple account or to a computer, or moves them to a new phone, that backup or transfer can also contain the app's settings, usage statistics not yet sent, what its scheduled reminders and widgets show (for example a recurring expense and its amount, or a loyalty card's name) and, in app version 1.4.43, this offline copy, whose contents stay encrypted with a device key that does not go with it to another phone.",
        "From app version 1.4.48, signing out no longer deletes the Data Protection key from the phone, and neither does the sign-out that follows deleting your account. It stays in the phone's secure storage, locked and bound to the account that signed out, so that if the same account signs back in within 30 days, Data Protection carries on once you unlock it. The key is deleted as soon as a different account signs in on the phone, and otherwise after those 30 days; that check runs when the app starts, so if the app is not opened the key stays until its next start. Earlier versions delete the key at sign-out.",
      ],
    },
    {
      heading: "Where data is stored",
      body: [
        "The server is in Serbia, on private infrastructure run by the controller rather than a commercial cloud. Traffic uses HTTPS. Backups are kept on equipment the controller runs himself; the nightly database backups are encrypted, and an encrypted copy of them is also kept off-site, as described below.",
        "Off-site backup copy. In addition, an encrypted copy of the nightly database backups is stored with Backblaze (B2 Cloud Storage, EU Central region, Amsterdam, the Netherlands). Only files that are already encrypted are uploaded; Backblaze cannot read them. Each copy is locked against deletion for 30 days and is gone within 34 days of upload. The legal basis for this transfer is Backblaze's data processing agreement with standard contractual clauses.",
      ],
    },
    {
      heading: "Third-party services",
      body: [
        "Troškomir uses no advertising SDKs and no cross-app tracking. It does use the following services, each for the stated purpose:",
      ],
      bullets: [
        "Google Firebase Crashlytics — crash reports, so faults can be fixed. On by default; you can turn it off in the app under Settings > Data privacy > Send crash reports. A report contains the error and where in the app it happened, the device model, the operating-system and app versions and a random installation identifier created by Firebase. The app adds no name, e-mail address or account identifier to it. From app version 1.4.47 a report gives only the type of the error; in version 1.4.43 some reports also include the error's own message, which can contain a piece of the data the app was handling at that moment. Reports go to Google.",
        "Google Firebase Cloud Messaging — delivers the notifications you enable. Google receives your device's push token and, for each notification, its title and text and the identifier of the record it is about, if any. The text can include an amount, a merchant, a category, a date, the start of an expense's description, a trip's name or the name of a person in a loan, trip or household; trip names, people's names and category names are included even with Data Protection on. On an iPhone, Apple's push notification service carries it as well. The Firebase library in the app can register the device with Google when the app starts, even before you turn notifications on; our server receives the push token only after you do.",
        "ipwho.is — when you sign in, and when the IP address of a signed-in device changes, our server sends that IP address to the ipwho.is lookup service (nothing else: no name, e-mail address or account identifier) to find the approximate city and country. The result is stored with that device's session and shown to you in the app's list of signed-in devices, so you can spot a sign-in that isn't yours.",
        `Government fiscal portals (${FISCAL_PORTALS}) — when you scan a receipt QR code, our server fetches the receipt contents from the relevant tax authority's portal on your behalf. It also does so when an expense with a receipt link is saved while Data Protection is off; if that does not succeed at once, the server tries again by itself for up to 7 days and stores the receipt it gets with the expense.`,
        "Tax authority receipt verification (suf.purs.gov.rs) — if you choose to verify a scanned receipt, the app opens the tax authority's own verification page directly on your device, in a browser view inside the app, and fills in the invoice number, invoice counter, amount and date/time already read from your scan. The check itself runs directly between your device and the tax authority; our server is not involved in it. When the page confirms the receipt, from app version 1.4.47 the app sends the receipt link the page returned to our server, which then fetches the receipt from the portal, as for a QR code; version 1.4.43 saves that link with the expense instead (see the item above). The tax authority's page uses Google reCAPTCHA, so Google also receives data from your device (such as its IP address and browser details) while the page is open.",
        "EU VIES (ec.europa.eu) — when a Greek receipt has no seller name, we look up the tax number (ΑΦΜ) on the European VIES service to get the official company name.",
        "Exchange rates (kurs.resenje.org) — to convert between currencies, our server asks this service for the rate of a currency on a given date. Only the currency and the date are sent, nothing about you.",
        "E-mail delivery — confirmation codes, invitations and notification e-mails are sent from our own mail server to the recipient's e-mail provider, which receives the recipient's address and name and the message itself; a message can include an amount or a total, a merchant, a category, an expense's description, a trip's name, the name you gave the person in a loan, or the name of another person in a shared trip, loan or household.",
        "Website hosting and DNS — this website is served by GitHub Pages, which receives each visitor's IP address, browser details (user-agent) and the address of the page requested. The domain names of the website and of our server are answered by Cloudflare's DNS service.",
        "Hugging Face — the source of the optional local model you choose (in the app, Settings > On-device AI) if you enable on-device receipt processing. App version 1.4.43 offers three text models; from version 1.4.47 there is also a fourth, a vision model of about 2.6 GB (Android 11 or newer only) that reads the receipt photo itself, on the device. Hugging Face sees the download request, including your IP address and which model you chose. Only one model is kept on the device at a time; whichever one you pick runs locally, and receipt images are not sent anywhere.",
        "Google ML Kit — the libraries that read QR codes, barcodes and the text of receipt photos on the device. The photo stays on the device, and so does most of the recognised text; the exception is the merchant name and, depending on the app version, the receipt number or link, which the app sends to our server (see “Camera and photos”). According to Google, the libraries send Google technical information about their own operation (device model, operating-system and app versions, how the library performed).",
        "App feature-usage statistics (Aptabase) and website visit statistics (Umami) — both run on our own server. The app's statistics are on by default; you can turn them off in the app under Settings > Data privacy > Send anonymous usage statistics. Each app event names the feature or screen used, together with the app version and build, the operating system and its version, the language and region, and a random session identifier that is replaced after an hour of inactivity. Each website visit records the page address (including anything after a “?” or “#” in it), the page it came from, the page title, the screen size and the language. Neither service uses cookies, and neither receives your account ID, name, e-mail address or a device identifier. Both servers do receive your IP address and user-agent with every request: they use them to work out an approximate location and a visitor or session identifier, and the website statistics keep the city. Because our sign-in records also hold IP addresses and user-agents, it would be technically possible for us to link statistics to a person. We have not verified that these tools make no connections to other companies, and their dashboards, when we open them, load content from other companies' services (for example, icons for the website domains that appear in the statistics).",
        "Backblaze (B2 Cloud Storage, EU Central region, Amsterdam, the Netherlands) — keeps the encrypted off-site copy of the nightly database backups (see “Where data is stored”). It receives only files that are already encrypted and cannot read them.",
      ],
    },
    {
      heading: "Camera and photos",
      body: [
        "Camera access is used to scan receipt QR codes and loyalty-card barcodes. Photo library access is used so you can pick a receipt photo. Image processing and text recognition happen on the device; the image itself is not uploaded. The recognised text is not sent as a whole either, but the app sends the merchant name and, depending on the app version, the receipt number or the receipt's link to the server, to look up your earlier expenses from that merchant (for category and tag suggestions) and to check whether the receipt was already saved. It does this before you save, or, for a receipt scanned without a connection, when it syncs. This happens with Data Protection on as well. A receipt's link, read from its QR code or, from app version 1.4.47, returned by a verification on the tax authority's page, is also sent so that our server can fetch the receipt (see “Third-party services”). For a receipt in a foreign currency, its currency and date are sent to look up the exchange rate. Apart from that, only the expense you save is sent to the server.",
      ],
    },
    {
      heading: "How long we keep data",
      bullets: [
        "Account details and financial records: until you delete the record or your account.",
        "Security log of sign-ins and account changes (e-mail address, IP address, user-agent): 90 days.",
        "Signed-in devices (device name, IP address and approximate location of the first and the latest sign-in): while the session is in use. A session ends when you sign out or after 35 days without use. Its record is kept, even after you sign out, until 35 days after its last use, and is deleted at the latest a day later.",
        "Saved responses to app requests (kept so that a request the app repeats after a lost connection is not applied twice): the response for 90 days; after that only a note that the request was handled, without its content, for as long as the account exists.",
        "Notifications in the app's notification inbox: as long as your account exists.",
        "Record of security changes to your account (such as a new password or a signed-out device), kept so that restoring the database from a backup does not undo them: 60 days, and its encrypted copies about 30 days longer.",
        "Receipts fetched from a tax portal: in the server's cache for 24 hours (the expense you save is kept like any other record).",
        "Backups: nightly database backups (encrypted) for 31 days; copies made just before an update for up to about a month (earlier ones for at most 15 days, but the newest one is kept until the nightly clean-up removes it, about 31 days after it was made); and weekly images of the whole server, which also contain the nightly backups, for 4 weeks; after that they are deleted.",
        "Off-site encrypted copy (Backblaze B2, Amsterdam): locked for 30 days, deleted within 34 days of upload.",
        "Crash reports: 90 days, under Firebase Crashlytics' retention rules.",
        "Server logs, which record IP addresses and sometimes a name you entered: until the server overwrites them under its log settings; they are not deleted with your account.",
        "The e-mails we send: their content for up to 30 days and the record of their delivery for 60 days, in our mail server's message history; they are not deleted with your account.",
        "Usage statistics: kept on our server; no shorter deletion period has been set, so they can be kept for years. They contain no account ID, so they are not deleted together with your account.",
      ],
    },
    {
      heading: "Deleting your account",
      body: [
        `You can delete your account from inside the app or on the web at <a href="${DELETE_ACCOUNT_URL}">${DELETE_ACCOUNT_URL}</a>. In the app you confirm with your account password or a code sent to your e-mail address; on the website you need both the code and your account password.`,
        "Deletion removes your account and every financial record attached to it, your household memberships, stored request responses and technical sign-in records from the database at once. It cannot be undone.",
        "Some traces outlast it, most of them for a limited time or in a form that no longer identifies you:",
      ],
      bullets: [
        "Data in backups made before the deletion, until those backups are deleted, normally within 60 days of the deletion (if a nightly backup fails, the clean-up waits for the next one that succeeds).",
        "Trips and shared loans you took part in stay with the other people in them, because the record is theirs too; your name and e-mail address are removed from their member lists and you appear as a deleted member. What you wrote in them (for example a trip's name and description, or a loan's note) stays, and so does your name where it was already copied into the other people's records, such as a trip settlement entry or a notification in their inbox.",
        "If you delete your account on the website, a security log entry of the deletion (your e-mail address, the IP address the request came from, the browser's user-agent and your former account ID) is kept for 90 days.",
        "Entries of blocked or failed sign-in attempts that were recorded without an account ID (e-mail address, IP address, user-agent) stay in the security log for 90 days, and counters of attempts tied to your e-mail address for at most 7 days.",
        "A note of the deletion with your former account ID, but no name or e-mail address, stays in the record of security changes for 60 days.",
        "Copies of e-mails we sent you, and server logs, as described under “How long we keep data”.",
        "Usage statistics and crash reports contain no account ID and are not deleted with it (see “How long we keep data”). Usage statistics do hold IP-derived data, which is described under “Third-party services”.",
        "Entries on this list that are kept after the deletion are also in the backups made during that time, until those backups are deleted.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Under the GDPR and Serbia’s Personal Data Protection Act you have the right to access your data, correct inaccurate data, have it erased, restrict processing, receive it in a portable form and object to processing.",
        `Send requests to <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>. You also have the right to complain to Serbia's Commissioner for Information of Public Importance and Personal Data Protection (poverenik.rs), or to the supervisory authority in your own country.`,
      ],
    },
    {
      heading: "Age",
      body: [
        `Troškomir is not directed at children. You must be at least ${MINIMUM_AGE} to create an account. If we learn we have collected data about someone younger, we delete it.`,
      ],
    },
    {
      heading: "Tracking and advertising",
      body: [
        "Troškomir shows no ads, uses no advertising SDKs, and does not combine your data with third-party data for advertising or measurement.",
        "Feature-usage statistics (see “Third-party services” above) are looked at in aggregate, solely to understand what's useful — never for advertising, and never to identify an individual user.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "We may update this policy for product, legal or security reasons. The effective date at the top always reflects the current version.",
      ],
    },
    {
      heading: "Contact",
      body: [
        `${DATA_CONTROLLER}, Serbia — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

const privacyPolicyRu: LegalDocument = {
  title: "Политика конфиденциальности",
  effective: "Действует с: 4 декабря 2026 г.",
  intro: [
    "Трошкомир — приложение для учёта личных финансов: расходов, доходов, займов, накоплений, бюджетов, поездок и напоминаний.",
    `Оператор данных — ${DATA_CONTROLLER_RU} (Сербия). По любым вопросам о конфиденциальности пишите на <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>.`,
  ],
  sections: [
    {
      heading: "Какие данные мы храним",
      bullets: [
        "Данные учётной записи: имя, адрес электронной почты, пароль в хешированном виде и данные сессии.",
        "Финансовые записи и другие данные, которые вы вводите в приложении, например расходы и доходы (в том числе регулярные), займы, накопления, бюджеты, карты, карты лояльности, валютные пулы, курсы валют, категории, теги, домохозяйства и записи о поездках.",
        "Данные отсканированных фискальных чеков: продавец, сумма, дата и позиции чека, а также остальное, что есть в чеке, например налоговый номер и адрес продавца, способ оплаты и ссылка на чек.",
        "Напоминания и настройки приложения.",
        "Уведомления в разделе «Входящие уведомления» приложения и push-токен вашего устройства, если вы включите push-уведомления.",
        "Имена и адреса электронной почты других людей, которые вы вводите, добавляя их в поездку или заём.",
        "При включённой защите данных: ваши ключи шифрования, которые хранятся только в зашифрованном виде, и ваш открытый ключ (см. «Защита данных»).",
        "Технические записи о входе: IP-адрес, user-agent, название и метаданные устройства и приблизительное местоположение (город и страна), определённое по IP-адресу.",
        "Журнал изменений безопасности учётной записи, например нового пароля или выхода устройства из аккаунта (см. «Сколько мы храним данные»).",
      ],
    },
    {
      heading: "Защита данных (сквозное шифрование)",
      body: [
        "В Трошкомире есть необязательная защита данных. Когда она включена, чувствительные текстовые поля — описания, заметки и детали чеков — шифруются на вашем устройстве алгоритмом AES-256-GCM до отправки на сервер. Они шифруются случайным ключом, который сервер хранит только в зашифрованном виде: на устройстве он шифруется ключом, выведенным из вашего пароля защиты данных с помощью Argon2id, а вторая копия — ключом, выведенным из вашего кода восстановления, чтобы вы могли разблокировать его и на другом устройстве. Пароль защиты данных, код восстановления, выведенные из них ключи и сам ключ в незашифрованном виде никогда не покидают устройство. Совместный доступ в рамках домохозяйства использует обмен ключами X25519/HKDF; его ключи тоже попадают на сервер только в зашифрованном виде, кроме вашего открытого ключа, который и предназначен быть открытым.",
        "Это значит, что сервер не может прочитать это содержимое. Это также значит, что никто, включая нас, не сможет его восстановить, если вы потеряете и пароль, и код восстановления, который показывается только один раз — при включении защиты данных.",
        "Суммы, даты, валюты, категории, теги, названия валютных пулов и привязка к учётной записи так не шифруются — они нужны серверу для расчётов. Не шифруются и поездки и совместные займы, включая имена их участников, потому что у других участников нет вашего ключа. Не шифруются и имя вашей учётной записи, названия ваших устройств и домохозяйств, а также заметка, которую можно добавить через «Записать платёж» у регулярного дохода или через «Изменить баланс» у дебетовой карты. Защита данных выключена по умолчанию; пока она выключена, сервер видит всё, что вы вводите. Её включение не шифрует то, что было сохранено раньше: описания, заметки и детали чеков, сохранённые до этого, остаются читаемыми для сервера, пока вы не измените этот текст.",
        "Исключение составляют и чеки, отсканированные по QR-коду, а начиная с версии приложения 1.4.47 — и чеки, подтверждённые на странице проверки налоговой службы. Чтобы получить чек с налогового портала, наш сервер должен его прочитать, поэтому он видит содержимое чека даже при включённой защите данных и хранит его во временном кэше 24 часа, чтобы повторное сканирование того же чека не обращалось к порталу ещё раз.",
        "Часть текста чеков тоже попадает на сервер в читаемом виде даже при включённой защите данных. Пока вы сканируете или фотографируете чек и проверяете его перед сохранением, а также когда синхронизируется чек, отсканированный без интернета, приложение отправляет на наш сервер название продавца и, в зависимости от версии приложения, номер чека или ссылку на чек, чтобы найти ваши прежние расходы у этого продавца и предупредить о дубликате (см. «Камера и фотографии»).",
        "Резервная копия, которую вы экспортируете из приложения, — обычный незашифрованный файл, даже при включённой защите данных. Любой, кто получит этот файл или копию, сохранённую приложением, через которое вы им поделились, сможет его прочитать.",
        "Приложение также хранит офлайн-копию ваших данных на самом телефоне, чтобы вы могли читать их без интернета. Эта копия зашифрована отдельным ключом устройства, а не паролем защиты данных — то есть остаётся читаемой, пока приложение заблокировано. Её записи удаляются при выходе из аккаунта и при удалении аккаунта; после удаления на сайте — при следующем подключении приложения к серверу. Если телефон делает резервную копию приложений в ваш аккаунт Google или Apple или на компьютер либо переносит их на новый телефон, в эту копию или перенос могут попасть также настройки приложения, ещё не отправленная статистика использования, то, что показывают его запланированные напоминания и виджеты (например, регулярный расход и его сумма или название карты лояльности), а в версии приложения 1.4.43 и эта офлайн-копия, содержимое которой остаётся зашифрованным ключом устройства, который вместе с ней на другой телефон не переносится.",
        "Начиная с версии приложения 1.4.48 выход из аккаунта больше не удаляет ключ защиты данных с телефона, в том числе выход, который следует за удалением учётной записи. Он остаётся в защищённом хранилище телефона, заблокированный и привязанный к аккаунту, из которого вы вышли, чтобы при повторном входе в тот же аккаунт в течение 30 дней защита данных продолжила работать, как только вы её разблокируете. Ключ удаляется, как только на телефоне выполняется вход в другой аккаунт, а иначе — по истечении этих 30 дней; эта проверка выполняется при запуске приложения, поэтому, если приложение не открывать, ключ остаётся до следующего запуска. Более ранние версии удаляют ключ при выходе.",
      ],
    },
    {
      heading: "Где хранятся данные",
      body: [
        "Сервер находится в Сербии, на частной инфраструктуре оператора, а не в коммерческом облаке. Трафик идёт по HTTPS. Резервные копии хранятся на оборудовании, которым оператор управляет сам; ночные резервные копии базы данных зашифрованы, а их зашифрованная копия хранится также за пределами нашей площадки, как описано ниже.",
        "Резервная копия за пределами нашей площадки. Кроме того, зашифрованная копия ночных резервных копий базы данных хранится у компании Backblaze (сервис B2 Cloud Storage, регион EU Central, Амстердам, Нидерланды). Загружаются только уже зашифрованные файлы; Backblaze не может их прочитать. Каждая копия защищена от удаления на 30 дней и удаляется не позднее чем через 34 дня после загрузки. Правовое основание этой передачи — соглашение Backblaze об обработке данных со стандартными договорными положениями.",
      ],
    },
    {
      heading: "Сторонние сервисы",
      body: [
        "Трошкомир не использует рекламные SDK и межприложенческое отслеживание. Он использует следующие сервисы, каждый для указанной цели:",
      ],
      bullets: [
        "Google Firebase Crashlytics — отчёты о сбоях для исправления ошибок. Включено по умолчанию; отключить можно в приложении: Настройки > Конфиденциальность данных > Отправлять отчёты о сбоях. Отчёт содержит ошибку и место в приложении, где она произошла, модель устройства, версии операционной системы и приложения и случайный идентификатор установки, созданный Firebase. Приложение не добавляет в него имя, адрес почты или идентификатор учётной записи. Начиная с версии приложения 1.4.47 отчёт указывает только тип ошибки; в версии 1.4.43 некоторые отчёты содержат и сам текст ошибки, в котором может оказаться часть данных, обрабатывавшихся приложением в этот момент. Отчёты отправляются в Google.",
        "Google Firebase Cloud Messaging — доставляет включённые вами уведомления. Google получает push-токен вашего устройства и для каждого уведомления его заголовок, текст и идентификатор записи, к которой оно относится, если такая есть. В тексте может быть сумма, продавец, категория, дата, начало описания расхода, название поездки или имя человека в займе, поездке или домохозяйстве; названия поездок, имена людей и названия категорий отправляются и при включённой защите данных. На iPhone уведомление также передаёт служба push-уведомлений Apple. Библиотека Firebase в приложении может зарегистрировать устройство в Google при запуске приложения, ещё до того, как вы включите уведомления; наш сервер получает push-токен только после того, как вы их включите.",
        "ipwho.is — при входе и при смене IP-адреса устройства, на котором выполнен вход, наш сервер отправляет этот IP-адрес сервису ipwho.is (и больше ничего: ни имени, ни адреса почты, ни идентификатора учётной записи), чтобы определить приблизительный город и страну. Результат сохраняется вместе с сессией этого устройства и показывается вам в приложении в списке устройств, на которых выполнен вход, чтобы вы могли заметить чужой вход.",
        `Государственные фискальные порталы (${FISCAL_PORTALS}) — при сканировании QR-кода чека наш сервер по вашему поручению получает содержимое чека с портала соответствующей налоговой службы. Он делает это и при сохранении расхода со ссылкой на чек, пока защита данных выключена; если сразу не получается, сервер сам повторяет попытки до 7 дней и сохраняет полученный чек вместе с расходом.`,
        "Проверка чека в налоговой службе (suf.purs.gov.rs) — если вы решите проверить отсканированный чек, приложение открывает официальную страницу проверки налоговой службы прямо на вашем устройстве, во встроенном в приложение браузере, и заполняет номер чека, счётчик чека, сумму и дату/время, уже считанные с вашего скана. Сама проверка идёт напрямую между вашим устройством и налоговой службой; наш сервер в ней не участвует. Когда страница подтверждает чек, приложение начиная с версии 1.4.47 отправляет на наш сервер ссылку на чек, которую вернула страница, а сервер затем получает чек с портала, как при сканировании QR-кода; версия 1.4.43 вместо этого сохраняет эту ссылку вместе с расходом (см. предыдущий пункт). Страница налоговой службы использует Google reCAPTCHA, поэтому Google тоже получает данные с вашего устройства (например, IP-адрес и сведения о браузере), пока страница открыта.",
        "EU VIES (ec.europa.eu) — если на греческом чеке нет названия продавца, мы запрашиваем налоговый номер (ΑΦΜ) в европейском сервисе VIES, чтобы получить официальное название компании.",
        "Курсы валют (kurs.resenje.org) — для пересчёта между валютами наш сервер запрашивает у этого сервиса курс валюты на определённую дату. Отправляются только валюта и дата, ничего о вас.",
        "Доставка электронной почты — коды подтверждения, приглашения и уведомления по почте отправляются с нашего собственного почтового сервера почтовому провайдеру получателя, который получает адрес и имя получателя и само письмо; в письме может быть сумма или итог, продавец, категория, описание расхода, название поездки, имя, которое вы дали человеку в займе, или имя другого человека в совместной поездке, займе или домохозяйстве.",
        "Хостинг сайта и DNS — этот сайт обслуживает GitHub Pages, который получает IP-адрес каждого посетителя, сведения о браузере (user-agent) и адрес запрошенной страницы. На DNS-запросы для доменных имён сайта и нашего сервера отвечает DNS-сервис Cloudflare.",
        "Hugging Face — источник опциональной локальной модели, которую вы выберете (в приложении, Настройки > Локальный ИИ), если включите обработку чеков на устройстве. Версия приложения 1.4.43 предлагает три текстовые модели; начиная с версии 1.4.47 есть и четвёртая — визуальная модель размером около 2,6 ГБ (только Android 11 или новее), которая сама читает фото чека прямо на устройстве. Hugging Face видит запрос на загрузку, включая ваш IP-адрес и выбранную модель. На устройстве хранится только одна модель одновременно; выбранная модель работает локально, а изображения чеков никуда не отправляются.",
        "Google ML Kit — библиотеки, которые на устройстве читают QR-коды, штрихкоды и текст на фотографиях чеков. Фото остаётся на устройстве, как и большая часть распознанного текста; исключение — название продавца и, в зависимости от версии приложения, номер чека или ссылка на него, которые приложение отправляет на наш сервер (см. «Камера и фотографии»). По данным Google, библиотеки отправляют в Google технические сведения о своей работе (модель устройства, версии операционной системы и приложения, показатели работы библиотеки).",
        "Статистика использования функций приложения (Aptabase) и посещений сайта (Umami) — оба сервиса работают на нашем собственном сервере. Статистика в приложении включена по умолчанию; отключить её можно в приложении: Настройки > Конфиденциальность данных > Отправлять анонимную статистику использования. Каждое событие в приложении содержит название использованной функции или экрана, версию и номер сборки приложения, операционную систему и её версию, язык и регион и случайный идентификатор сессии, который меняется после часа бездействия. Каждое посещение сайта фиксирует адрес страницы (включая всё, что в нём стоит после «?» или «#»), страницу, с которой вы пришли, заголовок страницы, размер экрана и язык. Ни один из сервисов не использует куки и не получает идентификатор вашей учётной записи, имя, адрес почты или идентификатор устройства. Однако оба сервера с каждым запросом получают ваш IP-адрес и user-agent: по ним они определяют приблизительное местоположение и идентификатор посетителя или сессии, а статистика сайта сохраняет город. Поскольку наши записи о входе тоже содержат IP-адреса и user-agent, технически мы могли бы связать статистику с конкретным человеком. Мы не проверяли, что эти инструменты не подключаются к другим компаниям, а их панели управления, когда мы их открываем, загружают содержимое с сервисов других компаний (например, значки доменов сайтов, которые появляются в статистике).",
        "Backblaze (сервис B2 Cloud Storage, регион EU Central, Амстердам, Нидерланды) — хранит зашифрованную копию ночных резервных копий базы данных за пределами нашей площадки (см. «Где хранятся данные»). Получает только уже зашифрованные файлы и не может их прочитать.",
      ],
    },
    {
      heading: "Камера и фотографии",
      body: [
        "Доступ к камере нужен для сканирования QR-кодов чеков и штрихкодов карт лояльности. Доступ к галерее — чтобы вы могли выбрать фотографию чека. Обработка изображения и распознавание текста происходят на устройстве; само изображение не загружается на сервер. Распознанный текст тоже не отправляется целиком, но приложение отправляет на сервер название продавца и, в зависимости от версии приложения, номер чека или ссылку на него, чтобы найти ваши прежние расходы у этого продавца (для подсказки категории и тегов) и проверить, не был ли чек уже сохранён. Оно делает это до сохранения, а для чека, отсканированного без интернета, — при его синхронизации. Это происходит и при включённой защите данных. Также отправляется ссылка на чек — считанная с его QR-кода или, начиная с версии приложения 1.4.47, полученная при проверке на странице налоговой службы, — чтобы наш сервер получил чек (см. «Сторонние сервисы»). Для чека в иностранной валюте отправляются также его валюта и дата, чтобы найти курс. Кроме этого, на сервер отправляется только сохранённый вами расход.",
      ],
    },
    {
      heading: "Сколько мы храним данные",
      bullets: [
        "Данные учётной записи и финансовые записи: пока вы не удалите запись или учётную запись.",
        "Журнал безопасности входов и изменений учётной записи (адрес почты, IP-адрес, user-agent): 90 дней.",
        "Устройства, на которых выполнен вход (название устройства, IP-адрес и приблизительное местоположение первого и последнего входа): пока сессия используется. Сессия завершается при выходе из аккаунта или после 35 дней без использования. Её запись хранится, в том числе после выхода, до 35 дней после последнего использования и удаляется не позднее чем через день после этого.",
        "Сохранённые ответы на запросы приложения (хранятся, чтобы запрос, повторённый приложением после обрыва связи, не был выполнен дважды): содержимое ответа — 90 дней; после этого только отметка о том, что запрос обработан, без содержимого, пока существует учётная запись.",
        "Уведомления в разделе «Входящие уведомления» приложения: пока существует учётная запись.",
        "Журнал изменений безопасности учётной записи (например, нового пароля или выхода устройства из аккаунта), который хранится, чтобы восстановление базы данных из резервной копии не отменило эти изменения: 60 дней, а его зашифрованные копии — примерно на 30 дней дольше.",
        "Чеки, полученные с налогового портала: в кэше сервера 24 часа (сохранённый вами расход хранится как любая другая запись).",
        "Резервные копии: ночные резервные копии базы данных (зашифрованные) хранятся 31 день; копии, сделанные непосредственно перед обновлением, — примерно до месяца (более ранние не более 15 дней, а самая новая хранится, пока её не удалит ночная очистка, примерно через 31 день после создания); еженедельные образы всего сервера, в которых есть и ночные копии, — 4 недели; после этого они удаляются.",
        "Зашифрованная копия за пределами площадки (Backblaze B2, Амстердам): защищена от удаления 30 дней, удаляется не позднее чем через 34 дня после загрузки.",
        "Отчёты о сбоях: 90 дней, согласно правилам хранения Firebase Crashlytics.",
        "Серверные журналы (логи), в которых записываются IP-адреса, а иногда и введённое вами имя: пока сервер не перезапишет их согласно своим настройкам; вместе с учётной записью они не удаляются.",
        "Отправленные нами письма: их содержание — до 30 дней, а запись об их доставке — 60 дней, в истории сообщений нашего почтового сервера; вместе с учётной записью они не удаляются.",
        "Статистика использования: хранится на нашем сервере; более короткий срок удаления не установлен, поэтому она может храниться годами. В ней нет идентификатора учётной записи, поэтому она не удаляется вместе с вашей учётной записью.",
      ],
    },
    {
      heading: "Удаление учётной записи",
      body: [
        `Учётную запись можно удалить из приложения или на сайте: <a href="${DELETE_ACCOUNT_URL}">${DELETE_ACCOUNT_URL}</a>. В приложении удаление подтверждается паролем учётной записи или кодом, отправленным на вашу почту; на сайте нужны и код, и пароль учётной записи.`,
        "Удаление сразу убирает из базы данных вашу учётную запись и все связанные с ней финансовые записи, членство в домохозяйствах, сохранённые ответы на запросы и технические записи о входе. Это необратимо.",
        "Некоторые следы остаются и после удаления, в основном на ограниченное время или в виде, который больше не указывает на вас:",
      ],
      bullets: [
        "Данные в резервных копиях, сделанных до удаления, — пока эти копии не будут удалены, как правило, в течение 60 дней после удаления (если ночное резервное копирование не удалось, очистка ждёт следующего успешного).",
        "Поездки и совместные займы, в которых вы участвовали, остаются у других участников, потому что это и их учёт; ваше имя и адрес почты удаляются из их списков участников, и вы отображаетесь как удалённый участник. То, что вы в них написали (например, название и описание поездки или заметка к займу), остаётся, как и ваше имя там, где оно уже было скопировано в записи других людей, например в запись о расчёте по поездке или в полученные ими уведомления.",
        "Если вы удаляете учётную запись на сайте, запись об удалении в журнале безопасности (ваш адрес почты, IP-адрес, с которого пришёл запрос, user-agent браузера и ваш прежний идентификатор учётной записи) хранится 90 дней.",
        "Записи о заблокированных или неудачных попытках входа, сделанные без идентификатора учётной записи (адрес почты, IP-адрес, user-agent), остаются в журнале безопасности 90 дней, а счётчики попыток, связанные с вашим адресом почты, — не более 7 дней.",
        "Отметка об удалении с вашим прежним идентификатором учётной записи, но без имени и адреса почты, остаётся в журнале изменений безопасности 60 дней.",
        "Копии отправленных вам писем и серверные журналы — как описано в разделе «Сколько мы храним данные».",
        "Статистика использования и отчёты о сбоях не содержат идентификатора учётной записи и вместе с ней не удаляются (см. «Сколько мы храним данные»). При этом статистика использования содержит данные, полученные из IP-адреса, — см. «Сторонние сервисы».",
        "Записи из этого списка, которые хранятся после удаления, есть и в резервных копиях, сделанных за это время, пока эти копии не будут удалены.",
      ],
    },
    {
      heading: "Ваши права",
      body: [
        "По GDPR и сербскому Закону о защите персональных данных вы вправе получить доступ к своим данным, исправить неточные, удалить их, ограничить обработку, получить данные в переносимом формате и возразить против обработки.",
        `Запросы отправляйте на <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>. Вы также вправе подать жалобу Уполномоченному Сербии по информации общественного значения и защите персональных данных (poverenik.rs) или надзорному органу в своей стране.`,
      ],
    },
    {
      heading: "Возраст",
      body: [
        `Трошкомир не предназначен для детей. Для создания учётной записи вам должно быть не менее ${MINIMUM_AGE} лет. Если мы узнаем, что собрали данные о более младшем человеке, мы их удалим.`,
      ],
    },
    {
      heading: "Отслеживание и реклама",
      body: [
        "Трошкомир не показывает рекламу, не использует рекламные SDK и не объединяет ваши данные со сторонними для рекламы или аналитики.",
        "Статистика использования функций (см. «Сторонние сервисы» выше) рассматривается в агрегированном виде и используется исключительно для того, чтобы понять, что полезно, — никогда для рекламы и никогда для идентификации отдельного пользователя.",
      ],
    },
    {
      heading: "Изменения политики",
      body: [
        "Мы можем обновлять эту политику по продуктовым, юридическим или связанным с безопасностью причинам. Дата вверху всегда отражает текущую версию.",
      ],
    },
    {
      heading: "Контакт",
      body: [
        `${DATA_CONTROLLER_RU}, Сербия — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

const termsSr: LegalDocument = {
  title: "Услови коришћења",
  effective: "Важи од: 16. август 2026.",
  intro: [
    "Трошкомир је намењен искључиво законитом праћењу личних финансија. Одговорни сте за тачност података које уносите и за одлуке које доносите на основу прорачуна, извештаја и извоза из апликације.",
  ],
  sections: [
    {
      heading: "Није финансијски ни правни савет",
      body: [
        "Трошкомир је алат за евиденцију. Планови отплате кредита, буџети, статистика и обрачуни конверзије валута су информативног карактера и не представљају финансијски, порески, рачуноводствени ни правни савет. За обавезујуће одлуке обратите се стручном лицу.",
      ],
    },
    {
      heading: "Ваш налог",
      body: [
        `Морате имати најмање ${MINIMUM_AGE} година. Одговорни сте за чување своје лозинке и, ако укључите заштиту података, свог кода за опоравак. Ако изгубите обоје, шифровани садржај се не може повратити — ни од стране аутора.`,
      ],
    },
    {
      heading: "Бесплатна апликација, добровољне донације",
      body: [
        "Трошкомир је бесплатан. Ако постоји могућност донације, она је добровољна и покрива трошкове одржавања. Донације се примају искључиво преко веб странице и не купују премијум приступ, власништво нити посебна права.",
      ],
    },
    {
      heading: "Доступност и измене",
      body: [
        "Функције се могу мењати ради унапређења апликације, безбедности или стабилности. Сервис се пружа „такав какав јесте“; непрекидна доступност и тачност у сваком тренутку не могу се гарантовати.",
      ],
    },
    {
      heading: "Ограничење одговорности",
      body: [
        "У мери у којој то закон дозвољава, аутор не одговара за индиректну или последичну штету, изгубљену добит нити за губитак података настао коришћењем апликације. Ово не искључује одговорност коју по закону није могуће искључити.",
      ],
    },
    {
      heading: "Меродавно право",
      body: [
        "На ове услове примењује се право Републике Србије. За спорове је надлежан стварно надлежни суд у Београду, без утицаја на права која потрошач има по принудним прописима своје земље пребивалишта.",
      ],
    },
    {
      heading: "Контакт",
      body: [
        `${DATA_CONTROLLER_SR}, Србија — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

const termsEn: LegalDocument = {
  title: "Terms of Use",
  effective: "Effective: 16 August 2026",
  intro: [
    "Troškomir is intended for lawful personal finance tracking only. You are responsible for the accuracy of the data you enter and for any decisions you make based on the app’s calculations, reports or exports.",
  ],
  sections: [
    {
      heading: "Not financial or legal advice",
      body: [
        "Troškomir is a record-keeping tool. Loan schedules, budgets, statistics and currency conversions are informational and are not financial, tax, accounting or legal advice. Consult a qualified professional before acting on them.",
      ],
    },
    {
      heading: "Your account",
      body: [
        `You must be at least ${MINIMUM_AGE}. You are responsible for keeping your password and, if you enable Data Protection, your recovery code. If you lose both, encrypted content cannot be recovered — not by us either.`,
      ],
    },
    {
      heading: "Free app, voluntary donations",
      body: [
        "Troškomir is free. Where donations are offered they are voluntary and help cover running costs. Donations are accepted through the website only, and do not buy premium access, ownership or special rights.",
      ],
    },
    {
      heading: "Availability and changes",
      body: [
        'Features may change to improve the app, its security or its stability. The service is provided "as is"; uninterrupted availability and moment-to-moment accuracy cannot be guaranteed.',
      ],
    },
    {
      heading: "Limitation of liability",
      body: [
        "To the extent permitted by law, the author is not liable for indirect or consequential loss, lost profits, or data loss arising from use of the app. Nothing here excludes liability that cannot lawfully be excluded.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the law of the Republic of Serbia, with the competent court in Belgrade having jurisdiction. This does not affect mandatory consumer rights you have under the law of your country of residence.",
      ],
    },
    {
      heading: "Contact",
      body: [
        `${DATA_CONTROLLER}, Serbia — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

const termsRu: LegalDocument = {
  title: "Условия использования",
  effective: "Действует с: 16 августа 2026 г.",
  intro: [
    "Трошкомир предназначен только для законного учёта личных финансов. Вы отвечаете за точность вводимых данных и за решения, принятые на основе расчётов, отчётов и выгрузок приложения.",
  ],
  sections: [
    {
      heading: "Не финансовая и не юридическая консультация",
      body: [
        "Трошкомир — инструмент учёта. Графики погашения кредитов, бюджеты, статистика и конвертация валют носят информационный характер и не являются финансовой, налоговой, бухгалтерской или юридической консультацией. Перед принятием решений обратитесь к специалисту.",
      ],
    },
    {
      heading: "Ваша учётная запись",
      body: [
        `Вам должно быть не менее ${MINIMUM_AGE} лет. Вы отвечаете за сохранность пароля и, если включена защита данных, кода восстановления. Если потеряете и то и другое, зашифрованное содержимое восстановить невозможно — в том числе нам.`,
      ],
    },
    {
      heading: "Бесплатное приложение, добровольные пожертвования",
      body: [
        "Трошкомир бесплатен. Если предлагается пожертвование, оно добровольное и покрывает расходы на поддержку. Пожертвования принимаются только через сайт и не дают премиум-доступа, прав собственности или особых прав.",
      ],
    },
    {
      heading: "Доступность и изменения",
      body: [
        "Функции могут меняться ради улучшения приложения, безопасности или стабильности. Сервис предоставляется «как есть»; непрерывная доступность и точность в каждый момент не гарантируются.",
      ],
    },
    {
      heading: "Ограничение ответственности",
      body: [
        "В пределах, допускаемых законом, автор не несёт ответственности за косвенные убытки, упущенную выгоду или потерю данных вследствие использования приложения. Это не исключает ответственность, которую нельзя исключить по закону.",
      ],
    },
    {
      heading: "Применимое право",
      body: [
        "К настоящим условиям применяется право Республики Сербия; споры рассматривает компетентный суд в Белграде. Это не затрагивает императивные права потребителя по праву страны вашего проживания.",
      ],
    },
    {
      heading: "Контакт",
      body: [
        `${DATA_CONTROLLER_RU}, Сербия — <a href="mailto:${PRIVACY_CONTACT_EMAIL}">${PRIVACY_CONTACT_EMAIL}</a>`,
      ],
    },
  ],
};

export const privacyPolicy: Record<Lang, LegalDocument> = {
  sr: privacyPolicySr,
  "sr-Latn": toLatinDocument(privacyPolicySr),
  en: privacyPolicyEn,
  ru: privacyPolicyRu,
};

export const termsOfUse: Record<Lang, LegalDocument> = {
  sr: termsSr,
  "sr-Latn": toLatinDocument(termsSr),
  en: termsEn,
  ru: termsRu,
};
