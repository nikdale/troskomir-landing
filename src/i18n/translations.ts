// Matches the exact wording of the mobile app's own language picker
// (AppLanguage.nativeName in language_provider.dart) — always the
// endonym, regardless of the current page's language.
export const languages = {
  sr: "Српски (ћирилица)",
  "sr-Latn": "Srpski (latinica)",
  en: "English",
  ru: "Русский",
} as const;

export const defaultLang = "sr";

export type Lang = keyof typeof languages;

export const translations = {
  sr: {
    "site.title": "Трошкомир",
    "site.description":
      "Трошкомир: праћење трошкова, картица, рата, штедње и подсетника, све на једном месту.",

    // Per-page <title>/<meta description>. Every page used to share
    // site.title, and ~24 identical titles is the usual reason a crawler
    // folds a multi-language site down to one indexed page — which here
    // would take the privacy-policy URL Play re-checks with it.
    "page.home.title": "Трошкомир — праћење трошкова, рата и штедње",
    "page.home.description":
      "Трошкомир прати трошкове, картице, рате, штедњу, буџете и подсетнике на једном месту. Ради и без интернета, а синхронизује се кад се веза врати.",
    "page.about.title": "О аутору — Трошкомир",
    "page.about.description":
      "Ко пише Трошкомир и зашто ради на кућном серверу, а не у комерцијалном облаку. Основне функције зато остају бесплатне.",
    "page.privacy.title": "Политика приватности — Трошкомир",
    "page.privacy.description":
      "Које податке Трошкомир чува, где се чувају и како да укључите end-to-end шифровање. Обавезујућа верзија политике приватности, у целости.",
    "page.terms.title": "Услови коришћења — Трошкомир",
    "page.terms.description":
      "Услови под којима користите Трошкомир: ваша права, моје обавезе и границе одговорности за апликацију која ради на кућном серверу.",
    "page.deleteAccount.title": "Брисање налога — Трошкомир",
    "page.deleteAccount.description":
      "Затражите трајно брисање Трошкомир налога и података уз њега. Потврђујете шестоцифреним кодом који стиже на вашу имејл адресу и лозинком налога.",
    "page.open.title": "Отварање апликације — Трошкомир",
    "page.open.description":
      "Веза из имејла која отвара Трошкомир на вашем уређају. Ако се апликација не отвори сама, дугме на страници то ради уместо вас.",
    "page.notFound.title": "Страница није пронађена — Трошкомир",
    "page.notFound.description":
      "Тражена страница не постоји на сајту Трошкомира. Вратите се на почетну страницу или изаберите језик у заглављу.",

    "nav.features": "Функције",
    "nav.openMenu": "Отвори мени",
    "a11y.skipToContent": "Пређи на садржај",
    "nav.language": "Изабери језик",
    "nav.privacy": "Приватност",
    "nav.about": "О аутору",
    "nav.contact": "Контакт",
    "nav.deleteAccount": "Брисање налога",
    "open.title": "Отварање Трошкомира",
    "open.body": "Ако се апликација не отвори сама, додирните дугме испод.",
    "open.button": "Отвори апликацију",
    "open.fallback": "Немате апликацију? Преузмите је са Google Play-а или App Store-а и покушајте поново.",
    "notFound.heading": "Страница није пронађена",
    "notFound.body": "Адреса коју сте отворили не постоји или је премештена.",
    "notFound.home": "Назад на почетну страницу",

    "hero.badge": "Доступно на Google Play и App Store-у",
    "hero.subtitle":
      "Трошкомир вам показује тачно где иде ваш новац: трошкови, картице, рате, штедња и подсетници, све прегледно, на једном месту.",
    "cta.playStore": "Преузми са Google Play-а",
    "cta.appStore": "Преузми са App Store-а",
    "cta.playStoreSoon": "Google Play, ускоро",
    "cta.appStoreSoon": "App Store, ускоро",
    "cta.storesComingSoon": "Ускоро на Google Play и App Store",
    "cta.comingSoonHint":
      "Линк за App Store ће се појавити чим Apple одобри апликацију.",

    "howItWorks.heading": "Два начина да унесете рачун",
    "howItWorks.subheading":
      "Исти скенер, различита количина корака — бирате шта вам треба у датом тренутку.",
    "howItWorks.widget.label": "Са виџета",
    "howItWorks.widget.step1": "Додирнете виџет на почетном екрану",
    "howItWorks.widget.step2": "Усмерите камеру на QR код рачуна",
    "howItWorks.widget.step3":
      "Трошак се одмах сачува — износ, датум, продавница, начин плаћања. Без екрана за преглед.",
    "howItWorks.app.label": "Из апликације",
    "howItWorks.app.step1": "Отворите Трошкомир и додирнете дугме +",
    "howItWorks.app.step2": "Скенирате QR код рачуна",
    "howItWorks.app.step3": "Прегледате учитане податке",
    "howItWorks.app.step4":
      "Изаберете категорију, картицу или ознаке, па сачувате",

    "scope.heading": "Није само бележење трошкова",
    "scope.subheading":
      "Један унесен рачун покреће цео ваш финансијски систем.",
    "scope.chain.expenses": "Трошак",
    "scope.chain.incomes": "Приход",
    "scope.chain.budgets": "Буџет",
    "scope.chain.cards": "Картица",
    "scope.chain.installments": "Рата",
    "scope.chain.pools": "Валутни базен",
    "scope.chain.savings": "Штедња",
    "scope.chain.loans": "Зајам",
    "scope.chain.trips": "Путовање",
    "scope.chain.household": "Домаћинство",

    "features.heading": "Шта Трошкомир уме",
    "features.subheading":
      "Кратак преглед свих функција, да знате шта добијате.",
    "features.joke": "свашта Трошко умије, у све се разумије..",

    "cat.works": "Како ради",
    "feat.offline.title": "Ради без интернета",
    "feat.offline.body":
      "И без интернета можете да додате трошкове, приходе, уплате по зајмовима, штедњу, буџете, валутне базене и лојалти картице; за измену или брисање већине записа потребна је веза. Оно што додате чува се на телефону и само се синхронизује кад се веза врати, било да је пао ваш интернет или мој кућни сервер. Дељено домаћинство и групна путовања су до тада само за преглед, јер измена мора да стигне и до друге стране.",
    "feat.devices.title": "Исти налог на више уређаја",
    "feat.devices.body":
      "Пријавите се истим налогом на телефону и таблету. Измене се усклађују кад оба уређаја буду на мрежи. Ако се иста ставка измени на два места док сте офлајн, измена која последња стигне до сервера замењује другу без упозорења, па после проверите ту ставку. У подешавањима видите све активне сесије и можете било коју опозвати.",
    "feat.backup.title": "Резервне копије и извоз",
    "feat.backup.body":
      "Извезите пуну JSON копију коју касније вратите, спајањем или заменом постојећих података, или TXT извештај и CSV за Excel. Извезена датотека није шифрована, ни када је заштита података укључена, па је чувајте на сигурном месту.",
    "feat.statements.title": "Увоз банковног извода",
    "feat.statements.body":
      "Учитајте PDF извод и Трошкомир упише трошкове и приходе одједном, уз проверу да се салдо слаже. Тренутно: Banca Intesa, OTP банка Србија и Yettel банка. Дупликати се препознају, па исто не уносите двапут.",
    "feat.widgets.title": "Виџет на почетном екрану",
    "feat.widgets.body":
      "На почетни екран ставите виџет са бројем скенираних рачуна овог месеца и онима који чекају преглед, или лојалти картице за брз приступ на каси. Додир на виџет отвара камеру директно, без отварања апликације на почетном екрану — QR очитате, а трошак (износ, датум, продавница, начин плаћања) се одмах сачува, без екрана за уређивање. Видите само кратку потврду и враћате се на оно што сте радили. Категорију или белешку додате касније, отварањем тог трошка.",
    "feat.flags.title": "Управљање функцијама",
    "feat.flags.body":
      "Путовања, зајмови, штедња, буџети, рачуни, лојалти картице, валутни базени и увоз извода могу да се искључе. Искључен модул нестаје из менија и престаје да шаље подсетнике. Подаци се не бришу, вратите га кад год пожелите. Трошкови, приходи и статистика увек остају укључени.",

    "cat.tracking": "Праћење трошкова",
    "cat.cards": "Картице и рате",
    "cat.reminders": "Подсетници и обавештења",
    "cat.savings": "Штедња и лојалти",

    "feat.scan.title": "Скенирање фискалног рачуна",
    "feat.scan.body":
      "Скенирајте QR код са фискалног рачуна камером телефона. Тренутно подржано: 🇷🇸 Србија (suf.purs.gov.rs), 🇧🇦 Република Српска (suf.poreskaupravars.org), 🇲🇪 Црна Гора (mapr.tax.gov.me) и 🇬🇷 Грчка (mydatapi.aade.gr). Апликација шаље линк рачуна серверу Трошкомира, који преузима податке са званичне пореске странице, а продавница, износ и артикли се сами упишу. Грчки називи се, где је могуће, преводе или транслитерују. Ускоро и Македонија. Ако рачун скенирате изнутра апликације (дугме + у Трошковима), пре чувања добијате екран за преглед где бирате категорију, картицу, валутни базен и ознаке; скен покренут са виџета тај корак намерно прескаче ради брзине.",
    "feat.localAi.title": "Локална AI обрада рачуна",
    "feat.localAi.body":
      "Снимите или изаберите слику рачуна. Српски фискални рачуни имају законом прописан, фиксан распоред, па апликација чита продавца, износ и време директно са одштампаних ознака — поуздано, чак и када се на истом рачуну мешају ћирилица и латиница. Апликација чак исправља и сопствене грешке: контролни број рачуна је одштампан двапут, па нејасна цифра у једном делу бива исправљена на основу другог. Опциони локални модел, који бирате у Подешавањима, ради у потпуности на вашем уређају. Верзија апликације 1.4.43 нуди три текстуална модела (око 135 MB, 547 MB и 1,6 GB) који се укључују само тамо где фиксна правила не могу: за предлагање ознаке (тага) и, код два већа модела, за превођење назива грчких продаваца. Од верзије 1.4.47 постоји и четврти, визуелни модел (око 2,6 GB, Android 11 или новији), који сам чита фотографију рачуна, такође на телефону. Сваки податак прегледате пре чувања.",

    "feat.expenses.title": "Једнократни и редовни трошкови",
    "feat.expenses.body":
      "Обичну куповину унесете за секунд. За трошкове који се понављају (кирију, претплате), изаберете једном да ли Трошкомир сам уписује трошак на дан доспећа, или само вас подсети да га потврдите.",

    "feat.tips.title": "Бакшиш, посебно праћен",
    "feat.tips.body":
      "Додајте бакшиш на рачун — укупан износ и даље одговара ономе што је картица стварно наплатила, али увек можете видети колико је био рачун, а колико бакшиш. Дали сте бакшиш у кешу без рачуна? Унесите га под посебну категорију Бакшиш. У сваком случају, урачунава се у то колико сте бакшиша дали овог месеца.",

    "feat.pools.title": "Валутни базени за путовања",
    "feat.pools.body":
      "Купите девизе унапред (рецимо 700 евра за пут у Немачку) и Трошкомир закључа курс по коме сте их купили. Сваки трошак на путу се одбија по том закључаном курсу, а не по дневном, тако тачно знате колико вам је остало.",

    "feat.budgets.title": "Месечни буџети по категоријама",
    "feat.budgets.body":
      "Поставите месечни лимит за сваку категорију трошкова и добијете упозорење када га премашите, да знате где стварно прекорачујете.",

    "feat.debit.title": "Дебитне картице",
    "feat.debit.body":
      "Обична дебитна картица: сваки трошак се одмах рачуна у ваш буџет, исто као готовина.",

    "feat.credit.title": "Кредитне картице",
    "feat.credit.body":
      "Трошак се бележи одмах, али се не рачуна у буџет док не измирите рачун картице, тако видите шта дугујете, а буџет остаје тачан.",

    "feat.installments.title": "Куповина на рате",
    "feat.installments.body":
      "Рате се прате као засебан кредит, важи и за дебитне и за кредитне картице. Трошкомир зна колико рата је остало и, ако желите, сам уписује сваку доспелу рату.",

    "feat.household.title": "Дељено домаћинство",
    "feat.household.body":
      "Картице, трошкови, буџети, рате, штедња и валутни базени могу бити дељени са домаћинством, запис по запис, уз укључену заштиту података. Сваки члан види оно што је подељено; остало остаје само ваше.",

    "feat.warranty.title": "Гаранција на рачуну",
    "feat.warranty.body":
      "При чувању рачуна изаберете трајање гаранције: 12, 24 (подразумевано) или 36 месеци. Месец дана пре истека, Трошкомир вас сам подсети да гаранција ускоро истиче.",

    "feat.notifications.title": "Дневни и недељни преглед",
    "feat.notifications.body":
      "Сваког јутра у 8 добијате преглед свега што је аутоматски уписано тог дана: редовни трошкови, приходи и рате. Сваког понедељка стиже и недељни преглед укупне потрошње за протеклу недељу.",

    "feat.reminders.title": "Подсетници на дан доспећа",
    "feat.reminders.body":
      "Ако не желите аутоматски упис, Трошкомир вам пошаље подсетник тачно на дан када редован трошак доспева, унапред заказан за наредних неколико доспећа.",

    "feat.savings.title": "Циљеви штедње",
    "feat.savings.body":
      "Пратите уплате и подизања за сваки циљ штедње или инвестицију посебно, одвојено од свакодневних трошкова.",

    "feat.loyalty.title": "Лојалти и поклон картице",
    "feat.loyalty.body":
      "Све лојалти и поклон картице на једном месту, са стањем и историјом коришћења.",

    "cat.loans": "Зајмови и путовања",
    "cat.overview": "Приходи и финансијски преглед",

    "feat.loans.title": "Зајмови и дугови",
    "feat.loans.body":
      "Евидентирајте новац позајмљен пријатељу или кредит у банци. Додајте другу страну по имену, а ако је позовете по имејлу и она се региструје у Трошкомиру и прихвати позив, зајам постаје видљив на оба налога.",

    "feat.trips.title": "Групна путовања",
    "feat.trips.body":
      "Направите путовање, додајте чланове и бележите заједничке трошкове. Трошкомир израчуна ко дугује коме и колико. Кад неко поврати свој удео, повраћај се аутоматски уписује у дневник трошкова.",

    "feat.incomes.title": "Плата и приходи",
    "feat.incomes.body":
      "Подесите своју плату (износ и дан исплате) и Трошкомир је сваког месеца сам уписује. Поред плате, пратите и остале приходе: хонораре, приходе од закупа, бонусе и шта год вам падне на памет.",

    "feat.statistics.title": "Месечна статистика",
    "feat.statistics.body":
      "Прегледајте финансије за сваки месец: трошкови по категоријама, приходи по врстама, активност на зајмовима и штедња. Брз и прегледан поглед на месец иза вас.",

    "feat.insights.title": "Обрасци и трендови потрошње",
    "feat.insights.body":
      "Више од месечног прегледа: пратите како се свака категорија и ознака мењају кроз више месеци, којим данима трошите највише, календарски приказ дневне потрошње, најчешће продавце и колико од ваше потрошње је стално, а колико повремено.",

    "feat.netposition.title": "Нето позиција",
    "feat.netposition.body":
      "Трошкомир у сваком тренутку покаже где стоји ваш новац: штедња, девизни базени и новац који вам дугују, умањено за дуг по картицама и зајмове које ви дугујете. Финансијски биланс без рачунања.",

    "feat.tags.title": "Ознаке (тагови)",
    "feat.tags.body":
      "Додајте произвољне ознаке на трошкове, приходе и зајмове да бисте их лако претражили и груписали. На пример: „посао“, „породица“, „летовање 2025“.",

    "privacy.title": "Приватност",
    "privacy.body":
      "Трошкомир је систем заснован на серверу — све што унесете чува се на серверу који сам лично покрећем код куће, а не само на телефону. Подразумевано, ти подаци се чувају у читљивом облику, што је сасвим у реду за већину корисника. Ако желите јачу заштиту, укључите шифровање с краја на крај у подешавањима апликације — тада ни ја не могу да прочитам описе трошкова и белешке које сачувате од тада. Постоје изузеци, које политика приватности наводи; рачуне скениране преко QR кода, на пример, сервер преузима и чита, и чува их у кешу 24 сата. Шифровање је опционо и подразумевано искључено. Искрено: не читам ваше податке и не занима ме шта купујете ни од кога... мада ценовник кирија у Београду не би ни мало зашкодио. Не продајем их и не дајем их никоме за оглашавање; услуге без којих апликација не ради (извештаји о падовима, push обавештења, приближна локација пријаве, рачуни са пореских портала, курсеви валута, слање е-поште, хостинг сајта, препознавање текста на телефону, преузимање опционог локалног модела) добијају само свој део, а политика приватности их описује.",
    "privacy.localAi.title": "Рачуни и локални AI",
    "privacy.localAi.body":
      "Обрада слике рачуна остаје на вашем телефону: ML Kit издваја текст, а изабрани опциони локални модел на телефону предлаже продавницу, износ, датум, валуту, начин плаћања, категорију и ознаке. Верзија апликације 1.4.43 нуди три текстуална модела; од верзије 1.4.47 постоји и визуелни модел који сам чита фотографију. Датотека модела долази са Hugging Face-а, а на уређају се чува само један модел одједном; рачун и OCR текст никада се не шаљу cloud AI сервису. Фотографија никада не напушта телефон, али апликација шаље серверу Трошкомира назив продавца и, зависно од верзије апликације, број или линк рачуна, пре чувања или, за рачун скениран без интернета, када се синхронизује, да би предложила ознаке на основу ваших ранијих трошкова и препознала дупликате. Осим QR кода скенираног из виџета на почетном екрану или без интернета, који се чува без екрана за преглед, трошак се чува тек када га прегледате и сачувате.",

    "privacy.whoSees.title": "Ко може да види моје податке?",
    "privacy.whoSees.body":
      "Подразумевано, технички да — сервер чува оно што унесете у читљивом облику, а износи и датуми су му увек потребни да би израчунао буџете и укупне суме. У пракси их не читам и не анализирам. Ако желите техничку, а не само обећану гаранцију, укључите шифровање с краја на крај у подешавањима: тада описи, белешке и детаљи рачуна које сачувате од тада постају нечитљиви за сервер — па ни за мене. Изузеци, које све наводи политика приватности, обухватају рачуне скениране преко QR кода, које сервер преузима и чита, назив продавца и број или линк рачуна које апликација шаље док скенирате рачун, и све у групним путовањима. Које спољне услуге добијају део ваших података, и који део, описано је у политици приватности.",
    "privacy.notDoes.title": "Шта Трошкомир не ради",
    "privacy.notDoes.item1":
      "Не приказује огласе нити користи рекламне SDK-ове.",
    "privacy.notDoes.item2": "Не продаје ваше финансијске податке никоме.",
    "privacy.notDoes.item3":
      "Не шаље слике рачуна нити OCR текст cloud AI сервису.",
    "privacy.notDoes.item4":
      "Не дели ваше податке ван услуга без којих не може да ради. Политика приватности их описује, као и шта која од њих добија.",

    "about.heading": "О аутору",
    "about.name": "Никола Дашић",
    "about.bio":
      "Помаже Бог, ја сам Никола Дашић, отац, {age}-годишњи програмер, радио аматер, тип са превише хобија, нередовни испијач креатина, заљубљеник у Пролом воду, узгајивач кокошака, поносни власник Дачије, редовни купац у ИКЕИ, поборник GNU/Linux-а, електротехничар електронике, православни хришћанин, посвећеник теретани који је 17. августа 2026. први пут истрчао круг око Аде Циганлије, поштовалац говеђе пршуте, обожавалац Yandex-а, бициклистички бади, и неко ко је годинама пратио своје трошкове у проклетом Excel-у... док нисам одлучио да направим нешто боље. Трошкомир ради на мом кућном сервер-лабу, не у неком великом облаку, зато основне функције остају бесплатне. Ако имате питања или предлоге, јавите се.",
    "about.linkedin": "Повежимо се на LinkedIn-у",

    "hosting.heading": "Где апликација ради",
    "hosting.body":
      "Трошкомир ради на мом кућном серверу (home lab), а не у некој великој комерцијалној cloud услузи. То смањује трошкове и омогућава ми да апликацију понудим бесплатно, али значи и да је доступност сервиса онолико поуздана колико и мој кућни интернет и струја. Ако сервер падне, апликација и даље ради на вашем телефону: оно што додате чува се локално и синхронизује се кад се веза врати. Исти налог можете користити на више уређаја.",
    "hosting.caption1":
      "Брвнара у дворишту, ту живи цео home lab (и моја радио опрема).",
    "hosting.caption2": "Сервери, док сам их тек монтирао.",

    "footer.contact": "Питања? Идеје? Сарме?",
    "footer.contactBody":
      "Придружите се Telegram групи: питајте шта год желите, предложите нову функцију, пријавите грешку или само ћаскајте са другим корисницима. Или зовите на домаће сарме.",
    "footer.rights": "Сва права задржана.",
    "nav.privacyPolicy": "Политика приватности",
    "nav.terms": "Услови коришћења",
    "footer.email": "Е-пошта",
    "footer.legal": "Правни документи",
    "privacy.readFullPolicy": "Прочитајте целу политику приватности",
    "privacy.marketingNote": "Текст изнад је сажетак. Обавезујућа верзија је политика приватности.",

    "deleteAccount.title": "Брисање налога",
    "deleteAccount.intro":
      "Овде можете затражити трајно брисање свог Трошкомир налога и података везаних за њега. Унесите имејл адресу коју користите за пријаву, послаћемо вам шестоцифрени код за потврду. Брисање затим потврђујете тим кодом и лозинком налога.",
    "deleteAccount.emailLabel": "Имејл адреса",
    "deleteAccount.emailPlaceholder": "vasa@adresa.com",
    "deleteAccount.sendCodeButton": "Пошаљи код за потврду",
    "deleteAccount.sending": "Слање...",
    "deleteAccount.codeSentIntro": "Ако за ову адресу постоји налог, шестоцифрени код стиже на:",
    "deleteAccount.codeSentHint":
      "Код се не шаље ако адреса нема налог или ако је за њу достигнуто ограничење броја кодова. Ако ништа не стигне за неколико минута, проверите фасциклу за нежељену пошту (спам) или покушајте поново касније.",
    "deleteAccount.codeLabel": "Код за потврду",
    "deleteAccount.passwordLabel": "Лозинка налога",
    "deleteAccount.warning":
      "Пажња: ова радња је трајна и не може се опозвати. Ваши подаци (трошкови, картице, штедња, рачуни и остало) биће неповратно обрисани, осим онога што политика приватности наводи под „Брисање налога“. Подаци у нашим резервним копијама нестају са тим копијама, по правилу у року од 60 дана.",
    "deleteAccount.confirmButton": "Трајно обриши налог",
    "deleteAccount.deleting": "Брисање...",
    "deleteAccount.confirmPrompt":
      "Да ли сте потпуно сигурни? Ова радња се не може опозвати.",
    "deleteAccount.backButton": "Промени имејл адресу",
    "deleteAccount.successTitle": "Налог је обрисан",
    "deleteAccount.successBody":
      "Ваш налог и подаци су обрисани, осим онога што наводи политика приватности. Подаци у нашим резервним копијама нестају са тим копијама, по правилу у року од 60 дана. Хвала што сте користили Трошкомир.",
    "deleteAccount.errorGeneric":
      "Дошло је до грешке. Покушајте поново за неколико тренутака.",
    "deleteAccount.errorRateLimited":
      "Превише покушаја. Покушајте поново касније.",
    "deleteAccount.errorRateLimitedWait":
      "Превише покушаја. Покушајте поново за {wait}.",
    "deleteAccount.waitSeconds": "секунду|секунде|секунди",
    "deleteAccount.waitMinutes": "минут|минута|минута",
    "deleteAccount.waitHours": "сат|сата|сати",
    "deleteAccount.errorInvalidCodeOrPassword":
      "Код или лозинка нису тачни, или је код истекао. Проверите обоје или затражите нови код.",
  },
  "sr-Latn": {
    "site.title": "Troskomir",
    "site.description":
      "Troskomir: praćenje troškova, kartica, rata, štednje i podsetnika, sve na jednom mestu.",

    // Per-page <title>/<meta description>. Every page used to share
    // site.title, and ~24 identical titles is the usual reason a crawler
    // folds a multi-language site down to one indexed page — which here
    // would take the privacy-policy URL Play re-checks with it.
    "page.home.title": "Troskomir — praćenje troškova, rata i štednje",
    "page.home.description":
      "Troskomir prati troškove, kartice, rate, štednju, budžete i podsetnike na jednom mestu. Radi i bez interneta, a sinhronizuje se kad se veza vrati.",
    "page.about.title": "O autoru — Troskomir",
    "page.about.description":
      "Ko piše Troskomir i zašto radi na kućnom serveru, a ne u komercijalnom oblaku. Osnovne funkcije zato ostaju besplatne.",
    "page.privacy.title": "Politika privatnosti — Troskomir",
    "page.privacy.description":
      "Koje podatke Troskomir čuva, gde se čuvaju i kako da uključite end-to-end šifrovanje. Obavezujuća verzija politike privatnosti, u celosti.",
    "page.terms.title": "Uslovi korišćenja — Troskomir",
    "page.terms.description":
      "Uslovi pod kojima koristite Troskomir: vaša prava, moje obaveze i granice odgovornosti za aplikaciju koja radi na kućnom serveru.",
    "page.deleteAccount.title": "Brisanje naloga — Troskomir",
    "page.deleteAccount.description":
      "Zatražite trajno brisanje Troskomir naloga i podataka uz njega. Potvrđujete šestocifrenim kodom koji stiže na vašu imejl adresu i lozinkom naloga.",
    "page.open.title": "Otvaranje aplikacije — Troskomir",
    "page.open.description":
      "Veza iz imejla koja otvara Troskomir na vašem uređaju. Ako se aplikacija ne otvori sama, dugme na stranici to radi umesto vas.",
    "page.notFound.title": "Stranica nije pronađena — Troskomir",
    "page.notFound.description":
      "Tražena stranica ne postoji na sajtu Troskomira. Vratite se na početnu stranicu ili izaberite jezik u zaglavlju.",

    "nav.features": "Funkcije",
    "nav.openMenu": "Otvori meni",
    "a11y.skipToContent": "Pređi na sadržaj",
    "nav.language": "Izaberi jezik",
    "nav.privacy": "Privatnost",
    "nav.about": "O autoru",
    "nav.contact": "Kontakt",
    "nav.deleteAccount": "Brisanje naloga",
    "open.title": "Otvaranje Troskomira",
    "open.body": "Ako se aplikacija ne otvori sama, dodirnite dugme ispod.",
    "open.button": "Otvori aplikaciju",
    "open.fallback": "Nemate aplikaciju? Preuzmite je sa Google Play-a ili App Store-a i pokušajte ponovo.",
    "notFound.heading": "Stranica nije pronađena",
    "notFound.body": "Adresa koju ste otvorili ne postoji ili je premeštena.",
    "notFound.home": "Nazad na početnu stranicu",

    "hero.badge": "Dostupno na Google Play i App Store-u",
    "hero.subtitle":
      "Troskomir vam pokazuje tačno gde ide vaš novac: troškovi, kartice, rate, štednja i podsetnici, sve pregledno, na jednom mestu.",
    "cta.playStore": "Preuzmi sa Google Play-a",
    "cta.appStore": "Preuzmi sa App Store-a",
    "cta.playStoreSoon": "Google Play, uskoro",
    "cta.appStoreSoon": "App Store, uskoro",
    "cta.storesComingSoon": "Uskoro na Google Play i App Store",
    "cta.comingSoonHint":
      "Link za App Store će se pojaviti čim Apple odobri aplikaciju.",

    "howItWorks.heading": "Dva načina da unesete račun",
    "howItWorks.subheading":
      "Isti skener, različita količina koraka — birate šta vam treba u datom trenutku.",
    "howItWorks.widget.label": "Sa vidžeta",
    "howItWorks.widget.step1": "Dodirnete vidžet na početnom ekranu",
    "howItWorks.widget.step2": "Usmerite kameru na QR kod računa",
    "howItWorks.widget.step3":
      "Trošak se odmah sačuva — iznos, datum, prodavnica, način plaćanja. Bez ekrana za pregled.",
    "howItWorks.app.label": "Iz aplikacije",
    "howItWorks.app.step1": "Otvorite Troskomir i dodirnete dugme +",
    "howItWorks.app.step2": "Skenirate QR kod računa",
    "howItWorks.app.step3": "Pregledate učitane podatke",
    "howItWorks.app.step4":
      "Izaberete kategoriju, karticu ili oznake, pa sačuvate",

    "scope.heading": "Nije samo beleženje troškova",
    "scope.subheading":
      "Jedan unesen račun pokreće ceo vaš finansijski sistem.",
    "scope.chain.expenses": "Trošak",
    "scope.chain.incomes": "Prihod",
    "scope.chain.budgets": "Budžet",
    "scope.chain.cards": "Kartica",
    "scope.chain.installments": "Rata",
    "scope.chain.pools": "Valutni bazen",
    "scope.chain.savings": "Štednja",
    "scope.chain.loans": "Zajam",
    "scope.chain.trips": "Putovanje",
    "scope.chain.household": "Domaćinstvo",

    "features.heading": "Šta Troskomir ume",
    "features.subheading":
      "Kratak pregled svih funkcija, da znate šta dobijate.",
    "features.joke": "svašta Troško umije, u sve se razumije..",

    "cat.works": "Kako radi",
    "feat.offline.title": "Radi bez interneta",
    "feat.offline.body":
      "I bez interneta možete da dodate troškove, prihode, uplate po zajmovima, štednju, budžete, valutne bazene i lojalti kartice; za izmenu ili brisanje većine zapisa potrebna je veza. Ono što dodate čuva se na telefonu i samo se sinhronizuje kad se veza vrati, bilo da je pao vaš internet ili moj kućni server. Deljeno domaćinstvo i grupna putovanja su do tada samo za pregled, jer izmena mora da stigne i do druge strane.",
    "feat.devices.title": "Isti nalog na više uređaja",
    "feat.devices.body":
      "Prijavite se istim nalogom na telefonu i tabletu. Izmene se usklađuju kad oba uređaja budu na mreži. Ako se ista stavka izmeni na dva mesta dok ste oflajn, izmena koja poslednja stigne do servera zamenjuje drugu bez upozorenja, pa posle proverite tu stavku. U podešavanjima vidite sve aktivne sesije i možete bilo koju opozvati.",
    "feat.backup.title": "Rezervne kopije i izvoz",
    "feat.backup.body":
      "Izvezite punu JSON kopiju koju kasnije vratite, spajanjem ili zamenom postojećih podataka, ili TXT izveštaj i CSV za Excel. Izvezena datoteka nije šifrovana, ni kada je zaštita podataka uključena, pa je čuvajte na sigurnom mestu.",
    "feat.statements.title": "Uvoz bankovnog izvoda",
    "feat.statements.body":
      "Učitajte PDF izvod i Troskomir upiše troškove i prihode odjednom, uz proveru da se saldo slaže. Trenutno: Banca Intesa, OTP banka Srbija i Yettel banka. Duplikati se prepoznaju, pa isto ne unosite dvaput.",
    "feat.widgets.title": "Vidžet na početnom ekranu",
    "feat.widgets.body":
      "Na početni ekran stavite vidžet sa brojem skeniranih računa ovog meseca i onima koji čekaju pregled, ili lojalti kartice za brz pristup na kasi. Dodir na vidžet otvara kameru direktno, bez otvaranja aplikacije na početnom ekranu — QR očitate, a trošak (iznos, datum, prodavnica, način plaćanja) se odmah sačuva, bez ekrana za uređivanje. Vidite samo kratku potvrdu i vraćate se na ono što ste radili. Kategoriju ili belešku dodate kasnije, otvaranjem tog troška.",
    "feat.flags.title": "Upravljanje funkcijama",
    "feat.flags.body":
      "Putovanja, zajmovi, štednja, budžeti, računi, lojalti kartice, valutni bazeni i uvoz izvoda mogu da se isključe. Isključen modul nestaje iz menija i prestaje da šalje podsetnike. Podaci se ne brišu, vratite ga kad god poželite. Troškovi, prihodi i statistika uvek ostaju uključeni.",

    "cat.tracking": "Praćenje troškova",
    "cat.cards": "Kartice i rate",
    "cat.reminders": "Podsetnici i obaveštenja",
    "cat.savings": "Štednja i lojalti",

    "feat.scan.title": "Skeniranje fiskalnog računa",
    "feat.scan.body":
      "Skenirajte QR kod sa fiskalnog računa kamerom telefona. Trenutno podržano: 🇷🇸 Srbija (suf.purs.gov.rs), 🇧🇦 Republika Srpska (suf.poreskaupravars.org), 🇲🇪 Crna Gora (mapr.tax.gov.me) i 🇬🇷 Grčka (mydatapi.aade.gr). Aplikacija šalje link računa serveru Troškomira, koji preuzima podatke sa zvanične poreske stranice, a prodavnica, iznos i artikli se sami upišu. Grčki nazivi se, gde je moguće, prevode ili transliteruju. Uskoro i Makedonija. Ako račun skenirate iznutra aplikacije (dugme + u Troškovima), pre čuvanja dobijate ekran za pregled gde birate kategoriju, karticu, valutni bazen i oznake; sken pokrenut sa vidžeta taj korak namerno preskače radi brzine.",
    "feat.localAi.title": "Lokalna AI obrada računa",
    "feat.localAi.body":
      "Snimite ili izaberite sliku računa. Srpski fiskalni računi imaju zakonom propisan, fiksan raspored, pa aplikacija čita prodavca, iznos i vreme direktno sa odštampanih oznaka — pouzdano, čak i kada se na istom računu mešaju ćirilica i latinica. Aplikacija čak ispravlja i sopstvene greške: kontrolni broj računa je odštampan dvaput, pa nejasna cifra u jednom delu biva ispravljena na osnovu drugog. Opcioni lokalni model, koji birate u Podešavanjima, radi u potpunosti na vašem uređaju. Verzija aplikacije 1.4.43 nudi tri tekstualna modela (oko 135 MB, 547 MB i 1,6 GB) koji se uključuju samo tamo gde fiksna pravila ne mogu: za predlaganje oznake (taga) i, kod dva veća modela, za prevođenje naziva grčkih prodavaca. Od verzije 1.4.47 postoji i četvrti, vizuelni model (oko 2,6 GB, Android 11 ili noviji), koji sam čita fotografiju računa, takođe na telefonu. Svaki podatak pregledate pre čuvanja.",

    "feat.expenses.title": "Jednokratni i redovni troškovi",
    "feat.expenses.body":
      "Običnu kupovinu unesete za sekund. Za troškove koji se ponavljaju (kiriju, pretplate), izaberete jednom da li Troskomir sam upisuje trošak na dan dospeća, ili samo vas podseti da ga potvrdite.",

    "feat.tips.title": "Bakšiš, posebno praćen",
    "feat.tips.body":
      "Dodajte bakšiš na račun — ukupan iznos i dalje odgovara onome što je kartica stvarno naplatila, ali uvek možete videti koliko je bio račun, a koliko bakšiš. Dali ste bakšiš u kešu bez računa? Unesite ga pod posebnu kategoriju Bakšiš. U svakom slučaju, uračunava se u to koliko ste bakšiša dali ovog meseca.",

    "feat.pools.title": "Valutni bazeni za putovanja",
    "feat.pools.body":
      "Kupite devize unapred (recimo 700 evra za put u Nemačku) i Troskomir zaključa kurs po kome ste ih kupili. Svaki trošak na putu se odbija po tom zaključanom kursu, a ne po dnevnom, tako tačno znate koliko vam je ostalo.",

    "feat.budgets.title": "Mesečni budžeti po kategorijama",
    "feat.budgets.body":
      "Postavite mesečni limit za svaku kategoriju troškova i dobijete upozorenje kada ga premašite, da znate gde stvarno prekoračujete.",

    "feat.debit.title": "Debitne kartice",
    "feat.debit.body":
      "Obična debitna kartica: svaki trošak se odmah računa u vaš budžet, isto kao gotovina.",

    "feat.credit.title": "Kreditne kartice",
    "feat.credit.body":
      "Trošak se beleži odmah, ali se ne računa u budžet dok ne izmirite račun kartice, tako vidite šta dugujete, a budžet ostaje tačan.",

    "feat.installments.title": "Kupovina na rate",
    "feat.installments.body":
      "Rate se prate kao zaseban kredit, važi i za debitne i za kreditne kartice. Troskomir zna koliko rata je ostalo i, ako želite, sam upisuje svaku dospelu ratu.",

    "feat.household.title": "Deljeno domaćinstvo",
    "feat.household.body":
      "Kartice, troškovi, budžeti, rate, štednja i valutni bazeni mogu biti deljeni sa domaćinstvom, zapis po zapis, uz uključenu zaštitu podataka. Svaki član vidi ono što je podeljeno; ostalo ostaje samo vaše.",

    "feat.warranty.title": "Garancija na računu",
    "feat.warranty.body":
      "Pri čuvanju računa izaberete trajanje garancije: 12, 24 (podrazumevano) ili 36 meseci. Mesec dana pre isteka, Troskomir vas sam podseti da garancija uskoro ističe.",

    "feat.notifications.title": "Dnevni i nedeljni pregled",
    "feat.notifications.body":
      "Svakog jutra u 8 dobijate pregled svega što je automatski upisano tog dana: redovni troškovi, prihodi i rate. Svakog ponedeljka stiže i nedeljni pregled ukupne potrošnje za proteklu nedelju.",

    "feat.reminders.title": "Podsetnici na dan dospeća",
    "feat.reminders.body":
      "Ako ne želite automatski upis, Troskomir vam pošalje podsetnik tačno na dan kada redovan trošak dospeva, unapred zakazan za narednih nekoliko dospeća.",

    "feat.savings.title": "Ciljevi štednje",
    "feat.savings.body":
      "Pratite uplate i podizanja za svaki cilj štednje ili investiciju posebno, odvojeno od svakodnevnih troškova.",

    "feat.loyalty.title": "Lojalti i poklon kartice",
    "feat.loyalty.body":
      "Sve lojalti i poklon kartice na jednom mestu, sa stanjem i istorijom korišćenja.",

    "cat.loans": "Zajmovi i putovanja",
    "cat.overview": "Prihodi i finansijski pregled",

    "feat.loans.title": "Zajmovi i dugovi",
    "feat.loans.body":
      "Evidentirajte novac pozajmljen prijatelju ili kredit u banci. Dodajte drugu stranu po imenu, a ako je pozovete po imejlu i ona se registruje u Troškomiru i prihvati poziv, zajam postaje vidljiv na oba naloga.",

    "feat.trips.title": "Grupna putovanja",
    "feat.trips.body":
      "Napravite putovanje, dodajte članove i beležite zajedničke troškove. Troskomir izračuna ko duguje kome i koliko. Kad neko povrati svoj udeo, povraćaj se automatski upisuje u dnevnik troškova.",

    "feat.incomes.title": "Plata i prihodi",
    "feat.incomes.body":
      "Podesite svoju platu (iznos i dan isplate) i Troskomir je svakog meseca sam upisuje. Pored plate, pratite i ostale prihode: honorare, prihode od zakupa, bonuse i šta god vam padne na pamet.",

    "feat.statistics.title": "Mesečna statistika",
    "feat.statistics.body":
      "Pregledajte finansije za svaki mesec: troškovi po kategorijama, prihodi po vrstama, aktivnost na zajmovima i štednja. Brz i pregledan pogled na mesec iza vas.",

    "feat.insights.title": "Obrasci i trendovi potrošnje",
    "feat.insights.body":
      "Više od mesečnog pregleda: pratite kako se svaka kategorija i oznaka menjaju kroz više meseci, kojim danima trošite najviše, kalendarski prikaz dnevne potrošnje, najčešće prodavce i koliko od vaše potrošnje je stalno, a koliko povremeno.",

    "feat.netposition.title": "Neto pozicija",
    "feat.netposition.body":
      "Troskomir u svakom trenutku pokaže gde stoji vaš novac: štednja, devizni bazeni i novac koji vam duguju, umanjeno za dug po karticama i zajmove koje vi dugujete. Finansijski bilans bez računanja.",

    "feat.tags.title": "Oznake (tagovi)",
    "feat.tags.body":
      'Dodajte proizvoljne oznake na troškove, prihode i zajmove da biste ih lako pretražili i grupisali. Na primer: "posao", "porodica", "letovanje 2025".',

    "privacy.title": "Privatnost",
    "privacy.body":
      "Troškomir je sistem zasnovan na serveru — sve što unesete čuva se na serveru koji sam lično pokrećem kod kuće, a ne samo na telefonu. Podrazumevano, ti podaci se čuvaju u čitljivom obliku, što je sasvim u redu za većinu korisnika. Ako želite jaču zaštitu, uključite šifrovanje s kraja na kraj u podešavanjima aplikacije — tada ni ja ne mogu da pročitam opise troškova i beleške koje sačuvate od tada. Postoje izuzeci, koje politika privatnosti navodi; račune skenirane preko QR koda, na primer, server preuzima i čita, i čuva ih u kešu 24 sata. Šifrovanje je opciono i podrazumevano isključeno. Iskreno: ne čitam vaše podatke i ne zanima me šta kupujete ni od koga... mada cenovnik kirija u Beogradu ne bi ni malo zaškodio. Ne prodajem ih i ne dajem ih nikome za oglašavanje; usluge bez kojih aplikacija ne radi (izveštaji o padovima, push obaveštenja, približna lokacija prijave, računi sa poreskih portala, kursevi valuta, slanje e-pošte, hosting sajta, prepoznavanje teksta na telefonu, preuzimanje opcionog lokalnog modela) dobijaju samo svoj deo, a politika privatnosti ih opisuje.",
    "privacy.localAi.title": "Računi i lokalni AI",
    "privacy.localAi.body":
      "Obrada slike računa ostaje na vašem telefonu: ML Kit izdvaja tekst, a izabrani opcioni lokalni model na telefonu predlaže prodavnicu, iznos, datum, valutu, način plaćanja, kategoriju i oznake. Verzija aplikacije 1.4.43 nudi tri tekstualna modela; od verzije 1.4.47 postoji i vizuelni model koji sam čita fotografiju. Datoteka modela dolazi sa Hugging Face-a, a na uređaju se čuva samo jedan model odjednom; račun i OCR tekst nikada se ne šalju cloud AI servisu. Fotografija nikada ne napušta telefon, ali aplikacija šalje serveru Troškomira naziv prodavca i, zavisno od verzije aplikacije, broj ili link računa, pre čuvanja ili, za račun skeniran bez interneta, kada se sinhronizuje, da bi predložila oznake na osnovu vaših ranijih troškova i prepoznala duplikate. Osim QR koda skeniranog iz vidžeta na početnom ekranu ili bez interneta, koji se čuva bez ekrana za pregled, trošak se čuva tek kada ga pregledate i sačuvate.",

    "privacy.whoSees.title": "Ko može da vidi moje podatke?",
    "privacy.whoSees.body":
      "Podrazumevano, tehnički da — server čuva ono što unesete u čitljivom obliku, a iznosi i datumi su mu uvek potrebni da bi izračunao budžete i ukupne sume. U praksi ih ne čitam i ne analiziram. Ako želite tehničku, a ne samo obećanu garanciju, uključite šifrovanje s kraja na kraj u podešavanjima: tada opisi, beleške i detalji računa koje sačuvate od tada postaju nečitljivi za server — pa ni za mene. Izuzeci, koje sve navodi politika privatnosti, obuhvataju račune skenirane preko QR koda, koje server preuzima i čita, naziv prodavca i broj ili link računa koje aplikacija šalje dok skenirate račun, i sve u grupnim putovanjima. Koje spoljne usluge dobijaju deo vaših podataka, i koji deo, opisano je u politici privatnosti.",
    "privacy.notDoes.title": "Šta Troskomir ne radi",
    "privacy.notDoes.item1":
      "Ne prikazuje oglase niti koristi reklamne SDK-ove.",
    "privacy.notDoes.item2": "Ne prodaje vaše finansijske podatke nikome.",
    "privacy.notDoes.item3":
      "Ne šalje slike računa niti OCR tekst cloud AI servisu.",
    "privacy.notDoes.item4":
      "Ne deli vaše podatke van usluga bez kojih ne može da radi. Politika privatnosti ih opisuje, kao i šta koja od njih dobija.",

    "about.heading": "O autoru",
    "about.name": "Nikola Dašić",
    "about.bio":
      "Pomaže Bog, ja sam Nikola Dašić, otac, {age}-godišnji programer, radio amater, tip sa previše hobija, neredovni ispijač kreatina, zaljubljenik u Prolom vodu, uzgajivač kokošaka, ponosni vlasnik Dačije, redovni kupac u IKEI, pobornik GNU/Linux-a, elektrotehničar elektronike, pravoslavni hrišćanin, posvećenik teretani koji je 17. avgusta 2026. prvi put istrčao krug oko Ade Ciganlije, poštovalac goveđe pršute, obožavalac Yandex-a, biciklistički badi, i neko ko je godinama pratio svoje troškove u prokletom Excel-u... dok nisam odlučio da napravim nešto bolje. Troskomir radi na mom kućnom server-labu, ne u nekom velikom oblaku, zato osnovne funkcije ostaju besplatne. Ako imate pitanja ili predloge, javite se.",
    "about.linkedin": "Povežimo se na LinkedIn-u",

    "hosting.heading": "Gde aplikacija radi",
    "hosting.body":
      "Troskomir radi na mom kućnom serveru (home lab), a ne u nekoj velikoj komercijalnoj cloud usluzi. To smanjuje troškove i omogućava mi da aplikaciju ponudim besplatno, ali znači i da je dostupnost servisa onoliko pouzdana koliko i moj kućni internet i struja. Ako server padne, aplikacija i dalje radi na vašem telefonu: ono što dodate čuva se lokalno i sinhronizuje se kad se veza vrati. Isti nalog možete koristiti na više uređaja.",
    "hosting.caption1":
      "Brvnara u dvorištu, tu živi ceo home lab (i moja radio oprema).",
    "hosting.caption2": "Serveri, dok sam ih tek montirao.",

    "footer.contact": "Pitanja? Ideje? Sarme?",
    "footer.contactBody":
      "Pridružite se Telegram grupi: pitajte šta god želite, predložite novu funkciju, prijavite grešku ili samo ćaskajte sa drugim korisnicima. Ili zovite na domaće sarme.",
    "footer.rights": "Sva prava zadržana.",
    "nav.privacyPolicy": "Politika privatnosti",
    "nav.terms": "Uslovi korišćenja",
    "footer.email": "E-pošta",
    "footer.legal": "Pravni dokumenti",
    "privacy.readFullPolicy": "Pročitajte celu politiku privatnosti",
    "privacy.marketingNote": "Tekst iznad je sažetak. Obavezujuća verzija je politika privatnosti.",

    "deleteAccount.title": "Brisanje naloga",
    "deleteAccount.intro":
      "Ovde možete zatražiti trajno brisanje svog Troskomir naloga i podataka vezanih za njega. Unesite imejl adresu koju koristite za prijavu, poslaćemo vam šestocifreni kod za potvrdu. Brisanje zatim potvrđujete tim kodom i lozinkom naloga.",
    "deleteAccount.emailLabel": "Imejl adresa",
    "deleteAccount.emailPlaceholder": "vasa@adresa.com",
    "deleteAccount.sendCodeButton": "Pošalji kod za potvrdu",
    "deleteAccount.sending": "Slanje...",
    "deleteAccount.codeSentIntro": "Ako za ovu adresu postoji nalog, šestocifreni kod stiže na:",
    "deleteAccount.codeSentHint":
      "Kod se ne šalje ako adresa nema nalog ili ako je za nju dostignuto ograničenje broja kodova. Ako ništa ne stigne za nekoliko minuta, proverite fasciklu za neželjenu poštu (spam) ili pokušajte ponovo kasnije.",
    "deleteAccount.codeLabel": "Kod za potvrdu",
    "deleteAccount.passwordLabel": "Lozinka naloga",
    "deleteAccount.warning":
      "Pažnja: ova radnja je trajna i ne može se opozvati. Vaši podaci (troškovi, kartice, štednja, računi i ostalo) biće nepovratno obrisani, osim onoga što politika privatnosti navodi pod „Brisanje naloga“. Podaci u našim rezervnim kopijama nestaju sa tim kopijama, po pravilu u roku od 60 dana.",
    "deleteAccount.confirmButton": "Trajno obriši nalog",
    "deleteAccount.deleting": "Brisanje...",
    "deleteAccount.confirmPrompt":
      "Da li ste potpuno sigurni? Ova radnja se ne može opozvati.",
    "deleteAccount.backButton": "Promeni imejl adresu",
    "deleteAccount.successTitle": "Nalog je obrisan",
    "deleteAccount.successBody":
      "Vaš nalog i podaci su obrisani, osim onoga što navodi politika privatnosti. Podaci u našim rezervnim kopijama nestaju sa tim kopijama, po pravilu u roku od 60 dana. Hvala što ste koristili Troskomir.",
    "deleteAccount.errorGeneric":
      "Došlo je do greške. Pokušajte ponovo za nekoliko trenutaka.",
    "deleteAccount.errorRateLimited":
      "Previše pokušaja. Pokušajte ponovo kasnije.",
    "deleteAccount.errorRateLimitedWait":
      "Previše pokušaja. Pokušajte ponovo za {wait}.",
    "deleteAccount.waitSeconds": "sekundu|sekunde|sekundi",
    "deleteAccount.waitMinutes": "minut|minuta|minuta",
    "deleteAccount.waitHours": "sat|sata|sati",
    "deleteAccount.errorInvalidCodeOrPassword":
      "Kod ili lozinka nisu tačni, ili je kod istekao. Proverite oboje ili zatražite novi kod.",
  },
  en: {
    "site.title": "Troskomir",
    "site.description":
      "Troskomir: track expenses, cards, installments, savings and reminders, all in one place.",

    // Per-page <title>/<meta description>. Every page used to share
    // site.title, and ~24 identical titles is the usual reason a crawler
    // folds a multi-language site down to one indexed page — which here
    // would take the privacy-policy URL Play re-checks with it.
    "page.home.title": "Troskomir — expense, card and installment tracking",
    "page.home.description":
      "Troskomir tracks expenses, cards, installments, savings, budgets and reminders in one place. It works offline and syncs when the connection comes back.",
    "page.about.title": "About the author — Troskomir",
    "page.about.description":
      "Who writes Troskomir, and why it runs on a home server rather than a big commercial cloud — which is why the core features stay free.",
    "page.privacy.title": "Privacy Policy — Troskomir",
    "page.privacy.description":
      "What Troskomir stores, where it is stored, and how to switch on end-to-end encryption. The full, binding privacy policy.",
    "page.terms.title": "Terms of Use — Troskomir",
    "page.terms.description":
      "The terms you use Troskomir under: your rights, my obligations, and the limits of liability for an app that runs on a home server.",
    "page.deleteAccount.title": "Delete account — Troskomir",
    "page.deleteAccount.description":
      "Request permanent deletion of your Troskomir account and the data stored with it. You confirm with a six-digit code sent to your e-mail address and your account password.",
    "page.open.title": "Opening the app — Troskomir",
    "page.open.description":
      "The link an e-mail uses to open Troskomir on your device. If the app doesn't open on its own, the button on the page does it for you.",
    "page.notFound.title": "Page not found — Troskomir",
    "page.notFound.description":
      "The page you asked for does not exist on the Troskomir site. Go back to the home page or pick a language in the header.",

    "nav.features": "Features",
    "nav.openMenu": "Open menu",
    "a11y.skipToContent": "Skip to content",
    "nav.language": "Choose language",
    "nav.privacy": "Privacy",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.deleteAccount": "Delete account",
    "open.title": "Opening Troškomir",
    "open.body": "If the app doesn't open on its own, tap the button below.",
    "open.button": "Open the app",
    "open.fallback": "Don't have the app? Get it on Google Play or the App Store and try again.",
    "notFound.heading": "Page not found",
    "notFound.body": "The address you opened does not exist or has moved.",
    "notFound.home": "Back to the home page",

    "hero.badge": "Available on Google Play and the App Store",
    "hero.subtitle":
      "Troskomir shows you exactly where your money goes: expenses, cards, installments, savings and reminders, all in one place.",
    "cta.playStore": "Get it on Google Play",
    "cta.appStore": "Download on the App Store",
    "cta.playStoreSoon": "Google Play, coming soon",
    "cta.appStoreSoon": "App Store, coming soon",
    "cta.storesComingSoon": "Coming soon on Google Play and the App Store",
    "cta.comingSoonHint":
      "The App Store link will appear once Apple approves the app.",

    "howItWorks.heading": "Two ways to log a receipt",
    "howItWorks.subheading":
      "Same scanner, different amount of friction — pick whichever fits the moment.",
    "howItWorks.widget.label": "From the widget",
    "howItWorks.widget.step1": "Tap the widget on your home screen",
    "howItWorks.widget.step2": "Point the camera at the receipt's QR code",
    "howItWorks.widget.step3":
      "The expense saves immediately — amount, date, merchant, payment method. No screens in between.",
    "howItWorks.app.label": "From inside the app",
    "howItWorks.app.step1": "Open Troskomir and tap the + button",
    "howItWorks.app.step2": "Scan the receipt's QR code",
    "howItWorks.app.step3": "Review the pulled-in details",
    "howItWorks.app.step4": "Pick a category, card or tags, then save",

    "scope.heading": "Not just an expense tracker",
    "scope.subheading":
      "One logged receipt feeds your whole financial picture.",
    "scope.chain.expenses": "Expense",
    "scope.chain.incomes": "Income",
    "scope.chain.budgets": "Budget",
    "scope.chain.cards": "Card",
    "scope.chain.installments": "Installment",
    "scope.chain.pools": "Currency pool",
    "scope.chain.savings": "Savings",
    "scope.chain.loans": "Loan",
    "scope.chain.trips": "Trip",
    "scope.chain.household": "Household",

    "features.heading": "What Troskomir does",
    "features.subheading":
      "A quick rundown of every feature, so you know what you're getting.",
    "features.joke": "",

    "cat.works": "How it works",
    "feat.offline.title": "Works without internet",
    "feat.offline.body":
      "Without a connection you can still add expenses, incomes, loan payments, savings, budgets, currency pools and loyalty cards; editing or deleting most records needs a connection. What you add is saved on your phone and syncs when the connection comes back, whether that's your internet or my home server. Shared household and group trips stay view-only until then, because an edit has to reach the other person too.",
    "feat.devices.title": "Same account on several devices",
    "feat.devices.body":
      "Sign in with the same account on your phone and tablet. Changes catch up once both devices are online. If the same record is edited in two places while offline, the change that reaches the server last replaces the other one without a warning, so check the record afterwards. Settings lists every active session so you can revoke any of them.",
    "feat.backup.title": "Backups and export",
    "feat.backup.body":
      "Export a full JSON copy you can restore later, merging or replacing what you have, or a TXT report and a CSV for Excel. The exported file is not encrypted, even with data protection on, so keep it somewhere safe.",
    "feat.statements.title": "Bank statement import",
    "feat.statements.body":
      "Load a PDF statement and Troskomir books the expenses and incomes in one go, checking that the running balance adds up. Currently: Banca Intesa, OTP banka Srbija and Yettel banka. Duplicates are detected, so you don't enter the same row twice.",
    "feat.widgets.title": "Home-screen widget",
    "feat.widgets.body":
      "Put a widget on your home screen with this month's scanned-receipt count and the ones waiting for review, or your loyalty cards for a quick pull-up at the till. Tapping the widget opens the camera directly, without landing on the app's home screen first — scan the QR code and the expense (amount, date, merchant, payment method) is saved immediately, with no review screen. You just see a short confirmation and you're back to whatever you were doing. Add a category or note later by opening that expense.",
    "feat.flags.title": "Manage features",
    "feat.flags.body":
      "Trips, loans, savings, budgets, receipts, loyalty cards, currency pools and statement import can each be switched off. A disabled module leaves the menu and stops sending its reminders. Your data is not deleted — turn it back on any time. Expenses, incomes and statistics stay on.",

    "cat.tracking": "Expense tracking",
    "cat.cards": "Cards & installments",
    "cat.reminders": "Reminders & notifications",
    "cat.savings": "Savings & loyalty",

    "feat.scan.title": "Fiscal receipt scanning",
    "feat.scan.body":
      "Scan the QR code on a fiscal receipt with your phone's camera. Currently supported: 🇷🇸 Serbia (suf.purs.gov.rs), 🇧🇦 Republic of Srpska (suf.poreskaupravars.org), 🇲🇪 Montenegro (mapr.tax.gov.me) and 🇬🇷 Greece (mydatapi.aade.gr). The app sends the receipt's link to the Troskomir server, which fetches the data from the official tax portal, and the store, amount and items are filled in for you. Greek merchant names are translated or transliterated where possible. North Macedonia coming soon. Scan a receipt from inside the app instead (the + button in Expenses) and you get a review screen first, where you pick a category, card, currency pool and tags before saving; a widget-triggered scan skips that step on purpose, for speed.",
    "feat.localAi.title": "On-device receipt AI",
    "feat.localAi.body":
      "Take or choose a receipt photo. Serbian fiscal receipts follow a fixed legal layout, so the app reads the merchant, total and timestamp straight off their printed labels — reliably, even when Cyrillic and Latin letters appear on the same slip. It even catches its own mistakes: the receipt's control number is printed twice, so a smudged digit in one copy is corrected from the other. An optional local model, your choice in Settings, runs fully on your device. App version 1.4.43 offers three text models (about 135 MB, 547 MB and 1.6 GB) that only step in where fixed rules can't: suggesting a tag and, with the two larger models, translating Greek merchant names. From version 1.4.47 there is also a fourth, a vision model (about 2.6 GB, Android 11 or newer) that reads the receipt photo itself, still on the phone. You review every field before saving.",

    "feat.expenses.title": "One-time & recurring expenses",
    "feat.expenses.body":
      "Log a regular purchase in seconds. For expenses that repeat (rent, subscriptions), choose once whether Troskomir logs the expense automatically on the due date, or just reminds you to confirm it.",

    "feat.tips.title": "Tips, tracked separately",
    "feat.tips.body":
      "Add a tip on top of a bill — the total still matches what your card was actually charged, but you can always see how much was the bill and how much was the tip. Tipped in cash with no bill to attach it to? Log it under its own Tip category instead. Either way, it counts toward how much you've tipped this month.",

    "feat.pools.title": "Currency pools for trips",
    "feat.pools.body":
      "Buy foreign currency upfront (say \u20ac700 for a trip to Germany) and Troskomir locks in the exchange rate you paid. Every expense on the trip is deducted at that locked rate, not the daily rate, so you always know exactly how much is left.",

    "feat.budgets.title": "Monthly category budgets",
    "feat.budgets.body":
      "Set a monthly limit for each expense category and get an alert when you go over it, so you know exactly where you're overspending.",

    "feat.debit.title": "Debit cards",
    "feat.debit.body":
      "A plain debit card: every purchase counts against your budget immediately, just like cash.",

    "feat.credit.title": "Credit cards",
    "feat.credit.body":
      "The purchase is logged right away, but it doesn't hit your budget until you settle the card statement, so you can see what you owe while your budget stays accurate.",

    "feat.installments.title": "Installment purchases",
    "feat.installments.body":
      "Installments are tracked as a separate loan, on either a debit or a credit card. Troskomir knows how many installments are left and, if you want, logs each due one automatically.",

    "feat.household.title": "Shared household",
    "feat.household.body":
      "Cards, expenses, budgets, installments, savings and currency pools can all be shared with your household, one record at a time, with Data Protection turned on. Every member sees what is shared; the rest stays yours.",

    "feat.warranty.title": "Receipt warranty tracking",
    "feat.warranty.body":
      "When you save a receipt, pick a warranty length: 12, 24 (default) or 36 months. A month before it expires, Troskomir sends you a reminder.",

    "feat.notifications.title": "Daily & weekly summaries",
    "feat.notifications.body":
      "Every morning at 8, you get a summary of everything auto-logged that day: recurring expenses, income and installments. Every Monday a weekly digest of your total spending for the past week arrives too.",

    "feat.reminders.title": "Due-date reminders",
    "feat.reminders.body":
      "If you'd rather not auto-log it, Troskomir sends a reminder on the exact day a recurring expense is due, scheduled ahead for the next several occurrences.",

    "feat.savings.title": "Savings goals",
    "feat.savings.body":
      "Track deposits and withdrawals for each savings or investment goal separately, apart from everyday expenses.",

    "feat.loyalty.title": "Loyalty & gift cards",
    "feat.loyalty.body":
      "All your loyalty and gift cards in one place, with balance and usage history.",

    "cat.loans": "Loans & travel",
    "cat.overview": "Income & financial overview",

    "feat.loans.title": "Loans & debts",
    "feat.loans.body":
      "Log money you've lent to a friend or borrowed from a bank. Add the other party by name and if you invite them by e-mail and they sign up and accept, the loan shows on both accounts.",

    "feat.trips.title": "Group travel",
    "feat.trips.body":
      "Create a trip, add members, log shared expenses. Troskomir figures out who owes whom and how much. When someone pays their share, the payback lands in their regular expense log.",

    "feat.incomes.title": "Salary & other income",
    "feat.incomes.body":
      "Set up your salary (amount and payday) and Troskomir logs it automatically every month. Track other income too: freelance fees, rental income, bonuses, anything you want.",

    "feat.statistics.title": "Monthly statistics",
    "feat.statistics.body":
      "Review your finances month by month: spending by category, income by type, loan activity and savings. A quick, clear snapshot of the month behind you.",

    "feat.insights.title": "Spending patterns & trends",
    "feat.insights.body":
      "Beyond the monthly snapshot: see how each category and tag trend over several months, which days you spend the most on, a calendar view of daily spending, your most frequent merchants, and how much of your spending is recurring versus one-off.",

    "feat.netposition.title": "Net worth at a glance",
    "feat.netposition.body":
      "Troskomir always knows your bottom line: savings, currency pools and money others owe you, minus credit card debt and loans you took. Your financial snapshot, no spreadsheet required.",

    "feat.tags.title": "Custom tags",
    "feat.tags.body":
      'Tag expenses, income and loans with your own labels to group and search them however you like. For example: "work", "family", "summer 2025".',

    "privacy.title": "Privacy",
    "privacy.body":
      "Troškomir is a server-based app — everything you enter is stored on a server I run myself at home, not just on your phone. By default, that data is stored in plain, readable form, which is fine for most people. If you want stronger protection, turn on end-to-end encryption in the app settings — then not even I can read the expense descriptions and notes you save from then on. There are exceptions, which the privacy policy lists; receipts scanned from a QR code, for example, are fetched and read by the server and kept in a cache for 24 hours. Encryption is optional and off by default. Honest disclaimer: I don't read your data and I don't care what you buy or from whom... though real Belgrade rent prices would be fun to know. I don't sell it and don't hand it to anyone for advertising; the services the app needs in order to work (crash reports, push notifications, an approximate sign-in location, receipts from tax portals, exchange rates, e-mail delivery, website hosting, on-phone text recognition, the optional local model's download) get only their part, and the privacy policy describes them.",
    "privacy.localAi.title": "Receipts and local AI",
    "privacy.localAi.body":
      "Receipt image processing stays on your phone: ML Kit extracts the text, and the optional local model you've chosen suggests the seller, amount, date, currency, payment method, category, and tags on the phone. App version 1.4.43 offers three text models; from version 1.4.47 there is also a vision model that reads the photo itself. The model file comes from Hugging Face, and only one model is kept on the device at a time; the receipt and OCR text are never sent to a cloud AI service. The photo never leaves the phone, but the app sends the merchant name and, depending on the app version, the receipt number or link to the Troskomir server, before you save or, for a receipt scanned offline, when it syncs, to suggest tags from your earlier expenses and to catch duplicates. Apart from a QR code scanned from the home-screen widget or without a connection, which is saved without a review screen, the expense is stored only after you review and save it.",

    "privacy.whoSees.title": "Who can see my data?",
    "privacy.whoSees.body":
      "By default, technically yes — the server stores what you enter in readable form, and it always needs amounts and dates to calculate budgets and totals. In practice I don't read it and don't analyze it. If you want a technical guarantee rather than a promise, turn on end-to-end encryption in Settings: then the descriptions, notes and receipt details you save from then on become unreadable to the server — and to me. The exceptions, all listed in the privacy policy, include receipts scanned from a QR code, which the server fetches and reads, the merchant name and receipt number or link that the app sends while you scan a receipt, and everything in group trips. Which outside services receive a piece of your data, and which piece, is described in the privacy policy.",
    "privacy.notDoes.title": "What Troskomir does not do",
    "privacy.notDoes.item1": "Show ads or use advertising SDKs.",
    "privacy.notDoes.item2": "Sell your financial data to anyone.",
    "privacy.notDoes.item3":
      "Send receipt images or OCR text to a cloud AI service.",
    "privacy.notDoes.item4":
      "Share your data beyond the services it needs to work. The privacy policy describes them and what each one receives.",

    "about.heading": "About the author",
    "about.name": "Nikola Dašić",
    "about.bio":
      "God helps — I'm Nikola Da\u0161i\u0107, a father, a {age}-year-old programmer, HAM radio operator, a guy with way too many hobbies, an irregular creatine drinker, a Prolom water devotee, chicken farmer, proud Dacia owner, IKEA regular, GNU/Linux supporter, electronics technician, Orthodox Christian, gym devotee who on 17 August 2026 ran a lap around Ada Ciganlija for the first time, prosciutto connoisseur, Yandex admirer, cycling buddy, and someone who tracked expenses in cursed Excel spreadsheets for way too many years... until I decided to just build something better. Troskomir runs on my own home server lab, not some big commercial cloud, which is exactly why the core features stay free. Questions or suggestions? Just reach out.",
    "about.linkedin": "Connect on LinkedIn",

    "hosting.heading": "Where it runs",
    "hosting.body":
      "Troskomir runs on my own home server lab, not a big commercial cloud. That keeps costs low and lets me offer the app for free, though it also means the service is only as reliable as my home internet and power. If the server goes down, the app still works on your phone: what you add is saved locally and syncs when the connection comes back. The same account works on more than one device.",
    "hosting.caption1":
      "The wooden shed in my backyard, home to the whole lab (and my HAM radio gear).",
    "hosting.caption2": "The servers, mid-setup.",

    "footer.contact": "Questions? Ideas?",
    "footer.contactBody":
      "Join the Telegram community and ask anything, pitch a feature, report a bug, or just chat with other users.",
    "footer.rights": "All rights reserved.",
    "nav.privacyPolicy": "Privacy policy",
    "nav.terms": "Terms of use",
    "footer.email": "E-mail",
    "footer.legal": "Legal",
    "privacy.readFullPolicy": "Read the full privacy policy",
    "privacy.marketingNote": "The text above is a summary. The privacy policy is the binding version.",

    "deleteAccount.title": "Delete account",
    "deleteAccount.intro":
      "Request permanent deletion of your Troskomir account and the data linked to it. Enter the e-mail address you use to sign in and we'll send you a six-digit confirmation code. You then confirm with that code and your account password.",
    "deleteAccount.emailLabel": "E-mail address",
    "deleteAccount.emailPlaceholder": "you@example.com",
    "deleteAccount.sendCodeButton": "Send confirmation code",
    "deleteAccount.sending": "Sending...",
    "deleteAccount.codeSentIntro": "If this address has an account, a six-digit code is on its way to:",
    "deleteAccount.codeSentHint":
      "No code is sent if the address has no account or if a limit on codes for it has been reached. If nothing arrives within a few minutes, check your spam folder or try again later.",
    "deleteAccount.codeLabel": "Confirmation code",
    "deleteAccount.passwordLabel": "Account password",
    "deleteAccount.warning":
      "Warning: this action is permanent and cannot be undone. Your data (expenses, cards, savings, receipts and everything else) will be erased for good, apart from what the privacy policy lists under “Deleting your account”. Data in our backups disappears with those backups, normally within 60 days.",
    "deleteAccount.confirmButton": "Permanently delete my account",
    "deleteAccount.deleting": "Deleting...",
    "deleteAccount.confirmPrompt":
      "Are you absolutely sure? This cannot be undone.",
    "deleteAccount.backButton": "Change e-mail address",
    "deleteAccount.successTitle": "Account deleted",
    "deleteAccount.successBody":
      "Your account and its data have been deleted, apart from what the privacy policy lists. Data in our backups disappears with those backups, normally within 60 days. Thanks for having used Troskomir.",
    "deleteAccount.errorGeneric":
      "Something went wrong. Please try again in a moment.",
    "deleteAccount.errorRateLimited":
      "Too many attempts. Please try again later.",
    "deleteAccount.errorRateLimitedWait":
      "Too many attempts. Please try again in {wait}.",
    "deleteAccount.waitSeconds": "second|seconds|seconds",
    "deleteAccount.waitMinutes": "minute|minutes|minutes",
    "deleteAccount.waitHours": "hour|hours|hours",
    "deleteAccount.errorInvalidCodeOrPassword":
      "The code or the password is incorrect, or the code has expired. Check both, or request a new code.",
  },
  ru: {
    "site.title": "Трошкомир",
    "site.description":
      "Трошкомир: учёт расходов, карт, рассрочки, накоплений и напоминаний в одном месте.",

    // Per-page <title>/<meta description>. Every page used to share
    // site.title, and ~24 identical titles is the usual reason a crawler
    // folds a multi-language site down to one indexed page — which here
    // would take the privacy-policy URL Play re-checks with it.
    "page.home.title": "Трошкомир — учёт расходов, карт и рассрочки",
    "page.home.description":
      "Трошкомир ведёт учёт расходов, карт, рассрочки, накоплений, бюджетов и напоминаний в одном месте. Работает без интернета и синхронизируется, когда связь вернётся.",
    "page.about.title": "Об авторе — Трошкомир",
    "page.about.description":
      "Кто пишет Трошкомир и почему приложение работает на домашнем сервере, а не в большом коммерческом облаке — поэтому основные функции остаются бесплатными.",
    "page.privacy.title": "Политика конфиденциальности — Трошкомир",
    "page.privacy.description":
      "Какие данные хранит Трошкомир, где они лежат и как включить end-to-end шифрование. Полная обязательная версия политики конфиденциальности.",
    "page.terms.title": "Условия использования — Трошкомир",
    "page.terms.description":
      "Условия, на которых вы пользуетесь Трошкомиром: ваши права, мои обязанности и границы ответственности для приложения на домашнем сервере.",
    "page.deleteAccount.title": "Удаление аккаунта — Трошкомир",
    "page.deleteAccount.description":
      "Запросите безвозвратное удаление аккаунта Трошкомир и связанных с ним данных. Подтверждение — шестизначный код, который придёт на вашу почту, и пароль аккаунта.",
    "page.open.title": "Открытие приложения — Трошкомир",
    "page.open.description":
      "Ссылка из письма, которая открывает Трошкомир на вашем устройстве. Если приложение не открылось само, это сделает кнопка на странице.",
    "page.notFound.title": "Страница не найдена — Трошкомир",
    "page.notFound.description":
      "Запрошенная страница на сайте Трошкомира не существует. Вернитесь на главную страницу или выберите язык в шапке сайта.",

    "nav.features": "Функции",
    "nav.openMenu": "Открыть меню",
    "a11y.skipToContent": "Перейти к содержимому",
    "nav.language": "Выбрать язык",
    "nav.privacy": "Конфиденциальность",
    "nav.about": "Об авторе",
    "nav.contact": "Контакты",
    "nav.deleteAccount": "Удаление аккаунта",
    "open.title": "Открываем Трошкомир",
    "open.body": "Если приложение не открылось само, нажмите кнопку ниже.",
    "open.button": "Открыть приложение",
    "open.fallback": "Нет приложения? Загрузите его из Google Play или App Store и попробуйте снова.",
    "notFound.heading": "Страница не найдена",
    "notFound.body": "Адрес, который вы открыли, не существует или был перемещён.",
    "notFound.home": "На главную",

    "hero.badge": "Уже в Google Play и App Store",
    "hero.subtitle":
      "Трошкомир точно показывает, куда уходят ваши деньги: расходы, карты, рассрочка, накопления и напоминания, всё в одном месте.",
    "cta.playStore": "Загрузите в Google Play",
    "cta.appStore": "Загрузите в App Store",
    "cta.playStoreSoon": "Google Play, скоро",
    "cta.appStoreSoon": "App Store, скоро",
    "cta.storesComingSoon": "Скоро в Google Play и App Store",
    "cta.comingSoonHint":
      "Ссылка на App Store появится, когда Apple одобрит приложение.",

    "howItWorks.heading": "Два способа внести чек",
    "howItWorks.subheading":
      "Один и тот же сканер, разное число шагов — выбирайте, что подходит в моменте.",
    "howItWorks.widget.label": "С виджета",
    "howItWorks.widget.step1": "Нажимаете на виджет на домашнем экране",
    "howItWorks.widget.step2": "Наводите камеру на QR-код чека",
    "howItWorks.widget.step3":
      "Расход сохраняется сразу — сумма, дата, продавец, способ оплаты. Без экранов между этим.",
    "howItWorks.app.label": "Изнутри приложения",
    "howItWorks.app.step1": "Открываете Трошкомир и нажимаете кнопку +",
    "howItWorks.app.step2": "Сканируете QR-код чека",
    "howItWorks.app.step3": "Проверяете загруженные данные",
    "howItWorks.app.step4":
      "Выбираете категорию, карту или теги и сохраняете",

    "scope.heading": "Это не просто учёт расходов",
    "scope.subheading":
      "Один внесённый чек запускает всю вашу финансовую картину.",
    "scope.chain.expenses": "Расход",
    "scope.chain.incomes": "Доход",
    "scope.chain.budgets": "Бюджет",
    "scope.chain.cards": "Карта",
    "scope.chain.installments": "Рассрочка",
    "scope.chain.pools": "Валютный пул",
    "scope.chain.savings": "Накопления",
    "scope.chain.loans": "Займ",
    "scope.chain.trips": "Поездка",
    "scope.chain.household": "Домохозяйство",

    "features.heading": "Что умеет Трошкомир",
    "features.subheading":
      "Короткий обзор всех функций, чтобы вы знали, что получаете.",
    "features.joke": "",

    "cat.works": "Как это работает",
    "feat.offline.title": "Работает без интернета",
    "feat.offline.body":
      "Без интернета можно добавлять расходы, доходы, платежи по займам, накопления, бюджеты, валютные пулы и карты лояльности; для изменения или удаления большинства записей нужна связь. Добавленное сохраняется на телефоне и синхронизируется, когда связь возвращается, будь то ваш интернет или мой домашний сервер. Общее домохозяйство и групповые поездки до тех пор доступны только для просмотра, потому что изменение должно дойти и до другой стороны.",
    "feat.devices.title": "Один аккаунт на нескольких устройствах",
    "feat.devices.body":
      "Войдите с тем же аккаунтом на телефоне и планшете. Изменения подтягиваются, когда оба устройства снова в сети. Если одна и та же запись изменена в двух местах офлайн, изменение, которое последним дойдёт до сервера, без предупреждения заменит другое, поэтому потом проверьте запись. В настройках видны все активные сессии, любую можно отозвать.",
    "feat.backup.title": "Резервные копии и экспорт",
    "feat.backup.body":
      "Экспортируйте полную JSON-копию, которую потом восстановите, с объединением или заменой текущих данных, либо TXT-отчёт и CSV для Excel. Экспортированный файл не шифруется, даже при включённой защите данных, поэтому храните его в надёжном месте.",
    "feat.statements.title": "Импорт банковской выписки",
    "feat.statements.body":
      "Загрузите PDF-выписку, и Трошкомир внесёт расходы и доходы сразу, проверив, что сальдо сходится. Сейчас: Banca Intesa, OTP banka Srbija и Yettel banka. Дубликаты распознаются, так что одну и ту же строку вы не внесёте дважды.",
    "feat.widgets.title": "Виджет на домашнем экране",
    "feat.widgets.body":
      "Поставьте виджет с числом отсканированных чеков за этот месяц и теми, что ждут проверки, или карты лояльности для быстрого доступа на кассе. Нажатие на виджет сразу открывает камеру, минуя главный экран приложения — вы сканируете QR-код, и расход (сумма, дата, продавец, способ оплаты) сохраняется сразу же, без экрана редактирования. Вы видите только короткое подтверждение и возвращаетесь к своим делам. Категорию или заметку можно добавить позже, открыв этот расход.",
    "feat.flags.title": "Управление функциями",
    "feat.flags.body":
      "Поездки, займы, накопления, бюджеты, чеки, карты лояльности, валютные пулы и импорт выписки можно выключить. Отключённый модуль исчезает из меню и перестаёт слать напоминания. Данные не удаляются, включите снова в любой момент. Расходы, доходы и статистика всегда остаются включёнными.",

    "cat.tracking": "Учёт расходов",
    "cat.cards": "Карты и рассрочка",
    "cat.reminders": "Напоминания и уведомления",
    "cat.savings": "Накопления и лояльность",

    "feat.scan.title": "Сканирование фискального чека",
    "feat.scan.body":
      "Отсканируйте QR-код на фискальном чеке камерой телефона. Сейчас поддерживаются: 🇷🇸 Сербия (suf.purs.gov.rs), 🇧🇦 Республика Сербская (suf.poreskaupravars.org), 🇲🇪 Черногория (mapr.tax.gov.me) и 🇬🇷 Греция (mydatapi.aade.gr). Приложение отправляет ссылку на чек на сервер Трошкомира, который получает данные с официального налогового портала, и магазин, сумма и товары заполняются сами. Греческие названия по возможности переводятся или транслитерируются. Скоро: Северная Македония. Если сканировать чек изнутри приложения (кнопка + в Расходах), перед сохранением появится экран проверки, где вы выбираете категорию, карту, валютный пул и теги; сканирование через виджет намеренно пропускает этот шаг ради скорости.",
    "feat.localAi.title": "Локальный ИИ для чеков",
    "feat.localAi.body":
      "Сфотографируйте чек или выберите изображение. Сербские фискальные чеки имеют строго фиксированный, установленный законом формат, поэтому приложение считывает продавца, сумму и время прямо с напечатанных подписей полей — надёжно, даже если на одном чеке смешаны кириллица и латиница. Оно даже исправляет собственные ошибки: контрольный номер чека печатается дважды, поэтому нечёткая цифра в одной части исправляется по другой. Опциональная локальная модель, которую вы выбираете в Настройках, работает полностью на вашем устройстве. Версия приложения 1.4.43 предлагает три текстовые модели (около 135 МБ, 547 МБ и 1,6 ГБ), которые подключаются только там, где фиксированные правила бессильны: для подсказки тега и, у двух более крупных моделей, для перевода греческих названий продавцов. Начиная с версии 1.4.47 есть и четвёртая — визуальная модель (около 2,6 ГБ, Android 11 или новее), которая сама читает фото чека, тоже на телефоне. Каждое поле вы проверяете перед сохранением.",

    "feat.expenses.title": "Разовые и регулярные расходы",
    "feat.expenses.body":
      "Обычную покупку вносите за секунду. Для повторяющихся расходов (аренда, подписки) один раз выбираете: пусть Трошкомир сам вносит расход в день платежа, либо просто напоминает подтвердить его.",

    "feat.tips.title": "Чаевые отдельно",
    "feat.tips.body":
      "Добавьте чаевые поверх счёта — итоговая сумма по-прежнему совпадает с тем, что реально списала карта, но вы всегда видите, сколько был счёт, а сколько — чаевые. Дали чаевые наличными без чека? Запишите их в отдельную категорию «Чаевые». В любом случае сумма учитывается в том, сколько чаевых вы дали за месяц.",

    "feat.pools.title": "Валютные пулы для поездок",
    "feat.pools.body":
      "Купите валюту заранее (например, 700 евро для поездки в Германию) и Трошкомир зафиксирует курс покупки. Каждый расход в поездке списывается по этому зафиксированному курсу, а не по текущему, так что вы всегда точно знаете, сколько осталось.",

    "feat.budgets.title": "Месячные бюджеты по категориям",
    "feat.budgets.body":
      "Установите месячный лимит для каждой категории расходов и получайте уведомление при его превышении, чтобы точно знать, где вы перерасходуете.",

    "feat.debit.title": "Дебетовые карты",
    "feat.debit.body":
      "Обычная дебетовая карта: каждая покупка сразу учитывается в бюджете, как наличные.",

    "feat.credit.title": "Кредитные карты",
    "feat.credit.body":
      "Покупка фиксируется сразу, но не учитывается в бюджете, пока вы не погасите выписку по карте, так вы видите, сколько должны, а бюджет остаётся точным.",

    "feat.installments.title": "Покупки в рассрочку",
    "feat.installments.body":
      "Рассрочка отслеживается как отдельный кредит, неважно дебетовая карта или кредитная. Трошкомир знает, сколько платежей осталось, и, если хотите, сам вносит каждый очередной платёж.",

    "feat.household.title": "Общее домохозяйство",
    "feat.household.body":
      "Карты, расходы, бюджеты, рассрочки, накопления и валютные пулы можно сделать общими для домохозяйства — по одной записи, при включённой защите данных. Каждый участник видит то, чем поделились; остальное остаётся только вашим.",

    "feat.warranty.title": "Гарантия по чеку",
    "feat.warranty.body":
      "При сохранении чека вы выбираете срок гарантии: 12, 24 (по умолчанию) или 36 месяцев. За месяц до истечения Трошкомир сам напомнит вам об этом.",

    "feat.notifications.title": "Ежедневные и еженедельные сводки",
    "feat.notifications.body":
      "Каждое утро в 8 вы получаете сводку всего, что было автоматически внесено за день: регулярные расходы, доходы и платежи по рассрочке. Каждый понедельник приходит ещё и недельная сводка общих расходов за прошедшую неделю.",

    "feat.reminders.title": "Напоминания в день платежа",
    "feat.reminders.body":
      "Если не хотите автоматический учёт, Трошкомир пришлёт напоминание точно в день, когда наступает регулярный расход, заранее запланированное на несколько ближайших платежей.",

    "feat.savings.title": "Цели накоплений",
    "feat.savings.body":
      "Отслеживайте пополнения и снятия по каждой цели накопления или инвестиции отдельно от повседневных расходов.",

    "feat.loyalty.title": "Карты лояльности и подарочные карты",
    "feat.loyalty.body":
      "Все карты лояльности и подарочные карты в одном месте, с балансом и историей использования.",

    "cat.loans": "Займы и поездки",
    "cat.overview": "Доходы и финансовый обзор",

    "feat.loans.title": "Займы и долги",
    "feat.loans.body":
      "Записывайте деньги, одолженные другу, или кредиты в банке. Добавьте вторую сторону по имени, и если вы пригласите её по почте, а она зарегистрируется и примет приглашение, заём появится на обоих аккаунтах.",

    "feat.trips.title": "Групповые поездки",
    "feat.trips.body":
      "Создайте поездку, добавьте участников, фиксируйте общие расходы. Трошкомир подсчитает, кто кому и сколько должен. Когда кто-то погасил свою часть, выплата отображается в его обычном журнале расходов.",

    "feat.incomes.title": "Зарплата и доходы",
    "feat.incomes.body":
      "Настройте зарплату (сумму и день выплаты) и Трошкомир будет автоматически записывать её каждый месяц. Отслеживайте и другие доходы: гонорары, арендные поступления, бонусы и всё остальное.",

    "feat.statistics.title": "Ежемесячная статистика",
    "feat.statistics.body":
      "Просматривайте финансы за каждый месяц: расходы по категориям, доходы по типам, активность по займам и накопления. Быстрый и понятный срез прошедшего месяца.",

    "feat.insights.title": "Закономерности и тренды расходов",
    "feat.insights.body":
      "Больше, чем месячный снимок: смотрите, как меняются категории и метки за несколько месяцев, в какие дни вы тратите больше всего, календарь расходов по дням, самых частых продавцов и какая доля расходов регулярная, а какая разовая.",

    "feat.netposition.title": "Чистый капитал",
    "feat.netposition.body":
      "Трошкомир в любой момент покажет, где стоят ваши деньги: накопления, валютные пулы и долги перед вами, за вычетом задолженностей по картам и займов. Финансовый баланс без единой формулы.",

    "feat.tags.title": "Теги",
    "feat.tags.body":
      "Добавляйте произвольные теги к расходам, доходам и займам для удобного поиска и группировки. Например: «работа», «семья», «отпуск 2025».",

    "privacy.title": "Конфиденциальность",
    "privacy.body":
      "Трошкомир — это серверное приложение: всё, что вы вводите, хранится на сервере, который я сам держу дома, а не только на телефоне. По умолчанию эти данные хранятся в читаемом виде, и для большинства этого достаточно. Если хотите более надёжную защиту, включите сквозное шифрование в настройках приложения — тогда даже я не смогу прочитать описания расходов и заметки, которые вы сохраните после этого. Есть исключения, их перечисляет политика конфиденциальности; например, чеки, отсканированные по QR-коду, сервер получает и читает и хранит в кэше 24 часа. Шифрование опционально и по умолчанию выключено. Честно: я не читаю ваши данные, и мне не интересно, что вы покупаете и у кого... хотя реальные цены на аренду в Белграде было бы забавно узнать. Я их не продаю и не передаю никому для рекламы; сервисы, без которых приложение не работает (отчёты о сбоях, push-уведомления, приблизительное место входа, чеки с налоговых порталов, курсы валют, доставка почты, хостинг сайта, распознавание текста на телефоне, загрузка опциональной локальной модели), получают только свою часть, и политика конфиденциальности их описывает.",
    "privacy.localAi.title": "Чеки и локальный ИИ",
    "privacy.localAi.body":
      "Обработка изображения чека остаётся на телефоне: ML Kit извлекает текст, а выбранная опциональная локальная модель прямо на телефоне предлагает продавца, сумму, дату, валюту, способ оплаты, категорию и теги. Версия приложения 1.4.43 предлагает три текстовые модели; начиная с версии 1.4.47 есть и визуальная модель, которая сама читает фото. Файл модели загружается с Hugging Face, и на устройстве хранится только одна модель одновременно; чек и OCR-текст никогда не отправляются в облачный ИИ-сервис. Фото никогда не покидает телефон, но приложение отправляет на сервер Трошкомира название продавца и, в зависимости от версии приложения, номер чека или ссылку на него — до сохранения или, для чека, отсканированного без интернета, при синхронизации, — чтобы подсказать теги по вашим прежним расходам и распознать дубликаты. Кроме QR-кода, отсканированного из виджета на домашнем экране или без интернета, который сохраняется без экрана проверки, расход сохраняется только после вашей проверки и сохранения.",

    "privacy.whoSees.title": "Кто может увидеть мои данные?",
    "privacy.whoSees.body":
      "По умолчанию — технически да: сервер хранит то, что вы вводите, в читаемом виде, а суммы и даты нужны ему всегда, чтобы считать бюджеты и итоги. На практике я их не читаю и не анализирую. Если хотите техническую гарантию, а не просто обещание, включите сквозное шифрование в настройках: тогда описания, заметки и детали чеков, которые вы сохраните после этого, станут нечитаемыми для сервера — и для меня тоже. Исключения, все перечисленные в политике конфиденциальности, включают чеки, отсканированные по QR-коду, которые сервер получает и читает, название продавца и номер чека или ссылку на него, которые приложение отправляет во время сканирования, и всё в групповых поездках. Какие внешние сервисы получают часть ваших данных и какую именно, описано в политике конфиденциальности.",
    "privacy.notDoes.title": "Чего Трошкомир не делает",
    "privacy.notDoes.item1": "Не показывает рекламу и не использует рекламные SDK.",
    "privacy.notDoes.item2": "Не продаёт ваши финансовые данные никому.",
    "privacy.notDoes.item3":
      "Не отправляет изображения чеков или OCR-текст в облачный ИИ-сервис.",
    "privacy.notDoes.item4":
      "Не передаёт ваши данные никому, кроме сервисов, без которых не может работать. Политика конфиденциальности описывает их и то, что получает каждый из них.",

    "about.heading": "Об авторе",
    "about.name": "Никола Дашич",
    "about.bio":
      "Помогай Бог, я Никола Дашич, отец, {age}-летний программист, радиолюбитель (HAM), человек со слишком большим количеством увлечений, нерегулярный любитель креатина, поклонник воды Prolom, птицевод, гордый владелец Dacia, завсегдатай IKEA, сторонник GNU/Linux, специалист по электронике, православный христианин, преданный спортзалу, который 17 августа 2026 года впервые пробежал круг вокруг Ады Циганлии, ценитель прошутто, поклонник Яндекса, велосипедный товарищ и тот, кто годами вёл учёт расходов в проклятом Excel'е... пока не решил сделать что-то получше. Трошкомир работает на моём домашнем сервере, а не в большом коммерческом облаке, именно поэтому основные функции остаются бесплатными. Есть вопросы или предложения? Пишите.",
    "about.linkedin": "Давайте свяжемся в LinkedIn",

    "hosting.heading": "Где это работает",
    "hosting.body":
      "Трошкомир работает на моём домашнем сервере (home lab), а не в большом коммерческом облаке. Это снижает расходы и позволяет мне предлагать приложение бесплатно, но также означает, что доступность сервиса зависит от моего домашнего интернета и электричества. Если сервер упадёт, приложение всё равно работает на телефоне: добавленное сохраняется локально и синхронизируется, когда связь вернётся. Один и тот же аккаунт можно использовать на нескольких устройствах.",
    "hosting.caption1":
      "Деревянный сарай на заднем дворе, здесь живёт вся домашняя лаборатория (и моё радиооборудование).",
    "hosting.caption2": "Серверы, во время установки.",

    "footer.contact": "Вопросы? Идеи?",
    "footer.contactBody":
      "Присоединяйтесь к Telegram-группе: задавайте вопросы, предлагайте новые функции, сообщайте об ошибках или просто общайтесь с другими пользователями.",
    "footer.rights": "Все права защищены.",
    "nav.privacyPolicy": "Политика конфиденциальности",
    "nav.terms": "Условия использования",
    "footer.email": "Эл. почта",
    "footer.legal": "Правовые документы",
    "privacy.readFullPolicy": "Читать полную политику конфиденциальности",
    "privacy.marketingNote": "Текст выше — краткое изложение. Обязательной версией является политика конфиденциальности.",

    "deleteAccount.title": "Удаление аккаунта",
    "deleteAccount.intro":
      "Здесь вы можете запросить полное удаление своего аккаунта Трошкомир и связанных с ним данных. Введите адрес электронной почты, который используете для входа, мы вышлем шестизначный код подтверждения. Затем вы подтверждаете удаление этим кодом и паролем аккаунта.",
    "deleteAccount.emailLabel": "Адрес электронной почты",
    "deleteAccount.emailPlaceholder": "you@example.com",
    "deleteAccount.sendCodeButton": "Отправить код подтверждения",
    "deleteAccount.sending": "Отправка...",
    "deleteAccount.codeSentIntro": "Если с этим адресом связан аккаунт, шестизначный код придёт на:",
    "deleteAccount.codeSentHint":
      "Код не отправляется, если с адресом не связан аккаунт или для него исчерпан лимит кодов. Если в течение нескольких минут ничего не придёт, проверьте папку «Спам» или попробуйте позже.",
    "deleteAccount.codeLabel": "Код подтверждения",
    "deleteAccount.passwordLabel": "Пароль аккаунта",
    "deleteAccount.warning":
      "Внимание: это действие необратимо. Ваши данные (расходы, карты, накопления, чеки и остальное) будут удалены безвозвратно, кроме того, что перечислено в политике конфиденциальности в разделе «Удаление учётной записи». Данные в наших резервных копиях исчезнут вместе с этими копиями, как правило, в течение 60 дней.",
    "deleteAccount.confirmButton": "Удалить аккаунт навсегда",
    "deleteAccount.deleting": "Удаление...",
    "deleteAccount.confirmPrompt":
      "Вы абсолютно уверены? Это действие нельзя отменить.",
    "deleteAccount.backButton": "Изменить адрес почты",
    "deleteAccount.successTitle": "Аккаунт удалён",
    "deleteAccount.successBody":
      "Ваш аккаунт и данные удалены, кроме того, что перечислено в политике конфиденциальности. Данные в наших резервных копиях исчезнут вместе с этими копиями, как правило, в течение 60 дней. Спасибо, что пользовались Трошкомир.",
    "deleteAccount.errorGeneric":
      "Что-то пошло не так. Попробуйте ещё раз через минуту.",
    "deleteAccount.errorRateLimited":
      "Слишком много попыток. Попробуйте позже.",
    "deleteAccount.errorRateLimitedWait":
      "Слишком много попыток. Попробуйте снова через {wait}.",
    "deleteAccount.waitSeconds": "секунду|секунды|секунд",
    "deleteAccount.waitMinutes": "минуту|минуты|минут",
    "deleteAccount.waitHours": "час|часа|часов",
    "deleteAccount.errorInvalidCodeOrPassword":
      "Неверный код или пароль, либо срок действия кода истёк. Проверьте оба поля или запросите новый код.",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["sr"];
