// Hören إضافي D — 3 مجموعات B2 + 3 مجموعات B1 أصلية 100% بصيغة telc
// كل مجموعة: Teil 1 (5 عبارات) + Teil 2 (10 عبارات) + Teil 3 (5 عبارات) = 20 سؤالًا / 75 نقطة
// النصوص مكتوبة لهذه المنصة وتُقرأ بصوت ألماني مولّد في المتصفح — ليست تسجيلات telc.
// كل مفتاح رُوجع بحلّ مستقل اعتمادًا على النص المكتوب؛ العبارة الخاطئة يناقضها النص صراحة.
import type { Exercise, Level } from "./content";

const RF = ["richtig", "falsch"];
type Q = [prompt: string, richtig: boolean, explainAr: string];

const META: Record<Level, Record<number, { titleAr: string; instructionAr: string; instructionDe: string }>> = {
  B2: {
    1: {
      titleAr: "أخبار إذاعية — الفهم العام",
      instructionAr: "ستسمع 5 أخبار قصيرة، وعندك 5 عبارات. اقرأ العبارات أولًا (30 ثانية في الامتحان)، ثم استمع مرة واحدة وقرّر: richtig أم falsch؟",
      instructionDe: "Sie hören fünf Nachrichten. Dazu lösen Sie fünf Aufgaben. Sie hören die Nachrichten nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 30 Sekunden Zeit.",
    },
    2: {
      titleAr: "مقابلة إذاعية — فهم التفاصيل",
      instructionAr: "اقرأ العبارات العشر أولًا (60 ثانية في الامتحان)، ثم استمع إلى المقابلة مرة واحدة. العبارات مرتبة بنفس ترتيب المعلومات في الحوار.",
      instructionDe: "Sie hören ein Interview. Dazu lösen Sie zehn Aufgaben. Sie hören das Interview nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 60 Sekunden Zeit.",
    },
    3: {
      titleAr: "إعلانات وحوارات قصيرة — الفهم الانتقائي",
      instructionAr: "ستسمع 5 نصوص قصيرة (إعلانات ورسائل صوتية وحوارات). ركّز على الأسماء والأرقام والأوقات، واستمع مرة واحدة كما في الامتحان.",
      instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.",
    },
  },
  B1: {
    1: {
      titleAr: "آراء قصيرة — الفهم العام",
      instructionAr: "ستسمع 5 نصوص قصيرة حول موضوع واحد، وكل نص مرة واحدة فقط كما في الامتحان. اقرأ العبارات الخمس أولًا (30 ثانية)، ثم قرّر بعد كل نص: richtig أم falsch؟",
      instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 30 Sekunden Zeit.",
    },
    2: {
      titleAr: "محادثة — فهم التفاصيل",
      instructionAr: "اقرأ العبارات العشر أولًا (60 ثانية في الامتحان)، ثم استمع إلى المحادثة مرتين كما في الامتحان الحقيقي. العبارات مرتبة بنفس ترتيب المعلومات في الحوار.",
      instructionDe: "Sie hören ein Gespräch. Dazu lösen Sie zehn Aufgaben. Sie hören das Gespräch zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 60 Sekunden Zeit.",
    },
    3: {
      titleAr: "إعلانات قصيرة — الفهم الانتقائي",
      instructionAr: "ستسمع 5 إعلانات قصيرة (محطة، رسالة صوتية، تنبيهات)، وكل إعلان مرتين كما في الامتحان الحقيقي. ركّز على الأسماء والأرقام والأوقات والأماكن.",
      instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.",
    },
  },
};

function hoeren(level: Level, set: number, teil: 1 | 2 | 3, themeAr: string, audio: string[], qs: Q[]): Exercise {
  const meta = META[level][teil]!;
  const hoerAr = level === "B2"
    ? "في الامتحان الحقيقي تسمع كل نص مرة واحدة فقط."
    : teil >= 2
      ? "في الامتحان الحقيقي تسمع كل نص في هذا الجزء مرتين."
      : "في الامتحان الحقيقي تسمع كل نص في هذا الجزء مرة واحدة فقط.";
  return {
    id: `${level.toLowerCase()}-extra-hoeren-set${set}-teil${teil}`,
    level, section: "Hören", teil,
    titleAr: `مجموعة إضافية ${set} · Teil ${teil} — ${meta.titleAr} (${themeAr})`,
    instructionAr: meta.instructionAr,
    instructionDe: meta.instructionDe,
    minutes: level === "B2" ? 8 : 10, points: 25,
    audio,
    audioNoteAr: `${hoerAr} الصوت هنا ألماني مولّد في المتصفح من نص أصلي للمنصة، وليس تسجيل telc. النص الكامل (Transkript) يظهر بعد التصحيح.`,
    questions: qs.map(([prompt, richtig, explainAr], i) => ({
      prompt: `${i + 1}. ${prompt}`, options: RF, answer: richtig ? 0 : 1, explainAr,
    })),
  };
}

export const EXTRA_HOEREN_D: Exercise[] = [
  // ================= B2 المجموعة 1: طقس ومطار وأسعار وقطار ومدرسة =================
  hoeren("B2", 1, 1, "طقس ومطار ومتحف وقطار ومدرسة", [
    "Nachricht eins: Der Wetterdienst warnt für die Nacht von Freitag auf Samstag vor schweren Sturmböen an der Nordseeküste. Die Windgeschwindigkeiten können bis zu einhundertzehn Stundenkilometer erreichen. Fähren zu den Inseln fallen am Samstagvormittag aus, nicht jedoch am Sonntag.",
    "Nachricht zwei: Der Flughafen unserer Stadt bietet ab Mai eine neue Direktverbindung nach Lissabon an. Die Flüge starten jeweils dienstags und freitags am frühen Morgen. Der Rückflug landet jeweils am späten Abend desselben Tages.",
    "Nachricht drei: Das Stadtmuseum erhöht ab Januar seine Eintrittspreise. Erwachsene zahlen künftig zwölf statt bisher zehn Euro. Für Kinder und Jugendliche unter achtzehn Jahren bleibt der Eintritt dagegen kostenlos, und auch der erste Sonntag im Monat ist für alle frei.",
    "Nachricht vier: Wegen Bauarbeiten ist die Zugstrecke zwischen unserer Stadt und dem Nachbarort am kommenden Wochenende komplett gesperrt. Ersatzbusse fahren alle dreißig Minuten ab dem Bahnhofsvorplatz. Die Fahrzeit verlängert sich um etwa zwanzig Minuten.",
    "Nachricht fünf: An zwanzig Grundschulen der Region beginnt ein Pilotprojekt für kostenloses Schulessen. Alle Kinder erhalten ein warmes Mittagessen, unabhängig vom Einkommen der Eltern. Nach einem Jahr entscheidet die Stadt, ob das Angebot dauerhaft bleibt.",
  ], [
    ["Die Fähren zu den Inseln fallen am Samstagvormittag aus.", true, "النص: «Fähren zu den Inseln fallen am Samstagvormittag aus, nicht jedoch am Sonntag». انتبه: الإلغاء صباح السبت ماشي الأحد. إذن richtig."],
    ["Die neuen Flüge nach Lissabon starten dienstags und freitags.", true, "«Die Flüge starten jeweils dienstags und freitags am frühen Morgen» — يومان فقط في الأسبوع. إذن richtig."],
    ["Kinder und Jugendliche zahlen im Stadtmuseum ab Januar zwölf Euro.", false, "الثمن الجديد للبالغين: «Erwachsene zahlen künftig zwölf Euro»، أما من هم دون ثمانية عشر فالدخول «bleibt kostenlos». إذن falsch."],
    ["Die Ersatzbusse fahren alle dreißig Minuten.", true, "سمعت حرفيًا: «Ersatzbusse fahren alle dreißig Minuten ab dem Bahnhofsvorplatz». إذن richtig."],
    ["Das kostenlose Schulessen ist bereits ein dauerhaftes Angebot.", false, "هذا غير مشروع تجريبي: «beginnt ein Pilotprojekt» وبعد عام تقرر المدينة «ob das Angebot dauerhaft bleibt». إذن falsch."],
  ]),
  hoeren("B2", 1, 2, "مقابلة مع مستشارة في مركز حماية المستهلك", [
    "Moderatorin: Frau Aydin, Sie beraten seit zwölf Jahren in der Verbraucherzentrale. Mit welchen Problemen kommen die Menschen am häufigsten zu Ihnen?",
    "Frau Aydin: An erster Stelle stehen falsche Rechnungen, vor allem von Handy- und Stromanbietern. Danach kommen Verträge, die die Leute am Telefon abgeschlossen haben, ohne es richtig zu verstehen.",
    "Moderatorin: Was sollten Kundinnen und Kunden tun, wenn eine Rechnung nicht stimmt?",
    "Frau Aydin: Zuerst die Rechnung genau prüfen und den Vertrag danebenlegen. Dann schriftlich widersprechen, am besten per E-Mail, damit man einen Beweis hat. Nur anzurufen reicht oft nicht, weil man später nichts beweisen kann.",
    "Moderatorin: Viele zahlen trotzdem sofort, aus Angst vor Mahnungen. Ist das falsch?",
    "Frau Aydin: Wer eine falsche Rechnung bezahlt, bekommt sein Geld nur schwer zurück. Besser ist es, den unstrittigen Teil zu zahlen und den Rest schriftlich zu bestreiten. Eine Mahnung allein ist noch kein Gerichtsurteil.",
    "Moderatorin: Am Telefon werden oft Verträge verkauft. Kann man da wieder herauskommen?",
    "Frau Aydin: Ja, bei Verträgen am Telefon gilt ein Widerrufsrecht von vierzehn Tagen. Die Frist beginnt erst, wenn man die Unterlagen schriftlich erhalten hat. Viele wissen das nicht und zahlen jahrelang für etwas, das sie nie wollten.",
    "Moderatorin: Was kostet eine Beratung bei Ihnen?",
    "Frau Aydin: Eine kurze Auskunft am Telefon ist kostenlos. Ein ausführliches Beratungsgespräch kostet fünfundzwanzig Euro, für Menschen mit geringem Einkommen nur zehn Euro. Niemand wird bei uns weggeschickt, weil er nicht zahlen kann.",
    "Moderatorin: Sie bieten auch Beratung auf Arabisch und Türkisch an. Warum?",
    "Frau Aydin: Weil viele Menschen Verträge unterschreiben, die sie sprachlich nicht ganz verstehen. Seit zwei Jahren haben wir Beraterinnen für beide Sprachen, und die Nachfrage ist groß. Verträge sollte man nur unterschreiben, wenn man jeden Satz versteht.",
    "Moderatorin: Ihr wichtigster Tipp zum Schluss?",
    "Frau Aydin: Nichts am Telefon sofort zusagen und nie unter Zeitdruck unterschreiben. Seriöse Firmen geben einem immer Zeit zum Nachdenken. Wer Druck macht, hat meistens etwas zu verbergen.",
  ], [
    ["Frau Aydin arbeitet seit zwölf Jahren in der Verbraucherzentrale.", true, "المقدّمة قالت: «Sie beraten seit zwölf Jahren in der Verbraucherzentrale». إذن richtig."],
    ["Die meisten Menschen kommen wegen falscher Rechnungen.", true, "«An erster Stelle stehen falsche Rechnungen, vor allem von Handy- und Stromanbietern». إذن richtig."],
    ["Frau Aydin empfiehlt, bei einer falschen Rechnung schriftlich zu widersprechen.", true, "نصحت: «schriftlich widersprechen, am besten per E-Mail»، لأن «Nur anzurufen reicht oft nicht». إذن richtig."],
    ["Wer eine falsche Rechnung bezahlt, bekommt sein Geld leicht zurück.", false, "قالت: «bekommt sein Geld nur schwer zurück» — بصعوبة ماشي بسهولة. إذن falsch."],
    ["Bei Verträgen am Telefon kann man vierzehn Tage lang widerrufen.", true, "«bei Verträgen am Telefon gilt ein Widerrufsrecht von vierzehn Tagen». إذن richtig."],
    ["Die Widerrufsfrist beginnt sofort nach dem Telefonat.", false, "الأجل يبدأ «erst, wenn man die Unterlagen schriftlich erhalten hat» — بعد وصول الوثائق. إذن falsch."],
    ["Ein ausführliches Beratungsgespräch kostet immer fünfundzwanzig Euro.", false, "لذوي الدخل الضعيف «nur zehn Euro»، وكلمة «immer» هي الفخ. إذن falsch."],
    ["Die Beratung auf Arabisch und Türkisch gibt es seit zehn Jahren.", false, "العدد: «Seit zwei Jahren haben wir Beraterinnen für beide Sprachen» — عامان ماشي عشرة. إذن falsch."],
    ["Frau Aydin rät, Verträge nur zu unterschreiben, wenn man alles versteht.", true, "«Verträge sollte man nur unterschreiben, wenn man jeden Satz versteht». إذن richtig."],
    ["Wer Kunden unter Zeitdruck setzt, hat meistens etwas zu verbergen.", true, "قالت: «Seriöse Firmen geben einem immer Zeit zum Nachdenken. Wer Druck macht, hat meistens etwas zu verbergen». إذن richtig."],
  ]),
  hoeren("B2", 1, 3, "فندق ومطعم ومسرح ودورة ومطار", [
    "Guten Abend, hier ist das Hotel Seeblick. Ihre Reservierung für zwei Nächte ab Freitag ist bestätigt. Die Rezeption ist bis dreiundzwanzig Uhr besetzt. Falls Sie später ankommen, rufen Sie uns bitte vorher an, damit wir Ihnen den Schlüsselcode schicken.",
    "Hallo, hier ist das Restaurant Olive. Sie hatten für Samstag um neunzehn Uhr einen Tisch für vier Personen reserviert. Leider können wir Ihnen nur noch einen Tisch um einundzwanzig Uhr anbieten. Bitte bestätigen Sie den neuen Termin bis morgen Mittag.",
    "Liebe Theaterbesucherinnen und Theaterbesucher, die Vorstellung heute Abend muss wegen Erkrankung einer Schauspielerin leider ausfallen. Ihre Karten behalten ihre Gültigkeit für den Ersatztermin am nächsten Donnerstag oder Sie erhalten Ihr Geld an der Kasse zurück.",
    "Guten Tag, hier ist die Volkshochschule. Der Kochkurs am Dienstagabend ist bereits ausgebucht. Es gibt aber noch freie Plätze im gleichen Kurs am Donnerstag. Die Kursgebühr beträgt fünfundvierzig Euro, die Zutaten sind darin nicht enthalten.",
    "Achtung, eine Durchsage für die Passagiere nach Madrid: Ihr Flug hat wegen Nebels etwa neunzig Minuten Verspätung. Das Boarding beginnt voraussichtlich um siebzehn Uhr vierzig an Gate A drei. Bitte bleiben Sie in der Nähe des Gates.",
  ], [
    ["Die Rezeption des Hotels ist die ganze Nacht besetzt.", false, "الاستقبال «bis dreiundzwanzig Uhr besetzt» فقط، وبعدها يرسلون رمز المفتاح. إذن falsch."],
    ["Das Restaurant kann den Tisch am Samstag um neunzehn Uhr anbieten.", false, "المطعم يقدر يعطي غير «einen Tisch um einundzwanzig Uhr» بدل التاسعة عشرة. إذن falsch."],
    ["Die Theaterkarten gelten auch für den Ersatztermin.", true, "«Ihre Karten behalten ihre Gültigkeit für den Ersatztermin am nächsten Donnerstag». إذن richtig."],
    ["Die Zutaten sind nicht in der Kursgebühr enthalten.", true, "النص صريح: «Die Kursgebühr beträgt fünfundvierzig Euro, die Zutaten sind darin nicht enthalten». إذن richtig."],
    ["Der Flug nach Madrid verspätet sich um etwa neunzig Minuten.", true, "«Ihr Flug hat wegen Nebels etwa neunzig Minuten Verspätung». إذن richtig."],
  ]),

  // ================= B2 المجموعة 2: تسوق وعمل وعطلة وطاقة وأوقات العمل =================
  hoeren("B2", 2, 1, "تسوق وعمل وعطلات وفواتير الطاقة والمصالح", [
    "Nachricht eins: Der Einzelhandel in der Innenstadt meldet für den vergangenen Monat ein Umsatzplus von drei Prozent. Besonders gut liefen Schuhe und Kleidung. Händler führen das auf das milde Wetter und mehrere verkaufsoffene Sonntage zurück.",
    "Nachricht zwei: Fünfzig Unternehmen der Region testen ab März die Vier-Tage-Woche bei vollem Gehalt. Nach sechs Monaten soll ausgewertet werden, ob die Produktivität gleich bleibt. Gewerkschaften begrüßen den Versuch, Arbeitgeberverbände äußern sich skeptisch.",
    "Nachricht drei: Reisebüros berichten von deutlich mehr Buchungen für den kommenden Sommer als im Vorjahr. Gefragt sind vor allem Reisen ans Mittelmeer. Wer früh bucht, spart nach Angaben der Büros bis zu zwanzig Prozent gegenüber dem Vorjahr.",
    "Nachricht vier: Viele Haushalte erhalten in diesen Wochen ihre Jahresrechnung für Strom und Gas. Energieberater empfehlen, den Verbrauch genau zu prüfen und Tarife zu vergleichen. Ein Wechsel des Anbieters kann mehrere hundert Euro im Jahr sparen.",
    "Nachricht fünf: Das Bürgeramt öffnet ab April auch am Samstagvormittag, zunächst von neun bis dreizehn Uhr. Termine für den Samstag können nur online gebucht werden. Unter der Woche bleibt die Öffnung ohne Termin möglich.",
  ], [
    ["Der Umsatz im Einzelhandel ist um drei Prozent gestiegen.", true, "النص يقول «ein Umsatzplus von drei Prozent» أي ارتفع بنسبة ثلاثة في المئة. إذن richtig."],
    ["Bei der Vier-Tage-Woche bekommen die Beschäftigten weniger Gehalt.", false, "التجربة «bei vollem Gehalt» — الراتب كامل. إذن falsch."],
    ["Wer früh bucht, kann bis zu zwanzig Prozent sparen.", true, "«Wer früh bucht, spart ... bis zu zwanzig Prozent». إذن richtig."],
    ["Ein Wechsel des Anbieters kann mehrere hundert Euro im Jahr sparen.", true, "«Ein Wechsel des Anbieters kann mehrere hundert Euro im Jahr sparen» — لهذا ينصح المستشارون بالمقارنة. إذن richtig."],
    ["Samstagstermine im Bürgeramt kann man nur online buchen.", true, "«Termine für den Samstag können nur online gebucht werden». إذن richtig."],
  ]),
  hoeren("B2", 2, 2, "مقابلة مع صاحبة مطعم عن الأسعار والخدمة", [
    "Moderator: Frau Romano, Sie führen seit acht Jahren ein italienisches Restaurant in der Altstadt. Wie haben sich die Preise bei Ihnen entwickelt?",
    "Frau Romano: Wir mussten die Preise in den letzten zwei Jahren zweimal erhöhen, insgesamt um etwa fünfzehn Prozent. Allein Olivenöl und Käse sind viel teurer geworden. Trotzdem kommen unsere Stammgäste weiter, weil sie wissen, dass wir ehrlich kochen.",
    "Moderator: Gibt es Gäste, die sich beschweren?",
    "Frau Romano: Selten über die Qualität, eher über die Preise. Deshalb bieten wir mittags ein Menü für zwölf Euro an, mit Suppe, Hauptgericht und Kaffee. Abends sind die Gerichte teurer, dafür ist die Auswahl größer.",
    "Moderator: Sie haben Ihr Restaurant sonntags geschlossen. Warum?",
    "Frau Romano: Weil mein Team einen festen freien Tag braucht. Früher hatten wir sieben Tage geöffnet, und die Leute waren erschöpft. Seit der Sonntag frei ist, ist die Stimmung besser und wir haben weniger Krankmeldungen.",
    "Moderator: Finden Sie genug Personal?",
    "Frau Romano: Das ist unser größtes Problem. Zwei Stellen in der Küche sind seit Monaten frei. Wir zahlen über Tarif und bieten geregelte Arbeitszeiten, aber Köche sind überall gesucht. Deshalb bilde ich jetzt selbst einen Auszubildenden aus.",
    "Moderator: Viele Restaurants setzen auf Lieferdienste. Sie auch?",
    "Frau Romano: Nein, bewusst nicht. Unsere Pasta schmeckt frisch am Tisch am besten, nicht nach zwanzig Minuten im Karton. Außerdem behalten die Plattformen bis zu dreißig Prozent vom Preis. Das lohnt sich für uns nicht.",
    "Moderator: Was machen Sie gegen Lebensmittelverschwendung?",
    "Frau Romano: Wir planen die Mengen genau und bieten ab einundzwanzig Uhr die übrigen Gerichte zum halben Preis an. Was dann noch bleibt, geben wir an eine soziale Einrichtung. Weggeworfen wird bei uns fast nichts.",
    "Moderator: Und Ihr Plan für die Zukunft?",
    "Frau Romano: Nächstes Jahr renovieren wir die Küche, aber größer werden wir nicht. Lieber vierzig Plätze und zufriedene Gäste als ein großer Saal mit schlechter Stimmung.",
  ], [
    ["Frau Romano führt das Restaurant seit acht Jahren.", true, "المقدّم: «Sie führen seit acht Jahren ein italienisches Restaurant». إذن richtig."],
    ["Die Preise sind insgesamt um etwa fünfzig Prozent gestiegen.", false, "الارتفاع «insgesamt um etwa fünfzehn Prozent» — خمسة عشر ماشي خمسين. إذن falsch."],
    ["Das Mittagsmenü kostet zwölf Euro und enthält auch Kaffee.", true, "«mittags ein Menü für zwölf Euro an, mit Suppe, Hauptgericht und Kaffee». إذن richtig."],
    ["Das Restaurant ist sonntags geöffnet.", false, "المقدّم قال «Sie haben Ihr Restaurant sonntags geschlossen» وهي أكدت السبب. إذن falsch."],
    ["Seit dem freien Sonntag gibt es weniger Krankmeldungen im Team.", true, "قالت: «Seit der Sonntag frei ist, ist die Stimmung besser und wir haben weniger Krankmeldungen». إذن richtig."],
    ["In der Küche sind alle Stellen besetzt.", false, "«Zwei Stellen in der Küche sind seit Monaten frei». إذن falsch."],
    ["Frau Romano nutzt Lieferdienste, um mehr zu verkaufen.", false, "قالت «Nein, bewusst nicht» وشرحت السببين: الطعم ونسبة المنصات. إذن falsch."],
    ["Die Plattformen behalten bis zu dreißig Prozent vom Preis.", true, "«die Plattformen behalten bis zu dreißig Prozent vom Preis». إذن richtig."],
    ["Übrige Gerichte werden ab einundzwanzig Uhr zum halben Preis angeboten.", true, "«bieten ab einundzwanzig Uhr die übrigen Gerichte zum halben Preis an». إذن richtig."],
    ["Sie möchte nächstes Jahr die Küche renovieren.", true, "«Nächstes Jahr renovieren wir die Küche, aber größer werden wir nicht» — تجديد بلا توسعة. إذن richtig."],
  ]),
  hoeren("B2", 2, 3, "محطة وطبيب وعرض ودعوة وخدمة حرفي", [
    "Achtung am Bahnhof: Der Intercity nach Frankfurt fährt heute nicht von Gleis zwei, sondern von Gleis neun ab. Der Zug hat außerdem etwa fünfzehn Minuten Verspätung. Bitte achten Sie auf die Anzeigen am Bahnsteig.",
    "Guten Tag, hier ist die Praxis Dr. Yilmaz. Ihr Kontrolltermin am Mittwoch um acht Uhr dreißig muss leider verschoben werden, weil der Doktor erkrankt ist. Wir bieten Ihnen Freitag um zehn Uhr fünfzehn an. Bitte rufen Sie zur Bestätigung zurück.",
    "Liebe Kundinnen und Kunden, unser Wochenangebot: Alle Winterjacken sind diese Woche um vierzig Prozent reduziert, aber nur solange der Vorrat reicht. Die Aktion endet am Samstag, nicht erst am Montag.",
    "Hallo Sara, hier ist Miriam. Ich lade dich herzlich zu meiner Einweihungsfeier am Samstag ab achtzehn Uhr ein. Bring bitte nichts mit, für Essen und Getränke ist gesorgt. Nur gute Laune ist Pflicht. Ruf mich an, wenn du die neue Adresse brauchst.",
    "Guten Tag, hier ist der Kundenservice der Firma Heizung und Bad. Der Techniker kommt am Donnerstag zwischen vierzehn und sechzehn Uhr zu Ihnen. Bitte sorgen Sie dafür, dass jemand zu Hause ist. Die Anfahrt ist für Sie kostenlos, die Reparatur wird nach Aufwand berechnet.",
  ], [
    ["Der Intercity nach Frankfurt fährt von Gleis zwei ab.", false, "الإعلان: «nicht von Gleis zwei, sondern von Gleis neun». إذن falsch."],
    ["Der neue Termin beim Arzt ist am Freitag um zehn Uhr fünfzehn.", true, "«Wir bieten Ihnen Freitag um zehn Uhr fünfzehn an». إذن richtig."],
    ["Die Aktion für Winterjacken endet am Montag.", false, "«Die Aktion endet am Samstag, nicht erst am Montag». إذن falsch."],
    ["Sara soll etwas zu essen zur Feier mitbringen.", false, "ميريام قالت «Bring bitte nichts mit, für Essen und Getränke ist gesorgt». إذن falsch."],
    ["Die Anfahrt des Technikers ist kostenlos.", true, "«Die Anfahrt ist für Sie kostenlos» — اللي يتحسب هو الإصلاح حسب الجهد فقط. إذن richtig."],
  ]),

  // ================= B2 المجموعة 3: سينما ومسرح ودورات وفواتير وتذاكر =================
  hoeren("B2", 3, 1, "سينما ومسرح وتكوين وفواتير وتذاكر نقل", [
    "Nachricht eins: Die Kinos der Stadt verzeichneten im vergangenen Jahr rund eine Million Besucherinnen und Besucher, zehn Prozent mehr als im Vorjahr. Besonders Familienfilme und deutsche Produktionen waren gefragt. Trotzdem bleibt das Ergebnis unter dem Niveau vor der Pandemie.",
    "Nachricht zwei: Das Stadttheater eröffnet die neue Spielzeit mit einer modernen Inszenierung eines klassischen Stücks. Die Premiere am Freitag ist bereits ausverkauft. Für die Vorstellungen im Oktober gibt es noch Karten, auch zu ermäßigten Preisen für Studierende.",
    "Nachricht drei: Die Agentur für Arbeit fördert ab sofort Weiterbildungskurse für Beschäftigte mit bis zu achtzig Prozent der Kosten. Voraussetzung ist, dass der Kurs mindestens einhundertzwanzig Stunden umfasst. Anträge können online gestellt werden.",
    "Nachricht vier: Rund ein Drittel der Haushalte muss nach der Jahresabrechnung für Heizung Geld nachzahlen, im Durchschnitt zweihundertvierzig Euro. Grund sind die kalten Wintermonate. Wer seine Rechnung nicht auf einmal zahlen kann, darf Raten vereinbaren.",
    "Nachricht fünf: Das Deutschlandticket bleibt auch im kommenden Jahr bei neunundvierzig Euro im Monat. Bund und Länder einigten sich nach langen Verhandlungen auf die Finanzierung. Eine Preiserhöhung ist frühestens im übernächsten Jahr möglich.",
  ], [
    ["Die Zahl der Kinobesucher ist um zehn Prozent gestiegen.", true, "«zehn Prozent mehr als im Vorjahr». إذن richtig."],
    ["Für die Premiere am Freitag gibt es noch Karten.", false, "«Die Premiere am Freitag ist bereits ausverkauft» — التذاكر باقية غير لعروض أكتوبر. إذن falsch."],
    ["Die Förderung übernimmt bis zu achtzig Prozent der Kurskosten.", true, "الدعم «mit bis zu achtzig Prozent der Kosten» — ماشي الكل، وبشرط دورة من مئة وعشرين ساعة على الأقل. إذن richtig."],
    ["Alle Haushalte müssen für die Heizung nachzahlen.", false, "غير «Rund ein Drittel der Haushalte» — الثلث تقريبًا، وكلمة «alle» فخ. إذن falsch."],
    ["Das Deutschlandticket wird im kommenden Jahr teurer.", false, "«bleibt auch im kommenden Jahr bei neunundvierzig Euro». إذن falsch."],
  ]),
  hoeren("B2", 3, 2, "مقابلة مع مدير متحف عن الدخول والأوقات والإشهار", [
    "Moderatorin: Herr Lindner, Sie leiten seit drei Jahren das Kunstmuseum. Wie viele Menschen besuchen Ihr Haus im Jahr?",
    "Herr Lindner: Etwa einhundertachtzigtausend. Vor der Pandemie waren es über zweihunderttausend. Wir sind also noch nicht ganz zurück, aber die Zahlen steigen jedes Jahr.",
    "Moderatorin: Sie haben die Öffnungszeiten verändert. Was ist neu?",
    "Herr Lindner: Früher schlossen wir um achtzehn Uhr, jetzt bleiben wir donnerstags und freitags bis einundzwanzig Uhr geöffnet. Viele Berufstätige kommen erst nach der Arbeit. Am Montag bleibt das Museum wie in fast allen Häusern geschlossen.",
    "Moderatorin: Der Eintritt kostet vierzehn Euro. Ist das nicht zu teuer?",
    "Herr Lindner: Für Erwachsene ohne Ermäßigung ja, das ist viel. Deshalb gibt es jeden ersten Sonntag im Monat freien Eintritt, und Studierende zahlen die Hälfte. Außerdem arbeiten wir an einem günstigen Jahresticket für Familien.",
    "Moderatorin: Wie machen Sie Werbung für Ihre Ausstellungen?",
    "Herr Lindner: Früher vor allem mit Plakaten und Zeitungsanzeigen. Heute erreichen wir junge Leute über kurze Videos in sozialen Netzwerken. Aber ehrlich gesagt: Die beste Werbung sind zufriedene Besucher, die es weitererzählen.",
    "Moderatorin: Sie bieten Führungen auf mehreren Sprachen an?",
    "Herr Lindner: Ja, auf Deutsch, Englisch und seit letztem Jahr auch auf Arabisch. Die arabischen Führungen am Samstag sind fast immer ausgebucht. Viele Familien kommen deshalb zum ersten Mal ins Museum.",
    "Moderatorin: Was war Ihre erfolgreichste Ausstellung?",
    "Herr Lindner: Eine Ausstellung über die Geschichte der Fotografie mit über sechzigtausend Besuchern. Interessant war: Die meisten waren nicht älter als dreißig. Junge Menschen interessieren sich sehr wohl für Museen, wenn die Themen sie ansprechen.",
    "Moderatorin: Was wünschen Sie sich von der Stadt?",
    "Herr Lindner: Mehr Geld für Bildung und Vermittlung, nicht nur für große Ausstellungen. Ein Museum ist kein Lager für Bilder, sondern ein Ort zum Lernen für alle.",
  ], [
    ["Herr Lindner leitet das Museum seit drei Jahren.", true, "المقدّمة: «Sie leiten seit drei Jahren das Kunstmuseum». إذن richtig."],
    ["Heute kommen mehr Besucher als vor der Pandemie.", false, "الآن «einhundertachtzigtausend» وقبل الجائحة «über zweihunderttausend»، وقال «noch nicht ganz zurück». إذن falsch."],
    ["Das Museum ist donnerstags und freitags bis einundzwanzig Uhr geöffnet.", true, "«jetzt bleiben wir donnerstags und freitags bis einundzwanzig Uhr geöffnet». إذن richtig."],
    ["Am Montag ist das Museum geöffnet.", false, "«Am Montag bleibt das Museum ... geschlossen». إذن falsch."],
    ["Studierende zahlen den vollen Eintrittspreis.", false, "«Studierende zahlen die Hälfte» — النصف فقط. إذن falsch."],
    ["Jeden ersten Sonntag im Monat ist der Eintritt frei.", true, "«jeden ersten Sonntag im Monat freien Eintritt». إذن richtig."],
    ["Die beste Werbung sind für Herrn Lindner zufriedene Besucher.", true, "قال: «Die beste Werbung sind zufriedene Besucher, die es weitererzählen» — ماشي الملصقات. إذن richtig."],
    ["Führungen auf Arabisch gibt es seit zehn Jahren.", false, "«seit letztem Jahr auch auf Arabisch» — منذ العام الماضي فقط. إذن falsch."],
    ["Die Fotoausstellung hatte über sechzigtausend Besucher.", true, "«mit über sechzigtausend Besuchern». إذن richtig."],
    ["Er wünscht sich von der Stadt nur Geld für große Ausstellungen.", false, "طلب «Mehr Geld für Bildung und Vermittlung, nicht nur für große Ausstellungen». إذن falsch."],
  ]),
  hoeren("B2", 3, 3, "مدرسة وعمل وتسوق وطقس وقطار", [
    "Liebe Eltern, der Informationsabend zum Übergang auf die weiterführende Schule findet am Dienstag um neunzehn Uhr dreißig in der Aula statt, nicht wie angekündigt in der Turnhalle. Bitte bringen Sie die Einladung mit der Raumnummer mit.",
    "Guten Tag, hier ist Frau Berger aus der Personalabteilung. Die Besprechung mit der Geschäftsführung wird von Donnerstag auf Freitag um elf Uhr verschoben. Der Raum bleibt derselbe. Bitte bestätigen Sie kurz per E-Mail, ob Sie teilnehmen können.",
    "Liebe Kundinnen und Kunden, unser Kaufhaus hat in der Adventszeit bis einundzwanzig Uhr geöffnet, samstags sogar bis zweiundzwanzig Uhr. Am vierundzwanzigsten Dezember schließen wir bereits um vierzehn Uhr. Wir wünschen Ihnen eine schöne Vorweihnachtszeit.",
    "Und nun das Wetter: Morgen bleibt es zunächst trocken und sonnig bei bis zu achtzehn Grad. Am Nachmittag ziehen von Westen Wolken auf, und am Abend kann es vereinzelt regnen. Ein Regenschirm ist für den Abend also keine schlechte Idee.",
    "Achtung, eine Information der Bahn: Der Regionalzug nach Süden hat wegen einer Signalstörung etwa fünfundzwanzig Minuten Verspätung. Reisende mit Anschluss in Richtung Berge steigen bitte in den bereitstehenden Ersatzzug auf Gleis vier um.",
  ], [
    ["Der Informationsabend findet in der Turnhalle statt.", false, "«in der Aula statt, nicht wie angekündigt in der Turnhalle». إذن falsch."],
    ["Die Besprechung wurde auf Freitag um elf Uhr verschoben.", true, "«wird von Donnerstag auf Freitag um elf Uhr verschoben». إذن richtig."],
    ["Das Kaufhaus schließt am vierundzwanzigsten Dezember um vierzehn Uhr.", true, "«Am vierundzwanzigsten Dezember schließen wir bereits um vierzehn Uhr». إذن richtig."],
    ["Morgen kann es am Abend vereinzelt regnen.", true, "في الصباح «trocken und sonnig»، وبعد الظهر غيوم، و«am Abend kann es vereinzelt regnen». إذن richtig."],
    ["Reisende mit Anschluss sollen auf Gleis vier umsteigen.", true, "«steigen bitte in den bereitstehenden Ersatzzug auf Gleis vier um». إذن richtig."],
  ]),

  // ================= B1 المجموعة 1: آراء التسوق، مكتب سفر، إعلانات =================
  hoeren("B1", 1, 1, "آراء: التسوق في المحلات أم عبر الإنترنت؟", [
    "Text eins: Ich heiße Claudia und kaufe Kleidung am liebsten im Geschäft in der Stadt. Dort kann ich alles anprobieren und sehe die Farben richtig. Online bestelle ich nur Bücher, weil die immer passen.",
    "Text zwei: Ich bin Omar. Ich kaufe fast alles online, weil ich wenig Zeit habe. Die Pakete kommen direkt zu mir nach Hause. Nur Lebensmittel kaufe ich im Supermarkt, weil ich Obst und Gemüse selbst aussuchen möchte.",
    "Text drei: Mein Name ist Frau Schneider, ich bin siebzig Jahre alt. Ich kaufe nur im Laden ein, weil ich keinen Computer habe. Die Verkäuferin kennt mich und hilft mir immer. Das finde ich persönlich und nett.",
    "Text vier: Ich heiße Ben und bin Student. Online ist oft billiger, aber die Rücksendungen nerven mich. Schuhe bestelle ich nie online, weil sie oft nicht passen. Dafür kaufe ich Technik immer im Internet, weil die Preise dort besser sind.",
    "Text fünf: Ich bin Amina und habe zwei kleine Kinder. Für mich ist Online-Shopping perfekt, weil ich mit den Kindern nicht lange in Geschäften bleiben kann. Aber einmal im Monat gehe ich allein in die Stadt und kaufe in Ruhe ein. Das ist meine freie Zeit.",
  ], [
    ["Claudia bestellt Kleidung am liebsten online.", false, "قالت: «kaufe Kleidung am liebsten im Geschäft in der Stadt»، وعبر الإنترنت غير الكتب. إذن falsch."],
    ["Omar kauft Lebensmittel im Supermarkt.", true, "«Nur Lebensmittel kaufe ich im Supermarkt». إذن richtig."],
    ["Frau Schneider kauft online ein, weil sie einen Computer hat.", false, "قالت: «Ich kaufe nur im Laden ein, weil ich keinen Computer habe». إذن falsch."],
    ["Ben bestellt Schuhe oft online.", false, "قال: «Schuhe bestelle ich nie online, weil sie oft nicht passen». إذن falsch."],
    ["Amina geht einmal im Monat allein in der Stadt einkaufen.", true, "«einmal im Monat gehe ich allein in die Stadt und kaufe in Ruhe ein». إذن richtig."],
  ]),
  hoeren("B1", 1, 2, "محادثة في مكتب سفر: حجز عطلة", [
    "Beraterin: Guten Tag, willkommen im Reisebüro Sonnenschein. Wie kann ich Ihnen helfen?",
    "Herr Klein: Guten Tag. Meine Frau und ich möchten im September zwei Wochen Urlaub am Meer machen, am liebsten in Spanien.",
    "Beraterin: Im September ist es dort noch warm, aber nicht mehr so heiß wie im August. Möchten Sie ein Hotel direkt am Strand?",
    "Herr Klein: Ja, gern. Aber es soll nicht zu groß sein. Ein kleines Hotel mit Frühstück wäre perfekt. Abendessen brauchen wir nicht, wir gehen lieber in kleine Restaurants im Ort.",
    "Beraterin: Dann habe ich ein schönes Angebot: ein Familienhotel mit nur vierzig Zimmern, fünf Minuten vom Strand entfernt. Zwei Wochen mit Flug und Frühstück kosten für zwei Personen eintausendsechshundert Euro.",
    "Herr Klein: Das klingt gut. Ist der Flug direkt oder müssen wir umsteigen?",
    "Beraterin: Der Flug ist direkt und dauert etwa drei Stunden. Sie fliegen am Samstagmorgen um neun Uhr und kommen am Samstagabend zurück.",
    "Herr Klein: Und wie kommen wir vom Flughafen zum Hotel?",
    "Beraterin: Der Transfer mit dem Bus ist im Preis enthalten. Sie müssen nichts extra bezahlen. Nur die Kurtaxe zahlen Sie im Hotel, etwa zwei Euro pro Person und Nacht.",
    "Herr Klein: Kann ich die Reise auch später noch stornieren, wenn etwas passiert?",
    "Beraterin: Ja, bis dreißig Tage vor der Reise können Sie kostenlos stornieren. Danach kostet die Stornierung zwanzig Prozent vom Reisepreis.",
    "Herr Klein: Gut, dann buche ich das Angebot. Kann ich mit Karte bezahlen?",
    "Beraterin: Natürlich. Sie zahlen heute nur eine Anzahlung von zweihundert Euro, den Rest vier Wochen vor der Reise.",
  ], [
    ["Herr Klein möchte im September Urlaub machen.", true, "قال: «möchten im September zwei Wochen Urlaub am Meer machen». إذن richtig."],
    ["Das Paar möchte ein großes Hotel.", false, "قال: «es soll nicht zu groß sein. Ein kleines Hotel ... wäre perfekt». إذن falsch."],
    ["Das Paar möchte Abendessen im Hotel buchen.", false, "قال: «Abendessen brauchen wir nicht, wir gehen lieber in kleine Restaurants». إذن falsch."],
    ["Das Angebot kostet eintausendsechshundert Euro für zwei Personen.", true, "«kosten für zwei Personen eintausendsechshundert Euro». إذن richtig."],
    ["Sie müssen auf dem Flug umsteigen.", false, "«Der Flug ist direkt und dauert etwa drei Stunden». إذن falsch."],
    ["Der Transfer vom Flughafen zum Hotel ist im Preis enthalten.", true, "«Der Transfer mit dem Bus ist im Preis enthalten». إذن richtig."],
    ["Die Kurtaxe ist auch im Preis enthalten.", false, "«Nur die Kurtaxe zahlen Sie im Hotel» — تُدفع في الفندق زيادة. إذن falsch."],
    ["Bis dreißig Tage vor der Reise ist die Stornierung kostenlos.", true, "«bis dreißig Tage vor der Reise können Sie kostenlos stornieren». إذن richtig."],
    ["Herr Klein muss heute den ganzen Preis bezahlen.", false, "اليوم غير «eine Anzahlung von zweihundert Euro» والباقي قبل السفر بأربعة أسابيع. إذن falsch."],
    ["Herr Klein bucht das Angebot.", true, "قال في النهاية: «Gut, dann buche ich das Angebot». إذن richtig."],
  ]),
  hoeren("B1", 1, 3, "محطة ومطعم وطبيب وصيدلية وعرض", [
    "Achtung am Gleis fünf: Der Zug nach Hamburg fährt heute nicht um vierzehn Uhr, sondern erst um vierzehn Uhr zwanzig ab. Grund ist ein technisches Problem. Wir bitten um Ihr Verständnis.",
    "Guten Tag, hier ist das Restaurant Stadtgarten. Ihre Reservierung für Freitag um neunzehn Uhr für zwei Personen ist bestätigt. Wenn Sie einen Tisch am Fenster möchten, rufen Sie bitte kurz zurück.",
    "Guten Tag, hier ist die Praxis von Frau Dr. Weber. Ihr Termin am Montag um elf Uhr bleibt bestehen. Bitte kommen Sie zehn Minuten früher und bringen Sie Ihre Versichertenkarte mit.",
    "Eine Information der Apotheke am Markt: Wir haben ab sofort auch am Samstag bis achtzehn Uhr geöffnet, nicht mehr nur bis dreizehn Uhr. Am Sonntag bleibt die Apotheke geschlossen.",
    "Liebe Kundinnen und Kunden, unser Angebot der Woche: Frische Erdbeeren kosten heute nur zwei Euro fünfzig statt drei Euro fünfzig. Greifen Sie zu, das Angebot gilt nur heute.",
  ], [
    ["Der Zug nach Hamburg fährt um vierzehn Uhr ab.", false, "الإعلان: «nicht um vierzehn Uhr, sondern erst um vierzehn Uhr zwanzig». إذن falsch."],
    ["Die Reservierung im Restaurant ist für vier Personen.", false, "الحجز «für zwei Personen» — شخصان ماشي أربعة. إذن falsch."],
    ["Der Patient soll seine Versichertenkarte mitbringen.", true, "«bringen Sie Ihre Versichertenkarte mit». إذن richtig."],
    ["Die Apotheke ist am Sonntag geöffnet.", false, "«Am Sonntag bleibt die Apotheke geschlossen» — التمديد غير يوم السبت. إذن falsch."],
    ["Die Erdbeeren kosten heute drei Euro fünfzig.", false, "الثمن اليوم «nur zwei Euro fünfzig statt drei Euro fünfzig». إذن falsch."],
  ]),

  // ================= B1 المجموعة 2: آراء الدورة، فاتورة وخدمة، إعلانات =================
  hoeren("B1", 2, 1, "آراء: دورة اللغة الألمانية", [
    "Text eins: Ich heiße Yusuf und besuche einen Deutschkurs am Abend, weil ich tagsüber arbeite. Der Kurs ist von achtzehn bis einundzwanzig Uhr. Das ist anstrengend, aber die Lehrerin erklärt alles sehr gut.",
    "Text zwei: Ich bin Maria. Mein Kurs ist am Vormittag, und meine Kinder sind in dieser Zeit im Kindergarten. Ich lerne gern in einer Gruppe, weil wir viel zusammen sprechen. Nur die Hausaufgaben finde ich manchmal zu viel.",
    "Text drei: Mein Name ist Herr Petrov. Ich lerne Deutsch allein zu Hause mit einer App. Das ist günstig und ich kann lernen, wann ich will. Aber mir fehlt das Sprechen mit anderen Menschen.",
    "Text vier: Ich heiße Linh. Ich habe zuerst einen Online-Kurs gemacht, aber das war nichts für mich. Jetzt gehe ich in eine Sprachschule und bin viel motivierter. Der Kurs kostet mehr, aber ich lerne schneller.",
    "Text fünf: Ich bin Samir und bereite mich auf die B-eins-Prüfung vor. Mein Kurs dauert noch zwei Monate. Am schwersten finde ich das Schreiben, besonders die E-Mails. Hören und Lesen gehen schon ganz gut.",
  ], [
    ["Yusufs Deutschkurs ist am Vormittag.", false, "دورته مسائية: «einen Deutschkurs am Abend ... von achtzehn bis einundzwanzig Uhr». إذن falsch."],
    ["Marias Kinder sind während des Kurses im Kindergarten.", true, "«meine Kinder sind in dieser Zeit im Kindergarten». إذن richtig."],
    ["Herr Petrov lernt Deutsch in einer Sprachschule.", false, "قال: «Ich lerne Deutsch allein zu Hause mit einer App». إذن falsch."],
    ["Linh lernt im Online-Kurs schneller als in der Sprachschule.", false, "العكس: في مدرسة اللغة «lerne ich schneller». إذن falsch."],
    ["Samir findet das Schreiben am schwersten.", true, "«Am schwersten finde ich das Schreiben, besonders die E-Mails». إذن richtig."],
  ]),
  hoeren("B1", 2, 2, "مكالمة خدمة: فاتورة هاتف خاطئة", [
    "Kundenservice: Guten Tag, hier ist der Kundenservice von Mobilplus. Wie kann ich Ihnen helfen?",
    "Frau Diallo: Guten Tag, mein Name ist Diallo. Ich habe ein Problem mit meiner Rechnung. Sie ist diesen Monat viel höher als sonst.",
    "Kundenservice: Das tut mir leid. Wie hoch ist die Rechnung denn normalerweise?",
    "Frau Diallo: Normalerweise zahle ich neunundzwanzig Euro im Monat. Diesmal sind es fast siebzig Euro. Das kann nicht stimmen.",
    "Kundenservice: Ich schaue mir das an. Einen Moment bitte. Ja, ich sehe es: Sie haben im Ausland telefoniert, in Frankreich. Dafür gibt es extra Kosten.",
    "Frau Diallo: Aber mein Vertrag gilt doch für ganz Europa. Das hat mir Ihr Kollege im Geschäft gesagt.",
    "Kundenservice: Das stimmt für das Internet und für Anrufe aus Deutschland. Aber wenn Sie in Frankreich sind und von dort anrufen, kostet das extra. Das steht auch in Ihrem Vertrag auf Seite zwei.",
    "Frau Diallo: Das wusste ich nicht. Kann ich meinen Vertrag ändern, damit das nicht wieder passiert?",
    "Kundenservice: Ja, es gibt einen Tarif für fünf Euro mehr im Monat. Damit sind Anrufe in ganz Europa inklusive, auch aus dem Ausland. Möchten Sie den Tarif wechseln?",
    "Frau Diallo: Ja, bitte. Und was ist mit der hohen Rechnung von diesem Monat?",
    "Kundenservice: Weil Sie die Information nicht kannten, erlassen wir Ihnen die Hälfte der extra Kosten. Sie zahlen also nur fünfzig Euro statt siebzig.",
    "Frau Diallo: Vielen Dank, das ist fair. Wann beginnt der neue Tarif?",
    "Kundenservice: Ab dem ersten Tag des nächsten Monats. Sie bekommen eine Bestätigung per E-Mail. Kann ich sonst noch etwas für Sie tun?",
    "Frau Diallo: Nein, danke. Auf Wiedersehen.",
  ], [
    ["Frau Diallo ruft an, weil ihre Rechnung zu hoch ist.", true, "قالت: «Ich habe ein Problem mit meiner Rechnung. Sie ist diesen Monat viel höher als sonst». إذن richtig."],
    ["Normalerweise zahlt Frau Diallo siebzig Euro im Monat.", false, "عادة «neunundzwanzig Euro»، وهذه المرة «fast siebzig Euro». إذن falsch."],
    ["Die extra Kosten kommen von Anrufen aus Frankreich.", true, "«Sie haben im Ausland telefoniert, in Frankreich. Dafür gibt es extra Kosten». إذن richtig."],
    ["In ihrem Vertrag sind Anrufe aus dem Ausland inklusive.", false, "المكالمات من فرنسا «kostet das extra» كما في الصفحة الثانية من العقد. إذن falsch."],
    ["Der neue Tarif kostet fünf Euro mehr im Monat.", true, "«es gibt einen Tarif für fünf Euro mehr im Monat». إذن richtig."],
    ["Frau Diallo möchte den Tarif nicht wechseln.", false, "عندما سألها الموظف أجابت: «Ja, bitte». إذن falsch."],
    ["Sie muss die ganze Rechnung von siebzig Euro bezahlen.", false, "سامحوها في نصف التكاليف الإضافية: «Sie zahlen also nur fünfzig Euro statt siebzig». إذن falsch."],
    ["Der neue Tarif beginnt sofort heute.", false, "يبدأ «Ab dem ersten Tag des nächsten Monats». إذن falsch."],
    ["Frau Diallo bekommt eine Bestätigung per E-Mail.", true, "«Sie bekommen eine Bestätigung per E-Mail». إذن richtig."],
    ["Frau Diallo ist am Ende zufrieden mit dem Service.", true, "قالت: «Vielen Dank, das ist fair» — راضية عن الحل. إذن richtig."],
  ]),
  hoeren("B1", 2, 3, "مطار ومتحف وسينما وفندق ومدرسة", [
    "Achtung, eine Durchsage für die Passagiere nach Wien: Das Boarding beginnt jetzt an Gate B sieben. Bitte halten Sie Ihre Bordkarte und Ihren Ausweis bereit. Der Flug startet pünktlich um sechzehn Uhr dreißig.",
    "Eine Information des Stadtmuseums: Am Sonntag ist der Eintritt für Kinder unter zwölf Jahren frei. Erwachsene zahlen acht Euro. Das Museum ist von zehn bis achtzehn Uhr geöffnet.",
    "Liebe Kinobesucher, der Film heute Abend beginnt um zwanzig Uhr in Saal zwei, nicht in Saal eins. Bitte schalten Sie Ihre Handys aus. Wir wünschen Ihnen viel Spaß.",
    "Guten Morgen und herzlich willkommen im Hotel Lindenhof. Das Frühstück gibt es von sieben bis zehn Uhr im Restaurant im ersten Stock. Die Rezeption ist Tag und Nacht für Sie da.",
    "Liebe Eltern, der Ausflug der Klasse drei a findet am Donnerstag statt. Die Kinder sollen um acht Uhr an der Schule sein und ein kleines Frühstück mitbringen. Bei Regen bleiben wir in der Schule.",
  ], [
    ["Das Boarding für den Flug nach Wien ist an Gate B sieben.", true, "«Das Boarding beginnt jetzt an Gate B sieben». إذن richtig."],
    ["Erwachsene zahlen am Sonntag keinen Eintritt im Museum.", false, "الدخول المجاني غير «für Kinder unter zwölf Jahren»، والبالغون «zahlen acht Euro». إذن falsch."],
    ["Der Film beginnt in Saal eins.", false, "«beginnt um zwanzig Uhr in Saal zwei, nicht in Saal eins». إذن falsch."],
    ["Das Frühstück im Hotel gibt es bis zehn Uhr.", true, "«Das Frühstück gibt es von sieben bis zehn Uhr». إذن richtig."],
    ["Der Ausflug findet auch bei Regen statt.", false, "«Bei Regen bleiben wir in der Schule». إذن falsch."],
  ]),

  // ================= B1 المجموعة 3: آراء المطاعم، استشارة نادٍ رياضي، إعلانات =================
  hoeren("B1", 3, 1, "آراء: الأكل في المطعم", [
    "Text eins: Ich heiße Jonas und gehe gern mit Freunden ins Restaurant. Am liebsten esse ich Pizza beim Italiener um die Ecke. Dort ist es nicht teuer und die Pizza schmeckt wie in Italien.",
    "Text zwei: Ich bin Frau Wagner. Ich koche lieber zu Hause, weil Restaurants mir zu teuer geworden sind. Nur an meinem Geburtstag gehe ich mit meiner Familie essen. Dann darf es auch etwas Besonderes sein.",
    "Text drei: Mein Name ist Karim. Ich arbeite in einem Restaurant als Kellner. Die Arbeit ist anstrengend, besonders am Wochenende. Aber ich mag den Kontakt mit den Gästen und das Trinkgeld ist gut.",
    "Text vier: Ich heiße Elena und esse kein Fleisch. In vielen Restaurants gibt es nur wenige vegetarische Gerichte, oft nur Salat. Deshalb schaue ich vor dem Besuch immer online auf die Speisekarte.",
    "Text fünf: Ich bin Herr Braun, Rentner. Früher bin ich oft ins Restaurant gegangen. Jetzt bestelle ich manchmal Essen nach Hause, weil mir der Weg am Abend zu weit ist. Am Sonntag kommt meine Tochter und wir kochen zusammen.",
  ], [
    ["Jonas isst am liebsten Pizza beim Italiener.", true, "«Am liebsten esse ich Pizza beim Italiener um die Ecke». إذن richtig."],
    ["Frau Wagner geht jede Woche ins Restaurant.", false, "تطبخ في البيت وتذهب للمطعم غير «an meinem Geburtstag». إذن falsch."],
    ["Karim arbeitet als Koch in einem Restaurant.", false, "قال: «Ich arbeite in einem Restaurant als Kellner» — نادل ماشي طبّاخ. إذن falsch."],
    ["Elena schaut vor dem Restaurantbesuch online auf die Speisekarte.", true, "«Deshalb schaue ich vor dem Besuch immer online auf die Speisekarte». إذن richtig."],
    ["Herr Braun kocht am Sonntag allein.", false, "«Am Sonntag kommt meine Tochter und wir kochen zusammen». إذن falsch."],
  ]),
  hoeren("B1", 3, 2, "استشارة في نادٍ رياضي: عرض وأسعار وموعد تجريبي", [
    "Berater: Guten Tag und willkommen im Fitnessstudio Aktiv. Interessieren Sie sich für eine Mitgliedschaft?",
    "Frau Costa: Guten Tag. Ja, ich möchte wieder Sport machen. Ich sitze den ganzen Tag im Büro und habe oft Rückenschmerzen.",
    "Berater: Dann sind Sie hier richtig. Wir haben Geräte für Krafttraining und viele Kurse, zum Beispiel Yoga und Rückengymnastik. Der Kurs für den Rücken ist immer dienstags und donnerstags um achtzehn Uhr.",
    "Frau Costa: Das klingt gut. Was kostet die Mitgliedschaft im Monat?",
    "Berater: Der normale Preis ist neunundvierzig Euro im Monat. Aber diese Woche haben wir ein Angebot: In den ersten drei Monaten zahlen Sie nur neunundzwanzig Euro.",
    "Frau Costa: Und wie lange läuft der Vertrag?",
    "Berater: Der Vertrag läuft zwölf Monate. Danach können Sie jeden Monat kündigen. Wenn Sie krank sind und ein Attest vom Arzt haben, können Sie pausieren und zahlen in dieser Zeit nichts.",
    "Frau Costa: Wann hat das Studio geöffnet?",
    "Berater: Wir haben jeden Tag von sechs Uhr morgens bis dreiundzwanzig Uhr geöffnet, auch am Wochenende. Nur an Feiertagen öffnen wir erst um neun Uhr.",
    "Frau Costa: Kann ich das Studio zuerst einmal testen?",
    "Berater: Natürlich. Sie können ein kostenloses Probetraining machen, mit einem Trainer zusammen. Haben Sie am Samstag um zehn Uhr Zeit?",
    "Frau Costa: Am Samstag kann ich leider nicht, da arbeite ich. Geht es auch am Sonntagvormittag?",
    "Berater: Ja, am Sonntag um elf Uhr passt gut. Bringen Sie bitte Sportschuhe und ein Handtuch mit. Wasser bekommen Sie hier kostenlos.",
    "Frau Costa: Perfekt, dann sehen wir uns am Sonntag. Vielen Dank für die Beratung.",
  ], [
    ["Frau Costa hat oft Rückenschmerzen.", true, "قالت: «Ich sitze den ganzen Tag im Büro und habe oft Rückenschmerzen». إذن richtig."],
    ["Der Kurs für den Rücken ist montags und mittwochs.", false, "الدورة «dienstags und donnerstags um achtzehn Uhr». إذن falsch."],
    ["Die Mitgliedschaft kostet normalerweise neunundvierzig Euro im Monat.", true, "«Der normale Preis ist neunundvierzig Euro im Monat». إذن richtig."],
    ["Im Angebot zahlt man in den ersten drei Monaten neunundzwanzig Euro.", true, "«In den ersten drei Monaten zahlen Sie nur neunundzwanzig Euro». إذن richtig."],
    ["Der Vertrag läuft vierundzwanzig Monate.", false, "«Der Vertrag läuft zwölf Monate» — عام واحد. إذن falsch."],
    ["Bei Krankheit kann Frau Costa pausieren und zahlt nichts.", true, "بشهادة طبية «können Sie pausieren und zahlen in dieser Zeit nichts». إذن richtig."],
    ["Das Studio ist am Wochenende geschlossen.", false, "مفتوح «jeden Tag ... auch am Wochenende». إذن falsch."],
    ["An Feiertagen öffnet das Studio um sechs Uhr.", false, "في العطل «öffnen wir erst um neun Uhr». إذن falsch."],
    ["Das Probetraining ist am Samstag um zehn Uhr.", false, "اقترح السبت لكنها تعمل، فاتفقا على «am Sonntag um elf Uhr». إذن falsch."],
    ["Frau Costa muss Wasser mitbringen.", false, "«Wasser bekommen Sie hier kostenlos» — تجيب غير الحذاء الرياضي والمنشفة. إذن falsch."],
  ]),
  hoeren("B1", 3, 3, "قطار وطقس وعرض وموعد ودعوة", [
    "Achtung am Gleis zwei: Der Regionalzug nach Süden hat heute etwa zehn Minuten Verspätung. Er fährt voraussichtlich um fünfzehn Uhr vierzig ab. Bitte bleiben Sie am Bahnsteig und achten Sie auf weitere Durchsagen.",
    "Und nun das Wetter für morgen: Am Vormittag scheint die Sonne und es wird bis zu vierundzwanzig Grad warm. Am Nachmittag kommen Wolken und es kann kurz regnen. Am Abend wird es wieder trocken.",
    "Liebe Kundinnen und Kunden, unser Angebot heute: Alle Brote sind ab achtzehn Uhr zum halben Preis erhältlich. Das gilt nur heute und nur, solange der Vorrat reicht.",
    "Guten Tag, hier ist das Bürgeramt. Ihr Termin am Donnerstag um neun Uhr ist bestätigt. Bitte bringen Sie Ihren Ausweis und das ausgefüllte Formular mit. Ohne Formular können wir Ihren Antrag nicht bearbeiten.",
    "Hallo Nachbarin, hier ist Herr Yilmaz von nebenan. Am Samstag feiern wir ab sechzehn Uhr ein kleines Gartenfest und laden Sie herzlich ein. Sie müssen nichts mitbringen, nur gute Laune. Wir freuen uns auf Sie.",
  ], [
    ["Der Zug nach Süden hat zehn Minuten Verspätung.", true, "«hat heute etwa zehn Minuten Verspätung». إذن richtig."],
    ["Morgen regnet es am Vormittag.", false, "في الصباح «scheint die Sonne»، والمطر ممكن غير بعد الظهر. إذن falsch."],
    ["Die Brote kosten den ganzen Tag nur die Hälfte.", false, "نصف الثمن غير «ab achtzehn Uhr» واليوم فقط. إذن falsch."],
    ["Ohne Formular kann das Bürgeramt den Antrag nicht bearbeiten.", true, "«Ohne Formular können wir Ihren Antrag nicht bearbeiten». إذن richtig."],
    ["Die Nachbarin soll etwas zum Gartenfest mitbringen.", false, "قال: «Sie müssen nichts mitbringen, nur gute Laune». إذن falsch."],
  ]),
];
