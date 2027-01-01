// مهام Schreiben إضافية بصياغة مهمة ونقاط وعبارات ونماذج من Atlas Deutsch.
import type { WritingTask } from "./content";

const P = (de: string, ar: string) => ({ de, ar });

export const EXTRA_WRITING_B1: WritingTask[] = [
  {
    id: "extra-b1-schreiben-schwarzwald",
    level: "B1",
    register: "freundlich",
    titleAr: "عطلة في الغابة السوداء",
    situationDe:
      "Sie waren eine Woche im Urlaub im Schwarzwald. Ihre Freundin Anna möchte wissen, wie der Urlaub war. Schreiben Sie eine E-Mail an Anna. Schreiben Sie etwas zu allen vier Punkten.",
    leitpunkte: [
      "Erzählen Sie, wo Sie waren und mit wem Sie gereist sind.",
      "Beschreiben Sie das Wetter und die Natur.",
      "Berichten Sie von zwei Aktivitäten, die Ihnen besonders gefallen haben.",
      "Laden Sie Anna zu einem gemeinsamen Ausflug oder Treffen ein.",
    ],
    minWords: 100,
    minutes: 30,
    phrases: [
      P("Liebe Anna,", "بداية ودية لصديقة."),
      P("letzte Woche war ich im Schwarzwald und es war wunderschön.", "الأسبوع الماضي كنت في الغابة السوداء وكان الأمر رائعًا."),
      P("Besonders gut hat mir … gefallen, weil …", "أعجبني خصوصًا… لأن…"),
      P("Hast du Lust, nächstes Mal mitzukommen?", "هل ترغبين في المجيء معي في المرة المقبلة؟"),
      P("Liebe Grüße", "ختام ودي."),
    ],
    modelAnswer:
      "Liebe Anna,\n\nletzte Woche war ich mit meinem Bruder im Schwarzwald. Wir haben in einem kleinen Hotel in der Nähe von Freiburg gewohnt. Das Wetter war meistens sonnig und die Natur war wunderschön: viele grüne Wälder, kleine Seen und ruhige Dörfer.\n\nBesonders gut hat mir eine Wanderung auf einen Berg gefallen, weil wir von oben eine tolle Aussicht hatten. Außerdem haben wir ein altes Schloss besucht und in einem Café Schwarzwälder Kirschtorte gegessen. Am Abend waren wir meistens müde, aber sehr zufrieden.\n\nHast du Lust, nächstes Mal mitzukommen? Dann können wir zusammen wandern und die Gegend entdecken.\n\nLiebe Grüße\nYassine",
    modelNoteAr: "النموذج يغطي النقاط الأربع: المكان والمرافق، الطقس والطبيعة، نشاطان، ثم دعوة واضحة في النهاية.",
  },
  {
    id: "extra-b1-schreiben-praktikum-firma",
    level: "B1",
    register: "halbformell",
    titleAr: "طلب تدريب عملي في شركة",
    situationDe:
      "Sie möchten ein Praktikum bei einer Firma machen. Auf der Webseite der Firma haben Sie gelesen, dass Praktikanten willkommen sind. Schreiben Sie eine E-Mail an die Personalabteilung. Schreiben Sie etwas zu allen vier Punkten.",
    leitpunkte: [
      "Stellen Sie sich kurz vor.",
      "Erklären Sie, warum Sie das Praktikum in dieser Firma machen möchten.",
      "Sagen Sie, wann und wie lange Sie Zeit haben.",
      "Fragen Sie nach einem persönlichen Gespräch und den nächsten Schritten.",
    ],
    minWords: 100,
    minutes: 30,
    phrases: [
      P("Sehr geehrte Damen und Herren,", "بداية رسمية عند عدم معرفة الاسم."),
      P("ich interessiere mich für ein Praktikum in Ihrer Firma.", "أنا مهتم بتدريب عملي في شركتكم."),
      P("Zurzeit besuche ich einen Deutschkurs auf dem Niveau B1.", "حاليًا أتابع دورة ألمانية في مستوى B1."),
      P("Ich hätte im Juli vier Wochen Zeit.", "لدي أربعة أسابيع متاحة في يوليو."),
      P("Über eine Einladung zu einem Gespräch würde ich mich freuen.", "سيسعدني تلقي دعوة لمقابلة."),
      P("Mit freundlichen Grüßen", "ختام شبه رسمي."),
    ],
    modelAnswer:
      "Sehr geehrte Damen und Herren,\n\nich heiße Yassine El Amrani, bin 28 Jahre alt und besuche zurzeit einen Deutschkurs auf dem Niveau B1. Auf Ihrer Webseite habe ich gelesen, dass Sie Praktikanten aufnehmen.\n\nIch interessiere mich für ein Praktikum in Ihrer Firma, weil ich später im Büro arbeiten möchte und den Arbeitsalltag in Deutschland kennenlernen will. Ich arbeite gern im Team und lerne schnell neue Aufgaben.\n\nIm Juli hätte ich vier Wochen Zeit und könnte jeden Tag kommen. Könnte ich mich bei Ihnen persönlich vorstellen? Bitte sagen Sie mir, welche Unterlagen Sie von mir brauchen.\n\nÜber eine Antwort würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nYassine El Amrani",
    modelNoteAr: "ترتيب آمن: تعريف، سبب اختيار الشركة، الوقت المتاح، ثم طلب مقابلة وسؤال عن الوثائق.",
  },
  {
    id: "extra-b1-schreiben-reise-berlin",
    level: "B1",
    register: "freundlich",
    titleAr: "رحلة إلى برلين",
    situationDe:
      "Ihr Freund Jonas wohnt in Berlin und hat Sie für ein Wochenende eingeladen. Schreiben Sie eine E-Mail an Jonas. Schreiben Sie etwas zu allen vier Punkten.",
    leitpunkte: [
      "Bedanken Sie sich für die Einladung und sagen Sie, wann Sie ankommen.",
      "Fragen Sie, wie Sie vom Bahnhof zu seiner Wohnung kommen.",
      "Schlagen Sie zwei Dinge vor, die Sie in Berlin gern sehen oder machen möchten.",
      "Fragen Sie, ob Sie etwas mitbringen sollen.",
    ],
    minWords: 100,
    minutes: 30,
    phrases: [
      P("Lieber Jonas,", "بداية ودية لصديق."),
      P("vielen Dank für deine Einladung nach Berlin!", "شكرًا جزيلًا على دعوتك إلى برلين!"),
      P("Mein Zug kommt am Freitag um 18 Uhr an.", "يصل قطاري يوم الجمعة على الساعة السادسة مساءً."),
      P("Ich möchte gern das Brandenburger Tor sehen.", "أود رؤية بوابة براندنبورغ."),
      P("Soll ich etwas aus Marokko mitbringen?", "هل أحضر شيئًا من المغرب؟"),
      P("Bis bald und liebe Grüße", "إلى اللقاء قريبًا، مع التحيات."),
    ],
    modelAnswer:
      "Lieber Jonas,\n\nvielen Dank für deine Einladung nach Berlin! Ich freue mich sehr auf das Wochenende bei dir. Mein Zug kommt am Freitag um 18 Uhr am Hauptbahnhof an.\n\nKannst du mir bitte erklären, wie ich von dort zu deiner Wohnung komme? Welche U-Bahn muss ich nehmen, und wie lange dauert die Fahrt?\n\nIn Berlin möchte ich gern das Brandenburger Tor sehen und mit dir durch den Stadtteil Kreuzberg spazieren. Vielleicht können wir auch zusammen kochen.\n\nSoll ich etwas aus Marokko mitbringen, zum Beispiel Tee oder Süßigkeiten? Ich kann auch Gewürze mitbringen, wenn du möchtest. Schreib mir bald, damit ich alles vorbereiten kann.\n\nBis bald und liebe Grüße\nYassine",
    modelNoteAr: "كل نقطة محددة بوقت أو مكان أو اقتراح، وهذا يجعل الإجابة أقوى من كلام عام.",
  },
  {
    id: "extra-b1-schreiben-kurswechsel",
    level: "B1",
    register: "halbformell",
    titleAr: "طلب تغيير الدورة في مدرسة اللغة",
    situationDe:
      "Sie besuchen einen Deutschkurs am Vormittag, aber Sie haben jetzt eine neue Arbeit. Deshalb möchten Sie in einen Abendkurs wechseln. Schreiben Sie eine E-Mail an die Sprachschule. Schreiben Sie etwas zu allen vier Punkten.",
    leitpunkte: [
      "Erklären Sie, welchen Kurs Sie jetzt besuchen.",
      "Beschreiben Sie Ihr Problem mit der neuen Arbeit.",
      "Bitten Sie um einen Platz in einem Abendkurs auf demselben Niveau.",
      "Fragen Sie nach dem genauen Termin, dem Raum und möglichen Kosten.",
    ],
    minWords: 100,
    minutes: 30,
    phrases: [
      P("Sehr geehrte Damen und Herren,", "بداية رسمية للمدرسة."),
      P("ich besuche zurzeit Ihren Deutschkurs am Vormittag.", "أتابع حاليًا دورتكم للألمانية في الصباح."),
      P("Seit letzter Woche habe ich eine neue Arbeit.", "منذ الأسبوع الماضي لدي عمل جديد."),
      P("Könnte ich in einen Abendkurs wechseln?", "هل يمكنني الانتقال إلى دورة مسائية؟"),
      P("Bitte teilen Sie mir mit, ob ein Platz frei ist.", "من فضلكم أخبروني إن كان هناك مكان متاح."),
      P("Mit freundlichen Grüßen", "ختام شبه رسمي."),
    ],
    modelAnswer:
      "Sehr geehrte Damen und Herren,\n\nich heiße Sara Benali und besuche zurzeit Ihren Deutschkurs B1 am Vormittag, montags bis donnerstags von 9 bis 12 Uhr. Der Kurs gefällt mir sehr gut.\n\nSeit letzter Woche habe ich aber eine neue Arbeit und muss jeden Vormittag arbeiten. Deshalb kann ich leider nicht mehr in meinen Kurs kommen.\n\nKönnte ich in einen Abendkurs auf demselben Niveau wechseln? Ich hätte ab 18 Uhr Zeit. Bitte teilen Sie mir mit, ob ein Platz frei ist, wann der Kurs beginnt und in welchem Raum er stattfindet. Muss ich für den Wechsel etwas bezahlen?\n\nVielen Dank für Ihre Hilfe.\n\nMit freundlichen Grüßen\nSara Benali",
    modelNoteAr: "اذكر الدورة الحالية، سبب المشكلة، طلب التغيير، ثم أسئلة عملية عن الوقت والقاعة والتكلفة.",
  },
  {
    id: "extra-b1-schreiben-nachbarin-mueller",
    level: "B1",
    register: "freundlich",
    titleAr: "رسالة إلى الجارة السيدة مولر",
    situationDe:
      "Ihre Nachbarin, Frau Müller, hat Ihnen letzte Woche geholfen, als Sie krank waren. Sie möchten sich bedanken und sie zu einem Kaffee einladen. Schreiben Sie eine E-Mail an Frau Müller. Schreiben Sie etwas zu allen vier Punkten.",
    leitpunkte: [
      "Bedanken Sie sich für ihre Hilfe und sagen Sie, wie es Ihnen jetzt geht.",
      "Erzählen Sie kurz, was sie für Sie getan hat.",
      "Laden Sie Frau Müller zu einem Kaffee oder Tee ein und schlagen Sie einen Termin vor.",
      "Bieten Sie ihr Ihre Hilfe an, wenn sie einmal etwas braucht.",
    ],
    minWords: 100,
    minutes: 30,
    phrases: [
      P("Liebe Frau Müller,", "بداية ودية ومهذبة لجارة أكبر سنًا."),
      P("vielen Dank für Ihre Hilfe letzte Woche.", "شكرًا جزيلًا على مساعدتكم الأسبوع الماضي."),
      P("Mir geht es jetzt wieder viel besser.", "أصبحت حالتي أفضل بكثير الآن."),
      P("Darf ich Sie am Samstag um 16 Uhr zu einem Kaffee einladen?", "هل أستطيع دعوتكم يوم السبت على الساعة الرابعة لقهوة؟"),
      P("Wenn Sie einmal Hilfe brauchen, sagen Sie mir bitte Bescheid.", "إذا احتجتم مساعدة يومًا، أخبروني من فضلكم."),
      P("Herzliche Grüße", "تحيات قلبية."),
    ],
    modelAnswer:
      "Liebe Frau Müller,\n\nvielen Dank für Ihre Hilfe letzte Woche. Ich war krank und konnte nicht einkaufen gehen. Sie haben mir Suppe gebracht und meine Medikamente aus der Apotheke geholt. Das war sehr freundlich von Ihnen.\n\nMir geht es jetzt wieder viel besser, und ich kann schon wieder arbeiten.\n\nDarf ich Sie am Samstag um 16 Uhr zu einem Kaffee bei mir einladen? Ich backe einen kleinen Kuchen, und wir können in Ruhe sprechen. Wenn der Termin nicht passt, sagen Sie mir bitte einen anderen Tag.\n\nWenn Sie einmal Hilfe brauchen, zum Beispiel beim Einkaufen, helfe ich Ihnen sehr gern.\n\nHerzliche Grüße\nYassine El Amrani",
    modelNoteAr: "الشكر يكون أقوى عندما تذكر المساعدة بتفاصيل محددة، ثم دعوة بوقت محدد وعرض مساعدة بالمقابل.",
  },
];
