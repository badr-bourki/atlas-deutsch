// دفعة B2 أصلية جديدة لموقع Atlas Deutsch — مواضيع: Kartoffel، Limonade/Zucker،
// Insekten، Bienen، Drogen/Prävention، Österreich (تمرينان لكل موضوع).
// كل النصوص الألمانية مكتوبة خصيصًا لهذه الدفعة بصيغة مهام telc، ولا تنسخ أي نص مصدر.
// كل مفتاح إجابة رُوجع بحلّ مستقل بعد الكتابة.
import type { Exercise } from "./content";

const LETTERS10 = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
const LETTERS12 = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l"];

type Q3 = { prompt: string; options: [string, string, string]; answer: number; explainAr: string };

function lesen1(id: string, titleAr: string, headings: string[], texts: string[], answers: number[], explains: string[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 1, titleAr,
    instructionAr: "اقرا النصوص الخمسة واختار العنوان المناسب لكل نص من العناوين العشرة. خمسة عناوين غادي يبقاو بلا استعمال، هما مشتتات مقصودة، فما تختارش عنوان غير حيت فيه كلمة من النص.",
    instructionDe: "Lesen Sie die fünf Texte und wählen Sie für jeden Text die passende Überschrift (a–j). Fünf Überschriften bleiben übrig.",
    minutes: 15, points: 25,
    passage: [
      { heading: "Überschriften", text: headings.map((h, i) => `${LETTERS10[i]}) ${h}`).join("\n") },
      ...texts.map((t, i) => ({ heading: `Text ${i + 1}`, text: t })),
    ],
    questions: texts.map((_, i) => ({ prompt: `Text ${i + 1}`, options: LETTERS10, answer: answers[i] ?? 0, explainAr: explains[i] ?? "" })),
  };
}

function lesen2(id: string, titleAr: string, heading: string, text: string, questions: Q3[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 2, titleAr,
    instructionAr: "اقرا المقال كامل أول مرة باش تفهم الفكرة العامة، من بعد جاوب على الأسئلة الخمسة (a ولا b ولا c). الجواب الغلط غالبًا فيه كلمات من النص ولكن كيبدّل العلاقة بيناتهم، فقلّب على الجملة المفتاحية.",
    instructionDe: "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
    minutes: 20, points: 25,
    passage: [{ heading, text }],
    questions,
  };
}

function lesen3(id: string, titleAr: string, ads: string[], items: { s: string; answer: number; explainAr: string }[]): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 3, titleAr,
    instructionAr: "لكل موقف اختار الإعلان المناسب من a حتى l. جوج إعلانات ما غاديش تستعملهم. انتبه للفخاخ: إعلانان متشابهان كيختلفو في العمر ولا الوقت ولا الثمن ولا الشرط، والشرط الدقيق في الموقف هو اللي كيحسم.",
    instructionDe: "Wählen Sie für jede Situation die passende Anzeige (a–l). Zwei Anzeigen bleiben übrig.",
    minutes: 20, points: 25,
    passage: [{ heading: "Anzeigen", text: ads.map((a, i) => `${LETTERS12[i]}) ${a}`).join("\n") }],
    questions: items.map((it, i) => ({ prompt: `${i + 1}. ${it.s}`, options: LETTERS12, answer: it.answer, explainAr: it.explainAr })),
  };
}

function sprach1(id: string, titleAr: string, heading: string, text: string, questions: Q3[]): Exercise {
  return {
    id, level: "B2", section: "Sprachbausteine", teil: 1, titleAr,
    instructionAr: "اختار الكلمة ولا الصيغة الصحيحة لكل فراغ من (1) حتى (10). ركّز على القاعدة: ترتيب الفعل، الحالة الإعرابية، والتعبير الثابت، ماشي غير المعنى.",
    instructionDe: "Wählen Sie für jede Lücke (1–10) die richtige Lösung a, b oder c.",
    minutes: 15, points: 15,
    passage: [{ heading, text }],
    questions,
  };
}

function sprach2(id: string, titleAr: string, bank: string[], heading: string, text: string, answers: number[], explains: string[]): Exercise {
  return {
    id, level: "B2", section: "Sprachbausteine", teil: 2, titleAr,
    instructionAr: "اختار الكلمة المناسبة لكل فراغ من بنك الكلمات. كل كلمة كتستعمل مرة وحدة فقط، وخمس كلمات زائدة. قلب على التعبير الثابت وعلى أداة التعريف والجمع، ماشي غير المعنى.",
    instructionDe: "Wählen Sie für jede Lücke das passende Wort aus dem Kasten. Jedes Wort passt nur einmal. Fünf Wörter bleiben übrig.",
    minutes: 15, points: 15,
    passage: [
      { heading: "Wörter", text: bank.join(" · ") },
      { heading, text },
    ],
    questions: answers.map((answer, i) => ({ prompt: `(${i + 1})`, options: bank, answer, explainAr: explains[i] ?? "" })),
  };
}

export const EXTRA_FRIEND_G1: Exercise[] = [
  // ================= Kartoffel — Lesen Teil 2 =================
  lesen2(
    "b2-friend2-kartoffel-lesen2",
    "البطاطس (Kartoffel): أصناف جديدة تقاوم الجفاف",
    "Die Knolle, die sich neu erfindet",
    "Auf einem Versuchsfeld in Norddeutschland wachsen in diesem Sommer rund zweihundert verschiedene Kartoffelsorten nebeneinander. Manche blühen violett, andere weiß, und ihre Knollen sind gelb, rot oder fast schwarz. Die Forscherinnen und Forscher dort suchen nach Sorten, die auch in heißen und trockenen Sommern noch gute Erträge bringen. Denn in den vergangenen Jahren mussten viele Landwirte ihre Felder zusätzlich bewässern, was Wasser und Geld kostet. Besonders interessant sind alte Sorten, die früher fast vergessen waren. Sie bringen zwar oft kleinere Knollen, kommen aber mit wenig Regen erstaunlich gut zurecht.\n\nEin zweites Problem ist die Krautfäule, eine Pilzkrankheit, die sich bei feuchtem Wetter schnell ausbreitet und ganze Felder zerstören kann. Bisher spritzen viele Bauern mehrmals pro Saison dagegen. Die neuen Sorten aus dem Versuch sollen widerstandsfähiger sein, damit weniger Pflanzenschutzmittel nötig sind. Allerdings dauert es Jahre, bis eine neue Sorte alle Prüfungen bestanden hat und verkauft werden darf. Von der ersten Kreuzung bis zur Zulassung vergehen oft mehr als zehn Jahre. Deshalb arbeiten die Züchter gleichzeitig an vielen Linien, obwohl nur wenige davon am Ende übrig bleiben.\n\nAuch die Verbraucher spielen eine Rolle. Im Supermarkt greifen die meisten Kunden zu wenigen bekannten Sorten, weil sie deren Geschmack und Kochzeit kennen. Ungewöhnliche Farben schrecken manche ab, obwohl sie gesundheitlich kein Nachteil sind. Auf Wochenmärkten dagegen probieren die Menschen gern neue Sorten aus, wenn die Verkäufer erklären, ob sie sich für Salat, Püree oder Bratkartoffeln eignen. Einige Höfe verkaufen deshalb kleine Probierpackungen mit drei Sorten, damit die Kunden zu Hause vergleichen können, ohne gleich einen großen Sack kaufen zu müssen.\n\nDie Forscher sind vorsichtig mit großen Versprechen. Eine Sorte, die in einem trockenen Sommer gut wächst, kann in einem nassen Jahr anfällig für Krankheiten sein. Deshalb empfehlen sie den Landwirten, nicht alles auf eine Karte zu setzen, sondern mehrere Sorten anzubauen. So bleibt das Risiko kleiner, wenn eine Sorte ausfällt. Die alte Knolle, die seit Jahrhunderten auf unseren Tellern liegt, muss sich also an ein neues Klima anpassen – und die Arbeit daran hat gerade erst begonnen.",
    [
      { prompt: "Warum suchen die Forscher nach neuen Kartoffelsorten?", options: ["Weil die alten Sorten nicht mehr schmecken.", "Weil die Sorten mit Hitze und Trockenheit besser zurechtkommen sollen.", "Weil die Kunden nur noch rote Kartoffeln kaufen wollen."], answer: 1, explainAr: "النص كيقول بلي الباحثين كيقلبو على أصناف تعطي محصول مزيان حتى في صيف حار وجاف، حيت السقي الإضافي كيكلف الماء والفلوس. المشتت a على الذوق ما مذكورش كسبب، وc كيبدّل الألوان المذكورة في البداية لطلب من الزبناء وهو ما كاينش." },
      { prompt: "Was ist das Besondere an den alten Sorten?", options: ["Sie brauchen besonders viel Wasser.", "Sie liefern die größten Knollen.", "Sie kommen mit wenig Regen gut zurecht, haben aber oft kleinere Knollen."], answer: 2, explainAr: "الجملة المفتاحية: الأصناف القديمة كتعطي غالبًا حبات أصغر ولكن كتتحمل قلة المطر مزيان. إذن a عكس النص، وb كيبدّل «kleinere» بـ«größten»." },
      { prompt: "Warum dauert es so lange, bis eine neue Sorte verkauft werden darf?", options: ["Weil sie vorher viele Prüfungen bestehen muss.", "Weil die Bauern keine neuen Sorten wollen.", "Weil Kartoffeln nur alle zehn Jahre wachsen."], answer: 0, explainAr: "النص: من أول تزاوج حتى الترخيص كيدوزو غالبًا أكثر من عشر سنين حيت الصنف خاصو يجتاز فحوصات كثيرة. المشتت c فخ: العشر سنين هي مدة التطوير والفحص، ماشي مدة نمو البطاطس." },
      { prompt: "Wie verhalten sich viele Kunden im Supermarkt?", options: ["Sie kaufen am liebsten unbekannte Sorten.", "Sie wählen wenige bekannte Sorten, deren Geschmack sie kennen.", "Sie kaufen nur noch Probierpackungen."], answer: 1, explainAr: "النص كيقول بلي أغلب الزبناء في السوبرماركت كيختارو أصناف معروفة قليلة حيت عارفين ذوقها ووقت طيابها. عبوات التجربة مذكورة عند بعض المزارع في الأسواق الأسبوعية، ماشي عادة في السوبرماركت، إذن c غلط." },
      { prompt: "Was empfehlen die Forscher den Landwirten am Ende?", options: ["Nur eine einzige, besonders gute Sorte anzubauen.", "Mehrere Sorten anzubauen, um das Risiko zu verringern.", "In nassen Jahren ganz auf Kartoffeln zu verzichten."], answer: 1, explainAr: "التوصية: ما يراهنوش على صنف واحد، يزرعو بزاف ديال الأصناف باش يبقى الخطر صغير إلا فشل واحد. المشتت a هو بالضبط عكس التوصية، وc ما تقالش في النص." },
    ],
  ),

  // ================= Kartoffel — Sprachbausteine Teil 2 =================
  sprach2(
    "b2-friend2-kartoffel-sprach2",
    "البطاطس (Kartoffel): من الحقل إلى القبو",
    ["keimen", "Boden", "dunkel", "Ernte", "Schale", "Wasser", "Sorten", "Keller", "trocken", "kochen", "Frost", "Licht", "Salz", "Messer", "Sonne"],
    "Vom Feld in den Keller",
    "Wer Kartoffeln im eigenen Garten anbaut, lockert im Frühjahr zuerst den (1) und entfernt Steine und Unkraut. Für kleine Gärten eignen sich frühe (2), die schon im Juli reif sind. In trockenen Wochen gießt man die Pflanzen am besten morgens mit (3), damit die Knollen nicht klein bleiben. Bei der (4) im Herbst gräbt man vorsichtig mit der Grabegabel, um keine Knolle zu verletzen. Man sollte die dünne (5) nicht beschädigen, weil die Kartoffeln sonst schneller verderben. Danach lässt man sie einige Stunden an einem luftigen Ort (6) werden. Gelagert werden sie am besten in einem kühlen (7). Dort muss es (8) sein, damit sie nicht grün werden. Ist es zu warm, beginnen die Kartoffeln zu (9) und verlieren an Qualität. Vor dem (10) wäscht man sie gründlich und schneidet grüne Stellen großzügig weg.",
    [1, 6, 5, 3, 4, 8, 7, 2, 0, 9],
    [
      "«den (1) lockern» تعبير ثابت: كنرخيو التربة (Boden) في الربيع. المشتت Keller هو مكان التخزين وكيجي من بعد، ماشي شي حاجة كنرخيوها.",
      "«frühe (2), die schon im Juli reif sind»: الفعل sind جمع، إذن خاصنا اسم جمع وهو Sorten (أصناف مبكرة). المشتت Ernte مفرد وما كيتناسبش مع sind.",
      "«mit (3) gießen»: كنسقيو بالماء (Wasser). المشتت Salz ما كيتسقاش به النبات، وSonne ما كتجيش مع فعل gießen.",
      "«Bei der (4) im Herbst gräbt man»: في الخريف كتكون الحصاد (Ernte). المشتت Frost هو الصقيع، ما كنحفروش «عند الصقيع» بهذا المعنى.",
      "«die dünne (5) nicht beschädigen»: القشرة الرقيقة (Schale) إلا تجرحت كتفسد البطاطس بسرعة. المشتت Messer أداة، ماشي جزء من البطاطس.",
      "«an einem luftigen Ort (6) werden»: كنخليوها تولي جافة (trocken). المشتت dunkel werden ما عندوش معنى هنا، والهدف هو تجفيفها قبل التخزين.",
      "«in einem kühlen (7)»: التخزين في قبو بارد (Keller). المشتت Boden هو التربة في الحقل، ماشي مكان تخزين بارد.",
      "«Dort muss es (8) sein, damit sie nicht grün werden»: البطاطس كتخضر بسبب الضوء، إذن خاص المكان يكون مظلم (dunkel). المشتت trocken صحيح كمطلب عام ولكن ما كيشرحش سبب الخضرة، والجملة بـdamit كتحسم.",
      "«beginnen zu (9)»: إلا كان الجو دافئ كتبدا البطاطس تنبت (keimen). المشتت kochen ما كيبداش بوحدو في القبو.",
      "«Vor dem (10) wäscht man sie»: قبل الطبخ (kochen) كنغسلوها. المشتت Ernte سبق استعماله والغسل كيكون قبل الأكل ماشي قبل الحصاد.",
    ],
  ),

  // ================= Limonade/Zucker — Lesen Teil 1 =================
  lesen1(
    "b2-friend2-limonade-lesen1",
    "الليموناضة والسكر (Limonade/Zucker): مطابقة العناوين",
    [
      "Zuckersteuer: Regierung plant Abgabe auf süße Getränke",
      "Selbst gemachte Limonade: Rezept mit Zitrone und Minze",
      "Zahnärzte warnen vor verstecktem Zucker in Fruchtsäften",
      "Schule verbietet Limonade in der Mensa",
      "Getränkehersteller senken freiwillig den Zuckergehalt",
      "Energy-Drinks: Verkaufsverbot für Kinder gefordert",
      "Wasser statt Limonade: Kampagne für gesunde Pausengetränke",
      "Kleine Brauerei macht Limonade aus geretteten Äpfeln",
      "Zuckerpreise steigen weltweit",
      "Studie: Wer viel Limonade trinkt, schläft schlechter",
    ],
    [
      "Die Regierung will den Konsum süßer Getränke verringern und diskutiert eine Abgabe für Hersteller, deren Produkte besonders viel Zucker enthalten. Gesundheitsverbände begrüßen den Plan, weil ähnliche Steuern in anderen Ländern den Verbrauch gesenkt hätten. Die Getränkeindustrie warnt dagegen vor höheren Preisen und bezweifelt, dass die Steuer das Verhalten der Menschen wirklich verändert. Ob das Gesetz kommt, entscheidet das Parlament im Herbst.",
      "An einer Grundschule in Bremen gibt es ab sofort keine Limonade mehr in der Mensa. Stattdessen stehen Wasser und ungesüßter Tee bereit, die die Kinder kostenlos nehmen können. Die Schulleitung begründet den Schritt damit, dass viele Kinder morgens schon mit süßen Getränken in die Schule kommen. Einige Eltern begrüßen die Entscheidung, andere finden, die Schule mische sich zu sehr in die Erziehung ein.",
      "Fruchtsaft gilt bei vielen als gesund, doch Zahnärzte warnen: Ein Glas Orangensaft enthält oft so viel Zucker wie ein Glas Limonade. Weil der Saft zusätzlich Säure enthält, greift er den Zahnschmelz doppelt an. Die Ärzte raten deshalb, Saft nur zu den Mahlzeiten zu trinken und danach den Mund mit Wasser auszuspülen. Für den Durst zwischendurch sei Wasser die bessere Wahl.",
      "Jedes Jahr landen Tonnen Äpfel im Müll, nur weil sie zu klein oder nicht schön genug für den Supermarkt sind. Eine kleine Brauerei in Süddeutschland kauft diese Äpfel nun von Landwirten aus der Region und macht daraus eine Limonade mit wenig Zucker. Das Getränk wird in Mehrwegflaschen verkauft und ist inzwischen in vielen Cafés der Umgebung zu finden. Die Landwirte freuen sich über eine zusätzliche Einnahme für Obst, das sie früher wegwerfen mussten.",
      "Mehrere große Getränkehersteller haben angekündigt, den Zuckergehalt ihrer Limonaden in den nächsten drei Jahren schrittweise zu reduzieren. Sie reagieren damit auf wachsenden Druck von Verbrauchern und Politik, wollen aber eine staatliche Steuer vermeiden. Kritiker sagen, freiwillige Versprechen seien in der Vergangenheit oft nicht eingehalten worden, und fordern deshalb klare gesetzliche Vorgaben statt Ankündigungen.",
    ],
    [0, 3, 2, 7, 4],
    [
      "المفتاح: الحكومة كتناقش Abgabe على المشروبات الحلوة، إذن a. المشتت e على تخفيض طوعي من الشركات، والنص هنا على ضريبة من الدولة ماشي مبادرة الشركات.",
      "المفتاح: المدرسة حبست الليموناضة في المطعم المدرسي (Mensa)، إذن d. المشتت g حملة عامة على مشروبات الاستراحة، والنص قرار محدد داخل مدرسة وحدة.",
      "المفتاح: أطباء الأسنان كيحذرو من السكر المخفي في عصير الفواكه، إذن c. المشتت j دراسة على النوم، والنص ما كيهضرش على النوم أصلًا.",
      "المفتاح: مصنع صغير كيصنع ليموناضة من تفاح كان غادي يترمى (geretteten Äpfeln)، إذن h. المشتت b وصفة ليموناضة منزلية بالليمون والنعناع، والنص على مشروع تجاري بالتفاح.",
      "المفتاح: الشركات أعلنت تخفيض السكر طوعيًا باش تتجنب ضريبة الدولة، إذن e. المشتت a هو الضريبة نفسها، والنص كيقول بلي الشركات بغات تتفاداها بالمبادرة الطوعية.",
    ],
  ),

  // ================= Limonade/Zucker — Lesen Teil 2 =================
  lesen2(
    "b2-friend2-limonade-lesen2",
    "الليموناضة والسكر (Limonade/Zucker): كيفاش تعوّدنا على الحلاوة؟",
    "Wie süß darf es sein?",
    "Wer heute eine Limonade aus den fünfziger Jahren probieren würde, wäre wahrscheinlich überrascht: Sie schmeckte deutlich weniger süß als die Getränke, die heute im Supermarkt stehen. Über Jahrzehnte haben Hersteller den Zuckergehalt Schritt für Schritt erhöht, weil sich die Verbraucher an den süßeren Geschmack gewöhnt haben. Ernährungsforscher sprechen von einer „Süßspirale“: Je mehr Zucker wir zu uns nehmen, desto weniger süß empfinden wir ein Getränk, und desto mehr verlangen wir davon. Besonders bei Kindern, deren Geschmack sich noch entwickelt, prägt diese Gewohnheit das ganze spätere Leben.\n\nInzwischen versuchen viele Hersteller, die Spirale umzukehren. Sie senken den Zuckergehalt ihrer Rezepte in kleinen Schritten, damit die Kunden den Unterschied kaum bemerken. Studien zeigen, dass Verbraucher eine Reduzierung um wenige Prozent meist nicht wahrnehmen, wenn sie langsam geschieht. Manche Firmen ersetzen einen Teil des Zuckers durch Süßstoffe, was bei Kunden jedoch umstritten ist: Viele misstrauen künstlichen Zusätzen und kaufen lieber ein Getränk mit echtem Zucker, dafür aber in kleinerer Menge. Andere setzen auf mehr Fruchtsäure oder Kräuter, damit das Getränk trotz weniger Zucker intensiv schmeckt.\n\nAuch die Etiketten spielen eine Rolle. Auf vielen Flaschen steht heute gut sichtbar, wie viele Zuckerwürfel in einem Glas stecken. Diese einfache Darstellung verstehen auch Menschen, die keine Nährwerttabellen lesen. In Umfragen sagen viele Eltern, dass sie beim Einkaufen inzwischen genauer hinschauen als früher. Trotzdem bleibt der Preis ein starkes Argument: Wasser ist in den meisten Geschäften billiger als Limonade, doch an Automaten und in Fast-Food-Restaurants kosten süße Getränke oft kaum mehr als Wasser oder sind sogar im Menü enthalten.\n\nDie Forscher betonen, dass es nicht um ein vollständiges Verbot geht. Limonade dürfe ein Genussmittel bleiben, sollte aber nicht der tägliche Durstlöscher sein. Wer zu Hause Fruchtsaft mit Wasser mischt, bekommt eine Schorle, die deutlich weniger Zucker enthält und trotzdem nach Frucht schmeckt. Solche kleinen Veränderungen, so die Experten, wirken auf Dauer stärker als strenge Verbote, die viele Menschen nur kurz durchhalten und danach wieder in alte Gewohnheiten zurückfallen.",
    [
      { prompt: "Was beschreibt die „Süßspirale“ im Text?", options: ["Hersteller senken den Zucker, und die Kunden verlangen mehr.", "Je mehr Zucker man gewöhnt ist, desto mehr verlangt man davon.", "Kinder mögen keine süßen Getränke mehr."], answer: 1, explainAr: "النص كيعرّف الحلزون: كل ما تعودنا على سكر أكثر، كنحسو بالمشروب أقل حلاوة وكنطلبو أكثر. المشتت a كيقلب العلاقة، وc عكس فكرة النص على الأطفال." },
      { prompt: "Wie senken viele Hersteller den Zuckergehalt?", options: ["In kleinen Schritten, damit Kunden es kaum bemerken.", "Von einem Tag auf den anderen um die Hälfte.", "Nur bei Getränken für Kinder."], answer: 0, explainAr: "المفتاح: التخفيض بخطوات صغيرة باش الزبناء ما يلاحظوش الفرق، والدراسات كتقول بلي التخفيض القليل التدريجي ما كيتحسش به. المشتت b عكس «kleine Schritte»." },
      { prompt: "Warum sind Süßstoffe bei vielen Kunden umstritten?", options: ["Weil sie teurer sind als Zucker.", "Weil viele Menschen künstlichen Zusätzen misstrauen.", "Weil sie den Geschmack völlig verändern."], answer: 1, explainAr: "النص: بزاف ديال الناس ما كيثيقوش في الإضافات الصناعية وكيختارو سكر حقيقي بكمية أقل. الثمن ما مذكورش كسبب، إذن a غلط." },
      { prompt: "Was hilft Eltern laut Text beim Einkaufen?", options: ["Nährwerttabellen mit vielen Zahlen", "Die Angabe der Zuckerwürfel auf der Flasche", "Höhere Preise für Wasser"], answer: 1, explainAr: "المفتاح: رسم مكعبات السكر على القارورة كيتفهم حتى من الناس اللي ما كيقراوش جداول القيم الغذائية. إذن a هو العكس، وc ما تقالش." },
      { prompt: "Was empfehlen die Experten am Ende?", options: ["Limonade ganz zu verbieten.", "Nur noch Wasser zu trinken.", "Kleine Veränderungen wie Saft mit Wasser zu mischen."], answer: 2, explainAr: "الخبراء كيقولو ماشي المنع الكامل، بل تغييرات صغيرة بحال خلط العصير بالماء (Schorle) كتنفع على المدى الطويل أكثر من المنع الصارم. إذن a وb مبالغة ما كايناش في النص." },
    ],
  ),

  // ================= Insekten — Lesen Teil 3 =================
  lesen3(
    "b2-friend2-insekten-lesen3",
    "الحشرات (Insekten): إعلانات ومواقف",
    [
      "Werkstatt Natur: Insektenhotel bauen am Samstag von 10 bis 13 Uhr. Für Kinder ab 8 Jahren mit einem Elternteil, Material inklusive, 15 Euro pro Familie.",
      "Naturkundemuseum: Sonderausstellung „Schmetterlinge der Welt“. Führung für Erwachsene am Sonntag um 11 Uhr, Eintritt plus 3 Euro für die Führung.",
      "Schädlingsdienst Blitz: Wir entfernen Wespennester am Haus und im Garten, auch im Notdienst am Wochenende. Anruf genügt, wir sind innerhalb von 24 Stunden da.",
      "Gärtnerei Grün: Kurs „Wildblumenwiese im eigenen Garten anlegen“, Freitag von 18 bis 20 Uhr, für Hobbygärtner, mit Samenpaket zum Mitnehmen, 20 Euro.",
      "Kochstudio: Kochen mit Insektenprotein – Grillenmehl, Riegel und Snacks. Nur für Erwachsene, Samstag ab 17 Uhr, Verkostung inklusive, 45 Euro.",
      "Universität: Öffentlicher Vortrag „Warum verschwinden die Insekten?“ am Donnerstag um 19 Uhr im Hörsaal 3. Eintritt frei, Anmeldung online erforderlich.",
      "Ferienprogramm Wald: Käfer und Ameisen entdecken für Kinder von 6 bis 10 Jahren, Montag bis Freitag jeweils von 9 bis 12 Uhr im Stadtwald, Betreuung inklusive.",
      "Buchhandlung am Markt: Bestimmungsbuch „Insekten erkennen“ mit großer Lupe im Set, 24,90 Euro. Auch als Geschenk verpackt erhältlich.",
      "Stadtverwaltung: Asiatische Hornisse gesehen? Melden Sie den Fund online mit Foto und genauem Standort. Fachleute prüfen jede Meldung und melden sich bei Ihnen.",
      "Landwirtschaftskammer: Beratung für Landwirte zu Blühstreifen am Feldrand, inklusive Hilfe beim Förderantrag. Termine nach Vereinbarung in der Geschäftsstelle.",
      "Schmetterlingshaus im Botanischen Garten: Tropische Schmetterlinge das ganze Jahr, geöffnet täglich von 9 bis 17 Uhr, auch an Feiertagen.",
      "Flohmarkt im Gemeindehaus: Gartengeräte, Fahrräder und Kinderkleidung, Sonntag von 10 bis 15 Uhr, Kaffee und Kuchen im Saal.",
    ],
    [
      { s: "Ihr neunjähriger Sohn möchte am Samstag mit Ihnen ein Insektenhotel bauen.", answer: 0, explainAr: "المفتاح: 9 سنين (ابتداء من 8) + السبت + مع أحد الوالدين. ورشة a بالضبط. المشتت g برنامج عطلة في الغابة من الاثنين للجمعة، ماشي بناء يوم السبت." },
      { s: "Am Balkon hängt ein Wespennest. Sie möchten es am Wochenende schnell entfernen lassen.", answer: 2, explainAr: "المفتاح: عش دبابير + إزالة + نهاية الأسبوع. خدمة c عندها Notdienst وكتوصل في 24 ساعة. المشتت i غير للإبلاغ عن الدبور الآسيوي، ما كيزيلش الأعشاش." },
      { s: "Sie interessieren sich für die Ursachen des Insektensterbens und möchten einen kostenlosen Vortrag am Donnerstagabend hören.", answer: 5, explainAr: "المفتاح: أسباب اختفاء الحشرات + مجاني + الخميس 19:00. محاضرة الجامعة f. المشتت b معرض فراشات يوم الأحد وبثمن، ماشي محاضرة على الأسباب." },
      { s: "Sie sind Landwirt und brauchen Hilfe beim Förderantrag für Blühstreifen an Ihren Feldern.", answer: 9, explainAr: "المفتاح: فلاح + شرائط مزهرة + طلب دعم (Förderantrag). استشارة j مخصصة للفلاحين. المشتت d دورة للهواة في حديقتهم الخاصة، بلا مساعدة في طلبات الدعم." },
      { s: "Ihre siebenjährige Tochter soll in den Ferien vormittags im Wald Käfer entdecken.", answer: 6, explainAr: "المفتاح: 7 سنين (6–10) + العطلة + الصباح في الغابة. برنامج g من 9 حتى 12. المشتت a ابتداء من 8 سنين ويوم السبت فقط، إذن العمر والوقت ما مناسبينش." },
      { s: "Sie suchen ein Geschenk: ein Buch, mit dem man Insekten bestimmen kann, am besten mit Lupe.", answer: 7, explainAr: "المفتاح: كتاب تحديد الحشرات + عدسة مكبرة + هدية. إعلان h فيه المجموعة بـ24,90 يورو. لا إعلان آخر فيه كتاب وعدسة." },
      { s: "Sie haben eine Asiatische Hornisse gesehen und möchten den Fund mit einem Foto melden.", answer: 8, explainAr: "المفتاح: الدبور الآسيوي + إبلاغ بصورة والموقع. إدارة المدينة i كتستقبل البلاغات عبر الإنترنت. المشتت c شركة إزالة أعشاش الدبابير العادية، ماشي جهة إبلاغ رسمية." },
      { s: "Sie möchten in Ihrem eigenen Garten eine Wildblumenwiese anlegen und suchen einen Kurs am Freitagabend.", answer: 3, explainAr: "المفتاح: حديقة خاصة + مرج زهور برية + الجمعة مساءً. دورة d من 18 حتى 20 مع بذور. المشتت j استشارة للفلاحين على أطراف الحقول، ماشي دورة للهواة." },
      { s: "Sie möchten am Sonntag um 11 Uhr an einer Führung durch eine Schmetterlingsausstellung teilnehmen.", answer: 1, explainAr: "المفتاح: جولة مرشدة (Führung) + الأحد 11:00 + معرض فراشات. المتحف b. المشتت k بيت فراشات استوائية مفتوح كل نهار بلا جولة مرشدة في ذلك الوقت." },
      { s: "Sie möchten an einem Feiertag nachmittags tropische Schmetterlinge sehen.", answer: 10, explainAr: "المفتاح: فراشات استوائية + يوم عطلة + بعد الظهر. بيت الفراشات k مفتوح يوميًا حتى 17:00 وحتى في العطل. المشتت b معرض بجولة يوم الأحد صباحًا فقط." },
    ],
  ),

  // ================= Insekten — Sprachbausteine Teil 1 =================
  sprach1(
    "b2-friend2-insekten-sprach1",
    "الحشرات (Insekten): مرج مزهر في المدينة",
    "Mehr Blumen für die Stadt",
    "Viele Insekten finden in der Stadt kaum noch Nahrung, (1) die meisten Wiesen zu oft gemäht werden. Die Stadtverwaltung hat deshalb beschlossen, einige Flächen nur noch zweimal im Jahr (2). Auf diesen Wiesen wachsen Blumen, (3) Pollen Bienen und Schmetterlinge anlocken. Je länger die Blumen blühen, (4) mehr Nahrung finden die Tiere. Auch Privatleute können helfen, (5) sie einen Teil ihres Gartens einfach wild wachsen lassen. Wer keine Fläche hat, kann auf dem Balkon Kräuter pflanzen, die (6) Insekten nützlich sind. Die Stadt wirbt außerdem dafür, (7) mehr Hausbesitzer ihre Vorgärten nicht mit Steinen bedecken. Steingärten sehen zwar ordentlich aus, bieten aber (8) Nahrung noch Schutz. Experten empfehlen, heimische Pflanzen zu wählen, weil sie am besten an das lokale Klima (9) sind. Wenn viele Menschen mitmachen, (10) sich die Zahl der Insekten in wenigen Jahren erholen.",
    [
      { prompt: "(1)", options: ["weil", "denn", "obwohl"], answer: 0, explainAr: "السبب: الحشرات ما كتلقاش الغذاء حيت المروج كتتحصد بزاف، إذن weil والفعل في الأخير (gemäht werden). denn كتحتاج الفعل في المرتبة الثانية، وobwohl كتعني «رغم أن» وهي عكس العلاقة." },
      { prompt: "(2)", options: ["mähen", "zu mähen", "gemäht"], answer: 1, explainAr: "بعد beschlossen كنستعملو zu + مصدر: beschlossen, ... zu mähen. المصدر بلا zu (a) غلط هنا، وgemäht صيغة ماضٍ ما كتناسبش التركيب." },
      { prompt: "(3)", options: ["denen", "die", "deren"], answer: 2, explainAr: "«Blumen, deren Pollen ... anlocken»: حبوب اللقاح ديال الزهور، إذن ضمير ملكية deren. المشتت die غادي يكون فاعل وما كيعطيش معنى الملكية، وdenen حالة جرّ ما عندها حتى حرف جر هنا." },
      { prompt: "(4)", options: ["als", "desto", "wie"], answer: 1, explainAr: "تركيب المقارنة: Je länger ..., desto mehr ... ديما je مع desto. als وwie كيجيو في مقارنات أخرى ماشي مع je في أول الجملة." },
      { prompt: "(5)", options: ["indem", "ob", "damit"], answer: 0, explainAr: "الوسيلة: كيعاونو بأنهم كيخليو جزء من الحديقة ينمو بحرية، إذن indem. damit كتعني الهدف وخاص فاعل مختلف غالبًا، وob سؤال غير مباشر ما مناسبش." },
      { prompt: "(6)", options: ["von", "bei", "für"], answer: 2, explainAr: "«nützlich für» تعبير ثابت: مفيد للحشرات. von وbei ما كيجيو مع nützlich بهذا المعنى." },
      { prompt: "(7)", options: ["ob", "dass", "als"], answer: 1, explainAr: "«dafür werben, dass ...»: المدينة كتدعو إلى أن أصحاب البيوت ما يغطيوش حدائقهم بالحجر، إذن dass. ob كتعني «واش» وals للماضي أو المقارنة." },
      { prompt: "(8)", options: ["entweder", "sowohl", "weder"], answer: 2, explainAr: "التركيب weder ... noch: لا غذاء ولا حماية. entweder كتجي مع oder، وsowohl مع als auch، وبجوجهم إيجابيين عكس المعنى هنا." },
      { prompt: "(9)", options: ["angepasst", "anpassen", "anzupassen"], answer: 0, explainAr: "«an das Klima angepasst sind»: صفة/اسم مفعول مع sind، إذن angepasst. anpassen مصدر وanzupassen مصدر بـzu، وبجوج ما كيكملوش sind." },
      { prompt: "(10)", options: ["können", "konnte", "kann"], answer: 2, explainAr: "الفاعل die Zahl مفرد والكلام على المستقبل، إذن kann. können جمع ما كيتناسبش مع Zahl، وkonnte ماضٍ عكس «in wenigen Jahren»." },
    ],
  ),

  // ================= Bienen — Lesen Teil 2 =================
  lesen2(
    "b2-friend2-bienen-lesen2",
    "النحل (Bienen): خلايا فوق أسطح المدينة",
    "Bienen über den Dächern",
    "Auf dem Dach eines Bürogebäudes in der Innenstadt stehen sechs bunte Holzkästen. Wer genau hinsieht, erkennt Tausende von Bienen, die ein- und ausfliegen. Die Stadtimkerei ist in den vergangenen Jahren zu einem beliebten Hobby geworden: Firmen stellen ihre Dächer zur Verfügung, Hotels werben mit eigenem Honig zum Frühstück, und in vielen Städten gibt es Wartelisten für Imkerkurse. Der Grund ist nicht nur der Honig. Viele Menschen möchten etwas für die Natur tun und haben das Gefühl, mit einem Bienenvolk direkt helfen zu können.\n\nDoch Fachleute warnen vor zu viel Begeisterung ohne Wissen. Ein Bienenvolk ist kein Haustier, das man sich selbst überlässt. Die Imker müssen regelmäßig kontrollieren, ob die Königin Eier legt und ob die Tiere genug Futter haben. Die größte Gefahr ist die Varroamilbe, ein Parasit, der die Bienen schwächt und Krankheiten überträgt. Wer seine Völker nicht rechtzeitig behandelt, riskiert, dass sie im Winter sterben und die Milben sich auf Nachbarvölker ausbreiten. Deshalb empfehlen die Imkervereine dringend einen Kurs und einen erfahrenen Paten für das erste Jahr.\n\nAuch der Honig aus der Stadt ist ein Thema. Untersuchungen zeigen, dass er oft genauso sauber ist wie Honig vom Land, weil Bienen vor allem Blüten anfliegen und Schadstoffe zum Teil im Stock zurückbleiben. Allerdings finden die Tiere in der Stadt nicht immer genug Blüten, besonders im Hochsommer, wenn die Linden verblüht sind und viele Balkone nur Geranien tragen, die kaum Nektar bieten. Dann müssen die Imker zufüttern, damit die Völker nicht hungern.\n\nUmstritten ist außerdem das Verhältnis zu Wildbienen. Während Honigbienen von Imkern gepflegt werden, sind viele wilde Arten bedroht, weil ihnen Nistplätze und bestimmte Blüten fehlen. Manche Naturschützer befürchten, dass zu viele Honigbienenvölker den Wildbienen die Nahrung wegnehmen. Sie fordern deshalb, vor allem Blumen zu pflanzen und wilde Ecken zu lassen, statt immer neue Kästen aufzustellen. Die Stadtimker, die das ernst nehmen, pflanzen selbst Blühstreifen und erklären ihren Kursteilnehmern: Ein Bienenvolk allein rettet die Natur nicht – entscheidend ist, was um den Stock herum blüht.",
    [
      { prompt: "Warum ist die Stadtimkerei so beliebt geworden?", options: ["Weil man mit Honig schnell reich werden kann.", "Weil viele Menschen etwas für die Natur tun möchten.", "Weil Bienen in der Stadt keine Pflege brauchen."], answer: 1, explainAr: "النص كيقول بلي بزاف ديال الناس بغاو يعاونو الطبيعة وكيحسو بلي خلية النحل مساعدة مباشرة. الربح السريع ما مذكورش، وc عكس تحذير الخبراء من بعد." },
      { prompt: "Was ist die größte Gefahr für die Bienenvölker?", options: ["Die Varroamilbe, die Krankheiten überträgt.", "Der Lärm in der Innenstadt.", "Zu viele Blumen auf den Balkonen."], answer: 0, explainAr: "المفتاح: عثّة الفاروا (Varroamilbe) كتضعف النحل وكتنقل الأمراض، وإلا ما تعالجتش في الوقت كيموت النحل في الشتاء. الضجيج وكثرة الزهور ما مذكورين كخطر." },
      { prompt: "Was empfehlen die Imkervereine Anfängern?", options: ["Sofort mit vielen Völkern zu beginnen.", "Einen Kurs zu machen und sich einen erfahrenen Paten zu suchen.", "Die Bienen im ersten Jahr gar nicht zu kontrollieren."], answer: 1, explainAr: "النص: الجمعيات كتنصح بشدة بدورة وبمرافق خبير في السنة الأولى. المشتت c عكس المراقبة المنتظمة المطلوبة، وa ما تقالش." },
      { prompt: "Warum müssen Stadtimker manchmal zufüttern?", options: ["Weil der Stadthonig nicht verkauft werden darf.", "Weil es im Hochsommer oft nicht genug Blüten gibt.", "Weil die Bienen den Honig selbst nicht mögen."], answer: 1, explainAr: "في عز الصيف، من بعد ما كيسالي إزهار الزيزفون، الزهور كتنقص وبزاف ديال الشرفات فيها نباتات بلا رحيق، فخاص التغذية الإضافية. بيع العسل ما ممنوعش في النص." },
      { prompt: "Was fordern manche Naturschützer?", options: ["Alle Bienenkästen aus der Stadt zu entfernen.", "Vor allem Blumen zu pflanzen und wilde Ecken zu lassen.", "Nur noch Honig aus dem Ausland zu kaufen."], answer: 1, explainAr: "المطلب: زرع الزهور وترك زوايا برية للنحل البري بدل زيادة الخلايا بلا حدود. المشتت a مبالغة: النص ما كيطالبش بإزالة كل الخلايا." },
    ],
  ),

  // ================= Bienen — Hören Teil 2 =================
  {
    id: "b2-friend2-bienen-hoeren2",
    level: "B2", section: "Hören", teil: 2,
    titleAr: "النحل (Bienen): مقابلة مع مربّية نحل",
    instructionAr: "اقرا العبارات الخمس أولًا، من بعد سمع المقابلة مرة وحدة وقرّر: richtig ولا falsch؟ العبارات مرتبة بنفس ترتيب المعلومات في الحوار.",
    instructionDe: "Sie hören ein Interview. Dazu lösen Sie fünf Aufgaben. Sie hören das Interview nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 30 Sekunden Zeit.",
    minutes: 8, points: 25,
    audio: [
      "Moderatorin: Frau Berger, Sie halten Bienen mitten in der Stadt. Wie sind Sie dazu gekommen?",
      "Frau Berger: Vor acht Jahren habe ich einen Imkerkurs gemacht, eigentlich nur aus Neugier. Heute betreue ich sechs Völker auf dem Dach unserer Firma. Mein Arbeitgeber erlaubt das, weil die Mitarbeiter den Honig in der Kantine bekommen.",
      "Moderatorin: Ist die Arbeit mit den Bienen gefährlich? Werden Sie oft gestochen?",
      "Frau Berger: Selten. Wenn man ruhig arbeitet und die richtige Kleidung trägt, bleiben die Bienen friedlich. Wichtig ist, dass man nie hektisch wird. In den acht Jahren wurde ich vielleicht zehnmal gestochen, meistens, weil ich unvorsichtig war.",
      "Moderatorin: Verkaufen Sie Ihren Honig auch?",
      "Frau Berger: Nur auf dem Wochenmarkt, nicht im Supermarkt. Die Mengen sind klein, etwa achtzig Kilo im Jahr. Dafür kennen mich die Kunden persönlich und fragen oft, wie es den Bienen geht.",
      "Moderatorin: Viele Leute wollen jetzt selbst Bienen halten. Was raten Sie ihnen?",
      "Frau Berger: Unbedingt zuerst einen Kurs machen und sich einen erfahrenen Imker als Paten suchen. Einfach einen Kasten kaufen und loslegen, das geht fast immer schief. Und man sollte auch Blumen pflanzen, denn ohne Blüten nützt der schönste Bienenstock nichts.",
      "Moderatorin: Vielen Dank für das Gespräch, Frau Berger.",
    ],
    audioNoteAr: "في الامتحان الحقيقي كتسمع المقابلة مرة وحدة فقط. الصوت هنا ألماني مولّد من نص أصلي للمنصة، وليس تسجيل telc. النص الكامل يظهر بعد التصحيح.",
    questions: [
      { prompt: "1. Frau Berger hält ihre Bienen auf dem Dach ihrer Firma.", options: ["richtig", "falsch"], answer: 0, explainAr: "هي كتقول: «sechs Völker auf dem Dach unserer Firma» والمشغّل سامح لها. إذن richtig." },
      { prompt: "2. Frau Berger wird bei der Arbeit fast jede Woche gestochen.", options: ["richtig", "falsch"], answer: 1, explainAr: "هي كتقول بلي نادرًا ما كتلسع: في ثمان سنين تقريبًا عشر مرات فقط. «fast jede Woche» عكس النص، إذن falsch." },
      { prompt: "3. Ihren Honig verkauft Frau Berger im Supermarkt.", options: ["richtig", "falsch"], answer: 1, explainAr: "هي كتبيع غير في السوق الأسبوعي (Wochenmarkt)، «nicht im Supermarkt». الفخ هو تبديل المكان، إذن falsch." },
      { prompt: "4. Anfänger sollten zuerst einen Kurs machen und einen Paten suchen.", options: ["richtig", "falsch"], answer: 0, explainAr: "نصيحتها حرفيًا: دورة أولًا ومرافق خبير (Pate)، وشراء صندوق والبدء مباشرة كيخسر غالبًا. إذن richtig." },
      { prompt: "5. Frau Berger sagt, Blumen seien für Bienen nicht wichtig.", options: ["richtig", "falsch"], answer: 1, explainAr: "هي كتقول العكس: خاص زرع الزهور، حيت بلا أزهار أحسن خلية ما عندها حتى فائدة. إذن falsch." },
    ],
  },

  // ================= Drogen/Prävention — Lesen Teil 1 =================
  lesen1(
    "b2-friend2-drogen-lesen1",
    "المخدرات والوقاية (Drogen/Prävention): مطابقة العناوين",
    [
      "Präventionsprojekt: Schüler lernen, Nein zu sagen",
      "Polizei beschlagnahmt Drogen an der Grenze",
      "Beratungsstelle bietet anonyme Hilfe für Angehörige",
      "Studie: Alkohol bleibt die häufigste Droge bei Jugendlichen",
      "Festival startet Kampagne für sicheres Feiern",
      "Klinik eröffnet neue Therapieplätze für Abhängige",
      "Elternabend: Wie man mit Kindern über Drogen spricht",
      "Legalisierung: Parteien streiten im Parlament",
      "Sportverein: Training statt Drogen am Wochenende",
      "Warnung vor gefälschten Medikamenten im Internet",
    ],
    [
      "An einer Realschule üben die Schülerinnen und Schüler in Rollenspielen, wie sie reagieren können, wenn ihnen auf einer Party etwas angeboten wird. Das Projekt wird von Sozialarbeitern geleitet und soll das Selbstbewusstsein stärken. Viele Jugendliche berichten, dass es ihnen schwerfällt, vor Freunden Nein zu sagen, weil sie nicht als langweilig gelten wollen. Genau solche Situationen werden im Training immer wieder durchgespielt, bis die Antworten fast automatisch kommen.",
      "Wenn ein Familienmitglied abhängig ist, leiden oft alle mit. Eine Beratungsstelle in der Innenstadt bietet deshalb Gespräche für Angehörige an, auf Wunsch auch anonym und ohne Anmeldung. Die Berater erklären, wie man Grenzen setzt, ohne den Kontakt abzubrechen, und wo es weitere Hilfe gibt. Viele Anrufer sagen, sie hätten sich lange geschämt, überhaupt über das Problem zu sprechen.",
      "Eine neue Befragung unter 14- bis 17-Jährigen zeigt: Alkohol ist bei Jugendlichen weiterhin deutlich verbreiteter als alle illegalen Drogen. Zwar trinken die Jugendlichen insgesamt weniger als vor zehn Jahren, doch bei Festen kommt es immer wieder zu schweren Alkoholvergiftungen. Die Forscher fordern deshalb, den Verkauf an Minderjährige strenger zu kontrollieren und Werbung für Alkohol einzuschränken.",
      "Viele Eltern wissen nicht, wie sie mit ihren Kindern über Drogen sprechen sollen, ohne dass das Gespräch in Streit endet. Bei einem Informationsabend an der Schule gibt eine Psychologin praktische Tipps: zuhören statt predigen, eigene Erfahrungen ehrlich ansprechen und klare Regeln vereinbaren. Die Eltern können in kleinen Gruppen üben, wie ein solches Gespräch beginnen könnte.",
      "Auf einem großen Musikfestival stehen in diesem Jahr Teams bereit, die Besucher über Risiken von Drogen informieren und im Notfall helfen. Außerdem gibt es kostenlose Wasserstellen und ruhige Zelte, in denen sich erschöpfte Gäste ausruhen können. Die Veranstalter wollen so erreichen, dass die Menschen sicher feiern und Hilfe suchen, bevor es gefährlich wird.",
    ],
    [0, 2, 3, 6, 4],
    [
      "المفتاح: التلاميذ كيتدربو في لعب أدوار على قول «لا» في الحفلات، إذن a. المشتت i برنامج رياضي في نهاية الأسبوع، والنص ما فيه حتى رياضة.",
      "المفتاح: مركز استشارة كيعاون أقارب المدمنين (Angehörige) وبشكل مجهول، إذن c. المشتت f أماكن علاج جديدة في مصحة للمدمنين أنفسهم، والنص على عائلاتهم.",
      "المفتاح: دراسة كتقول بلي الكحول هو الأكثر انتشارًا عند الشباب، إذن d. المشتت b حجز الشرطة مخدرات على الحدود، والنص بحث واستطلاع ماشي عملية شرطة.",
      "المفتاح: أمسية للوالدين على كيفاش يهضرو مع أولادهم على المخدرات، إذن g. المشتت h نقاش الأحزاب على التقنين في البرلمان، والنص لقاء في مدرسة مع أخصائية نفسية.",
      "المفتاح: مهرجان موسيقي بحملة للاحتفال الآمن وفرق مساعدة وماء مجاني، إذن e. المشتت j تحذير من أدوية مزيفة في الإنترنت، وهو ما مذكورش هنا.",
    ],
  ),

  // ================= Drogen/Prävention — Sprachbausteine Teil 1 =================
  sprach1(
    "b2-friend2-drogen-sprach1",
    "المخدرات والوقاية (Drogen/Prävention): الوقاية في المدرسة",
    "Vorbeugen ist besser als heilen",
    "Prävention bedeutet, Probleme zu verhindern, (1) sie entstehen. An vielen Schulen klären Sozialarbeiter die Schüler (2) die Risiken von Alkohol und Cannabis auf. Wichtig ist, dass Jugendliche lernen, dem Gruppendruck zu (3) und auch vor Freunden Nein zu sagen. Wer Hilfe braucht, kann sich anonym an eine Beratungsstelle (4). Die Beratung ist kostenlos und findet statt, (5) Namen genannt werden müssen. Auch Eltern werden einbezogen, (6) sie Warnzeichen früh erkennen und richtig reagieren. Je früher ein Problem erkannt wird, (7) größer sind die Chancen auf erfolgreiche Hilfe. Fachleute warnen davor, Abhängigkeit als reine Willensschwäche (8). Statt Betroffene zu bestrafen, sollte man ihnen Wege aus der Sucht (9). Das Programm wurde von der Stadt (10) und läuft inzwischen seit drei Jahren an zwanzig Schulen.",
    [
      { prompt: "(1)", options: ["nachdem", "bevor", "seit"], answer: 1, explainAr: "الوقاية هي منع المشاكل قبل ما توقع، إذن bevor. nachdem كتعني «من بعد ما» وهي عكس معنى الوقاية، وseit كتعني «منذ» وما كتناسبش الفعل entstehen هنا." },
      { prompt: "(2)", options: ["über", "unter", "zwischen"], answer: 0, explainAr: "التعبير الثابت: jemanden über etwas aufklären (توعية شخص بشيء). unter وzwischen ما كيجيو مع aufklären بهذا المعنى." },
      { prompt: "(3)", options: ["widersteht", "widerstanden", "widerstehen"], answer: 2, explainAr: "بعد lernen ... zu كنحتاجو المصدر: zu widerstehen. widersteht صيغة مصرفة وwiderstanden اسم مفعول، وبجوج غلط بعد zu." },
      { prompt: "(4)", options: ["wendet", "wenden", "gewandt"], answer: 1, explainAr: "«sich an eine Beratungsstelle wenden» مع kann: kann sich ... wenden، إذن المصدر wenden. wendet مصرفة وgewandt ماضٍ ما كيجيو بعد kann." },
      { prompt: "(5)", options: ["damit", "weil", "ohne dass"], answer: 2, explainAr: "الاستشارة كتكون بلا ما يتقال الاسم، إذن ohne dass. damit كتعني الهدف وweil السبب، وبجوج كيقلبو المعنى: الأسماء ما خاصهاش تتذكر." },
      { prompt: "(6)", options: ["obwohl", "damit", "als"], answer: 1, explainAr: "الهدف من إشراك الوالدين هو أنهم يعرفو علامات التحذير بكري، إذن damit والفعل في الأخير. obwohl كتعني «رغم أن» وals للماضي، وبجوج عكس علاقة الهدف." },
      { prompt: "(7)", options: ["desto", "als", "wie"], answer: 0, explainAr: "تركيب Je früher ..., desto größer ... ديما je مع desto. als وwie ما كيكملوش هذا التركيب." },
      { prompt: "(8)", options: ["betrachten", "betrachtet", "zu betrachten"], answer: 2, explainAr: "«davor warnen, etwas als ... zu betrachten»: بعد warnen davor كنستعملو zu + مصدر. المصدر بلا zu وbetrachtet المصرفة غلط في هذا التركيب." },
      { prompt: "(9)", options: ["zeigt", "zeigen", "gezeigt"], answer: 1, explainAr: "مع sollte كنحتاجو المصدر في آخر الجملة: sollte ... zeigen. zeigt مصرفة للمفرد وgezeigt اسم مفعول، ما كيجيو بعد sollte." },
      { prompt: "(10)", options: ["finanzieren", "finanzierte", "finanziert"], answer: 2, explainAr: "المبني للمجهول في الماضي: wurde von der Stadt finanziert، إذن اسم المفعول finanziert. finanzieren مصدر وfinanzierte ماضٍ نشط ما كيكملوش wurde." },
    ],
  ),

  // ================= Österreich — Lesen Teil 3 =================
  lesen3(
    "b2-friend2-oesterreich-lesen3",
    "النمسا (Österreich): إعلانات ومواقف",
    [
      "Wien entdecken: Stadtführung auf Deutsch und Englisch, täglich um 10 Uhr ab Stephansplatz, Dauer zwei Stunden, keine Anmeldung nötig.",
      "Salzburg: Mozart-Konzert im Festsaal, Freitag um 20 Uhr, Karten an der Abendkasse oder online, Ermäßigung für Studierende.",
      "Innsbruck: Skikurs für Anfänger am Wochenende, Samstag und Sonntag je drei Stunden, Skiausrüstung und Liftkarte inklusive.",
      "Graz: Deutschkurs B2 am Abend, montags und mittwochs von 18 bis 20 Uhr, kleine Gruppen, Prüfungsvorbereitung inklusive, 240 Euro.",
      "Donau-Radweg: E-Bike-Verleih in Linz, Rückgabe auch in Passau möglich, Helm und Gepäcktaschen inklusive, ab 35 Euro pro Tag.",
      "Wörthersee: Motorboote ohne Führerschein mieten, stundenweise oder für den ganzen Tag, Einweisung am Steg in Klagenfurt.",
      "Ferienwohnung in Wien nahe dem Hauptbahnhof: zwei Zimmer, Küche, Platz für vier Personen, ab drei Nächten buchbar.",
      "Geführte Bergwanderung bei Innsbruck: Sonntag, sechs Stunden, Trittsicherheit und gute Kondition erforderlich, Anmeldung bis Freitag.",
      "Kochkurs in Salzburg: Österreichische Küche am Samstagvormittag, von der Suppe bis zum Dessert, Rezepte zum Mitnehmen, 60 Euro.",
      "Kunstmuseum Wien: Studierende zahlen mit Ausweis nur die Hälfte, geöffnet Dienstag bis Sonntag von 10 bis 18 Uhr.",
      "Bahn: Monatskarte für Studierende unter 26 Jahren, gültig in ganz Österreich, nur mit Studienausweis erhältlich.",
      "Theater Linz: Operette am Samstagabend, Karten ab 18 Euro, Garderobe und Programmheft inklusive.",
    ],
    [
      { s: "Sie sind in Wien und möchten morgen um 10 Uhr eine Stadtführung auf Englisch machen.", answer: 0, explainAr: "المفتاح: فيينا + جولة بالإنجليزية + 10:00 كل نهار. إعلان a من Stephansplatz بلا تسجيل. لا إعلان آخر فيه جولة مدينة." },
      { s: "Sie haben noch nie Ski gefahren und suchen einen Anfängerkurs am Wochenende mit Ausrüstung.", answer: 2, explainAr: "المفتاح: مبتدئ + نهاية الأسبوع + المعدات مشمولة. دورة c في Innsbruck مع بطاقة المصعد. المشتت h مشي جبلي يوم الأحد كيحتاج لياقة وخبرة، ماشي تعلم التزلج." },
      { s: "Sie möchten mit einem E-Bike von Linz Richtung Passau fahren und das Rad dort zurückgeben.", answer: 4, explainAr: "المفتاح: دراجة كهربائية + من Linz + الإرجاع في Passau. إعلان e بالضبط. لا إعلان آخر على كراء الدراجات." },
      { s: "Sie möchten am Wörthersee ein Motorboot mieten, haben aber keinen Bootsführerschein.", answer: 5, explainAr: "المفتاح: قارب بمحرك + بلا رخصة + بحيرة Wörthersee. إعلان f كراء بلا Führerschein مع شرح في Klagenfurt." },
      { s: "Vier Personen suchen in Wien eine Wohnung mit Küche nahe dem Hauptbahnhof für vier Nächte.", answer: 6, explainAr: "المفتاح: 4 أشخاص + مطبخ + قرب المحطة الرئيسية + 4 ليالٍ (ابتداء من 3). شقة g. لا إعلان سكن آخر." },
      { s: "Sie sind fit und möchten am Sonntag an einer geführten sechsstündigen Bergwanderung teilnehmen.", answer: 7, explainAr: "المفتاح: مرشد + الأحد + 6 ساعات + لياقة. جولة h والتسجيل حتى الجمعة. المشتت c دورة تزلج للمبتدئين، ماشي مشي جبلي." },
      { s: "Sie möchten am Samstagvormittag in Salzburg österreichische Gerichte kochen lernen.", answer: 8, explainAr: "المفتاح: طبخ نمساوي + السبت صباحًا + Salzburg. دورة i مع وصفات. المشتت b حفل موسيقي مساء الجمعة، ماشي طبخ." },
      { s: "Sie studieren und möchten in Wien ein Kunstmuseum zum halben Preis besuchen.", answer: 9, explainAr: "المفتاح: طالب + متحف فن في فيينا + نصف الثمن بالبطاقة. إعلان j. المشتت k بطاقة قطار شهرية للطلبة، ماشي دخول متحف." },
      { s: "Sie sind 24, studieren und brauchen eine Monatskarte für die Bahn in ganz Österreich.", answer: 10, explainAr: "المفتاح: 24 سنة (أقل من 26) + طالب + بطاقة شهرية لكل النمسا. إعلان k. المشتت j تخفيض متحف، ماشي نقل." },
      { s: "Sie möchten am Freitagabend in Salzburg ein Mozart-Konzert hören.", answer: 1, explainAr: "المفتاح: موزارت + مساء الجمعة + Salzburg. حفل b على 20:00. المشتت l أوبريت في Linz مساء السبت، المدينة واليوم مختلفين." },
    ],
  ),

  // ================= Österreich — Sprachbausteine Teil 2 =================
  sprach2(
    "b2-friend2-oesterreich-sprach2",
    "النمسا (Österreich): بلد الجبال والموسيقى",
    ["Donau", "Euro", "Hauptstadt", "Seen", "Grenze", "Musik", "Alpen", "Fahrrad", "Sprache", "Kaffeehaus", "Winter", "Bundesländer", "Zug", "Einwohner", "Inseln"],
    "Ein Land im Herzen Europas",
    "Wien ist die (1) Österreichs und zugleich die größte Stadt des Landes. Die (2) fließt durch die Stadt und verbindet sie mit vielen anderen europäischen Städten. Im Westen und Süden des Landes erheben sich die (3), in denen im Winter viele Menschen Ski fahren. Österreich besteht aus neun (4), von denen jedes eine eigene Landesregierung hat. Das Land hat eine gemeinsame (5) mit acht Nachbarländern. Die offizielle (6) ist Deutsch, daneben gibt es anerkannte Minderheitensprachen. In Wien gehört der Besuch in einem traditionellen (7) für viele Menschen zum Alltag: Dort liest man Zeitung und trinkt in Ruhe einen Kaffee. Die Stadt ist außerdem für klassische (8) bekannt, denn viele berühmte Komponisten haben hier gelebt. Im Sommer zieht es viele Menschen an die klaren (9) im Salzkammergut, wo man schwimmen und Boot fahren kann. Wer ohne Auto reist, kauft am Bahnhof eine Fahrkarte und fährt bequem mit dem (10) von Stadt zu Stadt.",
    [2, 0, 6, 11, 4, 8, 9, 5, 3, 12],
    [
      "«Wien ist die (1) Österreichs»: فيينا هي العاصمة (Hauptstadt). المشتت Einwohner هم السكان، وWien مدينة ماشي سكان.",
      "«Die (2) fließt durch die Stadt»: النهر اللي كيدوز من فيينا هو الدانوب (Donau). المشتت Seen بحيرات ما كتجريش عبر مدينة.",
      "«erheben sich die (3)»: جبال الألب (Alpen) في الغرب والجنوب. المشتت Inseln جزر، والنمسا بلد بلا بحر.",
      "«besteht aus neun (4)»: النمسا فيها تسع ولايات اتحادية (Bundesländer) وكل وحدة عندها حكومة. المشتت Einwohner ما كيتقسمش البلد لتسعة منهم.",
      "«eine gemeinsame (5) mit acht Nachbarländern»: حدود مشتركة (Grenze) مع ثمانية جيران. المشتت Sprache لغة مشتركة مع ثمانية بلدان غلط في المعنى.",
      "«Die offizielle (6) ist Deutsch»: اللغة الرسمية (Sprache) هي الألمانية. المشتت Musik ما كتكونش «رسمية» بهذا التركيب.",
      "«in einem traditionellen (7)»: المقهى التقليدي في فيينا (Kaffeehaus) فين كتقرا الجريدة. المشتت Winter فصل، ما كندخلوش «في شتاء تقليدي» لشرب القهوة.",
      "«für klassische (8) bekannt»: فيينا معروفة بالموسيقى الكلاسيكية (Musik) وملحنيها. المشتت Sprache سبق استعمالها و«لغة كلاسيكية» ما كتناسبش ذكر الملحنين.",
      "«an die klaren (9) im Salzkammergut»: البحيرات الصافية (Seen) للسباحة والقوارب. المشتت Alpen سبق استعمالها وما كنسبحوش فيها.",
      "«kauft am Bahnhof eine Fahrkarte und fährt mit dem (10)»: من المحطة وبالتذكرة كنسافرو بالقطار (Zug). المشتت Fahrrad ما كيحتاجش تذكرة من المحطة.",
    ],
  ),
];
