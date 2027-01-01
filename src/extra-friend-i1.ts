// دفعة B2 أصلية جديدة لموقع Atlas Deutsch — مواضيع: Spargel، Partnerwahl،
// Vergnügungspark (Hören)، Jugendcamp، Freizeitbad، Skiklub، Kosmetikprodukte،
// Nahrungsergänzungsmittel، Autonomes Fahren، Handschrift، Haushaltsgeräte.
// كل النصوص الألمانية مكتوبة خصيصًا لهذه الدفعة بصيغة مهام telc، ولا تنسخ أي نص مصدر.
// كل مفتاح إجابة رُوجع بحلّ مستقل بعد الكتابة.
import type { Exercise, SpeakingCard, WritingTask } from "./content";

type Q3 = { prompt: string; options: [string, string, string]; answer: number; explainAr: string };

const HOEREN_NOTE =
  "الصوت هنا ألماني مولّد في المتصفح من نص أصلي للمنصة، وليس تسجيل telc. النص الكامل (Transkript) كيظهر بعد التصحيح، فحاول تجاوب غير بالسمع أول مرة.";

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

function hoeren3(id: string, titleAr: string, audio: string[], questions: Q3[]): Exercise {
  return {
    id, level: "B2", section: "Hören", teil: 3, titleAr,
    instructionAr: "غادي تسمع خمسة إعلانات قصيرة، كل إعلان عندو سؤال واحد بثلاثة اختيارات (a, b, c). قرا الأسئلة هو الأول، وركّز على الأرقام والأوقات والشروط حيت الفخ كيكون فيها.",
    instructionDe: "Sie hören fünf kurze Ansagen. Zu jeder Ansage lösen Sie eine Aufgabe. Sie hören die Ansagen nur einmal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c. Lesen Sie jetzt die Aufgaben. Sie haben dafür 60 Sekunden Zeit.",
    minutes: 6, points: 25, audio, audioNoteAr: HOEREN_NOTE, questions,
  };
}

export const EXTRA_FRIEND_I1: Exercise[] = [
  // ================= Spargel — Lesen Teil 2 =================
  lesen2(
    "b2-friend4-spargel-lesen2",
    "الهليون (Spargel): موسم قصير وحصاد صعب",
    "Weißes Gold für wenige Wochen",
    "Kaum ein Gemüse wird in Deutschland so ungeduldig erwartet wie der Spargel. Die Saison beginnt je nach Wetter Mitte April und endet traditionell am 24. Juni, dem Johannistag. Danach brauchen die Pflanzen eine Ruhepause, damit sie im nächsten Jahr wieder kräftig wachsen können. Viele Höfe decken ihre Felder im Frühjahr mit Folien ab. Darunter wird der Boden schneller warm, und die weißen Stangen wachsen früher. Weil sie ohne Licht unter der Erde bleiben, sind sie weiß und besonders zart. Grüner Spargel dagegen wächst über der Erde und bildet durch die Sonne seine Farbe.\n\nDie Ernte ist bis heute fast reine Handarbeit. Jeden Morgen gehen die Helferinnen und Helfer über die Felder, suchen kleine Risse in der Erde und stechen jede Stange einzeln mit einem langen Messer. Eine Maschine, die diese Arbeit zuverlässig übernimmt, gibt es noch nicht, weil die Stangen unterschiedlich schnell wachsen und leicht brechen. Deshalb kommen jedes Jahr viele Saisonkräfte, vor allem aus Osteuropa, für einige Wochen auf die Höfe. In den letzten Jahren wurde es jedoch schwieriger, genug Personal zu finden. Manche Betriebe zahlen inzwischen höhere Löhne und bieten bessere Unterkünfte an, damit die erfahrenen Kräfte wiederkommen.\n\nAuch der Preis hängt stark vom Wetter ab. Ist es im April kalt, wächst wenig Spargel, und ein Kilogramm kann im Hofladen zwölf bis achtzehn Euro kosten. Wird es später warm und steigt die Ernte, sinkt der Preis oft auf sechs bis acht Euro. Trotzdem kaufen viele Menschen lieber deutschen Spargel als billigere Ware aus dem Ausland. Sie sagen, die kurzen Transportwege machten ihn frischer, und sie wollten die Höfe in ihrer Region unterstützen. Restaurants werben in diesen Wochen mit eigenen Spargelkarten, auf denen das Gemüse mit Schinken, Schnitzel oder einfach mit Butter und Kartoffeln angeboten wird.\n\nDoch die Zukunft des Anbaus ist nicht einfach. Heiße und trockene Sommer bedeuten, dass die Felder zusätzlich bewässert werden müssen, was Wasser und Geld kostet. Gleichzeitig steigt der Mindestlohn, und damit werden die Kosten für die Ernte höher. Einige kleinere Höfe haben deshalb schon aufgegeben. Andere versuchen, mit Direktverkauf, Hoffesten und geführten Feldtouren neue Kunden zu gewinnen. Ob der Spargel auch in zwanzig Jahren noch als „weißes Gold“ gefeiert wird, hängt also nicht nur vom Wetter ab, sondern auch davon, ob genug Menschen bereit sind, für die viele Handarbeit einen fairen Preis zu zahlen.",
    [
      { prompt: "Warum endet die Spargelsaison traditionell am 24. Juni?", options: ["Weil die Pflanzen danach eine Ruhepause für das nächste Jahr brauchen.", "Weil ab diesem Tag nur noch grüner Spargel wachsen darf.", "Weil die Restaurants dann ihre Spargelkarten schließen müssen."], answer: 0, explainAr: "النص كيقول بلي من بعد 24 يونيو النباتات خاصها Ruhepause باش تكبر بقوة في العام الجاي. المشتت b ما تقالش: الأخضر كيوصف غير كيفاش كيكبر فوق الأرض، وc المطاعم مذكورة غير في سياق الإعلانات على القوائم، ماشي سبب نهاية الموسم." },
      { prompt: "Warum ist die Spargelernte noch Handarbeit?", options: ["Weil die Saisonkräfte keine Maschinen bedienen dürfen.", "Weil es keine Maschine gibt, die die unterschiedlich wachsenden Stangen zuverlässig erntet.", "Weil die Folien auf den Feldern jede Maschine blockieren."], answer: 1, explainAr: "الجملة المفتاحية: «Eine Maschine, die diese Arbeit zuverlässig übernimmt, gibt es noch nicht»، حيت السيقان كتكبر بسرعات مختلفة وكتتكسر بسرعة. الأغطية البلاستيكية (Folien) دورها تسخين التربة في الربيع، ماشي منع الآلات، إذن c غلط." },
      { prompt: "Wie reagieren manche Betriebe auf den Mangel an Saisonkräften?", options: ["Sie ernten nur noch grünen Spargel.", "Sie verkaufen ihre Felder an größere Höfe.", "Sie zahlen höhere Löhne und bieten bessere Unterkünfte an."], answer: 2, explainAr: "النص: بعض المزارع ولات كتخلص أجور أعلى وكتوفر سكن أفضل باش العمال ذوي الخبرة يرجعو. المشتت b قريب من فكرة «بعض المزارع الصغيرة توقفت» في الأخير، ولكن هاديك نتيجة تكاليف أخرى، ماشي رد على نقص العمال." },
      { prompt: "Wann ist deutscher Spargel am teuersten?", options: ["Am Anfang der Saison, wenn es kalt ist und wenig wächst.", "Ende Juni, kurz vor dem Johannistag.", "Wenn es warm wird und die Ernte steigt."], answer: 0, explainAr: "النص كيربط الثمن بالطقس: إلا كان أبريل بارد، كيكبر هليون قليل والكيلو كيوصل 12 حتى 18 أورو؛ ومن بعد ملي كتسخن الدنيا وكتزيد المحصولة، الثمن كيهبط لـ6 حتى 8. إذن c هو بالضبط وقت الرخص، ماشي الغلا." },
      { prompt: "Was machen einige Höfe, um neue Kunden zu gewinnen?", options: ["Sie importieren billigeren Spargel aus dem Ausland.", "Sie bieten Direktverkauf, Hoffeste und Feldtouren an.", "Sie verzichten ganz auf die Bewässerung ihrer Felder."], answer: 1, explainAr: "النص كيقول بلي مزارع أخرى كتحاول تجيب زبناء جداد بالبيع المباشر وحفلات المزرعة وجولات في الحقول. المشتت a عكس روح النص: الزبناء كيختارو الألماني رغم أن المستورد أرخص، وc السقي مذكور كتكلفة ضرورية في الصيف الجاف، ماشي شي حاجة كيستغناو عليها." },
    ],
  ),

  // ================= Partnerwahl — Lesen Teil 2 =================
  lesen2(
    "b2-friend4-partnerwahl-lesen2",
    "اختيار الشريك (Partnerwahl): كيفاش تبدّلات المعايير؟",
    "Wen lieben wir heute?",
    "Früher war die Partnerwahl in vielen Familien keine reine Herzenssache. Eltern achteten darauf, dass der zukünftige Schwiegersohn einen sicheren Beruf hatte, und eine Tochter sollte möglichst „gut versorgt“ sein. Auch Herkunft, Religion und der Ruf der Familie spielten eine große Rolle. Heute dagegen sagen die meisten jungen Menschen in Umfragen, dass Liebe und gegenseitiges Vertrauen an erster Stelle stehen. Kaum jemand würde eine Person heiraten, die er nicht liebt, nur weil sie viel Geld verdient. Gleichzeitig heiraten die Menschen später als früher: Viele beenden zuerst ihre Ausbildung, sammeln Berufserfahrung und wollen erst dann eine Familie gründen.\n\nVerändert hat sich auch, wo man sich kennenlernt. Früher geschah das im Freundeskreis, am Arbeitsplatz oder auf Festen im Dorf. Heute beginnt jede dritte neue Beziehung über eine Dating-App. Dort entscheidet zunächst ein Foto darüber, ob man überhaupt miteinander schreibt. Forscher warnen, dass dadurch das Aussehen wichtiger wird, als es für eine lange Beziehung eigentlich ist. Denn in Befragungen nennen Paare, die seit vielen Jahren zusammen sind, ganz andere Gründe für ihr Glück: Humor, Ehrlichkeit und die Fähigkeit, Konflikte fair zu lösen. Das Aussehen wird von ihnen selten erwähnt.\n\nInteressant ist, dass sich die Erwartungen von Frauen und Männern angenähert haben. Beide wünschen sich heute einen Partner, der zuhört, im Haushalt mithilft und die eigenen beruflichen Pläne respektiert. Ein hohes Einkommen steht nicht mehr oben auf der Liste, wohl aber ein stabiler Beruf und der Wille, Verantwortung zu teilen. Auch die Vorstellung, dass nur der Mann arbeiten und die Frau zu Hause bleiben soll, findet bei jüngeren Paaren kaum noch Zustimmung. Stattdessen verhandeln viele schon früh, wer wann Elternzeit nimmt und wie die Aufgaben zu Hause verteilt werden.\n\nTrotzdem macht die große Auswahl die Entscheidung nicht unbedingt leichter. Wer auf dem Handy hunderte Profile sieht, fragt sich schnell, ob nicht noch eine „bessere“ Person wartet. Psychologen sprechen von einem Paradox: Mehr Möglichkeiten führen nicht zu mehr Zufriedenheit, sondern oft zu mehr Zweifel. Sie raten deshalb, sich nach den ersten Treffen bewusst Zeit für eine einzige Person zu nehmen, statt weiter zu vergleichen. Ob App oder Zufall – am Ende, so die Forscher, entscheidet nicht der perfekte Anfang, sondern ob zwei Menschen bereit sind, an ihrer Beziehung zu arbeiten, auch wenn es einmal schwierig wird.",
    [
      { prompt: "Was war früher bei der Partnerwahl oft wichtiger als heute?", options: ["Humor und Ehrlichkeit des Partners", "Beruf, Herkunft und Ruf der Familie", "Gemeinsame Hobbys und Reisen"], answer: 1, explainAr: "النص كيقول بلي الوالدين كانوا كيركزو على مهنة آمنة، والأصل والدين وسمعة العائلة كانت مهمة. الفكاهة والصدق (a) هي أسباب سعادة الأزواج اليوم حسب الاستطلاعات، ماشي معايير زمان." },
      { prompt: "Warum heiraten viele Menschen heute später als früher?", options: ["Weil sie zuerst Ausbildung und Berufserfahrung sammeln wollen.", "Weil Dating-Apps das Heiraten verbieten.", "Weil ihre Eltern die Partnerwahl übernehmen."], answer: 0, explainAr: "المفتاح: بزاف كيكملو التكوين أولًا وكيجمعو خبرة مهنية وعاد كيبغيو يأسسو عائلة. المشتت c هو عكس اتجاه النص: اليوم الحب والثقة في المقدمة، ماشي اختيار الوالدين." },
      { prompt: "Welche Gefahr sehen Forscher bei Dating-Apps?", options: ["Dass man dort nur Menschen aus dem eigenen Dorf trifft.", "Dass das Aussehen wichtiger wird, als es für eine lange Beziehung ist.", "Dass Paare sich dort nie persönlich treffen."], answer: 1, explainAr: "الباحثون كيحذرو بلي الصورة هي اللي كتحسم في الأول، فكيولي المظهر أهم مما هو عليه في علاقة طويلة. المشتت a عكس النص: التعارف في القرية والأصدقاء كان هو الطريقة القديمة." },
      { prompt: "Was wünschen sich Frauen und Männer heute laut Text gemeinsam?", options: ["Einen Partner, der zuhört, mithilft und Verantwortung teilt", "Einen Partner mit möglichst hohem Einkommen", "Einen Partner, der allein für den Haushalt zuständig ist"], answer: 0, explainAr: "النص: بجوج كيبغيو شريك كيسمع، كيعاون في الدار، وكيحترم المخططات المهنية، وتقاسم المسؤولية. الدخل العالي ما بقاش في أعلى القائمة (b غلط)، وفكرة أن طرف واحد يدير الدار (c) ما بقاتش مقبولة عند الأزواج الشباب." },
      { prompt: "Was raten Psychologen gegen die Zweifel bei der großen Auswahl?", options: ["Noch mehr Profile zu vergleichen, bis man sicher ist.", "Nur noch auf Feste im Dorf zu gehen.", "Sich bewusst Zeit für eine einzige Person zu nehmen."], answer: 2, explainAr: "المفارقة في النص: اختيارات أكثر كتعطي شك أكثر، ماشي رضا أكثر. النصيحة هي تخصيص الوقت لشخص واحد بدل الاستمرار في المقارنة. إذن a هو بالضبط السلوك اللي كيحذرو منو، وb ما تقالش كنصيحة." },
    ],
  ),

  // ================= Freizeitpark — Hören Teil 3 =================
  hoeren3(
    "b2-friend4-hoeren-freizeitpark",
    "مدينة الملاهي (Freizeitpark): خمسة إعلانات",
    [
      "Ansage 1: Liebe Gäste, unsere große Achterbahn „Blitz“ bleibt heute Vormittag wegen einer technischen Prüfung geschlossen. Sie öffnet voraussichtlich um fünfzehn Uhr wieder. Alle anderen Fahrgeschäfte sind wie gewohnt für Sie da.",
      "Ansage 2: Achtung, liebe Besucher: Ein kleiner Junge mit roter Mütze wartet an der Information am Haupteingang auf seine Eltern. Er heißt Jonas und ist sechs Jahre alt. Die Eltern werden gebeten, sich dort zu melden.",
      "Ansage 3: Gute Nachricht für alle Sparer: Wer seine Eintrittskarten online kauft, zahlt fünf Euro weniger pro Person als an der Kasse. Kinder unter vier Jahren haben bei uns immer freien Eintritt, egal, ob Sie online oder an der Kasse kaufen.",
      "Ansage 4: Liebe Gäste, wegen des angekündigten Regens findet die Wassershow heute nicht am See statt. Wir zeigen sie stattdessen um sechzehn Uhr in der großen Halle neben dem Riesenrad. Ihre Tickets behalten ihre Gültigkeit.",
      "Ansage 5: Unser Park schließt heute um zwanzig Uhr. Nur am Samstag bleibt er wegen des großen Feuerwerks bis zweiundzwanzig Uhr geöffnet. Der letzte Shuttlebus zum Bahnhof fährt eine halbe Stunde nach Parkschluss ab.",
    ],
    [
      { prompt: "1. Wann öffnet die Achterbahn „Blitz“ voraussichtlich wieder?", options: ["Am Vormittag.", "Um fünfzehn Uhr.", "Erst morgen."], answer: 1, explainAr: "الإعلان: الأفعوانية مسدودة في الصباح بسبب فحص تقني، و«Sie öffnet voraussichtlich um fünfzehn Uhr wieder». إذن b، وa هو وقت الإغلاق ماشي الفتح." },
      { prompt: "2. Wo wartet der kleine Junge auf seine Eltern?", options: ["Am Riesenrad.", "An der Information am Haupteingang.", "Am See."], answer: 1, explainAr: "الإعلان كيقول: «wartet an der Information am Haupteingang auf seine Eltern». العجلة الكبيرة والبحيرة مذكورين في إعلانات أخرى، وهما فخاخ. إذن b." },
      { prompt: "3. Wer zahlt fünf Euro weniger für den Eintritt?", options: ["Kinder unter vier Jahren.", "Alle Besucher an der Kasse.", "Wer die Karten online kauft."], answer: 2, explainAr: "التخفيض ديال خمسة أورو للي كيشري التذاكر أونلاين. الأطفال تحت أربع سنين دخولهم مجاني أصلًا (a فخ)، والشراء من الشباك هو الأغلى. إذن c." },
      { prompt: "4. Was ändert sich bei der Wassershow?", options: ["Sie findet in der Halle statt statt am See.", "Sie fällt wegen des Regens ganz aus.", "Sie beginnt schon um vierzehn Uhr."], answer: 0, explainAr: "العرض ما تلغاش: «Wir zeigen sie stattdessen um sechzehn Uhr in der großen Halle». إذن تبدّل المكان فقط، وb غلط حيت العرض باقي، والساعة هي 16 ماشي 14." },
      { prompt: "5. Bis wann bleibt der Park am Samstag geöffnet?", options: ["Bis zwanzig Uhr.", "Bis zweiundzwanzig Uhr.", "Die ganze Nacht."], answer: 1, explainAr: "اليوم كيسد مع 20، ولكن السبت استثناء بسبب الألعاب النارية: «bleibt er ... bis zweiundzwanzig Uhr geöffnet». إذن b، وa هو توقيت اليوم العادي." },
    ],
  ),
];

export const EXTRA_FRIEND_I1_WRITING: WritingTask[] = [
  {
    id: "b2-friend4-schreiben-jugendcamp",
    level: "B2",
    titleAr: "شكوى: مخيم شباب لم يحترم وعوده",
    situationDe: "Ihr 13-jähriger Sohn war in den Sommerferien zwei Wochen in einem Jugendcamp am Bodensee, das Sie für 640 Euro gebucht hatten. Im Prospekt standen kleine Gruppen mit höchstens zehn Kindern, tägliche Ausflüge, Segeln und gesundes Essen. Ihr Sohn erzählte nach der Rückkehr: In seiner Gruppe waren 22 Kinder, das Segeln fiel wegen fehlender Betreuer aus, und zum Essen gab es fast jeden Tag nur Nudeln. Außerdem durfte er Sie nur einmal kurz anrufen, obwohl tägliche Telefonzeiten versprochen waren. Schreiben Sie eine Beschwerde an den Veranstalter.",
    leitpunkte: [
      "Was wurde im Prospekt versprochen und was haben Sie bezahlt?",
      "Was war im Camp anders als versprochen?",
      "Wie hat Ihr Sohn die Zeit erlebt?",
      "Was fordern Sie vom Veranstalter?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich hatte das Camp für meinen Sohn gebucht, weil …", ar: "كنت حجزت المخيم لولدي حيت…" },
      { de: "Im Prospekt stand ausdrücklich, dass …", ar: "في الكتيّب كان مكتوب بوضوح بلي…" },
      { de: "In Wirklichkeit waren in seiner Gruppe 22 Kinder.", ar: "في الحقيقة كان في مجموعتو 22 طفل." },
      { de: "Mein Sohn war sehr enttäuscht, weil …", ar: "ولدي كان محبط بزاف حيت…" },
      { de: "Ich fordere eine teilweise Rückzahlung des Preises.", ar: "كنطالب باسترجاع جزء من الثمن." },
      { de: "Bitte nehmen Sie bis spätestens … Stellung dazu.", ar: "جاوبوني وعلّقو على هادشي قبل…" },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

in den Sommerferien war mein 13-jähriger Sohn zwei Wochen in Ihrem Jugendcamp am Bodensee. Ich hatte das Camp für 640 Euro gebucht, weil im Prospekt kleine Gruppen mit höchstens zehn Kindern, tägliche Ausflüge, Segeln und gesundes Essen versprochen wurden. Besonders das Segeln war für meinen Sohn der Hauptgrund, sich für Ihr Camp zu entscheiden.

Leider war die Wirklichkeit ganz anders. In seiner Gruppe waren 22 Kinder, sodass die Betreuer kaum Zeit für die einzelnen Kinder hatten. Das Segeln fiel fast jeden Tag aus, weil Betreuer fehlten, und auch die versprochenen Ausflüge fanden nur zweimal statt. Zum Essen gab es fast jeden Tag nur Nudeln, von gesundem Essen konnte keine Rede sein. Außerdem durfte mein Sohn mich nur einmal kurz anrufen, obwohl im Prospekt tägliche Telefonzeiten standen.

Mein Sohn kam enttäuscht nach Hause. Er hatte sich seit Monaten auf das Segeln gefreut und fühlte sich in der großen Gruppe oft allein gelassen.

Ich fordere deshalb eine teilweise Rückzahlung des Preises, mindestens 250 Euro, sowie eine schriftliche Erklärung. Bitte nehmen Sie bis spätestens 20. September Stellung zu meiner Beschwerde.

Mit freundlichen Grüßen
Karim Bennani`,
    modelNoteAr: "النموذج كيمشي بترتيب النقاط: شنو وعد الكتيّب والثمن، شنو وقع في الحقيقة، إحساس الابن، ومن بعد مطالبة بمبلغ محدد ومهلة. الأرقام (22 طفل بدل 10) كتقوّي الشكوى بزاف.",
  },
  {
    id: "b2-friend4-schreiben-freizeitbad",
    level: "B2",
    titleAr: "شكوى: مسبح ترفيهي ألعابه المائية مغلقة",
    situationDe: "Sie sind am Samstag mit Ihren zwei Kindern in das Freizeitbad „AquaPark“ gefahren, 45 Kilometer von Ihrem Wohnort entfernt. Auf der Internetseite wurde mit drei großen Wasserrutschen, einem Wellenbad und einem Kinderbereich geworben. Der Eintritt kostete für die Familie 38 Euro. Vor Ort waren zwei der drei Rutschen wegen Reparaturen geschlossen, das Wellenbad lief nur einmal am Tag, und im Kinderbereich war das Wasser so kalt, dass Ihre Kinder nach zehn Minuten herausmussten. An der Kasse sagte man Ihnen nur, das sei „leider so“. Schreiben Sie eine Beschwerde an das Freizeitbad.",
    leitpunkte: [
      "Warum sind Sie in dieses Freizeitbad gefahren und was wurde auf der Internetseite versprochen?",
      "Was war vor Ort anders?",
      "Wie hat Ihre Familie den Tag erlebt?",
      "Was erwarten Sie vom Freizeitbad?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Auf Ihrer Internetseite werben Sie mit …", ar: "في الموقع ديالكم كتعلنو على…" },
      { de: "Wir sind extra 45 Kilometer gefahren, weil …", ar: "سافرنا خصيصًا 45 كيلومتر حيت…" },
      { de: "Vor Ort mussten wir feststellen, dass …", ar: "في عين المكان اكتشفنا بلي…" },
      { de: "Meine Kinder waren sehr enttäuscht.", ar: "ولادي كانوا محبطين بزاف." },
      { de: "An der Kasse wurde uns nur gesagt, …", ar: "في الشباك قالو لينا غير…" },
      { de: "Ich erwarte eine Entschädigung für diesen Tag.", ar: "كنتسنى تعويض على هاد النهار." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

am vergangenen Samstag bin ich mit meinen zwei Kindern in Ihr Freizeitbad gefahren. Wir haben dafür extra 45 Kilometer zurückgelegt, weil auf Ihrer Internetseite mit drei großen Wasserrutschen, einem Wellenbad und einem warmen Kinderbereich geworben wird. Für den Eintritt haben wir als Familie 38 Euro bezahlt.

Vor Ort mussten wir leider feststellen, dass zwei der drei Rutschen wegen Reparaturen geschlossen waren. Davon stand auf Ihrer Internetseite kein Wort. Das Wellenbad lief nur einmal am ganzen Tag, und im Kinderbereich war das Wasser so kalt, dass meine Kinder nach zehn Minuten frierend herausmussten.

Meine Kinder hatten sich die ganze Woche auf die Rutschen gefreut und waren sehr enttäuscht. An der Kasse wurde uns auf unsere Frage nur gesagt, das sei „leider so“. Eine Entschuldigung oder ein Preisnachlass wurden uns nicht angeboten.

Ich erwarte deshalb eine Entschädigung, zum Beispiel die Rückzahlung eines Teils des Eintrittspreises oder freie Eintrittskarten für einen anderen Tag, an dem alle Rutschen geöffnet sind. Bitte antworten Sie mir innerhalb von zwei Wochen.

Mit freundlichen Grüßen
Sara Mansouri`,
    modelNoteAr: "لاحظ قوة التفاصيل: المسافة 45 كيلومتر والثمن 38 أورو كيبينو الضرر، ورد الشباك الضعيف («leider so») كيزيد يقوّي الشكوى. المطالبة فيها بديلان واضحان.",
  },
  {
    id: "b2-friend4-schreiben-skiklub",
    level: "B2",
    titleAr: "طلب معلومات: دورة تزلج للمبتدئين",
    situationDe: "Sie haben noch nie auf Skiern gestanden und möchten in diesem Winter einen Anfängerkurs machen. Ein Bekannter hat Ihnen den Skiklub „Alpenfreunde“ empfohlen, der Kurse in den Bergen anbietet. Sie wissen aber nicht, ob der Kurs für absolute Anfänger geeignet ist, ob Sie Ski und Schuhe leihen können, wie groß die Gruppen sind und was der Kurs insgesamt kostet. Schreiben Sie eine Anfrage an den Skiklub.",
    leitpunkte: [
      "Stellen Sie sich kurz vor und erklären Sie, warum Sie schreiben.",
      "Fragen Sie, ob der Kurs für absolute Anfänger geeignet ist und wie groß die Gruppen sind.",
      "Fragen Sie nach der Ausrüstung: Kann man Ski, Schuhe und Helm leihen?",
      "Fragen Sie nach Terminen, Preisen und der Anmeldung.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ein Bekannter hat mir Ihren Skiklub empfohlen.", ar: "واحد المعارف نصحني بالنادي ديالكم." },
      { de: "Ich habe noch nie auf Skiern gestanden.", ar: "عمري ما وقفت على الزلاجات." },
      { de: "Ist der Kurs für absolute Anfänger geeignet?", ar: "واش الدورة مناسبة للمبتدئين تمامًا؟" },
      { de: "Kann man die Ausrüstung bei Ihnen leihen?", ar: "واش ممكن نكري المعدات عندكم؟" },
      { de: "Was kostet der Kurs insgesamt?", ar: "شحال كتكلف الدورة في المجموع؟" },
      { de: "Über eine Antwort würde ich mich sehr freuen.", ar: "غادي نفرح بزاف إلا جاوبتوني." },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

mein Name ist Youssef Amrani, ich bin 29 Jahre alt und wohne seit zwei Jahren in München. Ein Bekannter hat mir Ihren Skiklub empfohlen, weil ich in diesem Winter gern einen Anfängerkurs machen möchte. Ich habe noch nie auf Skiern gestanden und kenne mich in den Bergen überhaupt nicht aus.

Zuerst möchte ich gern wissen, ob Ihr Kurs wirklich für absolute Anfänger geeignet ist oder ob man schon erste Erfahrungen braucht. Außerdem interessiert mich, wie groß die Gruppen sind und wie viele Lehrer die Teilnehmer betreuen. In einer kleinen Gruppe würde ich mich sicherer fühlen.

Da ich keine eigene Ausrüstung habe, frage ich mich, ob ich Ski, Schuhe und Helm bei Ihnen leihen kann. Was kostet das Ausleihen für die Dauer des Kurses, und welche Kleidung sollte ich selbst mitbringen?

Zum Schluss bitte ich Sie um Informationen zu den Terminen im Januar und Februar und zum Gesamtpreis des Kurses. Ist im Preis auch die Fahrt in die Berge enthalten, und bis wann muss ich mich anmelden?

Über eine Antwort würde ich mich sehr freuen.

Mit freundlichen Grüßen
Youssef Amrani`,
    modelNoteAr: "في Anfrage كنبداو بالتعريف بالنفس وسبب الرسالة، ومن بعد الأسئلة مجمعة في فقرات حسب النقاط: المستوى، المعدات، التواريخ والثمن. كل سؤال واضح ومباشر، وهادا هو المطلوب.",
  },
  {
    id: "b2-friend4-schreiben-kosmetik",
    level: "B2",
    titleAr: "شكوى: عرض منتجات تجميل وضغط للشراء",
    situationDe: "Sie wurden zu einem Kosmetikabend der Firma „Schönheit Plus“ eingeladen. In der Einladung stand, der Abend sei kostenlos und unverbindlich, man könne die Produkte in Ruhe testen. Vor Ort setzte die Verkäuferin die Gäste aber stark unter Druck: Wer nicht sofort ein Set für 189 Euro kaufe, verpasse einen einmaligen Rabatt. Aus Verlegenheit kauften Sie eine Creme für 74 Euro. Zu Hause bekamen Sie von der Creme einen juckenden Ausschlag im Gesicht, obwohl die Verkäuferin gesagt hatte, sie sei für empfindliche Haut geeignet. Schreiben Sie eine Beschwerde an die Firma.",
    leitpunkte: [
      "Was stand in der Einladung und warum sind Sie hingegangen?",
      "Wie verlief der Abend und warum haben Sie die Creme gekauft?",
      "Welche Probleme hatten Sie mit der Creme?",
      "Was fordern Sie von der Firma?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "In der Einladung stand, der Abend sei unverbindlich.", ar: "في الدعوة كان مكتوب بلي الأمسية بلا التزام." },
      { de: "Die Verkäuferin setzte uns stark unter Druck.", ar: "البائعة ضغطت علينا بزاف." },
      { de: "Aus Verlegenheit habe ich die Creme gekauft.", ar: "من الحرج شريت الكريم." },
      { de: "Obwohl sie für empfindliche Haut sein sollte, …", ar: "رغم أنها كان خاصها تكون للبشرة الحساسة…" },
      { de: "Ich bekam einen juckenden Ausschlag im Gesicht.", ar: "جاتني حساسية كتحك في وجهي." },
      { de: "Ich fordere die Rücknahme und die Rückzahlung.", ar: "كنطالب بإرجاع المنتج واسترجاع الثمن." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor zwei Wochen war ich bei einem Kosmetikabend Ihrer Firma eingeladen. In der Einladung stand ausdrücklich, der Abend sei kostenlos und unverbindlich und man könne die Produkte in Ruhe testen. Deshalb bin ich gern hingegangen, denn ich suchte eine Creme für meine empfindliche Haut.

Leider verlief der Abend ganz anders. Die Verkäuferin setzte uns Gäste stark unter Druck und wiederholte ständig, wer nicht sofort ein Set für 189 Euro kaufe, verpasse einen einmaligen Rabatt. Wer nichts kaufen wollte, wurde vor den anderen Gästen gefragt, warum nicht. Aus Verlegenheit kaufte ich schließlich eine Creme für 74 Euro, obwohl ich sie gar nicht in Ruhe testen konnte.

Zu Hause bekam ich schon nach der ersten Anwendung einen juckenden Ausschlag im Gesicht, obwohl die Verkäuferin versichert hatte, die Creme sei gerade für empfindliche Haut geeignet. Ich musste die Creme sofort absetzen und eine Woche lang auf Make-up verzichten.

Ich fordere deshalb die Rücknahme der Creme und die vollständige Rückzahlung der 74 Euro. Außerdem bitte ich Sie, das Verhalten Ihrer Verkäuferin zu prüfen. Bitte antworten Sie mir innerhalb von zwei Wochen.

Mit freundlichen Grüßen
Nadia El Fassi`,
    modelNoteAr: "الشكوى فيها مستويان: ضغط الشراء رغم وعد «unverbindlich»، ومن بعد الضرر الصحي. النموذج كيفرق بيناتهم في فقرتين، والمطالبة كتشمل الاسترجاع ومراجعة سلوك البائعة.",
  },
];

export const EXTRA_FRIEND_I1_SPEAKING: SpeakingCard[] = [
  {
    id: "b2-friend4-sprechen-nahrungsergaenzung",
    level: "B2", teil: 2,
    titleDe: "Nahrungsergänzungsmittel: nötig oder nur Geschäft?",
    titleAr: "المكملات الغذائية: ضرورية ولا غير تجارة؟",
    taskDe: "Vitamine, Magnesium, Proteinpulver: Nahrungsergänzungsmittel stehen in jedem Supermarkt und werden stark beworben. Hersteller sagen, unsere Ernährung reiche heute nicht mehr aus. Ärzte warnen dagegen, dass gesunde Menschen die meisten Präparate nicht brauchen und zu viel sogar schaden kann. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin, ob Nahrungsergänzungsmittel sinnvoll sind oder vor allem ein Geschäft.",
    taskAr: "ناقش مع الشريك: واش المكملات الغذائية بحال الفيتامينات والمغنيزيوم ضرورية لصحتنا، ولا غير تجارة كتستغل خوف الناس؟ قول رأيك وعللو بأمثلة.",
    points: 25, prepMinutes: 20, speakMinutes: 5,
    redemittel: [
      { de: "Die Werbung will uns glauben machen, dass …", ar: "الإعلان كيبغي يخلينا نصدقو بلي…" },
      { de: "Bei einer ausgewogenen Ernährung braucht man …", ar: "مع تغذية متوازنة الإنسان ما كيحتاجش…" },
      { de: "Es kommt auf den Einzelfall an.", ar: "الأمر كيختلف حسب كل حالة." },
      { de: "Zu viel davon kann sogar schaden.", ar: "الزيادة منها ممكن حتى تضر." },
      { de: "Man sollte vorher einen Arzt fragen.", ar: "خاص الإنسان يسول الطبيب قبل." },
      { de: "Nimmst du selbst solche Mittel?", ar: "واش نتا كتاخد بحال هاد المنتجات؟" },
    ],
    helpPoints: [
      "Werbung und Geschäft mit der Angst um die Gesundheit",
      "Ausgewogene Ernährung deckt meist alles ab",
      "Ausnahmen: Schwangerschaft, Mangel, Sportler",
      "Risiken: Überdosierung und falsche Sicherheit",
    ],
    modelAnswer: "Meiner Meinung nach sind die meisten Nahrungsergänzungsmittel für gesunde Menschen unnötig. Die Werbung will uns glauben machen, dass unsere Ernährung nicht mehr ausreicht, aber wer sich ausgewogen ernährt, bekommt fast alle Vitamine über das Essen. Trotzdem geben viele Menschen jeden Monat viel Geld für Tabletten und Pulver aus, ohne zu wissen, ob sie sie überhaupt brauchen. Es gibt natürlich Ausnahmen: Schwangere Frauen, ältere Menschen oder Personen mit einem nachgewiesenen Mangel sollten bestimmte Mittel nehmen, aber dann nach Rücksprache mit einem Arzt. Außerdem kann zu viel von manchen Vitaminen sogar schaden. Deshalb finde ich: Erst gesund essen, genug schlafen und sich regelmäßig bewegen, und Präparate nur nehmen, wenn ein Arzt es nach einer Untersuchung wirklich empfiehlt. Das spart Geld und schützt die Gesundheit besser als jede bunte Packung aus dem Supermarkt. Nimmst du selbst solche Mittel?",
    modelNoteAr: "النموذج كيفرق بين القاعدة والاستثناء: الأصحاء ما كيحتاجوش، ولكن الحوامل ولا اللي عندهم نقص مثبت حالة أخرى. هاد التمييز كيبين نضج في النقاش.",
  },
  {
    id: "b2-friend4-sprechen-autopilot",
    level: "B2", teil: 2,
    titleDe: "Autonomes Fahren: Zukunft oder Gefahr?",
    titleAr: "السيارات ذاتية القيادة: مستقبل ولا خطر؟",
    taskDe: "Autos, die allein fahren, sind keine Science-Fiction mehr: In einigen Städten testen Firmen bereits Robotertaxis ohne Fahrer. Befürworter sagen, Computer machten weniger Fehler als müde oder abgelenkte Menschen. Kritiker fragen, wer bei einem Unfall verantwortlich ist und ob die Technik wirklich jede Situation erkennt. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über Chancen und Risiken des autonomen Fahrens.",
    taskAr: "ناقش مع الشريك: واش السيارات اللي كتسوق بوحدها غادي تنقص الحوادث وتسهل الحياة، ولا هي خطر حيت ما كنعرفوش شكون المسؤول إلا وقع مشكل؟",
    points: 25, prepMinutes: 20, speakMinutes: 5,
    redemittel: [
      { de: "Ein großer Vorteil wäre, dass …", ar: "واحدة من أكبر الإيجابيات هي…" },
      { de: "Die meisten Unfälle entstehen durch menschliche Fehler.", ar: "أغلب الحوادث سببها أخطاء بشرية." },
      { de: "Dagegen spricht, dass die Technik …", ar: "اللي ضد هاد الفكرة هو أن التقنية…" },
      { de: "Wer trägt die Verantwortung, wenn …?", ar: "شكون كيتحمل المسؤولية إلا…؟" },
      { de: "Ältere Menschen könnten davon profitieren.", ar: "الناس الكبار ممكن يستافدو من هادشي." },
      { de: "Würdest du in ein Robotertaxi einsteigen?", ar: "واش تركب في طاكسي بلا سائق؟" },
    ],
    helpPoints: [
      "Sicherheit: Computer werden nicht müde oder abgelenkt",
      "Mobilität für Ältere und Menschen mit Behinderung",
      "Verantwortung bei Unfällen ungeklärt",
      "Technik erkennt nicht jede Situation, Datenfragen",
    ],
    modelAnswer: "Ich sehe im autonomen Fahren große Chancen, aber auch ernste Fragen. Ein großer Vorteil wäre die Sicherheit: Die meisten Unfälle entstehen durch menschliche Fehler, weil Fahrer müde, abgelenkt oder zu schnell unterwegs sind. Ein Computer wird nicht müde und reagiert oft schneller. Außerdem könnten ältere Menschen oder Menschen mit einer Behinderung wieder selbstständig mobil sein, ohne auf andere angewiesen zu sein. Dagegen spricht, dass die Technik noch nicht jede Situation erkennt, zum Beispiel ein Kind, das plötzlich zwischen parkenden Autos hervorspringt. Und wer trägt die Verantwortung, wenn ein Robotertaxi einen Unfall verursacht: der Besitzer, die Firma oder der Programmierer? Meiner Meinung nach wird autonomes Fahren kommen, aber nur Schritt für Schritt und mit klaren Gesetzen, damit die Menschen der Technik auch vertrauen können. Zuerst werden wir es wohl auf Autobahnen und in Taxis erleben, später vielleicht überall. Würdest du selbst in ein Robotertaxi einsteigen?",
    modelNoteAr: "لاحظ البنية: إيجابيات (الأمان، الاستقلالية)، من بعد مخاطر (حدود التقنية، المسؤولية القانونية)، وفي الأخير موقف متوازن. السؤال في النهاية كيخلي الحوار يكمل مع الشريك.",
  },
  {
    id: "b2-friend4-sprechen-handschrift",
    level: "B2", teil: 2,
    titleDe: "Handschrift und Orthographie im Handy-Zeitalter",
    titleAr: "الكتابة باليد والإملاء في زمن الهاتف",
    taskDe: "Kinder tippen heute oft früher auf dem Handy, als sie mit der Hand schreiben. Lehrer klagen, dass viele Schüler eine kaum lesbare Handschrift haben und die Rechtschreibung immer schlechter wird, weil das Handy jeden Fehler automatisch korrigiert. Andere sagen, Tippen sei einfach die neue Normalität und Handschrift werde kaum noch gebraucht. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin, ob Handschrift und Orthographie noch wichtig sind.",
    taskAr: "ناقش مع الشريك: واش باقي مهم الأطفال يتعلمو الكتابة باليد والإملاء الصحيح، ولا الهاتف والتصحيح التلقائي كافيين في هاد الزمن؟",
    points: 25, prepMinutes: 20, speakMinutes: 5,
    redemittel: [
      { de: "Wer mit der Hand schreibt, merkt sich … besser.", ar: "اللي كيكتب باليد كيحفظ… أفضل." },
      { de: "Die Autokorrektur nimmt uns das Denken ab.", ar: "التصحيح التلقائي كياخد منا التفكير." },
      { de: "Andererseits gehört Tippen heute zum Alltag.", ar: "من جهة أخرى الكتابة على الهاتف ولات جزء من اليومي." },
      { de: "Eine lesbare Handschrift ist ein Zeichen von …", ar: "الخط المقروء علامة على…" },
      { de: "Man sollte beides in der Schule üben.", ar: "خاص بجوج يتدربو في المدرسة." },
      { de: "Schreibst du selbst noch mit der Hand?", ar: "واش نتا باقي كتكتب باليد؟" },
    ],
    helpPoints: [
      "Handschrift trainiert Gedächtnis und Konzentration",
      "Autokorrektur schwächt Orthographie",
      "Tippen ist im Beruf unverzichtbar",
      "Persönliche Karten und Notizen bleiben handschriftlich",
    ],
    modelAnswer: "Meiner Meinung nach bleiben Handschrift und Orthographie wichtig, auch wenn wir heute fast alles tippen. Wer mit der Hand schreibt, merkt sich den Stoff nachweislich besser, weil das Gehirn langsamer und bewusster arbeitet. Außerdem nimmt uns die Autokorrektur das Denken ab: Viele Schüler wissen gar nicht mehr, wie ein Wort richtig geschrieben wird, weil das Handy es immer für sie erledigt. Andererseits gehört schnelles Tippen heute zum Berufsleben dazu, und niemand schreibt noch lange Berichte mit der Hand. Deshalb sollte die Schule beides üben: eine lesbare Handschrift und sichere Rechtschreibung, aber auch den Umgang mit Computer und Handy. Eine handgeschriebene Karte bleibt außerdem etwas Persönliches, das keine Nachricht ersetzen kann, und auch in Prüfungen und im Beruf muss man manchmal noch lesbar schreiben können. Wer beides beherrscht, ist für jede Situation gut vorbereitet. Schreibst du selbst noch mit der Hand?",
    modelNoteAr: "الحجة القوية هنا هي الذاكرة: الكتابة باليد كتعاون على الحفظ. ومن بعد كيجي الاعتراف بأن الكتابة على الحاسوب ضرورية في الخدمة، فكيولي الموقف متوازن ومقنع.",
  },
  {
    id: "b2-friend4-sprechen-haushaltsgeraete",
    level: "B2", teil: 2,
    titleDe: "Smarte Haushaltsgeräte: Hilfe oder Faulheit?",
    titleAr: "الأجهزة المنزلية الذكية: مساعدة ولا كسل؟",
    taskDe: "Saugroboter putzen allein, der Kühlschrank bestellt selbst Milch, und die Waschmaschine startet per Handy aus dem Büro. Hersteller versprechen mehr Freizeit und weniger Stress im Haushalt. Kritiker sagen, solche Geräte seien teuer, verbrauchten Strom und machten die Menschen nur fauler und abhängiger von Technik. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über Vor- und Nachteile smarter Haushaltsgeräte.",
    taskAr: "ناقش مع الشريك: واش الأجهزة الذكية في الدار بحال روبوت المكنسة كتربحنا الوقت بصح، ولا غير غالية وكتخلينا كسالى ومعتمدين على التقنية؟",
    points: 25, prepMinutes: 20, speakMinutes: 5,
    redemittel: [
      { de: "Solche Geräte sparen vor allem Zeit.", ar: "هاد الأجهزة كتربح الوقت بالخصوص." },
      { de: "Für berufstätige Eltern ist das eine echte Hilfe.", ar: "للوالدين اللي خدامين هادي مساعدة حقيقية." },
      { de: "Dagegen spricht der hohe Preis.", ar: "اللي ضد هادشي هو الثمن الغالي." },
      { de: "Man wird immer abhängiger von der Technik.", ar: "الإنسان كيولي معتمد أكثر على التقنية." },
      { de: "Es kommt darauf an, wie man sie nutzt.", ar: "الأمر كيتوقف على كيفاش كنستعملوها." },
      { de: "Welches Gerät hättest du gern zu Hause?", ar: "شنو الجهاز اللي تبغي يكون عندك في الدار؟" },
    ],
    helpPoints: [
      "Zeitersparnis für Berufstätige und Familien",
      "Hilfe für Ältere und Kranke",
      "Hohe Preise, Stromverbrauch, Reparaturen",
      "Abhängigkeit und weniger Bewegung im Alltag",
    ],
    modelAnswer: "Ich finde smarte Haushaltsgeräte grundsätzlich hilfreich, aber nicht jedes Gerät ist sinnvoll. Solche Geräte sparen vor allem Zeit: Ein Saugroboter putzt, während man arbeitet, und die Waschmaschine läuft, wenn man nicht zu Hause ist. Für berufstätige Eltern oder ältere Menschen ist das eine echte Erleichterung und keine Faulheit. Dagegen spricht der hohe Preis: Viele Geräte kosten mehrere hundert Euro, verbrauchen Strom und sind teuer zu reparieren. Außerdem wird man immer abhängiger von der Technik und bewegt sich im Alltag noch weniger. Meiner Meinung nach kommt es darauf an, wie man die Geräte nutzt: Wer die gesparte Zeit für Familie oder Sport nutzt, gewinnt wirklich etwas. Wer dagegen nur noch auf dem Sofa liegt und jede kleine Aufgabe der Technik überlässt, wird tatsächlich fauler und verliert ein Stück Selbstständigkeit. Am Ende sollte die Technik dem Menschen dienen und nicht umgekehrt. Welches Gerät hättest du gern zu Hause?",
    modelNoteAr: "النموذج ما كيحكمش على الأجهزة بصفة عامة، بل على طريقة الاستعمال: الوقت المربوح إلا مشى للعائلة والرياضة فهو ربح، وإلا مشى للكسل فهو خسارة. هاد التمييز كيقوي الرأي.",
  },
];
