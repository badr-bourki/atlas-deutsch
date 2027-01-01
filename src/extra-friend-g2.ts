// محتوى أصلي جديد مكتوب لهذه المنصة بصيغة مهام telc B2 — نصوص ألمانية أصلية لا تنسخ أي مصدر.
// كل مفتاح إجابة رُوجع بحلّ مستقل بعد الكتابة.
import type { Exercise } from "./content";

const LETTERS_10 = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
const LETTERS_12 = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l"];

function lesen1(id: string, titleAr: string, headings: string[], texts: string[], answers: number[], explains: string[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 1, titleAr,
    instructionAr: "اقرأ النصوص الخمسة واختر العنوان المناسب لكل نص من العناوين العشرة (a حتى j). خمسة عناوين ما غاديش تستعملهم، هما مشتتات — ما تختارش عنوان غير حيت فيه كلمة من النص، شوف الفكرة الرئيسية.",
    instructionDe: "Lesen Sie die fünf Texte und wählen Sie für jeden Text die passende Überschrift (a–j). Fünf Überschriften bleiben übrig.",
    minutes: 15, points: 25,
    passage: [
      { heading: "Überschriften", text: headings.map((h, i) => `${LETTERS_10[i]}) ${h}`).join("\n") },
      ...texts.map((t, i) => ({ heading: `Text ${i + 1}`, text: t })),
    ],
    questions: texts.map((_, i) => ({ prompt: `Text ${i + 1}`, options: LETTERS_10, answer: answers[i] ?? 0, explainAr: explains[i] ?? "" })),
  };
}

function lesen2(id: string, titleAr: string, heading: string, text: string,
  questions: { prompt: string; options: [string, string, string]; answer: number; explainAr: string }[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 2, titleAr,
    instructionAr: "اقرأ المقال كامل أول مرة باش تفهم الفكرة العامة، من بعد جاوب على الأسئلة الخمسة (a أو b أو c). الجواب الغلط غالبًا فيه كلمات من النص ولكن كيبدّل العلاقة بيناتهم — قلب على الجملة المفتاحية قبل ما تختار.",
    instructionDe: "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
    minutes: 20, points: 25,
    passage: [{ heading, text }],
    questions,
  };
}

function lesen3(id: string, titleAr: string, situations: string[], ads: string[], answers: number[], explains: string[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 3, titleAr,
    instructionAr: "عندك عشرة مواقف واثنا عشر إعلانًا (a حتى l). اختر لكل موقف الإعلان اللي كيناسبو بالضبط، وانتبه للشروط الصغيرة بحال السن والوقت والمكان. إعلانان ما غاديش تستعملهم.",
    instructionDe: "Lesen Sie die zehn Situationen und die zwölf Anzeigen (a–l). Wählen Sie für jede Situation die passende Anzeige. Zwei Anzeigen bleiben übrig.",
    minutes: 15, points: 25,
    passage: [
      { heading: "Situationen", text: situations.map((s, i) => `${i + 1}. ${s}`).join("\n") },
      { heading: "Anzeigen", text: ads.map((a, i) => `${LETTERS_12[i]}) ${a}`).join("\n") },
    ],
    questions: situations.map((s, i) => ({ prompt: `${i + 1}. ${s}`, options: LETTERS_12, answer: answers[i] ?? 0, explainAr: explains[i] ?? "" })),
  };
}

function sprach1(id: string, titleAr: string, heading: string, text: string,
  questions: { options: [string, string, string]; answer: number; explainAr: string }[]): Exercise {
  return {
    id, level: "B2", section: "Sprachbausteine", teil: 1, titleAr,
    instructionAr: "اقرأ النص وعمّر الفراغات العشرة المرقمة (1) حتى (10). لكل فراغ ثلاثة اختيارات، واحد فقط صحيح من ناحية القواعد والمعنى — شوف الجملة كاملة قبل ما تختار.",
    instructionDe: "Lesen Sie den Text und wählen Sie für jede Lücke (1–10) die richtige Lösung a, b oder c.",
    minutes: 15, points: 15,
    passage: [{ heading, text }],
    questions: questions.map((q, i) => ({ prompt: `(${i + 1})`, options: q.options, answer: q.answer, explainAr: q.explainAr })),
  };
}

function sprach2(id: string, titleAr: string, heading: string, text: string, bank: string[], answers: number[], explains: string[]): Exercise {
  return {
    id, level: "B2", section: "Sprachbausteine", teil: 2, titleAr,
    instructionAr: "اقرأ النص وعمّر الفراغات العشرة (1) حتى (10) بكلمات من بنك الكلمات اللي فيه خمسة عشر كلمة. خمس كلمات زائدة ما غاديش تستعملهم، وكل كلمة كتستعمل مرة واحدة فقط.",
    instructionDe: "Lesen Sie den Text und ergänzen Sie die Lücken (1–10) mit den Wörtern aus der Wortbank. Fünf Wörter bleiben übrig. Jedes Wort passt nur einmal.",
    minutes: 15, points: 15,
    passage: [
      { heading: "Wortbank", text: bank.join(" · ") },
      { heading, text },
    ],
    questions: answers.map((a, i) => ({ prompt: `(${i + 1})`, options: bank, answer: a, explainAr: explains[i] ?? "" })),
  };
}

export const EXTRA_FRIEND_G2: Exercise[] = [
  // ===== 1) Lesen Teil 1 — Bonbons / Süßigkeiten =====
  lesen1(
    "b2-friend2-lesen1-bonbons",
    "مطابقة العناوين: البونبون والحلويات",
    [
      "Neue Steuer auf Schokolade beschlossen",
      "Handgemachte Bonbons: Kleine Manufaktur setzt auf alte Rezepte",
      "Lakritz wird in Deutschland verboten",
      "Supermarkt entfernt Süßigkeiten von der Kasse",
      "Lakritz: Zu viel davon kann den Blutdruck erhöhen",
      "Kinder essen immer weniger Süßes",
      "Zuckerfreie Bonbons sind nicht automatisch zahnfreundlich",
      "Bekannte Bonbonfabrik stellt die Produktion ein",
      "Museum zeigt die Geschichte der Bonbondose",
      "Zahnärzte fordern ein Verbot aller Süßigkeiten",
    ],
    [
      "In einer kleinen Werkstatt in der Altstadt entstehen Bonbons noch wie vor hundert Jahren: Zucker wird im Kupferkessel erhitzt, die heiße Masse von Hand gezogen und mit Fruchtsaft oder Kräutern aromatisiert. Die Inhaberin arbeitet nach den handschriftlichen Rezepten ihres Großvaters und verzichtet bewusst auf künstliche Farbstoffe. Besucher können durch ein Fenster zusehen, wie aus einem glänzenden Zuckerstrang kleine, gestreifte Bonbons werden. Verkauft wird nur im eigenen Laden und auf wenigen Wochenmärkten.",
      "Viele Eltern greifen zu Bonbons ohne Zucker, weil sie die Zähne ihrer Kinder schonen wollen. Zahnmediziner warnen jedoch: Auch zuckerfreie Sorten enthalten oft Säuren, die den Zahnschmelz angreifen können, vor allem wenn Kinder die Bonbons lange im Mund behalten. Entscheidend sei nicht nur der Zucker, sondern auch, wie häufig und wie lange die Zähne mit Säure in Kontakt kommen. Wer zwischendurch Wasser trinke und Pausen einlege, tue seinen Zähnen mehr Gutes als mit stundenlangem Lutschen.",
      "Bunte Blechdosen mit Blumen, Tieren oder Reklamefiguren stehen im Mittelpunkt einer neuen Ausstellung. Früher wurden Bonbons darin aufbewahrt, damit sie trocken blieben und nicht aneinanderklebten. Viele Dosen wurden später für Knöpfe, Münzen oder Briefe weiterverwendet und deshalb sorgfältig aufgehoben. Die ältesten Stücke der Sammlung stammen aus der Zeit um 1900, die jüngsten aus den siebziger Jahren. Ein Begleitprogramm erklärt, wie sich Verpackung und Werbung im Laufe der Jahrzehnte verändert haben.",
      "Wer regelmäßig große Mengen Lakritz isst, sollte aufpassen: Der enthaltene Pflanzenstoff Glycyrrhizin kann dazu führen, dass der Körper Wasser speichert und der Blutdruck steigt. Ärzte berichten immer wieder von Patienten, deren Werte sich normalisierten, nachdem sie auf die schwarze Süßigkeit verzichtet hatten. Besonders Menschen mit Herz- oder Nierenproblemen sollten Lakritz nur selten und in kleinen Mengen genießen. Ein gelegentliches Stück ist für gesunde Erwachsene dagegen in der Regel unbedenklich.",
      "An der Kasse noch schnell einen Schokoriegel mitnehmen: Das wird in einer Supermarktkette bald schwieriger. Das Unternehmen räumt die Süßigkeitenregale an den Kassen leer und stellt dort stattdessen Obst, Nüsse und Zeitschriften auf. Man wolle Eltern den Einkauf mit Kindern erleichtern und Impulskäufe verringern, heißt es in einer Mitteilung. Süßigkeiten bleiben im Markt erhältlich, nur eben nicht mehr direkt neben dem Band, wo wartende Kunden ihnen kaum ausweichen können.",
    ],
    [1, 6, 8, 4, 3],
    [
      "المفتاح: Bonbons von Hand + alte Rezepte des Großvaters + kleine Werkstatt — إذن b. المشتت h كيقول المصنع غادي يسد، والنص على ورشة خدامة وكتبيع.",
      "المفتاح: zuckerfreie Bonbons فيها أحماض كتضر مينا الأسنان، إذن c. المشتت j كيقول أطباء الأسنان كيطالبوا بمنع كل الحلويات، والنص غير كيحذر وكيعطي نصائح.",
      "المفتاح: Ausstellung + Blechdosen für Bonbons من 1900 حتى السبعينات — إذن e. ما كاين حتى كلام على إنتاج جديد ولا على بيع الدوسات.",
      "المفتاح: Glycyrrhizin kann den Blutdruck erhöhen — إذن d. المشتت c كيقول اللاكريتز غادي يتمنع في ألمانيا، والنص غير كينصح بالاعتدال.",
      "المفتاح: Supermarkt räumt Süßigkeitenregale an den Kassen leer — إذن d) Supermarkt entfernt Süßigkeiten von der Kasse. المشتت a على ضريبة الشوكولاتة، والنص ما فيه لا ضريبة لا قانون.",
    ],
  ),

  // ===== 2) Lesen Teil 1 — Spiele / Puppen / Spielzeug =====
  lesen1(
    "b2-friend2-lesen1-spielzeug",
    "مطابقة العناوين: الألعاب والدمى",
    [
      "Videospiele verdrängen das klassische Spielzeug vollständig",
      "Leihen statt kaufen: Spielzeugbibliothek eröffnet neue Filiale",
      "Puppenhersteller meldet Insolvenz an",
      "Seltene Spielzeugautos erzielen bei Auktion hohe Preise",
      "Bibliothek schafft alle Brettspiele ab",
      "In der Puppenklinik bekommen alte Lieblinge ein zweites Leben",
      "Holzspielzeug darf nicht mehr verkauft werden",
      "Brettspielabende in der Bibliothek ziehen immer mehr Besucher an",
      "Spielzeugautos werden aus dem Verkehr gezogen",
      "Eltern bauen in der Werkstatt Holzspielzeug für ihre Kinder",
    ],
    [
      "Ein abgebrochener Arm, ein verlorenes Auge, Haare, die kaum noch zu kämmen sind: In der Werkstatt von Frau Berger werden Puppen repariert, die oft schon Jahrzehnte alt sind. Viele Kunden bringen Erbstücke ihrer Großmütter und hoffen, dass die Puppe wieder so aussieht wie früher. Die Reparatur dauert manchmal Wochen, weil passende Ersatzteile gesucht oder neu angefertigt werden müssen. Für die Besitzer zählt dabei weniger der Geldwert als die Erinnerung, die mit der Puppe verbunden ist.",
      "Einmal im Monat verwandelt sich der Lesesaal der Stadtbibliothek in einen großen Spielsaal. Familien, Studierende und Senioren sitzen an langen Tischen und probieren neue Karten- und Brettspiele aus. Ehrenamtliche erklären die Regeln, damit niemand lange Anleitungen lesen muss. Anfangs kamen etwa zwanzig Gäste, inzwischen sind es regelmäßig über hundert. Die Bibliothek hat deshalb zusätzliche Spiele angeschafft und den Abend um eine Stunde verlängert. Handys bleiben an diesem Abend meist in der Tasche.",
      "Sägen, schleifen, leimen: In einem Kurs des Familienzentrums stellen Mütter und Väter Spielzeug aus unbehandeltem Holz her. Entstehen sollen einfache Dinge wie Bauklötze, ein Zug oder ein Puzzle mit Tiermotiven. Die Kursleiterin erklärt, worauf man bei der Sicherheit achten muss, damit keine scharfen Kanten oder kleinen Teile entstehen. Viele Eltern schätzen, dass sie die Materialien selbst auswählen und das Spielzeug am Ende ein persönliches Geschenk ist.",
      "Warum ein Spielzeug kaufen, das nach wenigen Wochen in der Ecke liegt? In der Spielzeugbibliothek können Familien gegen eine kleine Jahresgebühr Spiele, Fahrzeuge und Baukästen für drei Wochen ausleihen. Wegen der großen Nachfrage hat die Einrichtung nun eine zweite Filiale im Süden der Stadt eröffnet. Dort gibt es auch einen Bereich, in dem Kinder die Sachen vor dem Ausleihen ausprobieren können. Kaputte Teile werden in einer eigenen Werkstatt repariert statt weggeworfen.",
      "Ein rotes Blechauto aus den fünfziger Jahren brachte bei einer Versteigerung fast achttausend Euro. Sammler aus mehreren Ländern boten am Telefon und im Saal um seltene Modelle, die noch in der Originalverpackung erhalten sind. Entscheidend für den Preis sind Zustand, Seltenheit und die Frage, ob alle Teile vorhanden sind. Autos, mit denen früher wirklich gespielt wurde, erzielen dagegen meist nur einen Bruchteil. Der Auktionator rät Besitzern, alte Stücke vor dem Verkauf schätzen zu lassen.",
    ],
    [5, 7, 9, 1, 3],
    [
      "المفتاح: Puppen werden repariert + Erbstücke + zweites Leben — إذن f. المشتت c على إفلاس مصنع دمى، والنص على ورشة إصلاح خدامة.",
      "المفتاح: Brettspielabende في المكتبة وعدد الزوار كيزيد من عشرين لأكثر من مئة — إذن h. المشتت e كيقول المكتبة غادي تحيد ألعاب الطاولة، والعكس هو الصحيح.",
      "المفتاح: Eltern stellen Spielzeug aus Holz her في دورة — إذن j. المشتت g كيقول ألعاب الخشب ممنوعة من البيع، والنص ما فيه حتى منع.",
      "المفتاح: ausleihen statt kaufen + zweite Filiale — إذن b. المشتت a على ألعاب الفيديو، وهي ما مذكوراش في النص أصلًا.",
      "المفتاح: Auktion + achttausend Euro für ein Blechauto — إذن d. المشتت i كيلعب على كلمة Verkehr، ولكن النص على مزاد للجامعين ماشي على سيارات حقيقية في الطريق.",
    ],
  ),

  // ===== 3) Lesen Teil 2 — Umwelt =====
  lesen2(
    "b2-friend2-lesen2-umwelt",
    "مقال: البيئة والمدينة الإسفنجية",
    "Wenn die Stadt Regen schluckt wie ein Schwamm",
    "Starkregen trifft viele Städte heute häufiger und heftiger als früher. Innerhalb weniger Stunden fällt so viel Wasser, dass Kanalisationen überlaufen und Straßen zu Bächen werden. Gleichzeitig leiden dieselben Städte im Sommer unter Hitze und Trockenheit, weil der Regen zu schnell abgeleitet wird, statt im Boden zu versickern. Stadtplaner sprechen deshalb von der „Schwammstadt“: Eine Stadt soll Wasser aufnehmen, speichern und langsam wieder abgeben, statt es möglichst schnell loszuwerden.\n\nDas Prinzip ist einfach, die Umsetzung aber aufwendig. Dächer werden begrünt, damit Pflanzen und Erde einen Teil des Regens festhalten. Parkplätze bekommen durchlässige Beläge, durch die Wasser in den Boden gelangen kann. Entlang von Straßen entstehen flache Mulden mit Bäumen und Sträuchern, in denen sich Regenwasser sammeln und versickern kann. In Parks werden Senken angelegt, die bei Starkregen kurzzeitig zu kleinen Seen werden dürfen, ohne dass Häuser Schaden nehmen. Solche Flächen fehlen dann zwar für andere Nutzungen, doch sie schützen ganze Viertel vor Überschwemmungen.\n\nNeben dem Hochwasserschutz bringt das Konzept weitere Vorteile. Bäume und Grünflächen kühlen die Umgebung im Sommer spürbar ab, weil Wasser verdunstet und Schatten entsteht. Das gespeicherte Regenwasser kann außerdem zur Bewässerung genutzt werden, wenn es wochenlang nicht regnet. Kritiker wenden ein, dass begrünte Dächer und neue Grünanlagen teuer sind und gepflegt werden müssen. Werden Mulden nicht regelmäßig gereinigt, verstopfen sie und verlieren ihre Wirkung. Fachleute antworten, dass Schäden durch Überschwemmungen und Hitze die Städte langfristig deutlich mehr kosten als die Pflege.\n\nEntscheidend ist nach Ansicht der Planer, dass Maßnahmen nicht einzeln, sondern als System geplant werden. Ein begrüntes Dach allein hilft wenig, wenn das Wasser danach auf versiegelte Straßen trifft. Deshalb verbinden viele Kommunen ihre Projekte mit neuen Baugebieten: Wer neu baut, muss nachweisen, dass auf dem Grundstück nicht mehr Wasser abfließt als vor der Bebauung. Auch private Hausbesitzer werden einbezogen, etwa durch Förderprogramme für Regentonnen, entsiegelte Höfe und Dachbegrünung. Städte, die früh damit beginnen, sammeln außerdem Erfahrungen, von denen andere Kommunen später profitieren können, ohne dieselben Fehler zu wiederholen. So wird aus vielen kleinen Flächen ein Netz, das die Stadt bei Regen entlastet und im Sommer kühler hält.",
    [
      {
        prompt: "Welches Problem beschreibt der Text am Anfang?",
        options: [
          "Städte leiten Regenwasser schnell ab und leiden trotzdem unter Überschwemmungen und Trockenheit.",
          "Die Kanalisationen vieler Städte sind zu alt und müssen komplett ersetzt werden.",
          "Im Sommer fällt in den Städten überhaupt kein Regen mehr.",
        ],
        answer: 0,
        explainAr: "المفتاح: Regen wird zu schnell abgeleitet, statt zu versickern، ومع ذلك كاينة فيضانات وجفاف — إذن a. المشتت b على تجديد القنوات كاملة، والنص ما قالش هاد الشي، وc مبالغة: المطر كيطيح ولكن بقوة وبسرعة.",
      },
      {
        prompt: "Was ist eine Maßnahme der „Schwammstadt“?",
        options: [
          "Regenwasser wird in großen Rohren aus der Stadt geleitet.",
          "Flächen in Parks dürfen sich bei Starkregen vorübergehend mit Wasser füllen.",
          "Straßen werden höher gebaut, damit Autos trocken bleiben.",
        ],
        answer: 1,
        explainAr: "المفتاح: Senken in Parks werden bei Starkregen zu kleinen Seen — إذن b. المشتت a هو العكس ديال الفكرة، حيت الهدف هو تخزين الماء ماشي تصريفو بسرعة.",
      },
      {
        prompt: "Welchen zusätzlichen Vorteil nennt der Text?",
        options: [
          "Begrünte Dächer machen Häuser im Winter wärmer.",
          "Grünflächen senken die Temperatur in der Umgebung im Sommer.",
          "Gespeichertes Regenwasser wird als Trinkwasser verkauft.",
        ],
        answer: 1,
        explainAr: "المفتاح: Bäume und Grünflächen kühlen die Umgebung im Sommer — إذن b. المشتت c غلط: الماء كيستعمل للسقي (Bewässerung) ماشي كيتباع كماء شرب.",
      },
      {
        prompt: "Was kritisieren Gegner des Konzepts?",
        options: [
          "Die Maßnahmen seien teuer und müssten gepflegt werden.",
          "Bäume in der Stadt seien gefährlich für Autofahrer.",
          "Regenwasser dürfe aus rechtlichen Gründen nicht gespeichert werden.",
        ],
        answer: 0,
        explainAr: "المفتاح: Kritiker wenden ein, dass begrünte Dächer teuer sind und gepflegt werden müssen — إذن a. النص ما ذكر لا خطر الأشجار على السائقين لا منع قانوني.",
      },
      {
        prompt: "Was müssen Bauherren in vielen Kommunen nachweisen?",
        options: [
          "Dass sie für jedes Haus eine Regentonne kaufen.",
          "Dass nach dem Bau nicht mehr Wasser vom Grundstück abfließt als vorher.",
          "Dass sie einen Park in der Nähe ihres Hauses anlegen.",
        ],
        answer: 1,
        explainAr: "المفتاح: nachweisen, dass nicht mehr Wasser abfließt als vor der Bebauung — إذن b. المشتت a: براميل المطر غير مثال على دعم الخواص، ماشي شرط إجباري على البنائين.",
      },
    ],
  ),

  // ===== 4) Lesen Teil 2 — Kaffee =====
  lesen2(
    "b2-friend2-lesen2-kaffee",
    "مقال: القهوة من المزرعة إلى الفنجان",
    "Der lange Weg der Kaffeebohne",
    "Für viele Menschen beginnt der Tag mit einer Tasse Kaffee, doch nur wenige wissen, wie viele Hände die Bohnen vorher berührt haben. Kaffee wächst in einem Gürtel um den Äquator, vor allem in Lateinamerika, Afrika und Asien. Die Pflanzen brauchen gleichmäßige Temperaturen und ausreichend Regen. Genau diese Bedingungen verändern sich durch den Klimawandel: In manchen Regionen wird es zu heiß oder zu trocken, in anderen zerstören Starkregen und neue Schädlinge die Ernte. Fachleute erwarten, dass geeignete Anbauflächen in den kommenden Jahrzehnten deutlich kleiner werden.\n\nFür die Bauern ist das eine doppelte Belastung. Sie müssen in neue Sorten, Schattenbäume oder Bewässerung investieren, während ihre Einnahmen unsicher bleiben. Der Weltmarktpreis für Kaffee schwankt stark und hängt von Ernten in großen Produzentenländern wie Brasilien und Vietnam ab. Fällt die Ernte dort gut aus, sinkt der Preis, auch wenn ein kleiner Betrieb in Äthiopien oder Peru hohe Kosten hatte. Viele Familien verdienen mit Kaffee allein nicht genug und bauen zusätzlich Bananen, Mais oder Gemüse an, um unabhängiger zu werden.\n\nEinige Röstereien versuchen, den Handel gerechter zu gestalten. Sie kaufen direkt bei Kooperativen, zahlen Preise über dem Weltmarktniveau und schließen Verträge über mehrere Jahre, damit die Bauern planen können. Solcher Kaffee ist im Laden teurer, doch ein größerer Teil des Geldes bleibt im Herkunftsland. Kritiker geben zu bedenken, dass auch faire Preise nicht alle Probleme lösen, solange Transport, Röstung und Verkauf den größten Anteil des Endpreises ausmachen. Trotzdem gilt der direkte Handel als wichtiger Schritt, weil er Beziehungen schafft statt anonymer Börsengeschäfte.\n\nAuch die Zubereitung beeinflusst, wie nachhaltig der Genuss ist. Kapselmaschinen sind bequem, erzeugen aber viel Verpackungsmüll. Filterkaffee aus einer Kanne ist dagegen sparsam, wenn nicht mehr gebrüht wird, als tatsächlich getrunken wird. Entscheidend bleibt am Ende die Menge: Wer weniger, aber besseren Kaffee trinkt, schont Ressourcen und unterstützt eher Betriebe, die ihre Bohnen sorgfältig auswählen. Auch kleine Entscheidungen im Alltag, etwa der Verzicht auf Einwegbecher unterwegs, gehören dazu und zeigen, wie eng Genuss und Verantwortung miteinander verbunden sind. So wird aus dem morgendlichen Ritual eine Entscheidung, die weit über die eigene Küche hinauswirkt.",
    [
      {
        prompt: "Warum wird der Kaffeeanbau schwieriger?",
        options: [
          "Weil immer weniger Menschen Kaffee trinken.",
          "Weil sich Temperatur und Regen in den Anbaugebieten verändern.",
          "Weil Kaffee nur noch in Europa angebaut werden darf.",
        ],
        answer: 1,
        explainAr: "المفتاح: Bedingungen verändern sich durch den Klimawandel — حرارة وجفاف وأمطار قوية وآفات، إذن b. المشتت a عكس النص: المشكلة في الإنتاج ماشي في نقص الاستهلاك.",
      },
      {
        prompt: "Warum schwanken die Einnahmen der Bauern so stark?",
        options: [
          "Weil der Weltmarktpreis von Ernten in großen Ländern abhängt.",
          "Weil die Bauern ihre Preise jedes Jahr selbst festlegen.",
          "Weil Kaffee nur alle zwei Jahre geerntet werden kann.",
        ],
        answer: 0,
        explainAr: "المفتاح: Der Weltmarktpreis schwankt und hängt von Ernten in Brasilien und Vietnam ab — إذن a. المشتت b غلط: الفلاحون ما كيحددوش الثمن بوحدهم، السوق هو اللي كيحددو.",
      },
      {
        prompt: "Wie reagieren viele Familien auf die unsicheren Einnahmen?",
        options: [
          "Sie geben den Kaffeeanbau vollständig auf.",
          "Sie bauen zusätzlich andere Pflanzen an.",
          "Sie verkaufen ihren Kaffee nur noch im eigenen Dorf.",
        ],
        answer: 1,
        explainAr: "المفتاح: Sie bauen zusätzlich Bananen, Mais oder Gemüse an — إذن b. المشتت a مبالغة: ما كيخليوش القهوة، غير كيزيدو محاصيل أخرى باش يستقلوا أكثر.",
      },
      {
        prompt: "Was kennzeichnet den direkten Handel mancher Röstereien?",
        options: [
          "Sie kaufen anonym an der Börse zum niedrigsten Preis.",
          "Sie rösten die Bohnen direkt im Herkunftsland.",
          "Sie zahlen mehr als den Weltmarktpreis und schließen längere Verträge.",
        ],
        answer: 2,
        explainAr: "المفتاح: Preise über dem Weltmarktniveau + Verträge über mehrere Jahre — إذن c. المشتت a هو النموذج اللي كيحاولوا يبعدوا عليه (anonyme Börsengeschäfte).",
      },
      {
        prompt: "Welche Zubereitung bewertet der Text als sparsam?",
        options: [
          "Filterkaffee, wenn nur die benötigte Menge gebrüht wird.",
          "Kapselmaschinen, weil sie keinen Müll erzeugen.",
          "Kaffee aus dem Automaten am Bahnhof.",
        ],
        answer: 0,
        explainAr: "المفتاح: Filterkaffee ist sparsam, wenn nicht mehr gebrüht wird, als getrunken wird — إذن a. المشتت b غلط: الكبسولات كتنتج بزاف ديال نفايات التغليف حسب النص.",
      },
    ],
  ),

  // ===== 5) Lesen Teil 2 — Impfung =====
  lesen2(
    "b2-friend2-lesen2-impfung",
    "مقال: التلقيح عند الكبار",
    "Impfen ist nicht nur ein Thema für Kinder",
    "Wer an Impfungen denkt, denkt meist an Kinder und ihre ersten Arztbesuche. Dabei endet der Schutz vieler Impfungen nicht mit der Kindheit, sondern muss im Erwachsenenalter aufgefrischt werden. Tetanus etwa, eine gefährliche Wundinfektion, wird durch Bakterien im Boden übertragen und kann jeden treffen, der sich bei der Gartenarbeit oder beim Sport verletzt. Ärzte empfehlen deshalb, den eigenen Impfstatus alle zehn Jahre zu prüfen und fehlende Auffrischungen nachzuholen. Viele Erwachsene wissen jedoch nicht, wann sie zuletzt geimpft wurden, weil ihr Impfpass verloren gegangen ist oder zu Hause in einer Schublade liegt.\n\nBesonders wichtig wird das Thema vor Reisen. In manchen Ländern kommen Krankheiten vor, die in Europa selten geworden sind, etwa Gelbfieber oder Typhus. Eine reisemedizinische Beratung klärt, welche Impfungen für das Ziel sinnvoll sind und wie lange vorher sie gegeben werden müssen, weil der Schutz nicht sofort entsteht. Wer erst wenige Tage vor dem Abflug in die Praxis kommt, ist für manche Impfungen bereits zu spät. Umgekehrt gilt: Nicht jede angebotene Impfung ist für jede Reise nötig. Entscheidend sind Ziel, Dauer, Jahreszeit und die Frage, ob man in Städten bleibt oder aufs Land fährt.\n\nTrotz guter Gründe bleiben manche Menschen skeptisch. Sie fürchten Nebenwirkungen oder sind unsicher, ob eine Impfung wirklich nötig ist. Ärzte betonen, dass leichte Reaktionen wie Schmerzen an der Einstichstelle oder kurzzeitiges Fieber häufig sind und zeigen, dass das Immunsystem arbeitet. Schwere Nebenwirkungen seien dagegen sehr selten und würden genau überwacht. Für eine gute Entscheidung brauche es ein offenes Gespräch, in dem Fragen ernst genommen werden, statt Druck auszuüben. Wer die Risiken der Krankheit und der Impfung nebeneinander sieht, kann sich bewusster entscheiden.\n\nEin weiterer Grund für Impfungen betrifft nicht nur die eigene Gesundheit. Wer geimpft ist, schützt auch Menschen, die selbst nicht geimpft werden können, etwa Säuglinge oder Patienten mit geschwächtem Immunsystem. Fachleute nennen das Gemeinschaftsschutz: Wenn genügend Menschen immun sind, findet ein Erreger kaum noch neue Wirte und eine Krankheit breitet sich nicht aus. Deshalb raten Gesundheitsämter dazu, den Impfpass regelmäßig zu kontrollieren, am besten beim Hausarzt. Ein kurzer Blick ins Heft kann verhindern, dass eine wichtige Auffrischung über Jahre vergessen wird.",
    [
      {
        prompt: "Warum sollten auch Erwachsene ihren Impfstatus prüfen?",
        options: [
          "Weil der Schutz mancher Impfungen aufgefrischt werden muss.",
          "Weil Impfungen nur im Erwachsenenalter wirken.",
          "Weil der Impfpass jedes Jahr neu ausgestellt wird.",
        ],
        answer: 0,
        explainAr: "المفتاح: Der Schutz muss im Erwachsenenalter aufgefrischt werden، بحال التيتانوس كل عشر سنوات — إذن a. المشتت b غلط: التلقيح كيبدا من الطفولة وكيكمل، ماشي كيخدم غير عند الكبار.",
      },
      {
        prompt: "Warum sollte man sich früh vor einer Reise beraten lassen?",
        options: [
          "Weil Impfungen vor Reisen grundsätzlich verboten sind.",
          "Weil der Schutz nicht sofort entsteht und manche Impfungen Zeit brauchen.",
          "Weil Praxen vor den Ferien immer geschlossen sind.",
        ],
        answer: 1,
        explainAr: "المفتاح: Der Schutz entsteht nicht sofort، واللي كيجي قبل الإقلاع بأيام قليلة كيكون تأخر لبعض اللقاحات — إذن b. المشتت a ما عندو حتى أساس في النص.",
      },
      {
        prompt: "Wovon hängt es ab, welche Reiseimpfungen sinnvoll sind?",
        options: [
          "Nur vom Preis der Reise.",
          "Von Ziel, Dauer, Jahreszeit und Art der Reise.",
          "Nur davon, ob man mit dem Flugzeug fliegt.",
        ],
        answer: 1,
        explainAr: "المفتاح: Entscheidend sind Ziel, Dauer, Jahreszeit und Stadt oder Land — إذن b. المشتت a وc كيختزلوا القرار في عامل واحد ما ذكروش النص كمعيار.",
      },
      {
        prompt: "Was sagen Ärzte zu leichten Reaktionen nach einer Impfung?",
        options: [
          "Sie sind häufig und zeigen, dass das Immunsystem arbeitet.",
          "Sie bedeuten, dass die Impfung nicht gewirkt hat.",
          "Sie kommen fast nie vor und sind immer gefährlich.",
        ],
        answer: 0,
        explainAr: "المفتاح: Schmerzen oder kurzzeitiges Fieber sind häufig und zeigen, dass das Immunsystem arbeitet — إذن a. المشتت c كيخلط بين الأعراض الخفيفة الشائعة والأعراض الخطيرة النادرة بزاف.",
      },
      {
        prompt: "Was bedeutet „Gemeinschaftsschutz“ im Text?",
        options: [
          "Der Staat bezahlt alle Impfungen für die Gemeinschaft.",
          "Geimpfte schützen auch Menschen, die nicht geimpft werden können.",
          "Alle Menschen müssen sich am selben Tag impfen lassen.",
        ],
        answer: 1,
        explainAr: "المفتاح: Wer geimpft ist, schützt auch Säuglinge und Patienten mit geschwächtem Immunsystem — إذن b. المشتت a على الدفع، والنص كيهضر على منع انتشار المرض ماشي على التمويل.",
      },
    ],
  ),

  // ===== 6) Lesen Teil 3 — Trampolin / Sportverletzungen =====
  lesen3(
    "b2-friend2-lesen3-trampolin",
    "مواقف وإعلانات: الترامبولين والإصابات الرياضية",
    [
      "Ihre siebenjährige Tochter möchte Trampolin springen lernen. Sie suchen einen Anfängerkurs für Kinder am Samstag mit Trainer.",
      "Nach einer Operation am Kreuzband suchen Sie ein Reha-Programm, um die Muskeln im Knie wieder aufzubauen.",
      "Sie laufen regelmäßig und haben seit Wochen Knieschmerzen. Sie möchten sich von einem Sportarzt untersuchen lassen.",
      "Als Trainerin einer Jugendmannschaft möchten Sie an einem Abendkurs teilnehmen, in dem Sie Erste Hilfe bei Sportunfällen lernen.",
      "Ihr Arzt hat Ihnen wegen Rückenschmerzen sanfte Bewegung ohne Sprünge empfohlen. Sie suchen einen ruhigen Yoga-Kurs.",
      "Nach einer Verletzung möchten Sie gelenkschonend trainieren und suchen ein Training im Wasser.",
      "Sie sind erwachsen, springen schon lange Trampolin und suchen einen Verein, in dem Sie abends für Wettkämpfe trainieren können.",
      "Sie haben eine Fußfehlstellung und brauchen Einlagen, die ein Orthopäde anpasst.",
      "Sie brauchen Physiotherapie für Ihre Schulter und können nur früh morgens vor der Arbeit kommen.",
      "Sie möchten neue Laufschuhe kaufen und vorher eine Laufanalyse mit Beratung machen lassen.",
    ],
    [
      "Tanzschule Rhythmus: Salsa-Kurse für Anfänger und Fortgeschrittene, freitags ab 19 Uhr. Partner nicht erforderlich.",
      "Reha-Zentrum Aktiv: Programme nach Knie- und Kreuzbandoperationen, Muskelaufbau unter ärztlicher Kontrolle. Terminvereinbarung telefonisch.",
      "Laufhaus Sprint: Laufanalyse auf dem Laufband und Beratung beim Kauf von Laufschuhen. Termin online buchbar.",
      "Trampolin-Kids: Anfängerkurse für Kinder von 6 bis 10 Jahren, samstags 10 Uhr, mit ausgebildeten Trainern. Anmeldung im Sportzentrum Nord.",
      "Physiotherapie am Markt: Behandlung von Schulter- und Rückenbeschwerden, Termine ab 6.30 Uhr, auch vor der Arbeit.",
      "Erste Hilfe im Sport: Abendkurs für Trainerinnen und Trainer, dienstags 19–21 Uhr, mit praktischen Übungen. Zertifikat inklusive.",
      "Sanftes Yoga für den Rücken: Ruhige Kurse ohne Sprünge, geeignet bei Rückenschmerzen. Mittwochs und freitags im Gesundheitszentrum.",
      "Orthopädie-Schuhtechnik Berger: Maßgefertigte Einlagen bei Fußfehlstellungen, Anpassung durch Orthopäden. Beratung ohne Termin.",
      "Aqua-Training: Gelenkschonendes Training im Wasser, ideal nach Verletzungen. Kurse montags und donnerstags im Hallenbad.",
      "Praxis Dr. Sommer, Sportmedizin: Untersuchung und Beratung bei Sportverletzungen und Knieschmerzen von Läufern. Sprechstunde Mo–Fr.",
      "Fitnessstudio Kraftwerk: Modernes Krafttraining an Geräten, täglich 6–23 Uhr. Probetraining kostenlos.",
      "Trampolin-Verein Adler: Wettkampftraining für Erwachsene, montags und mittwochs ab 20 Uhr in der Turnhalle Ost. Erfahrung erforderlich.",
    ],
    [3, 1, 9, 5, 6, 8, 11, 7, 4, 2],
    [
      "المفتاح: Anfängerkurs für Kinder 6–10, samstags, mit Trainern — إذن d. إعلان l للكبار والمسابقات وكيطلب خبرة، ما يناسبش طفلة مبتدئة.",
      "المفتاح: Reha nach Kreuzbandoperation + Muskelaufbau — إذن b. إعلان j غير فحص عند طبيب رياضي، ماشي برنامج تأهيل بعد العملية.",
      "المفتاح: Sportmedizin + Knieschmerzen von Läufern — إذن j. إعلان b للتأهيل بعد عملية، والشخص ما دار حتى عملية.",
      "المفتاح: Erste Hilfe im Sport, Abendkurs für Trainer — إذن f. إعلان k تدريب قوة في صالة، ما فيه حتى إسعافات أولية.",
      "المفتاح: Sanftes Yoga ohne Sprünge bei Rückenschmerzen — إذن g. إعلان i تدريب في الماء، مزيان للمفاصل ولكن الموقف كيطلب يوغا هادئة بالضبط.",
      "المفتاح: Gelenkschonendes Training im Wasser nach Verletzungen — إذن i. إعلان g يوغا على الأرض، ماشي تدريب في الماء.",
      "المفتاح: Wettkampftraining für Erwachsene abends + Erfahrung — إذن l. إعلان d للأطفال المبتدئين نهار السبت، ما يناسبش رياضي كبير.",
      "المفتاح: Einlagen bei Fußfehlstellungen durch Orthopäden — إذن h. إعلان c لتحليل الجري وشراء الأحذية، ماشي لصنع نعال طبية.",
      "المفتاح: Physiotherapie Schulter, Termine ab 6.30 Uhr vor der Arbeit — إذن e. إعلان b تأهيل الركبة، والإصابة هنا في الكتف والشرط هو الصباح بكري.",
      "المفتاح: Laufanalyse + Beratung beim Kauf von Laufschuhen — إذن c. إعلان h للنعال الطبية، والشخص باغي تحليل جري قبل شراء حذاء.",
    ],
  ),

  // ===== 7) Lesen Teil 3 — Spiele / Puppen / Spielzeug =====
  lesen3(
    "b2-friend2-lesen3-spielzeug",
    "مواقف وإعلانات: الألعاب والدمى",
    [
      "Die Puppe Ihrer Großmutter hat einen abgebrochenen Arm. Sie suchen jemanden, der alte Puppen repariert.",
      "Sie möchten für den Urlaub Spielzeug ausleihen statt kaufen und suchen eine Ausleihstelle für Familien.",
      "Sie suchen für Ihren fünfjährigen Sohn ein nachhaltiges Holzpuzzle als Geschenk und möchten es in einem Laden kaufen.",
      "Sie haben alte Blechautos geerbt und möchten sie von einem Experten schätzen lassen, bevor Sie sie verkaufen.",
      "Ihre Familie sucht ein Brettspiel für sechs Personen ab zehn Jahren für den gemeinsamen Spieleabend.",
      "Ihre Kita möchte viele Plüschtiere professionell waschen und kleine Schäden reparieren lassen.",
      "Das ferngesteuerte Auto Ihres Sohnes ist kaputt. Sie suchen eine Werkstatt, die es repariert.",
      "Sie möchten lernen, Kleidung für Puppen selbst zu nähen, und suchen einen Kurs.",
      "Ihr Kind hat eine Allergie. Sie suchen ein waschbares Kuscheltier aus allergikerfreundlichem Material.",
      "Ihre Schule sucht gebrauchte Spiele als Spende für die Nachmittagsbetreuung und nimmt sie gern entgegen.",
    ],
    [
      "Kinderfahrrad-Service Radl: Reparatur und Inspektion von Kinderfahrrädern, auch am Wochenende geöffnet.",
      "Spieleladen Würfelglück: Große Auswahl an Brettspielen für 2 bis 8 Personen, Beratung für Familien und Spieleabende.",
      "Puppenklinik Berger: Reparatur alter Puppen und Erbstücke, auch abgebrochene Arme und Beine. Kostenvoranschlag kostenlos.",
      "Nähkurs Puppenkleidung: In vier Abenden Kleidung für Puppen selbst nähen lernen, Material inklusive, Anfänger willkommen.",
      "Tausch- und Spendenbörse Schule: Wir nehmen gebrauchte Spiele und Bücher für die Nachmittagsbetreuung entgegen, Abgabe im Sekretariat.",
      "Holzspielzeug-Laden Waldkind: Nachhaltige Puzzles und Bauklötze aus unbehandeltem Holz, für Kinder ab drei Jahren.",
      "RC-Werkstatt Turbo: Reparatur ferngesteuerter Autos und Boote, Ersatzteile für alle gängigen Modelle.",
      "Spielzeugbibliothek Süd: Spiele, Fahrzeuge und Baukästen für drei Wochen ausleihen, Jahresgebühr für Familien nur 20 Euro.",
      "Kuscheltier-Shop Allergie Plus: Waschbare Kuscheltiere aus allergikerfreundlichem Material, bei 60 Grad waschbar.",
      "Auktionshaus Wertvoll: Schätzung und Verkauf alter Blechautos und Sammlerstücke durch Experten. Termin vereinbaren.",
      "Plüsch-Wäscherei Sauber: Professionelles Waschen und Reparieren von Plüschtieren, auch für Kitas und Schulen, Abholung möglich.",
      "Videospiel-Verleih Pixel: Konsolen und Spiele für ein Wochenende ausleihen. Kaution erforderlich.",
    ],
    [2, 7, 5, 9, 1, 10, 6, 3, 8, 4],
    [
      "المفتاح: Reparatur alter Puppen, abgebrochene Arme — إذن c. إعلان d دورة خياطة ملابس الدمى، ماشي إصلاح الدمية نفسها.",
      "المفتاح: Spielzeug ausleihen für Familien — إذن h. إعلان l كيكري ألعاب فيديو وقنصولات، ماشي ألعاب أطفال للعطلة.",
      "المفتاح: Nachhaltige Holzpuzzles im Laden — إذن f. إعلان h للإعارة، والشخص باغي يشري هدية ماشي يكري.",
      "المفتاح: Schätzung alter Blechautos durch Experten — إذن j. إعلان g إصلاح سيارات تحكم عن بعد، ماشي تقييم قطع قديمة للبيع.",
      "المفتاح: Brettspiele für 2 bis 8 Personen + Beratung — إذن b. إعلان e كياخد ألعاب مستعملة كتبرع، ما كيبيعش ألعاب جديدة للعائلة.",
      "المفتاح: Waschen und Reparieren von Plüschtieren für Kitas — إذن k. إعلان i كيبيع دمى محشوة جديدة، ماشي كيغسل ديال الروضة.",
      "المفتاح: Reparatur ferngesteuerter Autos — إذن g. إعلان a إصلاح دراجات الأطفال، ماشي سيارات التحكم عن بعد.",
      "المفتاح: Nähkurs Puppenkleidung selbst nähen — إذن d. إعلان c إصلاح الدمى القديمة، ماشي تعلم الخياطة.",
      "المفتاح: Waschbare Kuscheltiere, allergikerfreundlich — إذن i. إعلان k غسل وإصلاح دمى موجودة، والشخص باغي يشري وحدة مناسبة للحساسية.",
      "المفتاح: Gebrauchte Spiele als Spende für Nachmittagsbetreuung — إذن e. إعلان b محل كيبيع ألعاب، والمدرسة كتقلب على تبرعات ماشي شراء.",
    ],
  ),

  // ===== 8) Sprachbausteine Teil 1 — Bonbons / Süßigkeiten =====
  sprach1(
    "b2-friend2-sprach1-bonbons",
    "قواعد: زيارة ورشة البونبون",
    "Ein Besuch in der Bonbonwerkstatt",
    "Letzte Woche besuchte unsere Klasse eine kleine Bonbonmanufaktur. (1) die Werkstatt nur wenige Mitarbeiter hat, beliefert sie Kunden in der ganzen Region. Wir sahen Bonbons, (2) von Hand gezogen und geschnitten werden. Der Zucker wird im Kupferkessel erhitzt, (3) er vollständig flüssig ist. Je länger die Masse gezogen wird, (4) glänzender werden die Bonbons. Die Mitarbeiterin erklärte, dass keine künstlichen Farbstoffe (5) werden. Wenn die Masse zu heiß wäre, (6) sie schnell verbrennen. Am Ende durften wir probieren, (7) wir die Werkstatt verließen. Es ist wichtig, die fertigen Bonbons kühl und trocken zu (8). Nachdem die Masse abgekühlt (9), wurde sie in kleine Stücke geschnitten. Viele von uns fragten, (10) es auch zuckerfreie Sorten gibt.",
    [
      { options: ["Obwohl", "Weil", "Deshalb"], answer: 0, explainAr: "الجواب Obwohl: الورشة صغيرة ومع ذلك كتوصل للمنطقة كاملة — تناقض. Weil كتعطي سبب وDeshalb نتيجة، وبجوج ما كيناسبوش المعنى ولا ترتيب الجملة هنا." },
      { options: ["die", "der", "denen"], answer: 0, explainAr: "الجواب die: Bonbons جمع وهي فاعل الجملة الفرعية (werden gezogen)، إذن Nominativ Plural = die. denen Dativ وما كاين حتى حرف جر كيطلبها." },
      { options: ["bis", "seit", "während"], answer: 0, explainAr: "الجواب bis: السكر كيسخن حتى يولي سائل تمامًا — نقطة نهاية. seit كتعني منذ وwährend أثناء، وبجوج ما كيعطيوش معنى الهدف الزمني هنا." },
      { options: ["desto", "als", "wie"], answer: 0, explainAr: "الجواب desto: التركيبة الثابتة je ... desto للمقارنة المتزايدة. als وwie كيجيو مع مقارنات أخرى ماشي مع je في الأول." },
      { options: ["verwendet", "verwendetet", "verwenden"], answer: 0, explainAr: "الجواب verwendet: مبني للمجهول werden + Partizip II، والفاعل Farbstoffe جمع إذن werden. verwenden مصدر ما كيصلحش بعد werden هنا." },
      { options: ["würde", "wird", "wurde"], answer: 0, explainAr: "الجواب würde: جملة شرط غير واقعية wäre ... würde + مصدر verbrennen. wird حاضر حقيقي وwurde ماضٍ، وبجوج كيكسروا معنى الافتراض." },
      { options: ["bevor", "nachdem", "sodass"], answer: 0, explainAr: "الجواب bevor: ذقنا قبل ما نغادروا الورشة. nachdem كتعني بعد ما، وكتقلب الترتيب، وsodass للنتيجة ماشي للوقت." },
      { options: ["lagern", "lagert", "gelagert"], answer: 0, explainAr: "الجواب lagern: بعد zu كيجي المصدر في تركيبة es ist wichtig, ... zu + Infinitiv. lagert صيغة مصرفة وgelagert اسم مفعول، ما كيصلحوش بعد zu." },
      { options: ["war", "ist", "wäre"], answer: 0, explainAr: "الجواب war: بعد nachdem في الماضي كيجي Plusquamperfekt (abgekühlt war) قبل الحدث الثاني wurde geschnitten. ist حاضر وwäre افتراض، ما كيناسبوش التسلسل الماضي." },
      { options: ["ob", "dass", "weil"], answer: 0, explainAr: "الجواب ob: سؤال غير مباشر بنعم/لا (واش كاينة أنواع بلا سكر؟). dass كتخبر بحقيقة وweil كتعطي سبب، ما كيناسبوش فعل fragen هنا." },
    ],
  ),

  // ===== 9) Sprachbausteine Teil 1 — Umwelt =====
  sprach1(
    "b2-friend2-sprach1-umwelt",
    "قواعد: إعادة طبيعة النهر والبيئة",
    "Ein Fluss bekommt sein altes Bett zurück",
    "Die Stadt hat beschlossen, den kleinen Fluss zu renaturieren, (1) ihn weiter in ein Betonbett zu zwingen. Ziel ist es, Hochwasser zu vermeiden und gleichzeitig Lebensraum für Tiere zu schaffen. Die Arbeiten begannen im Frühjahr, (2) die Brutzeit der Vögel noch nicht begonnen hatte. Entlang des Ufers wurden Bäume gepflanzt, (3) Wurzeln den Boden festhalten. Je mehr Pflanzen am Ufer wachsen, (4) besser wird die Wasserqualität. Die Planerin erklärte, dass der Fluss bei Starkregen mehr Platz (5). Wenn man das Ufer nicht verbreitert hätte, (6) das Wasser wieder die Keller überflutet. Viele Anwohner halfen mit, (7) sie am Wochenende Sträucher pflanzten. Es lohnt sich, solche Projekte früh zu (8), statt auf die nächste Überschwemmung zu warten. Nachdem die ersten Flächen fertig (9), kehrten schon nach wenigen Monaten Frösche und Libellen zurück. Die Stadt prüft nun, (10) auch andere Bäche auf diese Weise umgestaltet werden können.",
    [
      { options: ["statt", "um", "ohne"], answer: 0, explainAr: "الجواب statt: statt ... zu zwingen = بدل ما يجبر النهر على مجرى خرساني. um ... zu كتعني الغاية وohne ... zu بلا ما، وبجوج كيبدلوا المعنى." },
      { options: ["als", "wenn", "bis"], answer: 0, explainAr: "الجواب als: حدث واحد في الماضي (الأشغال بدات في الربيع). wenn للعادة أو المستقبل وbis لنقطة نهاية، ما كيناسبوش هنا." },
      { options: ["deren", "denen", "die"], answer: 0, explainAr: "الجواب deren: ضمير وصل في حالة الإضافة (جذور الأشجار). denen Dativ وdie فاعل/مفعول، والجملة محتاجة ملكية قبل Wurzeln." },
      { options: ["desto", "als", "so"], answer: 0, explainAr: "الجواب desto: je mehr ... desto besser تركيبة ثابتة. als وso ما كيكملوش je في بداية الجملة." },
      { options: ["braucht", "brauchen", "gebraucht"], answer: 0, explainAr: "الجواب braucht: الفاعل der Fluss مفرد، إذن braucht في آخر الجملة الفرعية. brauchen للجمع وgebraucht اسم مفعول ما كيصلحش هنا." },
      { options: ["hätte", "hat", "würde"], answer: 0, explainAr: "الجواب hätte: شرط غير واقعي في الماضي hätte ... überflutet. hat حاضر حقيقي وwürde + اسم مفعول ما كيكونش تركيبة صحيحة هنا." },
      { options: ["indem", "damit", "obwohl"], answer: 0, explainAr: "الجواب indem: الطريقة اللي ساعدوا بها هي زرع الشجيرات. damit للغاية وobwohl للتناقض، ما كيوصفوش الطريقة." },
      { options: ["planen", "geplant", "plant"], answer: 0, explainAr: "الجواب planen: بعد zu كيجي المصدر (es lohnt sich, ... zu planen). geplant اسم مفعول وplant مصرفة، ما كيجيووش بعد zu." },
      { options: ["waren", "sind", "wären"], answer: 0, explainAr: "الجواب waren: بعد nachdem في الماضي خاص Plusquamperfekt (fertig waren) قبل kehrten zurück. sind حاضر وwären افتراض." },
      { options: ["ob", "dass", "weil"], answer: 0, explainAr: "الجواب ob: المدينة كتدرس واش ممكن تبدل جداول أخرى — سؤال غير مباشر. dass كتأكد حقيقة وweil كتعطي سبب." },
    ],
  ),

  // ===== 10) Sprachbausteine Teil 2 — Kaffee =====
  sprach2(
    "b2-friend2-sprach2-kaffee",
    "بنك كلمات: القهوة والتحميص",
    "In einer kleinen Rösterei",
    "In unserer Rösterei beginnt alles mit der Auswahl der (1). Wir kaufen sie direkt bei Kooperativen in Peru und Äthiopien, damit die (2) einen fairen Preis erhalten. Nach der (3) werden die Bohnen getrocknet und in Säcken zu uns transportiert. Hier entscheidet die (4) über den späteren Geschmack: Wird zu heiß geröstet, schmeckt der Kaffee bitter. Deshalb überwacht unser Röstmeister jede Charge genau und prüft die (5) der Bohnen, bevor sie in die (6) kommen. Viele (7) fragen uns, warum unser Kaffee teurer ist als im Supermarkt. Wir erklären dann, dass ein fairer (8) für die Bauern wichtiger ist als der billigste Einkauf und dass wir auf Plastik in der (9) verzichten. Am Ende zählt für uns nicht nur der (10), sondern auch der faire Umgang mit den Menschen, die den Kaffee anbauen.",
    ["Wasser", "Geschmack", "Bohnen", "Café", "Verpackung", "Bauern", "Klima", "Maschine", "Ernte", "Kunden", "Preis", "Röstung", "Import", "Qualität", "Anbau"],
    [2, 5, 8, 11, 13, 7, 9, 10, 4, 1],
    [
      "الجواب Bohnen: اختيار الحبوب هو البداية، وsie في الجملة التالية كترجع عليها. Ernte هي المحصول/الجني، ما كتشراش من التعاونيات بهاد الصيغة.",
      "الجواب Bauern: الفلاحون هما اللي خاصهم ثمن عادل. Kunden زبناء المحمصة، ماشي اللي كيزرعوا القهوة.",
      "الجواب Ernte: بعد الجني كتنشف الحبوب. Röstung التحميص كيجي من بعد النقل، ماشي قبل التجفيف.",
      "الجواب Röstung: التحميص هو اللي كيقرر الطعم وإذا كان سخون بزاف كيولي مر. Klima كيأثر على الزراعة ماشي على مرارة التحميص.",
      "الجواب Qualität: كيتحقق من جودة الحبوب قبل ما تدخل للآلة. Geschmack الطعم نتيجة من بعد، ماشي شي كيتفحص قبل الآلة بهاد السياق.",
      "الجواب Maschine: الحبوب كتدخل للآلة (آلة التحميص/التعبئة). Café مكان الشرب، الحبوب ما كتدخلش ليه كخطوة إنتاج.",
      "الجواب Kunden: الزبناء هما اللي كيسولوا علاش الثمن غالي. Bauern ما كيسولوش المحمصة على ثمن البيع للمستهلك.",
      "الجواب Preis: ein fairer Preis für die Bauern — ثمن عادل للفلاحين. Geschmack الطعم ما كيكونش عادل ولا ظالم، العدل كيتعلق بالثمن.",
      "الجواب Verpackung: الاستغناء عن البلاستيك في التغليف. Import الاستيراد ما كيكونش فيه بلاستيك بهاد المعنى.",
      "الجواب Geschmack: في النهاية المهم ماشي غير الطعم ولكن التعامل العادل. Preis الثمن ذكر قبل، والجملة كتقابل الطعم بالتعامل مع الناس.",
    ],
  ),

  // ===== 11) Sprachbausteine Teil 2 — Impfung =====
  sprach2(
    "b2-friend2-sprach2-impfung",
    "بنك كلمات: التلقيح والوقاية",
    "Der Blick in den Impfpass",
    "Viele Erwachsene wissen nicht, wann ihre letzte (1) war. Dabei lässt sich das leicht prüfen: Ein Blick in den (2) zeigt, welcher (3) noch besteht und wo eine (4) nötig ist. Am besten besprechen Sie das mit Ihrem (5), der Ihre Krankengeschichte kennt. Vor einer großen (6) sollten Sie früh genug einen (7) vereinbaren, weil manche Impfungen mehrere Wochen brauchen, bis sie wirken. Leichte (8) wie Schmerzen am Arm oder kurzes Fieber sind normal und kein Grund zur Sorge. Wer geimpft ist, schützt nicht nur sich selbst, sondern auch (9), die noch zu klein für eine Impfung sind, und Menschen mit geschwächtem Immunsystem. So hilft jeder Einzelne, die Ausbreitung einer gefährlichen (10) zu verhindern.",
    ["Praxis", "Krankheit", "Arzt", "Beratung", "Impfung", "Kinder", "Reise", "Schutz", "Erwachsene", "Termin", "Impfpass", "Risiko", "Reaktionen", "Auffrischung", "Wirkung"],
    [4, 10, 7, 13, 2, 6, 9, 12, 5, 1],
    [
      "الجواب Impfung: آخر تلقيح — meine letzte Impfung. Auffrischung جرعة تذكيرية خاصة، والجملة عامة على آخر تلقيح.",
      "الجواب Impfpass: النظر في دفتر التلقيح كيبين الحالة. Praxis العيادة ما كتتفتحش بالنظر فيها بحال وثيقة.",
      "الجواب Schutz: أي حماية ما زالت قائمة. Wirkung التأثير قريبة في المعنى ولكن bestehen كتجي مع Schutz (الحماية قائمة).",
      "الجواب Auffrischung: فين خاص جرعة تذكيرية. Beratung استشارة ممكنة ولكن السياق على ما هو ناقص في الحماية.",
      "الجواب Arzt: الطبيب اللي كيعرف تاريخك المرضي. Erwachsene جمع وما كيناسبش Ihrem ولا der.",
      "الجواب Reise: قبل سفر كبير خاص التخطيط للتلقيح. Praxis ما كتسبقش بgroßen بهاد المعنى الزمني.",
      "الجواب Termin: حجز موعد مبكرًا. Beratung استشارة قريبة، ولكن vereinbaren كتجي طبيعيًا مع Termin.",
      "الجواب Reaktionen: ردود فعل خفيفة بحال ألم الذراع أو حمى قصيرة. Risiko خطر عام، والأمثلة المذكورة ردود فعل محددة.",
      "الجواب Kinder: الأطفال الصغار بزاف على التلقيح. Erwachsene الكبار يقدروا يتلقحوا عادة، فما كيناسبش zu klein.",
      "الجواب Krankheit: منع انتشار مرض خطير. Wirkung تأثير اللقاح، ما كينتشرش بحال المرض.",
    ],
  ),

  // ===== 12) Hören Teil 3 — Trampolin / Sportverletzungen =====
  {
    id: "b2-friend2-hoeren3-trampolin",
    level: "B2", section: "Hören", teil: 3,
    titleAr: "استماع: إصابة في الترامبولين عند المعالجة",
    instructionAr: "غادي تسمع حوار بين رياضية ومعالجة فيزيائية بعد إصابة في الكاحل. اسمع مزيان وجاوب على الأسئلة الخمسة (a أو b أو c). ركز على النصائح والمواعيد، حيت المشتتات كتشبه لما تقال ولكن بمعنى مختلف.",
    instructionDe: "Sie hören ein Gespräch zwischen einer Sportlerin und einer Physiotherapeutin. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
    minutes: 15, points: 25,
    audio: [
      "Physiotherapeutin: Guten Tag, Frau Keller. Sie kommen wegen Ihres Knöchels, richtig?",
      "Frau Keller: Ja, ich bin vor zwei Wochen beim Trampolinspringen umgeknickt. Der Arzt sagt, es ist nur eine Bänderdehnung, kein Bruch.",
      "Physiotherapeutin: Gut, dass nichts gebrochen ist. Haben Sie den Fuß in den ersten Tagen gekühlt und hochgelegt?",
      "Frau Keller: Gekühlt habe ich, aber hochgelegt ehrlich gesagt zu selten. Ich musste arbeiten und war viel unterwegs.",
      "Physiotherapeutin: Das erklärt, warum der Knöchel noch geschwollen ist. Ab heute gilt: dreimal täglich kühlen, den Fuß hochlegen und die Bandage tragen.",
      "Frau Keller: Darf ich denn schon wieder Sport machen? Ich trainiere sonst dreimal pro Woche im Verein.",
      "Physiotherapeutin: Trampolin ist in den nächsten vier Wochen tabu. Radfahren und Schwimmen sind ab nächster Woche erlaubt, wenn Sie keine Schmerzen haben.",
      "Frau Keller: Und was machen wir hier in der Therapie?",
      "Physiotherapeutin: Wir stärken die Muskeln rund um den Knöchel und trainieren das Gleichgewicht, damit Sie nicht wieder umknicken. Zu Hause machen Sie jeden Tag zehn Minuten die Übungen auf dem Blatt.",
      "Frau Keller: Zehn Minuten schaffe ich. Wann soll ich wiederkommen?",
      "Physiotherapeutin: Wir sehen uns zweimal pro Woche, dienstags und freitags um siebzehn Uhr. In vier Wochen entscheiden wir gemeinsam, ob Sie wieder springen dürfen.",
      "Frau Keller: In Ordnung. Und wenn der Knöchel wieder stark schmerzt?",
      "Physiotherapeutin: Dann hören Sie sofort auf und rufen mich an. Schmerz ist ein Warnsignal, kein Trainingsziel.",
    ],
    audioNoteAr: "الصوت مولّد آليًا لهذا التمرين التدريبي، وليس تسجيلًا من امتحان telc.",
    questions: [
      {
        prompt: "Was ist Frau Keller passiert?",
        options: [
          "Sie hat sich beim Trampolinspringen den Knöchel gebrochen.",
          "Sie ist beim Trampolinspringen umgeknickt und hat eine Bänderdehnung.",
          "Sie ist beim Radfahren gestürzt und hat sich das Knie verletzt.",
        ],
        answer: 1,
        explainAr: "المفتاح: umgeknickt + nur eine Bänderdehnung, kein Bruch — إذن b. المشتت a كيقول كسر، وهي نفتو صراحة، وc على الدراجة والركبة ما تقالوش.",
      },
      {
        prompt: "Warum ist der Knöchel noch geschwollen?",
        options: [
          "Weil Frau Keller den Fuß zu selten hochgelegt hat.",
          "Weil sie den Fuß gar nicht gekühlt hat.",
          "Weil sie schon wieder Trampolin gesprungen ist.",
        ],
        answer: 0,
        explainAr: "المفتاح: hochgelegt zu selten، والمعالجة قالت هذا كيشرح التورم — إذن a. المشتت b غلط: هي بردات رجليها، غير ما رفعتهاش بزاف.",
      },
      {
        prompt: "Welchen Sport darf Frau Keller ab nächster Woche machen?",
        options: [
          "Trampolinspringen im Verein.",
          "Radfahren und Schwimmen, wenn sie keine Schmerzen hat.",
          "Laufen, aber nur langsam.",
        ],
        answer: 1,
        explainAr: "المفتاح: Radfahren und Schwimmen ab nächster Woche erlaubt, wenn keine Schmerzen — إذن b. المشتت a ممنوع أربعة أسابيع (tabu)، والجري ما تذكرش.",
      },
      {
        prompt: "Was soll Frau Keller zu Hause jeden Tag machen?",
        options: [
          "Zehn Minuten Übungen von einem Blatt machen.",
          "Eine Stunde mit der Bandage laufen.",
          "Den Fuß nur einmal pro Woche kühlen.",
        ],
        answer: 0,
        explainAr: "المفتاح: jeden Tag zehn Minuten die Übungen auf dem Blatt — إذن a. المشتت c عكس النصيحة: التبريد ثلاث مرات في اليوم ماشي مرة في الأسبوع.",
      },
      {
        prompt: "Wann entscheidet sich, ob Frau Keller wieder springen darf?",
        options: [
          "Nach der ersten Therapiestunde.",
          "In vier Wochen, gemeinsam mit der Physiotherapeutin.",
          "Sobald sie keine Bandage mehr trägt.",
        ],
        answer: 1,
        explainAr: "المفتاح: In vier Wochen entscheiden wir gemeinsam — إذن b. المشتت c شرط ما تقالش؛ القرار مربوط بالوقت والتقييم المشترك ماشي بنزع الرباط.",
      },
    ],
  },
];
