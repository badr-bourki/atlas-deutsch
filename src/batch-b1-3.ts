// الدفعة الثالثة B1 — Hören: 8 مجموعات كاملة أصلية بصيغة telc B1 الحقيقية
// Teil 1: 5 نصوص قصيرة (آراء حول موضوع) تُسمع مرة واحدة، 30 ثانية قراءة، 5 عبارات richtig/falsch، 25 نقطة
// Teil 2: محادثة/مقابلة واحدة تُسمع مرتين، 60 ثانية قراءة، 10 عبارات بترتيب الحوار، 25 نقطة
// Teil 3: 5 إعلانات قصيرة يُسمع كل واحد مرتين، 5 عبارات، 25 نقطة — المجموع 20 سؤالًا / 75 نقطة
// مصادر B1 بلا أي صوتيات أو نصوص استماع، فكل النصوص أصلية مكتوبة للمنصة وتُقرأ بصوت
// ألماني مولّد في المتصفح — ليست تسجيلات telc ولا أصواتًا بشرية.
// كل مفتاح رُوجع بحلّ مستقل اعتمادًا على النص المكتوب؛ العبارة الخاطئة يناقضها النص صراحة.
import type { Exercise } from "./content";

const RF = ["richtig", "falsch"];
type Q = [prompt: string, richtig: boolean, explainAr: string];

const META: Record<number, { titleAr: string; instructionAr: string; instructionDe: string; minutes: number }> = {
  1: {
    titleAr: "آراء قصيرة — الفهم العام",
    instructionAr: "ستسمع 5 نصوص قصيرة حول موضوع واحد، وكل نص مرة واحدة فقط كما في الامتحان. اقرأ العبارات الخمس أولًا (30 ثانية)، ثم قرّر بعد كل نص: richtig أم falsch؟",
    instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 30 Sekunden Zeit.",
    minutes: 5,
  },
  2: {
    titleAr: "محادثة — فهم التفاصيل",
    instructionAr: "اقرأ العبارات العشر أولًا (60 ثانية في الامتحان)، ثم استمع إلى المحادثة مرتين كما في الامتحان الحقيقي. العبارات مرتبة بنفس ترتيب المعلومات في الحوار: في المرة الأولى افهم العام، وفي الثانية ركّز على التفاصيل.",
    instructionDe: "Sie hören ein Gespräch. Dazu lösen Sie zehn Aufgaben. Sie hören das Gespräch zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 60 Sekunden Zeit.",
    minutes: 8,
  },
  3: {
    titleAr: "إعلانات قصيرة — الفهم الانتقائي",
    instructionAr: "ستسمع 5 إعلانات قصيرة (محطة، رسالة صوتية، تنبيهات)، وكل إعلان مرتين كما في الامتحان. ركّز على الأسماء والأرقام والأوقات والأماكن.",
    instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.",
    minutes: 6,
  },
};

function hoeren(set: number, teil: 1 | 2 | 3, themeAr: string, audio: string[], qs: Q[]): Exercise {
  const meta = META[teil]!;
  return {
    id: `b1-batch3-set${set}-teil${teil}`,
    level: "B1", section: "Hören", teil,
    titleAr: `المجموعة ${set} · Teil ${teil} — ${meta.titleAr} (${themeAr})`,
    instructionAr: meta.instructionAr,
    instructionDe: meta.instructionDe,
    minutes: meta.minutes, points: 25,
    audio,
    audioNoteAr: teil === 1
      ? "الصوت مولّد آليًا من نص أصلي للمنصة، ماشي تسجيل telc. في الامتحان الحقيقي: Teil 1 مرة واحدة فقط."
      : "الصوت مولّد آليًا من نص أصلي للمنصة، ماشي تسجيل telc. في الامتحان الحقيقي: هذا الجزء يُسمع مرتين.",
    questions: qs.map(([prompt, richtig, explainAr], i) => ({
      prompt: `${41 + (teil === 1 ? i : teil === 2 ? 5 + i : 15 + i)}. ${prompt}`,
      options: RF, answer: richtig ? 0 : 1, explainAr,
    })),
  };
}

export const BATCH3_B1: Exercise[] = [
  // ================= المجموعة 1: أسرة وسكن =================
  hoeren(1, 1, "آراء: السكن مع الجيران", [
    "Text eins: Ich heiße Marta und wohne seit drei Jahren in einer kleinen Wohnung in der Stadt. Meine Nachbarn sind sehr nett. Wenn ich im Urlaub bin, gießen sie meine Blumen. Dafür bringe ich ihnen manchmal Kuchen.",
    "Text zwei: Ich bin Jonas. In unserem Haus ist es oft laut, weil über mir eine Familie mit drei Kindern wohnt. Die Kinder spielen den ganzen Tag. Ich kann mich zu Hause schlecht konzentrieren und lerne lieber in der Bibliothek.",
    "Text drei: Mein Name ist Fatima. Ich wohne mit meiner Schwester zusammen. Wir teilen uns die Küche und das Bad. Das ist günstiger als allein zu wohnen, und wir verstehen uns gut. Nur morgens ist das Bad oft besetzt.",
    "Text vier: Ich heiße Peter und bin Rentner. Früher habe ich in einem großen Haus auf dem Land gewohnt. Jetzt lebe ich in einer kleinen Wohnung in der Stadt, weil hier alles nah ist: der Arzt, die Apotheke und der Supermarkt.",
    "Text fünf: Ich bin Lena, Studentin. Meine Wohnung ist klein und die Miete ist hoch, aber ich wohne direkt neben der Universität. So spare ich jeden Tag viel Zeit, weil ich nicht mit dem Bus fahren muss.",
  ], [
    ["Martas Nachbarn gießen ihre Blumen, wenn sie im Urlaub ist.", true, "قالت: «Wenn ich im Urlaub bin, gießen sie meine Blumen». إذن richtig."],
    ["Jonas lernt am liebsten zu Hause.", false, "قال: «Ich kann mich zu Hause schlecht konzentrieren und lerne lieber in der Bibliothek» — يفضّل المكتبة. إذن falsch."],
    ["Fatima wohnt allein in einer Wohnung.", false, "قالت: «Ich wohne mit meiner Schwester zusammen». إذن falsch."],
    ["Peter wohnt jetzt auf dem Land.", false, "كان يسكن في الريف «Früher»، والآن «lebe ich in einer kleinen Wohnung in der Stadt». انتبه لفخ الزمن. إذن falsch."],
    ["Lena wohnt weit von der Universität entfernt.", false, "قالت: «ich wohne direkt neben der Universität». إذن falsch."],
  ]),
  hoeren(1, 2, "مقابلة مع متطوعة في جمعية الحي", [
    "Moderator: Frau Yilmaz, Sie arbeiten ehrenamtlich in einem Nachbarschaftsverein. Was machen Sie dort genau?",
    "Frau Yilmaz: Wir helfen älteren Menschen im Viertel. Wir kaufen für sie ein, begleiten sie zum Arzt oder trinken einfach einen Kaffee mit ihnen und hören zu.",
    "Moderator: Wie viele Helferinnen und Helfer gibt es in Ihrem Verein?",
    "Frau Yilmaz: Im Moment sind wir fünfundzwanzig Personen. Die meisten sind zwischen dreißig und sechzig Jahre alt. Leider haben wir nur wenige junge Leute.",
    "Moderator: Seit wann sind Sie selbst dabei?",
    "Frau Yilmaz: Seit vier Jahren. Meine Nachbarin hat mich gefragt, ob ich mitmachen möchte. Am Anfang wollte ich nur einmal pro Woche helfen, aber jetzt bin ich fast jeden Tag da.",
    "Moderator: Was war Ihr schönstes Erlebnis im Verein?",
    "Frau Yilmaz: Eine alte Dame, Frau Berger, hat ihren neunzigsten Geburtstag gefeiert. Wir haben eine kleine Party organisiert, mit Musik und Kuchen. Sie hat vor Freude geweint. Das vergesse ich nie.",
    "Moderator: Kostet die Hilfe etwas für die älteren Menschen?",
    "Frau Yilmaz: Nein, unsere Hilfe ist kostenlos. Wir bekommen Geld von der Stadt für das Büro und für Fahrkarten, aber die Helfer arbeiten ohne Lohn.",
    "Moderator: Was wünschen Sie sich für die Zukunft?",
    "Frau Yilmaz: Mehr junge Helfer und ein größeres Büro. Und ich wünsche mir, dass die Menschen im Viertel sich besser kennen. Nachbarschaft ist mehr als nur nebeneinander wohnen.",
  ], [
    ["Der Verein hilft älteren Menschen im Viertel.", true, "قالت: «Wir helfen älteren Menschen im Viertel». richtig."],
    ["Die Helfer kaufen für die alten Menschen ein.", true, "«Wir kaufen für sie ein, begleiten sie zum Arzt». richtig."],
    ["Im Verein arbeiten fünfzig Personen.", false, "العدد: «Im Moment sind wir fünfundzwanzig Personen» — 25 ماشي 50. falsch."],
    ["Viele junge Leute arbeiten im Verein.", false, "قالت: «Leider haben wir nur wenige junge Leute». falsch."],
    ["Frau Yilmaz ist seit zehn Jahren im Verein.", false, "«Seit vier Jahren» — أربع سنوات ماشي عشر. falsch."],
    ["Am Anfang wollte sie jeden Tag helfen.", false, "في البداية «nur einmal pro Woche»، والآن تقريبًا كل يوم. falsch."],
    ["Frau Berger wurde neunzig Jahre alt.", true, "«ihren neunzigsten Geburtstag gefeiert». richtig."],
    ["Die Hilfe kostet die älteren Menschen Geld.", false, "«Nein, unsere Hilfe ist kostenlos». falsch."],
    ["Die Stadt gibt dem Verein Geld.", true, "«Wir bekommen Geld von der Stadt für das Büro und für Fahrkarten». richtig."],
    ["Frau Yilmaz wünscht sich ein kleineres Büro.", false, "تمنّت «ein größeres Büro» — أكبر ماشي أصغر. falsch."],
  ]),
  hoeren(1, 3, "محطة وروضة وسكن", [
    "Achtung am Gleis drei: Der Zug nach Köln fährt heute zehn Minuten später ab. Grund ist eine Störung an einem Signal. Wir bitten um Ihr Verständnis.",
    "Guten Tag, hier ist der Kindergarten Sonnenschein. Morgen bleibt der Kindergarten geschlossen, weil die Erzieherinnen eine Fortbildung haben. Ab Mittwoch sind wir wieder für Ihre Kinder da.",
    "Liebe Mieterinnen und Mieter, am Freitag wird von neun bis zwölf Uhr das Wasser im Haus abgestellt. Bitte speichern Sie vorher genug Wasser. Ihre Hausverwaltung.",
    "Guten Tag, hier ist die Praxis von Dr. Sommer. Ihr Termin am Dienstag um zehn Uhr muss leider verschoben werden. Bitte rufen Sie uns an, damit wir einen neuen Termin finden.",
    "Hallo Mama, hier ist Tim. Ich komme heute später nach Hause, weil ich noch mit meinen Freunden Fußball spiele. Das Abendessen kannst du ohne mich anfangen. Bis später!",
  ], [
    ["Der Zug nach Köln hat zehn Minuten Verspätung.", true, "«fährt heute zehn Minuten später ab». richtig."],
    ["Der Kindergarten ist morgen geöffnet.", false, "«Morgen bleibt der Kindergarten geschlossen». falsch."],
    ["Das Wasser wird am Freitag abgestellt.", true, "«am Freitag wird von neun bis zwölf Uhr das Wasser ... abgestellt». richtig."],
    ["Der Termin bei Dr. Sommer ist am Dienstag um zehn Uhr.", false, "الموعد كان الثلاثاء العاشرة لكن «muss leider verschoben werden» — تأجّل. falsch."],
    ["Tim kommt heute pünktlich zum Abendessen.", false, "قال: «Ich komme heute später nach Hause» و«Das Abendessen kannst du ohne mich anfangen». falsch."],
  ]),

  // ================= المجموعة 2: عمل وتكوين =================
  hoeren(2, 1, "آراء: العمل من البيت", [
    "Text eins: Ich heiße Sara und arbeite als Sekretärin. Zwei Tage pro Woche arbeite ich von zu Hause. Das finde ich praktisch, weil ich morgens länger schlafen kann und keinen Bus brauche.",
    "Text zwei: Ich bin David, Informatiker. Ich arbeite nur noch zu Hause. Am Anfang war das gut, aber jetzt vermisse ich meine Kollegen. Wir sprechen nur noch am Computer, das ist nicht dasselbe.",
    "Text drei: Mein Name ist Frau Koch. Ich bin Chefin von einem kleinen Büro. Ich erlaube Homeoffice, aber nur einen Tag pro Woche. Für unsere Arbeit sind persönliche Gespräche sehr wichtig.",
    "Text vier: Ich heiße Ali und mache eine Ausbildung als Verkäufer. Ich kann nicht von zu Hause arbeiten, weil die Kunden in den Laden kommen. Aber ich finde das gut, ich mag den Kontakt mit Menschen.",
    "Text fünf: Ich bin Nina und arbeite als Lehrerin. Während Corona habe ich online unterrichtet. Das war anstrengend, weil viele Schüler ihre Kamera aus hatten. Jetzt bin ich froh, wieder in der Schule zu sein.",
  ], [
    ["Sara arbeitet jeden Tag von zu Hause.", false, "«Zwei Tage pro Woche arbeite ich von zu Hause» — يومان فقط. falsch."],
    ["David vermisst seine Kollegen.", true, "قال: «jetzt vermisse ich meine Kollegen». richtig."],
    ["Frau Koch erlaubt Homeoffice an drei Tagen pro Woche.", false, "«nur einen Tag pro Woche». falsch."],
    ["Ali möchte lieber von zu Hause arbeiten.", false, "قال: «ich finde das gut, ich mag den Kontakt mit Menschen». falsch."],
    ["Nina unterrichtet jetzt wieder in der Schule.", true, "«Jetzt bin ich froh, wieder in der Schule zu sein». richtig."],
  ]),
  hoeren(2, 2, "مقابلة مع متدربة في مخبزة", [
    "Moderatorin: Guten Morgen, Frau Nowak. Sie machen eine Ausbildung zur Bäckerin. Warum haben Sie diesen Beruf gewählt?",
    "Frau Nowak: Ich habe schon als Kind gern mit meiner Großmutter gebacken. Später habe ich ein Praktikum in einer Bäckerei gemacht, und da wusste ich: Das ist mein Beruf.",
    "Moderatorin: Wann beginnt Ihr Arbeitstag?",
    "Frau Nowak: Um drei Uhr in der Nacht! Das war am Anfang sehr schwer. Aber nach zwei Monaten habe ich mich daran gewöhnt. Dafür habe ich am Nachmittag frei.",
    "Moderatorin: Was lernen Sie in der Ausbildung?",
    "Frau Nowak: Ich lerne, Brot und Kuchen zu backen, aber auch Hygiene und den Umgang mit Kunden. Zwei Tage pro Woche gehe ich in die Berufsschule.",
    "Moderatorin: Wie lange dauert die Ausbildung?",
    "Frau Nowak: Drei Jahre. Jetzt bin ich im zweiten Jahr. Nächstes Jahr mache ich meine Prüfung.",
    "Moderatorin: Verdienen Sie schon Geld?",
    "Frau Nowak: Ja, ich bekomme achthundert Euro im Monat. Das ist nicht viel, aber ich wohne noch bei meinen Eltern und spare für ein eigenes Auto.",
    "Moderatorin: Was ist Ihr Traum für die Zukunft?",
    "Frau Nowak: Ich möchte später meine eigene kleine Bäckerei eröffnen, mit polnischen Spezialitäten wie bei meiner Großmutter. Aber zuerst muss ich noch viel lernen.",
  ], [
    ["Frau Nowak hat als Kind mit ihrer Großmutter gebacken.", true, "«Ich habe schon als Kind gern mit meiner Großmutter gebacken». richtig."],
    ["Sie hat ein Praktikum in einer Bäckerei gemacht.", true, "«Später habe ich ein Praktikum in einer Bäckerei gemacht». richtig."],
    ["Ihr Arbeitstag beginnt um sechs Uhr morgens.", false, "يبدأ «Um drei Uhr in der Nacht» — الثالثة فجرًا. falsch."],
    ["Sie hat am Nachmittag frei.", true, "«Dafür habe ich am Nachmittag frei». richtig."],
    ["Sie geht jeden Tag in die Berufsschule.", false, "«Zwei Tage pro Woche gehe ich in die Berufsschule». falsch."],
    ["Die Ausbildung dauert drei Jahre.", true, "«Drei Jahre. Jetzt bin ich im zweiten Jahr». richtig."],
    ["Sie ist jetzt im ersten Ausbildungsjahr.", false, "هي في السنة الثانية: «Jetzt bin ich im zweiten Jahr». falsch."],
    ["Sie verdient achthundert Euro im Monat.", true, "«ich bekomme achthundert Euro im Monat». richtig."],
    ["Sie wohnt allein in einer Wohnung.", false, "«ich wohne noch bei meinen Eltern». falsch."],
    ["Sie möchte später eine eigene Bäckerei eröffnen.", true, "«Ich möchte später meine eigene kleine Bäckerei eröffnen». richtig."],
  ]),
  hoeren(2, 3, "مكتب ومدرسة مهنية وبنك", [
    "Guten Tag, hier ist die Firma Weber. Das Vorstellungsgespräch mit Herrn Braun findet nicht am Montag, sondern am Mittwoch um elf Uhr statt. Bitte bringen Sie Ihren Lebenslauf mit.",
    "Eine Information für alle Auszubildenden: Die Berufsschule bleibt am Freitag wegen einer Lehrerkonferenz geschlossen. Der Unterricht findet am Montag wieder normal statt.",
    "Guten Tag, hier ist Ihre Bank. Ihre neue Karte liegt bereit. Sie können sie ab morgen in unserer Filiale in der Bahnhofstraße abholen. Bitte bringen Sie Ihren Ausweis mit.",
    "Liebe Kolleginnen und Kollegen, unsere Kantine ist ab nächster Woche auch samstags von acht bis vierzehn Uhr geöffnet. Das Mittagessen kostet dann nur vier Euro.",
    "Hallo, hier ist die Personalabteilung. Frau Klein ist diese Woche krank. Ihre Arbeit übernimmt Herr Wolf. Bei Fragen wenden Sie sich bitte an ihn.",
  ], [
    ["Das Vorstellungsgespräch ist am Montag.", false, "«nicht am Montag, sondern am Mittwoch um elf Uhr». falsch."],
    ["Die Berufsschule ist am Freitag geschlossen.", true, "«bleibt am Freitag ... geschlossen». richtig."],
    ["Die neue Bankkarte kommt mit der Post.", false, "يجب أخذها من الفرع: «in unserer Filiale ... abholen». falsch."],
    ["Die Kantine ist samstags geöffnet.", true, "«ab nächster Woche auch samstags ... geöffnet». richtig."],
    ["Frau Klein arbeitet diese Woche.", false, "«Frau Klein ist diese Woche krank» وعملها عند السيد Wolf. falsch."],
  ]),
];

BATCH3_B1.push(
  // ================= المجموعة 3: صحة ورياضة =================
  hoeren(3, 1, "آراء: الرياضة في الحياة اليومية", [
    "Text eins: Ich heiße Marco und spiele zweimal pro Woche Fußball mit meinen Freunden. Das macht Spaß und ich bleibe fit. Nur im Winter ist es manchmal zu kalt draußen.",
    "Text zwei: Ich bin Frau Berger, achtundsechzig Jahre alt. Jeden Morgen gehe ich eine Stunde im Park spazieren. Mein Arzt sagt, das ist gut für mein Herz. Früher bin ich viel Auto gefahren, heute gehe ich fast alles zu Fuß.",
    "Text drei: Mein Name ist Yuki. Ich habe ein Abo im Fitnessstudio, aber ehrlich gesagt gehe ich nur einmal im Monat hin. Ich habe keine Zeit, weil ich viel arbeite. Das Abo ist eigentlich zu teuer für mich.",
    "Text vier: Ich heiße Tom und fahre jeden Tag mit dem Fahrrad zur Arbeit. Das sind zehn Kilometer. So spare ich Geld für den Bus und tue etwas für meine Gesundheit. Nur bei starkem Regen nehme ich den Bus.",
    "Text fünf: Ich bin Aisha und mache Yoga zu Hause mit Videos aus dem Internet. Das kostet nichts und ich kann trainieren, wann ich möchte. Am liebsten mache ich Yoga am Abend vor dem Schlafen.",
  ], [
    ["Marco spielt jeden Tag Fußball.", false, "«zweimal pro Woche Fußball» — مرتان في الأسبوع. falsch."],
    ["Frau Berger geht jeden Morgen im Park spazieren.", true, "«Jeden Morgen gehe ich eine Stunde im Park spazieren». richtig."],
    ["Yuki geht oft ins Fitnessstudio.", false, "قالت: «gehe ich nur einmal im Monat hin». falsch."],
    ["Tom fährt mit dem Fahrrad zur Arbeit.", true, "«fahre jeden Tag mit dem Fahrrad zur Arbeit». richtig."],
    ["Aisha macht Yoga in einem Studio.", false, "«mache Yoga zu Hause mit Videos aus dem Internet». falsch."],
  ]),
  hoeren(3, 2, "مقابلة مع مدرب نادٍ رياضي", [
    "Moderator: Herr Diallo, Sie sind Trainer in einem Sportverein für Kinder. Welche Sportarten bieten Sie an?",
    "Herr Diallo: Wir bieten Fußball, Schwimmen und Turnen an. Am beliebtesten ist Fußball, da haben wir über hundert Kinder. Beim Schwimmen sind es weniger, weil das Schwimmbad oft voll ist.",
    "Moderator: Wie alt sind die Kinder in Ihrem Verein?",
    "Herr Diallo: Die jüngsten sind fünf Jahre alt, die ältesten sechzehn. Für die Kleinen geht es vor allem um Spaß und Bewegung, nicht um Wettkämpfe.",
    "Moderator: Was kostet die Mitgliedschaft?",
    "Herr Diallo: Zehn Euro im Monat für ein Kind. Für Familien mit wenig Geld ist es kostenlos, sie müssen nur einen Antrag stellen. Kein Kind soll wegen Geld zu Hause bleiben.",
    "Moderator: Trainieren Sie selbst noch aktiv?",
    "Herr Diallo: Früher habe ich selbst Fußball gespielt, aber nach einer Knieverletzung musste ich aufhören. Heute laufe ich nur noch am Wochenende im Wald.",
    "Moderator: Was ist das Wichtigste, das Kinder im Sport lernen?",
    "Herr Diallo: Teamarbeit und Respekt. Sie lernen, zu gewinnen und zu verlieren. Und viele Kinder aus verschiedenen Ländern werden hier Freunde. Das ist mir wichtiger als Pokale.",
    "Moderator: Haben Sie genug Trainer?",
    "Herr Diallo: Leider nein. Wir suchen dringend zwei neue Trainer für das Schwimmen. Wer Interesse hat, kann sich im Vereinsbüro melden.",
  ], [
    ["Der Verein bietet Fußball, Schwimmen und Turnen an.", true, "«Wir bieten Fußball, Schwimmen und Turnen an». richtig."],
    ["Schwimmen ist die beliebteste Sportart.", false, "الأكثر شعبية كرة القدم: «Am beliebtesten ist Fußball». falsch."],
    ["Die jüngsten Kinder sind fünf Jahre alt.", true, "«Die jüngsten sind fünf Jahre alt». richtig."],
    ["Die Mitgliedschaft kostet fünfzig Euro im Monat.", false, "«Zehn Euro im Monat für ein Kind». falsch."],
    ["Für arme Familien ist der Verein kostenlos.", true, "«Für Familien mit wenig Geld ist es kostenlos». richtig."],
    ["Herr Diallo spielt heute noch aktiv Fußball.", false, "توقف بعد إصابة الركبة: «nach einer Knieverletzung musste ich aufhören». falsch."],
    ["Er läuft am Wochenende im Wald.", true, "«Heute laufe ich nur noch am Wochenende im Wald». richtig."],
    ["Pokale sind ihm am wichtigsten.", false, "قال: «Das ist mir wichtiger als Pokale» عن الصداقة والاحترام. falsch."],
    ["Der Verein sucht neue Trainer für Fußball.", false, "يبحث عن مدربين للسباحة: «zwei neue Trainer für das Schwimmen». falsch."],
    ["Kinder lernen im Verein Teamarbeit.", true, "«Teamarbeit und Respekt» أهم ما يتعلمونه. richtig."],
  ]),
  hoeren(3, 3, "صيدلية وعيادة ومسبح", [
    "Guten Tag, hier ist die Apotheke am Markt. Ihre Medizin ist jetzt da. Sie können sie heute bis achtzehn Uhr bei uns abholen.",
    "Hier ist die Zahnarztpraxis Dr. Klein. Wir erinnern Sie an Ihren Termin morgen um neun Uhr. Bitte kommen Sie zehn Minuten früher und bringen Sie Ihre Versicherungskarte mit.",
    "Liebe Badegäste, unser Schwimmbad schließt heute schon um siebzehn Uhr, weil wir das Wasser reinigen müssen. Morgen öffnen wir wieder um sieben Uhr.",
    "Guten Tag, hier ist die Krankenkasse. Ihr Antrag wurde genehmigt. Sie bekommen in den nächsten Tagen einen Brief von uns mit allen Informationen.",
    "Hallo, hier ist das Fitnessstudio Fit und Gesund. Ihr Probetraining ist am Samstag um zehn Uhr. Bitte bringen Sie Sportkleidung und ein Handtuch mit.",
  ], [
    ["Die Medizin kann man heute abholen.", true, "«Ihre Medizin ist jetzt da. Sie können sie heute ... abholen». richtig."],
    ["Der Zahnarzttermin ist heute um neun Uhr.", false, "الموعد غدًا: «Ihren Termin morgen um neun Uhr». falsch."],
    ["Das Schwimmbad schließt heute um siebzehn Uhr.", true, "«schließt heute schon um siebzehn Uhr». richtig."],
    ["Der Antrag bei der Krankenkasse wurde abgelehnt.", false, "«Ihr Antrag wurde genehmigt» — قُبل ماشي رُفض. falsch."],
    ["Das Probetraining ist am Sonntag.", false, "«am Samstag um zehn Uhr». falsch."],
  ]),

  // ================= المجموعة 4: سفر ونقل =================
  hoeren(4, 1, "آراء: وسائل النقل في المدينة", [
    "Text eins: Ich heiße Claudia und fahre jeden Tag mit dem Bus zur Arbeit. Der Bus kommt alle zehn Minuten, das ist praktisch. Aber morgens ist er oft sehr voll.",
    "Text zwei: Ich bin Herr Yilmaz und fahre Taxi in der Stadt. Viele Kunden fahren zum Bahnhof oder zum Flughafen. Am Wochenende arbeite ich oft nachts, das ist anstrengend, aber ich verdiene dann mehr.",
    "Text drei: Mein Name ist Sophie, ich bin Studentin. Ich habe kein Auto und fahre überall mit dem Fahrrad hin. In unserer Stadt gibt es gute Fahrradwege. Im Winter ist es aber manchmal gefährlich wegen Eis.",
    "Text vier: Ich heiße Bernd und wohne auf dem Land. Hier fährt der Bus nur dreimal am Tag. Deshalb brauche ich mein Auto für alles: für die Arbeit, fürs Einkaufen, für den Arzt.",
    "Text fünf: Ich bin Maria und fahre gern Zug. Im Zug kann ich lesen oder schlafen und komme entspannt an. Nur die Verspätungen ärgern mich manchmal sehr.",
  ], [
    ["Claudias Bus kommt alle zehn Minuten.", true, "«Der Bus kommt alle zehn Minuten». richtig."],
    ["Herr Yilmaz arbeitet nie nachts.", false, "«Am Wochenende arbeite ich oft nachts». falsch."],
    ["Sophie fährt mit dem Auto zur Universität.", false, "«Ich habe kein Auto und fahre überall mit dem Fahrrad hin». falsch."],
    ["Bei Bernd fährt der Bus oft.", false, "«Hier fährt der Bus nur dreimal am Tag». falsch."],
    ["Maria ärgert sich über Verspätungen beim Zug.", true, "«Nur die Verspätungen ärgern mich manchmal sehr». richtig."],
  ]),
  hoeren(4, 2, "مقابلة مع مرشدة جولات في المدينة", [
    "Moderatorin: Frau Costa, Sie machen Stadtführungen für Touristen. Seit wann machen Sie das?",
    "Frau Costa: Seit sechs Jahren. Vorher habe ich in einem Hotel an der Rezeption gearbeitet. Aber ich wollte lieber draußen sein und Menschen meine Stadt zeigen.",
    "Moderatorin: In welchen Sprachen bieten Sie die Führungen an?",
    "Frau Costa: Auf Deutsch, Englisch und Spanisch. Die meisten Touristen kommen aus den USA und aus Spanien. Im Sommer mache ich manchmal drei Führungen an einem Tag.",
    "Moderatorin: Was zeigen Sie den Touristen?",
    "Frau Costa: Die Altstadt mit dem Rathaus und der alten Kirche, aber auch Orte, die nicht im Reiseführer stehen: kleine Cafés, den Wochenmarkt und die schönsten Straßen mit alten Häusern.",
    "Moderatorin: Wie lange dauert eine Führung?",
    "Frau Costa: Normalerweise zwei Stunden. Wir gehen zu Fuß, also sollten die Teilnehmer gute Schuhe tragen. Für ältere Menschen biete ich auch kürzere Führungen an.",
    "Moderatorin: Was ist die häufigste Frage der Touristen?",
    "Frau Costa: Wo man gut und günstig essen kann! Und viele fragen nach dem Wetter. Aber das kann ich leider auch nicht ändern.",
    "Moderatorin: Arbeiten Sie auch im Winter?",
    "Frau Costa: Ja, aber weniger. Im Winter mache ich nur Führungen am Wochenende. Dann habe ich Zeit, neue Touren zu planen und meine Spanischkenntnisse zu verbessern.",
  ], [
    ["Frau Costa macht seit sechs Jahren Stadtführungen.", true, "«Seit sechs Jahren». richtig."],
    ["Vorher hat sie in einem Restaurant gearbeitet.", false, "عملت في فندق: «in einem Hotel an der Rezeption». falsch."],
    ["Sie bietet Führungen auf Französisch an.", false, "اللغات: «Deutsch, Englisch und Spanisch» — لا فرنسية. falsch."],
    ["Die meisten Touristen kommen aus den USA und Spanien.", true, "«Die meisten Touristen kommen aus den USA und aus Spanien». richtig."],
    ["Sie zeigt nur Orte aus dem Reiseführer.", false, "تُظهر أيضًا «Orte, die nicht im Reiseführer stehen». falsch."],
    ["Eine Führung dauert normalerweise zwei Stunden.", true, "«Normalerweise zwei Stunden». richtig."],
    ["Die Teilnehmer fahren mit dem Bus durch die Stadt.", false, "«Wir gehen zu Fuß». falsch."],
    ["Für ältere Menschen gibt es kürzere Führungen.", true, "«Für ältere Menschen biete ich auch kürzere Führungen an». richtig."],
    ["Die Touristen fragen oft nach gutem Essen.", true, "«Wo man gut und günstig essen kann!» أكثر سؤال. richtig."],
    ["Im Winter arbeitet sie gar nicht.", false, "تعمل أقل: «nur Führungen am Wochenende». falsch."],
  ]),
  hoeren(4, 3, "مطار وفندق ومحطة", [
    "Achtung, eine Durchsage für die Passagiere nach Madrid: Ihr Flug hat eine Stunde Verspätung. Das Boarding beginnt um vierzehn Uhr an Gate sieben.",
    "Guten Tag, hier ist das Hotel Sonne. Ihre Reservierung für zwei Nächte ab Freitag ist bestätigt. Das Frühstück ist im Preis enthalten und gibt es von sieben bis zehn Uhr.",
    "Liebe Fahrgäste, wegen Bauarbeiten fährt die U-Bahn Linie zwei am Wochenende nicht zwischen Hauptbahnhof und Rathaus. Bitte benutzen Sie die Busse der Linie fünf.",
    "Guten Tag, hier ist das Reisebüro Fernweh. Ihre Tickets für die Zugreise nach Wien liegen bereit. Bitte holen Sie sie bis Donnerstag bei uns ab.",
    "Hallo, hier ist Papa. Unser Zug kommt erst um zwanzig Uhr an, nicht um achtzehn Uhr. Kannst du uns bitte am Bahnhof abholen? Wir warten am Ausgang.",
  ], [
    ["Der Flug nach Madrid ist pünktlich.", false, "«Ihr Flug hat eine Stunde Verspätung». falsch."],
    ["Im Hotel ist das Frühstück im Preis enthalten.", true, "«Das Frühstück ist im Preis enthalten». richtig."],
    ["Die U-Bahn Linie zwei fährt am Wochenende normal.", false, "«fährt ... am Wochenende nicht zwischen Hauptbahnhof und Rathaus». falsch."],
    ["Die Tickets für Wien muss man bis Donnerstag abholen.", true, "«Bitte holen Sie sie bis Donnerstag bei uns ab». richtig."],
    ["Der Zug kommt um achtzehn Uhr an.", false, "يصل في الثامنة مساءً: «erst um zwanzig Uhr an, nicht um achtzehn Uhr». falsch."],
  ]),

  // ================= المجموعة 5: مدرسة وتعلم =================
  hoeren(5, 1, "آراء: تعلم اللغات", [
    "Text eins: Ich heiße Omar und lerne seit einem Jahr Deutsch. Am schwersten finde ich die Grammatik, besonders die Artikel der, die, das. Aber ich übe jeden Tag mit einer App auf dem Handy.",
    "Text zwei: Ich bin Frau Schneider, Deutschlehrerin an einer Sprachschule. Meine Schüler lernen am besten, wenn sie viel sprechen. Fehler sind normal und wichtig. Wer Angst vor Fehlern hat, spricht zu wenig.",
    "Text drei: Mein Name ist Li Wei. Ich habe Deutsch nur aus Büchern gelernt und konnte lange nicht sprechen. Dann habe ich eine deutsche Freundin gefunden, mit der ich jede Woche Kaffee trinke und spreche. Jetzt geht es viel besser.",
    "Text vier: Ich heiße Anna und lerne Spanisch, weil ich nächstes Jahr nach Südamerika reisen möchte. Ich besuche einen Kurs an der Volkshochschule, zweimal pro Woche am Abend.",
    "Text fünf: Ich bin Herr Braun, siebzig Jahre alt. Ich lerne Englisch, weil meine Enkel in Kanada leben. Wir telefonieren jede Woche, und ich möchte sie besser verstehen.",
  ], [
    ["Omar lernt seit drei Jahren Deutsch.", false, "«seit einem Jahr Deutsch». falsch."],
    ["Frau Schneider findet Fehler beim Sprechen schlimm.", false, "قالت: «Fehler sind normal und wichtig». falsch."],
    ["Li Wei spricht jetzt besser Deutsch als früher.", true, "«Jetzt geht es viel besser» بعد الممارسة مع صديقتها. richtig."],
    ["Anna lernt Französisch.", false, "تتعلم الإسبانية: «ich lerne Spanisch». falsch."],
    ["Herr Braun lernt Englisch wegen seiner Enkel.", true, "«meine Enkel in Kanada leben ... ich möchte sie besser verstehen». richtig."],
  ]),
  hoeren(5, 2, "مقابلة مع أمينة مكتبة ونادي كتب", [
    "Moderator: Frau Hoffmann, Sie leiten die Stadtbibliothek und einen Buchclub. Erzählen Sie uns vom Buchclub.",
    "Frau Hoffmann: Unser Buchclub trifft sich einmal im Monat, immer am ersten Donnerstag. Wir sind zwölf Personen und lesen zusammen ein Buch. Dann sprechen wir darüber, bei Tee und Keksen.",
    "Moderator: Welche Bücher lesen Sie?",
    "Frau Hoffmann: Alles Mögliche: Romane, Krimis, manchmal auch Sachbücher über Geschichte oder Gesundheit. Die Gruppe entscheidet zusammen, welches Buch wir als Nächstes lesen.",
    "Moderator: Können auch Menschen mitmachen, die nicht so gut Deutsch sprechen?",
    "Frau Hoffmann: Natürlich! Wir haben Mitglieder aus sechs Ländern. Für sie ist der Buchclub auch eine gute Übung für die Sprache. Niemand muss perfekt sprechen.",
    "Moderator: Wie viele Bücher hat die Bibliothek?",
    "Frau Hoffmann: Etwa vierzigtausend. Außerdem kann man bei uns Filme, Musik und Spiele ausleihen. Und wir haben Computer mit Internet für alle Besucher.",
    "Moderator: Kommen auch Kinder in die Bibliothek?",
    "Frau Hoffmann: Ja, sehr viele. Jeden Samstag lesen wir Geschichten für Kinder vor. Die Eltern können in dieser Zeit in Ruhe Bücher aussuchen.",
    "Moderator: Ist die Bibliothek auch am Sonntag geöffnet?",
    "Frau Hoffmann: Leider nein. Wir sind von Montag bis Samstag geöffnet, samstags bis vierzehn Uhr. Viele Besucher wünschen sich den Sonntag, aber dafür fehlt uns Personal.",
  ], [
    ["Der Buchclub trifft sich jede Woche.", false, "«einmal im Monat, immer am ersten Donnerstag». falsch."],
    ["Im Buchclub sind zwölf Personen.", true, "«Wir sind zwölf Personen». richtig."],
    ["Die Gruppe liest nur Krimis.", false, "«Alles Mögliche: Romane, Krimis, manchmal auch Sachbücher». falsch."],
    ["Menschen mit wenig Deutsch dürfen nicht mitmachen.", false, "«Natürlich!» يمكنهم، والأعضاء من ست دول. falsch."],
    ["Die Bibliothek hat etwa vierzigtausend Bücher.", true, "«Etwa vierzigtausend». richtig."],
    ["Man kann in der Bibliothek auch Spiele ausleihen.", true, "«Filme, Musik und Spiele ausleihen». richtig."],
    ["Samstags werden Geschichten für Kinder vorgelesen.", true, "«Jeden Samstag lesen wir Geschichten für Kinder vor». richtig."],
    ["Die Bibliothek ist sonntags geöffnet.", false, "«Leider nein» — من الاثنين إلى السبت فقط. falsch."],
    ["Samstags ist die Bibliothek bis vierzehn Uhr geöffnet.", true, "«samstags bis vierzehn Uhr». richtig."],
    ["Frau Hoffmann entscheidet allein über die Bücher.", false, "«Die Gruppe entscheidet zusammen». falsch."],
  ]),
  hoeren(5, 3, "مدرسة ودورة لغة ومكتبة", [
    "Liebe Eltern, der Elternabend findet am Dienstag um neunzehn Uhr in der Aula statt. Bitte bringen Sie das Zeugnis Ihres Kindes mit.",
    "Guten Tag, hier ist die Sprachschule Lingua. Ihr Deutschkurs beginnt am Montag um neun Uhr in Raum zwölf. Das Lehrbuch bekommen Sie am ersten Tag im Büro.",
    "Eine Information der Bibliothek: Ihre bestellten Bücher sind da. Sie können sie innerhalb von einer Woche abholen, sonst gehen sie zurück ins Regal.",
    "Hallo, hier ist Frau Weber von der Schule. Ihr Sohn Jonas ist heute nicht zum Unterricht gekommen. Ist er krank? Bitte rufen Sie uns zurück.",
    "Liebe Schülerinnen und Schüler, die Turnhalle ist diese Woche geschlossen. Der Sportunterricht findet deshalb auf dem Schulhof statt. Bringt bitte Sportschuhe für draußen mit.",
  ], [
    ["Der Elternabend ist in der Aula.", true, "«findet am Dienstag um neunzehn Uhr in der Aula statt». richtig."],
    ["Der Deutschkurs beginnt am Dienstag.", false, "«beginnt am Montag um neun Uhr». falsch."],
    ["Die bestellten Bücher muss man in einer Woche abholen.", true, "«innerhalb von einer Woche abholen». richtig."],
    ["Jonas war heute im Unterricht.", false, "«Ihr Sohn Jonas ist heute nicht zum Unterricht gekommen». falsch."],
    ["Der Sportunterricht fällt diese Woche aus.", false, "لا يُلغى، ينتقل للساحة: «findet deshalb auf dem Schulhof statt». falsch."],
  ]),
);

BATCH3_B1.push(
  // ================= المجموعة 6: تسوق ومال =================
  hoeren(6, 1, "آراء: التسوق عبر الإنترنت", [
    "Text eins: Ich heiße Julia und kaufe fast alles online: Kleidung, Bücher, sogar Lebensmittel. Das spart Zeit, weil ich nicht in die Stadt fahren muss. Nur Schuhe kaufe ich im Geschäft, weil ich sie anprobieren möchte.",
    "Text zwei: Ich bin Herr Wagner, fünfundsechzig Jahre alt. Ich kaufe nie online. Ich möchte die Sachen sehen und anfassen, und ich spreche gern mit den Verkäufern. Außerdem habe ich Angst, meine Bankdaten ins Internet zu schreiben.",
    "Text drei: Mein Name ist Deniz. Online ist oft billiger als im Geschäft. Letzte Woche habe ich ein Handy online gekauft und fünfzig Euro gespart. Aber man muss auf die Versandkosten achten.",
    "Text vier: Ich heiße Petra und arbeite in einem Kleidungsgeschäft. Viele Kunden kommen zu uns, probieren alles an und kaufen dann online. Das ist ein Problem für kleine Geschäfte in der Stadt.",
    "Text fünf: Ich bin Samir und bestelle oft Essen über eine App. Das ist bequem nach einem langen Arbeitstag. Aber es ist teurer als selbst zu kochen, deshalb mache ich das nur am Wochenende.",
  ], [
    ["Julia kauft ihre Schuhe online.", false, "«Nur Schuhe kaufe ich im Geschäft». falsch."],
    ["Herr Wagner kauft gern online.", false, "«Ich kaufe nie online». falsch."],
    ["Deniz hat beim Handykauf fünfzig Euro gespart.", true, "«ein Handy online gekauft und fünfzig Euro gespart». richtig."],
    ["Petra arbeitet in einem Supermarkt.", false, "تعمل في محل ملابس: «in einem Kleidungsgeschäft». falsch."],
    ["Samir bestellt jeden Tag Essen über eine App.", false, "فقط في عطلة الأسبوع: «deshalb mache ich das nur am Wochenende». falsch."],
  ]),
  hoeren(6, 2, "مقابلة مع بائعة في السوق الأسبوعي", [
    "Moderatorin: Frau Aydin, Sie verkaufen Gemüse auf dem Wochenmarkt. Seit wann stehen Sie hier?",
    "Frau Aydin: Seit fünfzehn Jahren. Mein Vater hatte schon einen Stand hier, und als Kind habe ich ihm geholfen. Nach der Schule habe ich den Stand übernommen.",
    "Moderatorin: Woher kommt Ihr Gemüse?",
    "Frau Aydin: Von Bauern aus der Region, maximal fünfzig Kilometer entfernt. Nur im Winter kommen manche Sachen aus Spanien, zum Beispiel Tomaten. Aber die Kunden fragen immer öfter nach regionalen Produkten.",
    "Moderatorin: Wann beginnt Ihr Arbeitstag?",
    "Frau Aydin: Um vier Uhr morgens fahre ich zum Großmarkt. Um sieben Uhr muss der Stand fertig sein. Der Markt ist dann bis vierzehn Uhr geöffnet, dienstags, donnerstags und samstags.",
    "Moderatorin: Was kaufen die Kunden am liebsten?",
    "Frau Aydin: Im Sommer Erdbeeren und Tomaten, im Winter Kartoffeln und Kohl. Viele Kunden kommen seit Jahren zu mir und fragen nach Rezepten. Das macht mir Freude.",
    "Moderatorin: Ist der Markt eine Konkurrenz zum Supermarkt?",
    "Frau Aydin: Der Supermarkt ist billiger, das stimmt. Aber bei uns ist das Gemüse frischer, und die Kunden kennen uns persönlich. Trotzdem wird es schwieriger, weil alles teurer wird.",
    "Moderatorin: Werden Ihre Kinder den Stand übernehmen?",
    "Frau Aydin: Meine Tochter studiert Medizin und mein Sohn möchte Lehrer werden. Also wahrscheinlich nicht. Das macht mich ein bisschen traurig, aber ihre Zukunft ist wichtiger.",
  ], [
    ["Frau Aydin verkauft seit fünfzehn Jahren auf dem Markt.", true, "«Seit fünfzehn Jahren». richtig."],
    ["Ihr Vater hatte auch einen Stand auf dem Markt.", true, "«Mein Vater hatte schon einen Stand hier». richtig."],
    ["Ihr Gemüse kommt immer aus Spanien.", false, "قالت: «Von Bauern aus der Region» وفقط شتاءً «manche Sachen aus Spanien». falsch."],
    ["Sie fährt um vier Uhr morgens zum Großmarkt.", true, "«Um vier Uhr morgens fahre ich zum Großmarkt». richtig."],
    ["Der Markt ist jeden Tag geöffnet.", false, "«dienstags, donnerstags und samstags» فقط. falsch."],
    ["Im Winter kaufen die Kunden gern Erdbeeren.", false, "الفراولة صيفًا، وشتاءً «Kartoffeln und Kohl». falsch."],
    ["Der Supermarkt ist billiger als der Markt.", true, "«Der Supermarkt ist billiger, das stimmt». richtig."],
    ["Ihre Tochter möchte den Stand übernehmen.", false, "قالت: «Meine Tochter studiert Medizin und mein Sohn möchte Lehrer werden». falsch."],
    ["Die Kunden fragen sie oft nach Rezepten.", true, "«fragen nach Rezepten. Das macht mir Freude». richtig."],
    ["Sie ist froh, dass ihre Kinder den Stand nicht übernehmen.", false, "قالت: «Das macht mich ein bisschen traurig». falsch."],
  ]),
  hoeren(6, 3, "متجر وبريد وبنك", [
    "Liebe Kundinnen und Kunden, unser Kaufhaus schließt heute schon um achtzehn Uhr. Morgen sind wir wieder bis zwanzig Uhr für Sie da. Vielen Dank für Ihren Besuch.",
    "Guten Tag, hier ist die Post. Ein Paket für Sie liegt in unserer Filiale in der Gartenstraße bereit. Bitte holen Sie es innerhalb von sieben Tagen ab.",
    "Hier ist Ihre Bank. Wir haben eine ungewöhnliche Zahlung auf Ihrem Konto gesehen. Bitte rufen Sie uns sofort zurück, damit wir Ihre Karte sperren können.",
    "Hallo, hier ist der Fahrradladen Rad und Tat. Ihr Fahrrad ist repariert und kann ab heute Nachmittag abgeholt werden. Die Reparatur kostet fünfundvierzig Euro.",
    "Guten Tag, hier ist das Restaurant Bella Italia. Ihre Reservierung für Samstag um neunzehn Uhr für vier Personen ist bestätigt. Wir freuen uns auf Sie.",
  ], [
    ["Das Kaufhaus schließt heute um zwanzig Uhr.", false, "اليوم يغلق في السادسة: «schließt heute schon um achtzehn Uhr». falsch."],
    ["Das Paket liegt in der Filiale in der Gartenstraße.", true, "«liegt in unserer Filiale in der Gartenstraße bereit». richtig."],
    ["Die Bank möchte die Karte sperren.", true, "«damit wir Ihre Karte sperren können». richtig."],
    ["Die Fahrradreparatur kostet fünfundvierzig Euro.", true, "«Die Reparatur kostet fünfundvierzig Euro». richtig."],
    ["Die Reservierung ist für zwei Personen.", false, "«für vier Personen». falsch."],
  ]),

  // ================= المجموعة 7: بيئة ومدينة =================
  hoeren(7, 1, "آراء: الحياة في المدينة أو الريف", [
    "Text eins: Ich heiße Laura und wohne in einer Großstadt. Ich liebe es, dass hier immer etwas los ist: Kinos, Restaurants, Konzerte. Aber die Mieten sind hoch und es ist oft laut.",
    "Text zwei: Ich bin Herr Fischer und wohne in einem kleinen Dorf. Hier ist es ruhig und die Luft ist sauber. Meine Kinder können draußen spielen. Nur zum Einkaufen muss ich in die nächste Stadt fahren.",
    "Text drei: Mein Name ist Kevin, ich bin achtzehn. Ich wohne noch bei meinen Eltern auf dem Land, aber ich möchte in die Stadt ziehen. Hier gibt es keine Ausbildung für mich und abends ist nichts los.",
    "Text vier: Ich heiße Frau Roth und bin vor zwei Jahren von der Stadt aufs Land gezogen. Am Anfang habe ich meine Freunde vermisst, aber jetzt genieße ich die Ruhe und meinen großen Garten.",
    "Text fünf: Ich bin Youssef und wohne in einer Stadt mit zweihunderttausend Einwohnern. Das ist für mich perfekt: nicht zu groß und nicht zu klein. Ich fahre mit dem Fahrrad zur Arbeit und am Wochenende bin ich schnell im Wald.",
  ], [
    ["Laura findet die Mieten in der Großstadt günstig.", false, "قالت: «die Mieten sind hoch». falsch."],
    ["Herr Fischer wohnt in einer Großstadt.", false, "يسكن في قرية صغيرة: «in einem kleinen Dorf». falsch."],
    ["Kevin möchte in die Stadt ziehen.", true, "«ich möchte in die Stadt ziehen». richtig."],
    ["Frau Roth vermisst jetzt ihre Freunde in der Stadt sehr.", false, "في البداية افتقدتهم، والآن «genieße ich die Ruhe». falsch."],
    ["Youssef fährt mit dem Auto zur Arbeit.", false, "«Ich fahre mit dem Fahrrad zur Arbeit». falsch."],
  ]),
  hoeren(7, 2, "مقابلة مع منسق حديقة مشتركة", [
    "Moderator: Herr Braun, Sie organisieren einen Gemeinschaftsgarten in der Stadt. Was ist das genau?",
    "Herr Braun: Das ist ein großer Garten, in dem viele Menschen zusammen Gemüse und Blumen pflanzen. Jeder hat ein kleines Beet, aber wir arbeiten auch zusammen und teilen die Ernte.",
    "Moderator: Wie viele Menschen machen mit?",
    "Herr Braun: Etwa sechzig Familien. Viele wohnen in kleinen Wohnungen ohne Balkon. Für sie ist der Garten wie ein zweites Zuhause, besonders für die Kinder.",
    "Moderator: Was pflanzen Sie an?",
    "Herr Braun: Tomaten, Gurken, Salat, Kräuter und viele Blumen für die Bienen. Wir benutzen keine Chemie, alles ist biologisch. Das Wasser kommt aus einem Brunnen.",
    "Moderator: Kostet die Teilnahme etwas?",
    "Herr Braun: Dreißig Euro im Jahr für ein Beet. Davon kaufen wir Samen und Werkzeug. Wer kein Geld hat, kann mit Arbeit bezahlen, zum Beispiel beim Aufräumen helfen.",
    "Moderator: Gibt es auch Probleme?",
    "Herr Braun: Manchmal streiten sich die Leute über Wasser oder über laute Musik. Aber wir treffen uns einmal im Monat und sprechen über alles. Meistens finden wir eine Lösung.",
    "Moderator: Was planen Sie für nächstes Jahr?",
    "Herr Braun: Wir möchten einen kleinen Spielplatz für Kinder bauen und Kurse für Schulen anbieten. Kinder sollen lernen, woher ihr Essen kommt.",
  ], [
    ["Im Gemeinschaftsgarten pflanzen Menschen zusammen Gemüse.", true, "«viele Menschen zusammen Gemüse und Blumen pflanzen». richtig."],
    ["Etwa sechzig Familien machen mit.", true, "«Etwa sechzig Familien». richtig."],
    ["Alle Teilnehmer haben einen großen Balkon.", false, "كثيرون يسكنون شققًا صغيرة «ohne Balkon». falsch."],
    ["Sie benutzen Chemie im Garten.", false, "«Wir benutzen keine Chemie, alles ist biologisch». falsch."],
    ["Ein Beet kostet dreißig Euro im Jahr.", true, "«Dreißig Euro im Jahr für ein Beet». richtig."],
    ["Wer kein Geld hat, darf nicht mitmachen.", false, "يمكنه الدفع بالعمل: «kann mit Arbeit bezahlen». falsch."],
    ["Die Leute streiten sich nie.", false, "«Manchmal streiten sich die Leute». falsch."],
    ["Sie treffen sich einmal im Monat.", true, "«wir treffen uns einmal im Monat». richtig."],
    ["Nächstes Jahr planen sie einen Spielplatz.", true, "«einen kleinen Spielplatz für Kinder bauen». richtig."],
    ["Das Wasser kommt aus der Stadtleitung.", false, "«Das Wasser kommt aus einem Brunnen» — من بئر. falsch."],
  ]),
  hoeren(7, 3, "طقس وبلدية وحديقة", [
    "Und nun das Wetter: Morgen wird es sonnig und warm mit bis zu fünfundzwanzig Grad. Am Abend kann es aber regnen. Nehmen Sie also einen Schirm mit, wenn Sie lange draußen sind.",
    "Eine Information der Stadt: Der Park am Fluss bleibt am Wochenende wegen Bauarbeiten geschlossen. Ab Montag können Sie ihn wieder normal benutzen.",
    "Guten Tag, hier ist das Bürgeramt. Ihr neuer Ausweis ist fertig. Sie können ihn von Montag bis Freitag zwischen acht und zwölf Uhr abholen.",
    "Liebe Nachbarn, am Samstag machen wir eine Aufräumaktion in unserem Viertel. Wir treffen uns um zehn Uhr vor dem Rathaus. Handschuhe und Säcke bekommen Sie von uns.",
    "Hallo, hier ist die Tierarztpraxis Dr. Wolf. Die Impfung für Ihren Hund ist nächste Woche fällig. Bitte machen Sie einen Termin mit uns aus.",
  ], [
    ["Morgen wird es den ganzen Tag regnen.", false, "النص: «Morgen wird es sonnig und warm» والمطر «Am Abend kann es aber regnen». falsch."],
    ["Der Park am Fluss ist am Wochenende geschlossen.", true, "«bleibt am Wochenende wegen Bauarbeiten geschlossen». richtig."],
    ["Den Ausweis kann man auch samstags abholen.", false, "«von Montag bis Freitag zwischen acht und zwölf Uhr». falsch."],
    ["Die Aufräumaktion beginnt um zehn Uhr vor dem Rathaus.", true, "«Wir treffen uns um zehn Uhr vor dem Rathaus». richtig."],
    ["Der Hund braucht nächste Woche eine Impfung.", true, "«Die Impfung für Ihren Hund ist nächste Woche fällig». richtig."],
  ]),

  // ================= المجموعة 8: إعلام وفراغ =================
  hoeren(8, 1, "آراء: الهاتف في الحياة اليومية", [
    "Text eins: Ich heiße Mia, ich bin sechzehn. Mein Handy ist immer bei mir. Ich schreibe mit meinen Freundinnen, höre Musik und mache Fotos. Ohne Handy fühle ich mich verloren.",
    "Text zwei: Ich bin Herr Klein, Lehrer. In meiner Klasse müssen die Handys im Unterricht aus sein. Die Schüler können sich sonst nicht konzentrieren. In den Pausen dürfen sie die Handys benutzen.",
    "Text drei: Mein Name ist Frau Hoffmann, ich bin fünfundsiebzig. Ich habe ein einfaches Handy nur zum Telefonieren. Meine Enkelin hat mir gezeigt, wie man Fotos schickt. Das mache ich jetzt auch gern.",
    "Text vier: Ich heiße Jonas und arbeite im Büro. Ich bekomme jeden Tag über hundert E-Mails auf mein Handy. Am Wochenende schalte ich es oft aus, um Ruhe zu haben.",
    "Text fünf: Ich bin Fatou und nutze mein Handy für alles: für den Busfahrplan, fürs Bezahlen im Supermarkt und für Deutsch lernen. Eine App hilft mir jeden Tag mit neuen Wörtern.",
  ], [
    ["Mia hat ihr Handy immer bei sich.", true, "«Mein Handy ist immer bei mir». richtig."],
    ["In Herrn Kleins Klasse dürfen die Schüler im Unterricht Handys benutzen.", false, "«müssen die Handys im Unterricht aus sein» — فقط في الاستراحة. falsch."],
    ["Frau Hoffmann kann Fotos mit dem Handy schicken.", true, "حفيدتها علّمتها: «wie man Fotos schickt. Das mache ich jetzt auch gern». richtig."],
    ["Jonas schaltet sein Handy am Wochenende oft aus.", true, "«Am Wochenende schalte ich es oft aus». richtig."],
    ["Fatou lernt mit dem Handy Deutsch.", true, "«Eine App hilft mir jeden Tag mit neuen Wörtern». richtig."],
  ]),
  hoeren(8, 2, "مقابلة مع مديرة مركز شباب موسيقي", [
    "Moderatorin: Frau Lindner, Sie leiten ein Jugendzentrum mit Musikangeboten. Was können Jugendliche bei Ihnen machen?",
    "Frau Lindner: Sie können Instrumente lernen: Gitarre, Klavier und Schlagzeug. Außerdem haben wir einen Chor und einen Raum, in dem Bands proben können. Die Instrumente können sie bei uns kostenlos ausleihen.",
    "Moderatorin: Wie alt sind die Jugendlichen?",
    "Frau Lindner: Zwischen zwölf und zwanzig Jahren. Viele kommen direkt nach der Schule zu uns. Wir sind von vierzehn bis einundzwanzig Uhr geöffnet, auch samstags.",
    "Moderatorin: Was kostet das Angebot?",
    "Frau Lindner: Der Unterricht kostet zwanzig Euro im Monat. Aber kein Jugendlicher wird weggeschickt, wenn die Familie das nicht bezahlen kann. Dafür haben wir Spenden von Firmen aus der Stadt.",
    "Moderatorin: Warum ist Musik für Jugendliche wichtig?",
    "Frau Lindner: Musik gibt Selbstvertrauen. Wer auf einer Bühne steht und Applaus bekommt, glaubt an sich. Außerdem lernen sie, in einer Gruppe zu arbeiten und pünktlich zu sein.",
    "Moderatorin: Gibt es auch Konzerte?",
    "Frau Lindner: Ja, viermal im Jahr geben wir ein Konzert im großen Saal. Die Eltern und Freunde kommen, und die Jugendlichen zeigen, was sie gelernt haben. Das ist immer ein besonderer Abend.",
    "Moderatorin: Was wünschen Sie sich?",
    "Frau Lindner: Mehr Lehrer für Klavier, weil die Warteliste lang ist. Und ein zweites Schlagzeug, weil sich die Bands oft um die Zeiten streiten.",
  ], [
    ["Jugendliche können im Zentrum Gitarre lernen.", true, "«Sie können Instrumente lernen: Gitarre, Klavier und Schlagzeug». richtig."],
    ["Die Instrumente muss man kaufen.", false, "«Die Instrumente können sie bei uns kostenlos ausleihen». falsch."],
    ["Die Jugendlichen sind zwischen zwölf und zwanzig Jahre alt.", true, "«Zwischen zwölf und zwanzig Jahren». richtig."],
    ["Das Zentrum öffnet schon am Vormittag.", false, "يفتح بعد الظهر: «von vierzehn bis einundzwanzig Uhr geöffnet». falsch."],
    ["Der Unterricht kostet zwanzig Euro im Monat.", true, "«Der Unterricht kostet zwanzig Euro im Monat». richtig."],
    ["Jugendliche ohne Geld werden weggeschickt.", false, "«kein Jugendlicher wird weggeschickt, wenn die Familie das nicht bezahlen kann». falsch."],
    ["Musik gibt den Jugendlichen Selbstvertrauen.", true, "«Musik gibt Selbstvertrauen». richtig."],
    ["Es gibt einmal im Jahr ein Konzert.", false, "«viermal im Jahr geben wir ein Konzert». falsch."],
    ["Die Warteliste für Klavier ist lang.", true, "«Mehr Lehrer für Klavier, weil die Warteliste lang ist». richtig."],
    ["Frau Lindner wünscht sich ein zweites Schlagzeug.", true, "«Und ein zweites Schlagzeug». richtig."],
  ]),
  hoeren(8, 3, "سينما ومسرح ومكتبة موسيقى", [
    "Liebe Kinobesucher, der Film heute Abend beginnt um zwanzig Uhr in Saal zwei. Bitte schalten Sie Ihre Handys aus. Wir wünschen Ihnen viel Vergnügen.",
    "Guten Tag, hier ist das Stadttheater. Die Vorstellung am Freitag ist leider ausverkauft. Für Samstag gibt es noch wenige Karten an der Abendkasse.",
    "Hallo, hier ist die Musikschule. Der Gitarrenkurs für Anfänger beginnt nächste Woche am Mittwoch um siebzehn Uhr. Bitte bringen Sie Ihre eigene Gitarre mit, wenn Sie eine haben.",
    "Eine Information der Stadtbibliothek: Am Samstag lesen bekannte Autoren aus ihren neuen Büchern. Die Veranstaltung beginnt um fünfzehn Uhr, der Eintritt ist frei.",
    "Guten Tag, hier ist Ihr Internetanbieter. Am Donnerstag zwischen zwei und vier Uhr nachts gibt es Wartungsarbeiten. In dieser Zeit funktioniert Ihr Internet nicht.",
  ], [
    ["Der Film beginnt in Saal fünf.", false, "«beginnt um zwanzig Uhr in Saal zwei». falsch."],
    ["Für Freitag gibt es noch Karten im Theater.", false, "«Die Vorstellung am Freitag ist leider ausverkauft». falsch."],
    ["Der Gitarrenkurs beginnt am Mittwoch.", true, "«beginnt nächste Woche am Mittwoch um siebzehn Uhr». richtig."],
    ["Die Lesung in der Bibliothek kostet Eintritt.", false, "«der Eintritt ist frei». falsch."],
    ["Das Internet funktioniert am Donnerstag nachts nicht.", true, "«zwischen zwei und vier Uhr nachts ... funktioniert Ihr Internet nicht». richtig."],
  ]),
);
