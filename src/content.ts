// بنك تمارين أصلي مكتوب لهذه المنصة بصيغة مهام telc (ليس نسخًا من امتحانات telc)
import { BATCH_B2 } from "./batch-b2";
import { BATCH2_B2 } from "./batch-b2-2";
import { BATCH3_WRITING, BATCH3_SPEAKING } from "./batch-b2-3";
import { BATCH4_B2 } from "./batch-b2-4";
import { BATCH5_B2, BATCH5_WRITING, BATCH5_SPEAKING } from "./batch-b2-5";
import { BATCH1_B1 } from "./batch-b1-1";
import { BATCH2_B1_WRITING, BATCH2_B1_SPEAKING, BATCH2_B1_TEIL3 } from "./batch-b1-2";
import { BATCH3_B1 } from "./batch-b1-3";
import { BATCH4_B1, BATCH4_B1_WRITING, BATCH4_B1_SPEAKING } from "./batch-b1-4";
import { BATCH5_B1 } from "./batch-b1-5";
import { EXTRA_SPEAKING_B1, EXTRA_SPEAKING_B2 } from "./sprechen-extra";
import { EXTRA_WRITING_B1 } from "./schreiben-extra";
import { EXTRA_SPEAKING_B1_2, EXTRA_SPEAKING_B2_2, EXTRA_WRITING_B1_2, EXTRA_WRITING_B2 } from "./schreiben-sprechen-extra-2";
import { EXTRA_LESEN_B2_A } from "./extra-lesen-b2-a";
import { EXTRA_LESEN_SPRACH_B2_B } from "./extra-lesen-sprach-b2-b";
import { EXTRA_B1_C } from "./extra-b1-c";
import { EXTRA_HOEREN_D } from "./extra-hoeren-d";
import { EXTRA_LESEN_SPRACH_E } from "./extra-lesen-sprach-e";
import { EXTRA_FRIEND_F, EXTRA_FRIEND_F_SPEAKING, EXTRA_FRIEND_F_WRITING } from "./extra-friend-f";
import { EXTRA_FRIEND_G1 } from "./extra-friend-g1";
import { EXTRA_FRIEND_G2 } from "./extra-friend-g2";
import { EXTRA_FRIEND_G3 } from "./extra-friend-g3";
import { EXTRA_FRIEND_G4 } from "./extra-friend-g4";
import { EXTRA_FRIEND_G5_SPEAKING, EXTRA_FRIEND_G5_WRITING } from "./extra-friend-g5";
import { EXTRA_FRIEND_G6 } from "./extra-friend-g6";
import { EXTRA_FRIEND_H1_WRITING } from "./extra-friend-h1";
import { EXTRA_FRIEND_H2_SPEAKING } from "./extra-friend-h2";
import { EXTRA_FRIEND_H3 } from "./extra-friend-h3";
import { EXTRA_FRIEND_I1, EXTRA_FRIEND_I1_SPEAKING, EXTRA_FRIEND_I1_WRITING } from "./extra-friend-i1";
export { MEMO_PACKS_B1, type MemoPack } from "./batch-b1-4";
export type Level = "B1" | "B2";
export type Section = "Lesen" | "Sprachbausteine" | "Hören" | "Schreiben" | "Sprechen";

export interface Question {
  prompt: string;
  options: string[];
  answer: number;
  explainAr: string;
}

export interface Exercise {
  id: string;
  level: Level;
  section: Section;
  teil: number;
  titleAr: string;
  instructionAr: string;
  instructionDe: string;
  minutes: number;
  points: number; // نقاط هذا الجزء في telc
  passage?: { heading?: string; text: string }[];
  audio?: string[]; // أسطر تُنطق بصوت ألماني
  audioNoteAr?: string;
  questions: Question[];
}

export interface WritingTask {
  id: string;
  level: Level;
  titleAr: string;
  situationDe: string;
  leitpunkte: string[];
  minWords: number;
  minutes: number;
  phrases: { de: string; ar: string }[];
  kind?: "Anfrage" | "Beschwerde";
  register?: "freundlich" | "halbformell";
  pair?: string;
  phraseGroups?: { groupAr: string; groupDe: string; phrases: { de: string; ar: string }[] }[];
  modelAnswer?: string;
  modelNoteAr?: string;
}

export interface SpeakingCard {
  id: string;
  level: Level;
  teil: number;
  titleDe: string;
  titleAr: string;
  taskDe: string;
  taskAr: string;
  points: number;
  prepMinutes: number;
  speakMinutes: number;
  redemittel: { de: string; ar: string }[];
  helpPoints?: string[];
  modelAnswer?: string;
  modelNoteAr?: string;
}

export const EXAM = {
  total: 300,
  written: 225,
  oral: 75,
  writtenPass: 135,
  oralPass: 45,
  sections: [
    { name: "Lesen" as Section, ar: "القراءة", points: 75, teile: 3, items: 20, timeAr: "90 دقيقة مع Sprachbausteine" },
    { name: "Sprachbausteine" as Section, ar: "القواعد والمفردات", points: 30, teile: 2, items: 20, timeAr: "ضمن نفس 90 دقيقة" },
    { name: "Hören" as Section, ar: "الاستماع", points: 75, teile: 3, items: 20, timeAr: "حوالي 30 دقيقة (B1) / 20 (B2)" },
    { name: "Schreiben" as Section, ar: "الكتابة", points: 45, teile: 1, items: 1, timeAr: "30 دقيقة — إيميل واحد" },
    { name: "Sprechen" as Section, ar: "المحادثة", points: 75, teile: 3, items: 3, timeAr: "20 دقيقة تحضير + حوالي 15 دقيقة مع شريك" },
  ],
};

const RF = ["richtig", "falsch"];

export const EXERCISES: Exercise[] = [
  // ============ B1 LESEN ============
  {
    id: "b1-lesen-1", level: "B1", section: "Lesen", teil: 1,
    titleAr: "مطابقة العناوين مع النصوص",
    instructionAr: "اقرأ النصوص الخمسة واختر العنوان المناسب لكل نص من العناوين العشرة. خمسة عناوين لا تُستعمل.",
    instructionDe: "Lesen Sie die fünf Texte und wählen Sie die passende Überschrift (a–j). Fünf Überschriften bleiben übrig.",
    minutes: 15, points: 25,
    passage: [
      { heading: "Überschriften", text: "a) Neue Fahrradwege in der Innenstadt\nb) Kostenloser Deutschkurs für Eltern\nc) Wetter: Regen am Wochenende\nd) Bibliothek öffnet auch sonntags\ne) Fußballverein sucht junge Spieler\nf) Gesund essen im Büro\ng) Zugverbindungen werden teurer\nh) Kindergarten bekommt neuen Garten\ni) Handyverbot an Schulen diskutiert\nj) Wochenmarkt zieht auf den Rathausplatz" },
      { heading: "Text 1", text: "Die Stadtbibliothek hat ab sofort auch am Sonntag geöffnet, von 10 bis 16 Uhr. Viele Besucher hatten sich das gewünscht, weil sie unter der Woche keine Zeit zum Lesen haben. Am Sonntag kann man Bücher ausleihen, Zeitungen lesen oder in Ruhe lernen." },
      { heading: "Text 2", text: "In der Innenstadt gibt es jetzt breite Wege nur für Fahrräder. Die Stadt möchte, dass mehr Menschen mit dem Rad zur Arbeit fahren und weniger mit dem Auto. Viele Radfahrer finden die neuen Wege sicherer als früher." },
      { heading: "Text 3", text: "Die Volkshochschule bietet einen Deutschkurs speziell für Eltern an. Der Kurs findet vormittags statt, während die Kinder in der Schule sind, und kostet nichts. Anmeldungen sind ab Montag im Büro der Schule möglich." },
      { heading: "Text 4", text: "Der Wochenmarkt findet ab nächster Woche nicht mehr am Bahnhof statt, sondern auf dem Rathausplatz. Dort ist mehr Platz für die Stände. Die Verkäufer hoffen auf mehr Kunden, weil viele Menschen dort einkaufen." },
      { heading: "Text 5", text: "Der Sportverein FC Nord sucht Kinder und Jugendliche zwischen 8 und 14 Jahren für seine Fußballmannschaften. Das Training ist zweimal pro Woche. Wer Interesse hat, kann am Samstag um 10 Uhr zum Probetraining kommen." },
    ],
    questions: [
      { prompt: "Text 1", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 3, explainAr: "النص عن المكتبة التي تفتح يوم الأحد، إذن العنوان d." },
      { prompt: "Text 2", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 0, explainAr: "النص عن طرق جديدة للدراجات في وسط المدينة، إذن a." },
      { prompt: "Text 3", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 1, explainAr: "دورة ألمانية مجانية للوالدين، إذن b." },
      { prompt: "Text 4", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 9, explainAr: "السوق الأسبوعي ينتقل إلى ساحة البلدية، إذن j." },
      { prompt: "Text 5", options: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"], answer: 4, explainAr: "نادي كرة قدم يبحث عن لاعبين صغار، إذن e." },
    ],
  },
  {
    id: "b1-lesen-2", level: "B1", section: "Lesen", teil: 2,
    titleAr: "فهم نص طويل بالتفصيل",
    instructionAr: "اقرأ المقال ثم اختر الإجابة الصحيحة a أو b أو c لكل سؤال.",
    instructionDe: "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
    minutes: 20, points: 25,
    passage: [
      { heading: "Arbeiten von zu Hause — Fluch oder Segen?", text: "Immer mehr Menschen in Deutschland arbeiten einige Tage pro Woche von zu Hause. Das sogenannte Homeoffice ist seit der Corona-Zeit normal geworden. Viele Arbeitnehmer finden das praktisch: Sie sparen Zeit, weil sie nicht zur Arbeit fahren müssen, und können ihre Familie besser organisieren.\n\nAber es gibt auch Probleme. Manche Menschen fühlen sich zu Hause allein und vermissen ihre Kollegen. Andere arbeiten zu viel, weil sie keine feste Arbeitszeit haben und auch am Abend noch E-Mails beantworten. Experten raten deshalb: Man sollte einen festen Arbeitsplatz zu Hause haben und nach der Arbeit den Computer wirklich ausschalten.\n\nEine Umfrage zeigt: Die meisten Arbeitnehmer möchten zwei oder drei Tage pro Woche zu Hause arbeiten und die anderen Tage im Büro sein. So haben sie beides: Ruhe zum Arbeiten und Kontakt zu den Kollegen. Viele Firmen bieten dieses Modell heute an, weil sie gute Mitarbeiter behalten möchten." },
    ],
    questions: [
      { prompt: "Warum finden viele Menschen Homeoffice praktisch?", options: ["Sie verdienen mehr Geld.", "Sie sparen den Weg zur Arbeit.", "Sie müssen weniger arbeiten."], answer: 1, explainAr: "النص: يوفّرون الوقت لأنهم لا يسافرون إلى العمل." },
      { prompt: "Welches Problem nennt der Text?", options: ["Die Computer sind zu langsam.", "Manche fühlen sich allein.", "Die Büros sind zu klein."], answer: 1, explainAr: "بعضهم يشعر بالوحدة ويفتقد الزملاء." },
      { prompt: "Was raten Experten?", options: ["Man soll auch am Abend arbeiten.", "Man soll einen festen Arbeitsplatz haben.", "Man soll nur zu Hause arbeiten."], answer: 1, explainAr: "ينصح الخبراء بمكان عمل ثابت في البيت وإطفاء الحاسوب بعد العمل." },
      { prompt: "Was möchten die meisten Arbeitnehmer laut Umfrage?", options: ["Nur im Büro arbeiten.", "Nur zu Hause arbeiten.", "Beides: zu Hause und im Büro."], answer: 2, explainAr: "يومان أو ثلاثة في البيت وبقية الأيام في المكتب." },
      { prompt: "Warum bieten viele Firmen dieses Modell an?", options: ["Sie wollen gute Mitarbeiter behalten.", "Sie haben keine Büros mehr.", "Die Regierung verlangt es."], answer: 0, explainAr: "لأنهم يريدون الاحتفاظ بالموظفين الجيدين." },
    ],
  },
  {
    id: "b1-lesen-3", level: "B1", section: "Lesen", teil: 3,
    titleAr: "مطابقة المواقف مع الإعلانات",
    instructionAr: "لكل موقف اختر الإعلان المناسب (a–l). إذا لم يناسب أي إعلان، اختر x.",
    instructionDe: "Wählen Sie für jede Situation die passende Anzeige (a–l). Wenn keine Anzeige passt, wählen Sie x.",
    minutes: 20, points: 25,
    passage: [
      { heading: "Anzeigen", text: "a) Sprachschule Lingua: Deutsch-Intensivkurse am Abend, 18–21 Uhr, alle Niveaus. Anmeldung online.\nb) Fahrrad-Werkstatt Rad & Tat: Reparaturen in 24 Stunden, faire Preise, auch am Samstag geöffnet.\nc) Schöne 2-Zimmer-Wohnung zu vermieten, 55 m², Balkon, Nähe Zentrum, 650 € warm.\nd) Tagesmutter mit Erfahrung betreut Kinder von 1 bis 3 Jahren, kleine Gruppe, großer Garten.\ne) Kochkurs: Italienische Küche für Anfänger, jeden Freitagabend, inklusive Essen.\nf) Umzugsfirma Schnell & Sicher: Wir transportieren Ihre Möbel günstig in der ganzen Stadt.\ng) Nachhilfe in Mathematik für Schüler der Klassen 5–10, auch online möglich.\nh) Yoga für Anfänger: Neuer Kurs ab Montag, erste Stunde kostenlos zum Ausprobieren.\ni) Friseursalon Bella: Haarschnitt für Damen und Herren, Termine auch ohne Anmeldung.\nj) Autovermietung CityCar: Kleine Autos fürs Wochenende ab 29 € pro Tag.\nk) Computer-Hilfe: Wir reparieren Ihren PC und helfen bei Problemen mit dem Internet.\nl) Garten-Service Grün: Wir schneiden Hecken und Bäume und pflegen Ihren Garten." },
    ],
    questions: [
      { prompt: "1. Sie möchten abends Deutsch lernen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 0, explainAr: "مدرسة اللغة تقدّم دورات مسائية." },
      { prompt: "2. Ihr Fahrrad ist kaputt und muss schnell repariert werden.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 1, explainAr: "ورشة الدراجات تصلح في 24 ساعة." },
      { prompt: "3. Sie suchen eine kleine Wohnung mit Balkon.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 2, explainAr: "شقة غرفتين مع شرفة." },
      { prompt: "4. Sie ziehen um und brauchen Hilfe mit den Möbeln.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 5, explainAr: "شركة نقل الأثاث f." },
      { prompt: "5. Ihr Sohn hat Probleme in Mathematik.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 6, explainAr: "دروس دعم في الرياضيات g." },
      { prompt: "6. Sie möchten Yoga lernen und sind Anfänger.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 7, explainAr: "يوغا للمبتدئين h." },
      { prompt: "7. Sie brauchen am Wochenende ein Auto für einen Ausflug.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 9, explainAr: "كراء سيارات لعطلة نهاية الأسبوع j." },
      { prompt: "8. Ihr Computer funktioniert nicht mehr.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 10, explainAr: "مساعدة الحاسوب k." },
      { prompt: "9. Sie möchten italienisch kochen lernen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 4, explainAr: "دورة الطبخ الإيطالي e." },
      { prompt: "10. Sie suchen eine Stelle als Arzt in einem Krankenhaus.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 12, explainAr: "لا يوجد إعلان عن وظيفة طبيب، إذن x." },
    ],
  },
  // ============ B1 SPRACHBAUSTEINE ============
  {
    id: "b1-sprach-1", level: "B1", section: "Sprachbausteine", teil: 1,
    titleAr: "فراغات القواعد في إيميل",
    instructionAr: "اختر الكلمة الصحيحة قواعديًا لكل فراغ (a أو b أو c).",
    instructionDe: "Wählen Sie für jede Lücke das richtige Wort a, b oder c.",
    minutes: 15, points: 15,
    passage: [
      { heading: "E-Mail", text: "Liebe Sara,\nich schreibe dir, (1) ___ ich eine Frage habe. Letzte Woche (2) ___ ich in Berlin. Die Stadt hat mir sehr gut (3) ___. Ich möchte dich gern (4) ___ Wochenende besuchen. Hast du Zeit, (5) ___ mir die Stadt zu zeigen? Wir können zusammen in ein Museum (6) ___. Ich interessiere mich (7) ___ Kunst. Der Eintritt ist nicht teuer, (8) ___? Sag mir bitte, (9) ___ du am Samstag Zeit hast. Ich freue mich (10) ___ deine Antwort.\nViele Grüße\nKarim" },
    ],
    questions: [
      { prompt: "(1)", options: ["weil", "denn", "obwohl"], answer: 0, explainAr: "weil + فعل في آخر الجملة الفرعية." },
      { prompt: "(2)", options: ["bin", "war", "habe"], answer: 1, explainAr: "الماضي من sein هو war." },
      { prompt: "(3)", options: ["gefällt", "gefallt", "gefallen"], answer: 2, explainAr: "hat ... gefallen: اسم المفعول من gefallen." },
      { prompt: "(4)", options: ["im", "am", "ans"], answer: 1, explainAr: "am Wochenende تعبير ثابت." },
      { prompt: "(5)", options: ["um", "damit", "zu"], answer: 0, explainAr: "um ... zu + مصدر لبيان الهدف." },
      { prompt: "(6)", options: ["geht", "gegangen", "gehen"], answer: 2, explainAr: "بعد können يأتي المصدر gehen." },
      { prompt: "(7)", options: ["an", "für", "über"], answer: 1, explainAr: "sich interessieren für + Akkusativ." },
      { prompt: "(8)", options: ["aber", "denn", "oder"], answer: 2, explainAr: "سؤال تأكيدي في آخر الجملة: oder?" },
      { prompt: "(9)", options: ["ob", "dass", "denn"], answer: 0, explainAr: "سؤال غير مباشر بنعم/لا يبدأ بـ ob." },
      { prompt: "(10)", options: ["über", "an", "auf"], answer: 2, explainAr: "sich freuen auf = يتطلّع إلى شيء مستقبلي." },
    ],
  },
  {
    id: "b1-sprach-2", level: "B1", section: "Sprachbausteine", teil: 2,
    titleAr: "فراغات المفردات من بنك الكلمات",
    instructionAr: "اختر الكلمة المناسبة لكل فراغ من بنك الكلمات. كل كلمة تُستعمل مرة واحدة فقط، وخمس كلمات زائدة.",
    instructionDe: "Wählen Sie für jede Lücke das passende Wort. Jedes Wort passt nur einmal.",
    minutes: 15, points: 15,
    passage: [
      { heading: "Wörter", text: "Gesundheit · regelmäßig · Bewegung · müde · Arzt · Wasser · Obst · Schlaf · Stress · Körper · wichtig · jeden · Woche · fit · krank" },
      { heading: "Text: Gesund leben", text: "Sport ist gut für die (1) ___. Wer sich (2) ___ bewegt, bleibt (3) ___. Ärzte sagen: (4) ___ Tag 30 Minuten (5) ___ ist genug. Man sollte auch viel (6) ___ trinken und (7) ___ essen. (8) ___ ist auch wichtig für den Körper. Wer zu wenig schläft, ist am Morgen (9) ___. So bleibt man gesund und wird seltener (10) ___." },
    ],
    questions: [
      { prompt: "(1)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 0, explainAr: "gut für die Gesundheit = مفيد للصحة." },
      { prompt: "(2)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 1, explainAr: "sich regelmäßig bewegen = يتحرك بانتظام." },
      { prompt: "(3)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 13, explainAr: "fit bleiben = يبقى في لياقة." },
      { prompt: "(4)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 11, explainAr: "jeden Tag = كل يوم (Akkusativ)." },
      { prompt: "(5)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 2, explainAr: "30 Minuten Bewegung = 30 دقيقة حركة." },
      { prompt: "(6)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 5, explainAr: "viel Wasser trinken." },
      { prompt: "(7)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 6, explainAr: "Obst essen = أكل الفواكه." },
      { prompt: "(8)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 7, explainAr: "Schlaf ist wichtig = النوم مهم." },
      { prompt: "(9)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 3, explainAr: "nicht müde = ليس متعبًا." },
      { prompt: "(10)", options: ["Gesundheit","regelmäßig","Bewegung","müde","Arzt","Wasser","Obst","Schlaf","Stress","Körper","wichtig","jeden","Woche","fit","krank"], answer: 14, explainAr: "seltener krank werden = يمرض نادرًا." },
    ],
  },
  // ============ B1 HÖREN ============
  {
    id: "b1-hoeren-1", level: "B1", section: "Hören", teil: 1,
    titleAr: "إعلانات قصيرة — صحيح أم خطأ؟",
    instructionAr: "استمع إلى الإعلانات الخمسة. في الامتحان الحقيقي تسمعها مرة واحدة. هل الجملة صحيحة أم خاطئة؟",
    instructionDe: "Sie hören fünf kurze Texte. Sind die Aussagen richtig oder falsch?",
    minutes: 10, points: 25,
    audioNoteAr: "في الامتحان: يُسمع كل نص مرة واحدة. هنا يمكنك الإعادة للتدريب.",
    audio: [
      "Achtung, eine Durchsage: Der Zug nach München hat heute zwanzig Minuten Verspätung. Er fährt von Gleis fünf ab. Wir bitten um Ihr Verständnis.",
      "Und nun das Wetter: Morgen scheint den ganzen Tag die Sonne. Die Temperaturen steigen auf fünfundzwanzig Grad. Ein perfekter Tag für einen Ausflug!",
      "Liebe Kunden, unser Angebot der Woche: Frische Äpfel aus der Region, ein Kilo für nur einen Euro neunundneunzig. Greifen Sie zu, nur solange der Vorrat reicht!",
      "Guten Tag, hier ist die Praxis von Doktor Sommer. Am Freitag bleibt unsere Praxis geschlossen. In dringenden Fällen rufen Sie bitte die Notfallnummer an.",
      "Liebe Eltern, am Donnerstag findet um neunzehn Uhr unser Elternabend in der Aula statt. Wir freuen uns auf Ihr Kommen.",
    ],
    questions: [
      { prompt: "1. Der Zug nach München fährt pünktlich ab.", options: RF, answer: 1, explainAr: "القطار متأخر 20 دقيقة." },
      { prompt: "2. Morgen wird das Wetter sonnig und warm.", options: RF, answer: 0, explainAr: "شمس طوال اليوم و25 درجة." },
      { prompt: "3. Ein Kilo Äpfel kostet fast zwei Euro.", options: RF, answer: 0, explainAr: "1,99 يورو أي تقريبًا يوروهان." },
      { prompt: "4. Die Arztpraxis ist am Freitag geöffnet.", options: RF, answer: 1, explainAr: "العيادة مغلقة يوم الجمعة." },
      { prompt: "5. Der Elternabend ist am Donnerstagabend.", options: RF, answer: 0, explainAr: "الخميس على الساعة 19:00." },
    ],
  },
  {
    id: "b1-hoeren-2", level: "B1", section: "Hören", teil: 2,
    titleAr: "مقابلة — فهم التفاصيل",
    instructionAr: "استمع إلى المقابلة مع ياسمين. في امتحان B1 تسمع هذا الجزء مرتين. صحيح أم خطأ؟",
    instructionDe: "Sie hören ein Interview. Sind die Aussagen richtig oder falsch?",
    minutes: 10, points: 25,
    audioNoteAr: "في امتحان B1: يُسمع هذا الجزء مرتين.",
    audio: [
      "Moderator: Heute spreche ich mit Yasmin. Sie arbeitet als Krankenschwester in einem Krankenhaus in Köln. Yasmin, seit wann arbeiten Sie dort?",
      "Yasmin: Seit drei Jahren. Vorher habe ich in Marokko gelebt und dort meine Ausbildung gemacht. Dann bin ich nach Deutschland gekommen und habe zuerst einen Deutschkurs besucht.",
      "Moderator: War die Sprache am Anfang ein Problem?",
      "Yasmin: Ja, am Anfang war es schwer, besonders die Fachwörter im Krankenhaus. Aber meine Kollegen haben mir viel geholfen. Heute spreche ich gut Deutsch und mache sogar eine Weiterbildung.",
      "Moderator: Was gefällt Ihnen an Ihrem Beruf am besten?",
      "Yasmin: Ich helfe gern Menschen. Wenn ein Patient gesund nach Hause geht, bin ich glücklich. Die Arbeit ist manchmal stressig, besonders nachts, aber sie ist sehr sinnvoll.",
      "Moderator: Haben Sie einen Tipp für Menschen, die neu in Deutschland sind?",
      "Yasmin: Ja: Habt keine Angst vor Fehlern! Sprecht jeden Tag Deutsch, auch wenn es nicht perfekt ist. So lernt man am schnellsten.",
    ],
    questions: [
      { prompt: "1. Yasmin arbeitet seit drei Jahren in Köln.", options: RF, answer: 0, explainAr: "قالت: Seit drei Jahren." },
      { prompt: "2. Sie hat ihre Ausbildung in Deutschland gemacht.", options: RF, answer: 1, explainAr: "تكوينها كان في المغرب." },
      { prompt: "3. Am Anfang waren die Fachwörter ein Problem für sie.", options: RF, answer: 0, explainAr: "الكلمات المتخصصة كانت صعبة في البداية." },
      { prompt: "4. Ihre Kollegen haben ihr nicht geholfen.", options: RF, answer: 1, explainAr: "زملاؤها ساعدوها كثيرًا." },
      { prompt: "5. Sie findet ihre Arbeit sinnvoll, aber manchmal stressig.", options: RF, answer: 0, explainAr: "عمل ذو معنى لكنه مرهق أحيانًا خاصة ليلًا." },
      { prompt: "6. Ihr Tipp ist: Man soll nur sprechen, wenn man perfekt Deutsch kann.", options: RF, answer: 1, explainAr: "نصيحتها عكس ذلك: تكلّم كل يوم دون خوف من الأخطاء." },
    ],
  },
  {
    id: "b1-hoeren-3", level: "B1", section: "Hören", teil: 3,
    titleAr: "حوارات قصيرة يومية",
    instructionAr: "استمع إلى الحوارات القصيرة. صحيح أم خطأ؟ في الامتحان تُسمع مرة واحدة.",
    instructionDe: "Sie hören fünf kurze Gespräche. Sind die Aussagen richtig oder falsch?",
    minutes: 10, points: 25,
    audioNoteAr: "في الامتحان: يُسمع كل حوار مرة واحدة.",
    audio: [
      "Frau: Entschuldigung, wo ist die Post? Mann: Gehen Sie geradeaus und dann links. Die Post ist neben der Bank.",
      "Mann: Guten Tag, ich hätte gern ein Kilo Tomaten. Frau: Gern. Das macht drei Euro fünfzig. Brauchen Sie noch etwas?",
      "Frau: Hallo Tom, kommst du am Samstag zu meiner Party? Mann: Tut mir leid, am Samstag muss ich arbeiten. Aber am Sonntag habe ich frei.",
      "Mann: Entschuldigung, fährt dieser Bus zum Bahnhof? Frau: Nein, Sie müssen die Linie sieben nehmen. Die Haltestelle ist dort drüben.",
      "Frau: Herr Doktor, ich habe seit drei Tagen Kopfschmerzen. Mann: Haben Sie auch Fieber? Frau: Nein, Fieber habe ich nicht.",
    ],
    questions: [
      { prompt: "1. Die Post ist neben der Bank.", options: RF, answer: 0, explainAr: "بجانب البنك فعلًا." },
      { prompt: "2. Die Tomaten kosten 2,50 Euro.", options: RF, answer: 1, explainAr: "الثمن 3,50 يورو." },
      { prompt: "3. Tom kann am Samstag zur Party kommen.", options: RF, answer: 1, explainAr: "يوم السبت يعمل، لا يستطيع." },
      { prompt: "4. Der Bus zum Bahnhof ist die Linie sieben.", options: RF, answer: 0, explainAr: "الخط 7 هو الصحيح." },
      { prompt: "5. Die Frau hat Fieber.", options: RF, answer: 1, explainAr: "عندها صداع دون حمّى." },
    ],
  },
];

EXERCISES.push(
  // ============ B2 LESEN ============
  {
    id: "b2-lesen-1", level: "B2", section: "Lesen", teil: 1,
    titleAr: "مطابقة العناوين — نصوص صحفية",
    instructionAr: "خمسة نصوص من جرائد ومجلات، عشرة عناوين. اختر العنوان المناسب لكل نص.",
    instructionDe: "Wählen Sie für jeden Text die passende Überschrift (a–j). Fünf Überschriften bleiben übrig.",
    minutes: 15, points: 25,
    passage: [
      { heading: "Überschriften", text: "a) Künstliche Intelligenz verändert die Arbeitswelt\nb) Immer mehr Menschen verzichten auf Fleisch\nc) Stadt plant autofreie Zone im Zentrum\nd) Schlaf: Warum sieben Stunden nicht für alle reichen\ne) Ehrenamtliche helfen Flüchtlingen beim Deutschlernen\nf) Preise für Wohnungen steigen weiter\ng) Sport im Alter hält Körper und Geist fit\nh) Neue Studie: Kinder lesen weniger Bücher\ni) Fahrrad statt Auto: Pendler steigen um\nj) Musikunterricht fördert die Konzentration" },
      { heading: "Text 1", text: "Ob in Büros, Krankenhäusern oder Fabriken: Programme, die Texte schreiben, Daten analysieren und sogar Bilder erzeugen, übernehmen zunehmend Aufgaben, die früher Menschen erledigt haben. Experten sind sich uneinig, ob dadurch mehr Arbeitsplätze entstehen oder verschwinden. Sicher ist nur: Viele Berufe werden sich in den nächsten Jahren stark verändern, und Weiterbildung wird wichtiger denn je." },
      { heading: "Text 2", text: "Früher gehörte ein Stück Fleisch zu fast jedem Mittagessen. Heute entscheidet sich fast jeder zehnte Deutsche bewusst dagegen, und auch viele andere essen deutlich weniger davon als noch vor zehn Jahren. Gründe sind vor allem die Gesundheit, der Tierschutz und das Klima. Restaurants reagieren und bieten immer mehr vegetarische Gerichte an." },
      { heading: "Text 3", text: "Wer regelmäßig trainiert, bleibt auch mit siebzig noch beweglich und senkt das Risiko für Herzkrankheiten deutlich. Das zeigt eine Langzeitstudie mit über tausend Teilnehmern. Entscheidend ist nicht die Sportart, sondern die Regelmäßigkeit: Schon drei Spaziergänge pro Woche verbessern nachweislich auch das Gedächtnis." },
      { heading: "Text 4", text: "In Großstädten wird Wohnen immer teurer. Allein im vergangenen Jahr stiegen die Mieten in München, Hamburg und Berlin um durchschnittlich fünf Prozent. Besonders Familien mit geringem Einkommen finden kaum noch bezahlbare Wohnungen und ziehen immer weiter an den Stadtrand, wo die Wege zur Arbeit länger werden." },
      { heading: "Text 5", text: "Zweimal pro Woche treffen sich im Gemeindehaus Freiwillige mit Geflüchteten, um gemeinsam Deutsch zu üben, Formulare auszufüllen oder einfach Kaffee zu trinken. Was als kleine Initiative begann, ist inzwischen ein fester Treffpunkt geworden, an dem Freundschaften entstehen und Neuankömmlinge schneller Anschluss finden." },
    ],
    questions: [
      { prompt: "Text 1", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 0, explainAr: "النص عن الذكاء الاصطناعي وتغيّر عالم الشغل." },
      { prompt: "Text 2", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 1, explainAr: "تزايد التخلي عن اللحم." },
      { prompt: "Text 3", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 6, explainAr: "الرياضة في الكبر تحافظ على الجسم والعقل." },
      { prompt: "Text 4", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 5, explainAr: "ارتفاع أسعار السكن والكراء." },
      { prompt: "Text 5", options: ["a","b","c","d","e","f","g","h","i","j"], answer: 4, explainAr: "متطوعون يساعدون اللاجئين في تعلّم الألمانية." },
    ],
  },
  {
    id: "b2-lesen-2", level: "B2", section: "Lesen", teil: 2,
    titleAr: "فهم نص علمي مبسّط بالتفصيل",
    instructionAr: "اقرأ المقال واختر الإجابة الصحيحة لكل سؤال.",
    instructionDe: "Lesen Sie den Text und wählen Sie die richtige Lösung a, b oder c.",
    minutes: 20, points: 25,
    passage: [
      { heading: "Warum wir vergessen — und warum das gut ist", text: "Wer hat nicht schon einmal den Namen eines Kollegen vergessen oder den Schlüssel verlegt? Vergesslichkeit gilt als Schwäche, doch Forscher sehen das inzwischen anders: Unser Gehirn speichert bewusst nicht alles, sondern filtert. Würden wir uns jede Kleinigkeit merken, wären wir von Informationen überflutet und könnten Wichtiges nicht mehr von Unwichtigem unterscheiden.\n\nEntscheidend ist, wie wir Informationen aufnehmen. Was wir mit Gefühlen verbinden oder mehrmals wiederholen, bleibt eher im Gedächtnis. Auch Schlaf spielt eine zentrale Rolle: Nachts ordnet das Gehirn die Erlebnisse des Tages und überträgt einen Teil davon ins Langzeitgedächtnis. Wer zu wenig schläft, lernt deshalb nachweislich schlechter.\n\nMit dem Alter verändert sich das Gedächtnis. Ältere Menschen brauchen länger, um neue Informationen zu speichern, verfügen aber über mehr Erfahrung und Wissen, mit dem sie Neues verknüpfen können. Gedächtnistraining kann helfen, ersetzt aber weder Bewegung noch soziale Kontakte: Beides wirkt sich nach Studienlage am stärksten auf die geistige Fitness aus." },
    ],
    questions: [
      { prompt: "Warum ist Vergessen laut Text sinnvoll?", options: ["Das Gehirn kann sich dann ausruhen.", "Es hilft, Wichtiges von Unwichtigem zu trennen.", "Man wird dadurch kreativer."], answer: 1, explainAr: "الدماغ يصفّي المعلومات ليميز المهم." },
      { prompt: "Was bleibt besonders gut im Gedächtnis?", options: ["Informationen ohne Gefühle.", "Dinge, die man nur einmal hört.", "Erlebnisse mit Gefühlen und Wiederholungen."], answer: 2, explainAr: "ما يرتبط بمشاعر أو يتكرر يبقى." },
      { prompt: "Welche Rolle spielt der Schlaf?", options: ["Er löscht alle Erinnerungen.", "Das Gehirn ordnet nachts die Erlebnisse.", "Er ist für das Lernen unwichtig."], answer: 1, explainAr: "ليلًا يرتّب الدماغ أحداث اليوم وينقل جزءًا للذاكرة الطويلة." },
      { prompt: "Was stimmt über ältere Menschen?", options: ["Sie lernen schneller als junge.", "Sie haben mehr Erfahrung zum Verknüpfen.", "Ihr Gedächtnis funktioniert nicht mehr."], answer: 1, explainAr: "أبطأ في الحفظ لكن خبرتهم أكبر للربط." },
      { prompt: "Was fördert die geistige Fitness am stärksten?", options: ["Gedächtnistraining am Computer.", "Bewegung und soziale Kontakte.", "Wenig Schlaf und viel Kaffee."], answer: 1, explainAr: "الحركة والعلاقات الاجتماعية الأقوى تأثيرًا." },
    ],
  },
  {
    id: "b2-lesen-3", level: "B2", section: "Lesen", teil: 3,
    titleAr: "مطابقة المواقف مع نصوص معلوماتية",
    instructionAr: "لكل موقف اختر النص المناسب (a–l) أو x إذا لم يناسب أي نص.",
    instructionDe: "Wählen Sie für jede Situation den passenden Text (a–l) oder x.",
    minutes: 20, points: 25,
    passage: [
      { heading: "Informationstexte", text: "a) Volkshochschule: Prüfungsvorbereitung telc B2, samstags 9–13 Uhr, inklusive Probetest und Korrektur der Schreibaufgaben.\nb) Stadtwerke: Wegen Bauarbeiten wird das Wasser am Dienstag zwischen 8 und 12 Uhr in der Nordstraße abgestellt.\nc) Jobcenter: Beratung für Akademiker mit ausländischem Abschluss, Anerkennung von Zeugnissen, Termine online.\nd) Bibliothek: Verlängerung der Leihfrist ab sofort auch per App möglich, Mahngebühren sinken auf 1 € pro Woche.\ne) Fitnessstudio Kraftwerk: Studentenrabatt 30 %, Vertrag monatlich kündbar, keine Anmeldegebühr im Januar.\nf) Verbraucherzentrale: Kostenlose Beratung zu Verträgen, Rechnungen und Problemen mit Anbietern, jeden Donnerstag.\ng) Musikschule: Instrumente können für drei Monate gemietet werden, bevor man sich für den Kauf entscheidet.\nh) Seniorenbüro: Ehrenamtliche begleiten ältere Menschen zum Arzt oder zum Einkaufen, kostenlos und unverbindlich.\ni) Fahrradverleih am Bahnhof: E-Bikes ab 15 € pro Tag, Helme und Schlösser inklusive, Reservierung empfohlen.\nj) Elterninitiative: Flohmarkt für Kinderkleidung und Spielzeug, Standgebühr 5 €, Anmeldung bis Freitag.\nk) Sprachcafé International: Jeden Mittwoch offene Gesprächsrunde auf Deutsch, alle Niveaus willkommen, Eintritt frei.\nl) Handwerkskammer: Infoabend zur Ausbildung im Handwerk für Jugendliche und Eltern, Donnerstag 18 Uhr." },
    ],
    questions: [
      { prompt: "1. Sie bereiten sich auf die telc-B2-Prüfung vor und möchten einen Probetest machen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 0, explainAr: "دورة تحضير telc B2 مع اختبار تجريبي." },
      { prompt: "2. Ihr ausländisches Diplom soll in Deutschland anerkannt werden.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 2, explainAr: "استشارة الاعتراف بالشهادات c." },
      { prompt: "3. Sie sind Student und suchen ein günstiges Fitnessstudio ohne lange Bindung.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 4, explainAr: "تخفيض الطلبة وإلغاء شهري e." },
      { prompt: "4. Ihre Telefonrechnung ist falsch und der Anbieter reagiert nicht.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 5, explainAr: "مركز حماية المستهلك f." },
      { prompt: "5. Ihr Kind möchte Gitarre lernen, aber Sie wollen noch kein Instrument kaufen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 6, explainAr: "كراء الآلات ثلاثة أشهر g." },
      { prompt: "6. Ihre Großmutter braucht Begleitung zum Arzt.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 7, explainAr: "متطوعون يرافقون كبار السن h." },
      { prompt: "7. Sie möchten am Wochenende eine Radtour mit einem E-Bike machen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 8, explainAr: "كراء الدراجات الكهربائية i." },
      { prompt: "8. Sie möchten Ihr Deutsch im Gespräch mit anderen üben, ohne Kurs.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 10, explainAr: "مقهى اللغة k." },
      { prompt: "9. Sie wollen Kinderkleidung verkaufen.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 9, explainAr: "سوق ملابس الأطفال j." },
      { prompt: "10. Sie suchen einen günstigen Flug nach Marokko.", options: ["a","b","c","d","e","f","g","h","i","j","k","l","x"], answer: 12, explainAr: "لا نص عن الرحلات، إذن x." },
    ],
  },
  {
    id: "b2-sprach-1", level: "B2", section: "Sprachbausteine", teil: 1,
    titleAr: "فراغات قواعد متقدمة",
    instructionAr: "اختر الصيغة الصحيحة لكل فراغ. انتبه: Konjunktiv II، المبني للمجهول، جمل الوصل وحروف الجر.",
    instructionDe: "Wählen Sie für jede Lücke die richtige Form a, b oder c.",
    minutes: 15, points: 15,
    passage: [
      { heading: "E-Mail an die Sprachschule", text: "Sehr geehrte Frau Berger,\nich interessiere mich für den B2-Kurs, (1) ___ im März beginnt. Könnten Sie mir sagen, (2) ___ der Kurs auch online angeboten wird? Ich arbeite tagsüber, (3) ___ ich nur abends lernen kann. Wenn der Kurs früher beginnen (4) ___, könnte ich leider nicht teilnehmen. Die Prüfung (5) ___ am Ende des Kurses im Prüfungszentrum abgelegt. Ich habe mich bereits (6) ___ die Prüfung angemeldet, brauche aber noch eine Bestätigung. (7) ___ Ihrer Antwort würde ich mich sehr freuen. Falls Sie weitere Informationen benötigen, stehe ich Ihnen gern zur Verfügung. Ich warte (8) ___ Ihre Rückmeldung und bedanke mich im Voraus (9) ___ Ihre Hilfe. Mit freundlichen Grüßen, Yassine El Amrani. P.S.: Die Kursgebühr (10) ___ ich gern in zwei Raten zahlen." },
    ],
    questions: [
      { prompt: "(1)", options: ["der", "den", "dem"], answer: 0, explainAr: "جملة وصل: der Kurs فاعل، إذن der (Nominativ)." },
      { prompt: "(2)", options: ["dass", "ob", "wenn"], answer: 1, explainAr: "سؤال غير مباشر: ob." },
      { prompt: "(3)", options: ["weil", "sodass", "obwohl"], answer: 1, explainAr: "sodass = بحيث/لذلك، نتيجة." },
      { prompt: "(4)", options: ["würde", "wird", "wurde"], answer: 0, explainAr: "شرط افتراضي: Wenn ... beginnen würde." },
      { prompt: "(5)", options: ["ist", "wird", "hat"], answer: 1, explainAr: "مبني للمجهول حاضر: wird ... abgelegt." },
      { prompt: "(6)", options: ["für", "an", "auf"], answer: 0, explainAr: "sich anmelden für." },
      { prompt: "(7)", options: ["Auf", "Über", "An"], answer: 1, explainAr: "sich freuen über = يفرح بشيء موجود/قادم مؤكد هنا جوابها؛ الصيغة الرسمية Über Ihre Antwort würde ich mich freuen." },
      { prompt: "(8)", options: ["an", "für", "auf"], answer: 2, explainAr: "warten auf + Akkusativ." },
      { prompt: "(9)", options: ["für", "von", "mit"], answer: 0, explainAr: "sich bedanken für." },
      { prompt: "(10)", options: ["würde", "wäre", "hätte"], answer: 0, explainAr: "رغبة مهذبة: würde ... zahlen." },
    ],
  },
  {
    id: "b2-sprach-2", level: "B2", section: "Sprachbausteine", teil: 2,
    titleAr: "فراغات مفردات — نص صحفي",
    instructionAr: "اختر الكلمة المناسبة من البنك. كل كلمة مرة واحدة، خمس زائدة.",
    instructionDe: "Wählen Sie für jede Lücke das passende Wort. Jedes Wort passt nur einmal.",
    minutes: 15, points: 15,
    passage: [
      { heading: "Wörter", text: "Anteil · durchschnittlich · Einfluss · Entwicklung · Folge · Grund · Haushalt · Lebensqualität · Maßnahmen · Problem · Rückgang · Schuld · Untersuchung · Verantwortung · Vorteil" },
      { heading: "Text: Weniger Autos in der Stadt", text: "Eine neue (1) ___ zeigt: Der (2) ___ der Menschen, die mit dem Fahrrad zur Arbeit fahren, ist in den letzten fünf Jahren deutlich gestiegen. Als wichtigsten (3) ___ nennen die Befragten die Gesundheit. Auch die Stadt hat (4) ___ ergriffen und viele neue Radwege gebaut. Diese (5) ___ hat einen positiven (6) ___ auf die Luft in der Stadt. Die (7) ___ ist ein deutlicher (8) ___ der Abgase im Zentrum. Viele Bürger sagen, ihre (9) ___ habe sich verbessert, weil es ruhiger geworden ist. Ein (10) ___ bleibt allerdings der Winter, wenn es kalt und dunkel ist." },
    ],
    questions: [
      { prompt: "(1)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 12, explainAr: "Eine Untersuchung zeigt = دراسة تُظهر." },
      { prompt: "(2)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 0, explainAr: "Der Anteil der Menschen = نسبة الناس." },
      { prompt: "(3)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 5, explainAr: "Als Grund nennen = يذكرون كسبب." },
      { prompt: "(4)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 8, explainAr: "Maßnahmen ergreifen = اتخذ إجراءات (تعبير ثابت)." },
      { prompt: "(5)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 3, explainAr: "Diese Entwicklung = هذا التطور." },
      { prompt: "(6)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 2, explainAr: "Einfluss auf = تأثير على." },
      { prompt: "(7)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 4, explainAr: "Die Folge ist = النتيجة هي." },
      { prompt: "(8)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 10, explainAr: "Rückgang der Abgase = تراجع الغازات." },
      { prompt: "(9)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 7, explainAr: "Lebensqualität = جودة الحياة." },
      { prompt: "(10)", options: ["Anteil","durchschnittlich","Einfluss","Entwicklung","Folge","Grund","Haushalt","Lebensqualität","Maßnahmen","Problem","Rückgang","Schuld","Untersuchung","Verantwortung","Vorteil"], answer: 9, explainAr: "Ein Problem bleibt der Winter." },
    ],
  },
  {
    id: "b2-hoeren-1", level: "B2", section: "Hören", teil: 1,
    titleAr: "نصوص قصيرة — الفكرة الرئيسية",
    instructionAr: "في امتحان B2 تسمع كل نص مرة واحدة فقط. صحيح أم خطأ؟",
    instructionDe: "Sie hören fünf kurze Texte einmal. Sind die Aussagen richtig oder falsch?",
    minutes: 8, points: 25,
    audioNoteAr: "في امتحان B2: مرة واحدة فقط لكل نص.",
    audio: [
      "Die Stadtverwaltung teilt mit, dass die Brücke über den Fluss ab Montag für sechs Wochen gesperrt wird. Grund sind notwendige Reparaturen. Autofahrer werden gebeten, die Umleitung über die Nordstraße zu nutzen.",
      "Eine Studie der Universität zeigt, dass Menschen, die regelmäßig frühstücken, sich im Beruf besser konzentrieren können. Wer dagegen morgens nichts isst, macht im Laufe des Vormittags deutlich mehr Fehler.",
      "Der Wetterdienst warnt vor starkem Regen am Wochenende. In einigen Regionen könnten Flüsse über die Ufer treten. Die Behörden raten, Keller und Tiefgaragen zu sichern.",
      "Immer mehr junge Menschen engagieren sich ehrenamtlich, etwa in Sportvereinen oder bei der Feuerwehr. Als Motivation nennen sie vor allem den Wunsch, etwas Sinnvolles zu tun und neue Leute kennenzulernen.",
      "Die Deutsche Bahn kündigt an, ab Dezember mehr Züge auf der Strecke zwischen Köln und Frankfurt einzusetzen. Damit reagiert das Unternehmen auf die gestiegene Nachfrage und häufige Verspätungen.",
    ],
    questions: [
      { prompt: "1. Die Brücke wird wegen Reparaturen gesperrt.", options: RF, answer: 0, explainAr: "الإغلاق بسبب إصلاحات ضرورية." },
      { prompt: "2. Frühstück verbessert die Konzentration im Beruf.", options: RF, answer: 0, explainAr: "الدراسة تؤكد ذلك." },
      { prompt: "3. Am Wochenende wird trockenes Wetter erwartet.", options: RF, answer: 1, explainAr: "تحذير من مطر غزير." },
      { prompt: "4. Junge Ehrenamtliche wollen vor allem Geld verdienen.", options: RF, answer: 1, explainAr: "الدافع عمل مفيد والتعرف على الناس، لا المال." },
      { prompt: "5. Zwischen Köln und Frankfurt sollen mehr Züge fahren.", options: RF, answer: 0, explainAr: "قطارات أكثر ابتداء من ديسمبر." },
    ],
  },
  {
    id: "b2-hoeren-2", level: "B2", section: "Hören", teil: 2,
    titleAr: "مقابلة إذاعية — تفاصيل",
    instructionAr: "استمع إلى المقابلة مرة واحدة كما في B2، ثم أجب صحيح/خطأ.",
    instructionDe: "Sie hören ein Interview einmal. Sind die Aussagen richtig oder falsch?",
    minutes: 8, points: 25,
    audioNoteAr: "في امتحان B2: مرة واحدة فقط.",
    audio: [
      "Moderatorin: Frau Dr. Klein, Sie erforschen, wie sich unsere Arbeitswelt verändert. Viele Menschen arbeiten heute im Homeoffice. Ist das Büro bald überflüssig?",
      "Dr. Klein: Nein, das glaube ich nicht. Unsere Untersuchungen zeigen, dass Teams, die sich regelmäßig persönlich treffen, kreativer sind und Konflikte schneller lösen. Gleichzeitig schätzen viele Beschäftigte die Ruhe zu Hause für konzentrierte Arbeit. Die Zukunft liegt wohl in einer Mischung aus beidem.",
      "Moderatorin: Was bedeutet das für die Städte?",
      "Dr. Klein: Wenn weniger Menschen täglich ins Zentrum pendeln, brauchen wir weniger große Bürogebäude. Einige Städte wandeln leerstehende Büros bereits in Wohnungen um. Das könnte den Wohnungsmarkt entspannen, ist aber technisch oft schwierig und teuer.",
      "Moderatorin: Und welche Fähigkeiten werden in Zukunft wichtiger?",
      "Dr. Klein: Vor allem die Fähigkeit, sich selbst zu organisieren und digital zu kommunizieren. Fachwissen allein reicht nicht mehr; man muss bereit sein, ein Leben lang weiterzulernen.",
    ],
    questions: [
      { prompt: "1. Dr. Klein glaubt, dass Büros bald überflüssig sind.", options: RF, answer: 1, explainAr: "قالت: لا، لا أعتقد ذلك." },
      { prompt: "2. Persönliche Treffen machen Teams kreativer.", options: RF, answer: 0, explainAr: "الفرق التي تلتقي شخصيًا أكثر إبداعًا." },
      { prompt: "3. Die Zukunft ist eine Mischung aus Homeoffice und Büro.", options: RF, answer: 0, explainAr: "المستقبل مزيج من الاثنين." },
      { prompt: "4. Büros in Wohnungen umzuwandeln ist einfach und billig.", options: RF, answer: 1, explainAr: "صعب تقنيًا ومكلف غالبًا." },
      { prompt: "5. Selbstorganisation wird wichtiger.", options: RF, answer: 0, explainAr: "تنظيم الذات والتواصل الرقمي أهم." },
      { prompt: "6. Fachwissen allein reicht in Zukunft aus.", options: RF, answer: 1, explainAr: "المعرفة المتخصصة وحدها لا تكفي." },
    ],
  },
  {
    id: "b2-hoeren-3", level: "B2", section: "Hören", teil: 3,
    titleAr: "حوارات — مواقف يومية متقدمة",
    instructionAr: "استمع مرة واحدة لكل حوار. صحيح أم خطأ؟",
    instructionDe: "Sie hören fünf Gespräche einmal. Richtig oder falsch?",
    minutes: 8, points: 25,
    audioNoteAr: "في امتحان B2: مرة واحدة فقط.",
    audio: [
      "Frau: Herr Weber, Ihr Antrag ist leider unvollständig. Es fehlt noch die Bescheinigung Ihres Arbeitgebers. Mann: Die reiche ich morgen nach. Reicht das noch für die Frist? Frau: Ja, wenn sie bis Freitag bei uns ist.",
      "Mann: Ich überlege, ob ich den Job wechseln soll. Das Gehalt wäre höher, aber der Weg zur Arbeit wäre doppelt so lang. Frau: Und was ist dir wichtiger: Geld oder Zeit? Mann: Eigentlich die Zeit mit meiner Familie.",
      "Frau: Entschuldigen Sie, mein Koffer ist nicht angekommen. Mann: Das tut mir leid. Er wird mit der nächsten Maschine geliefert, spätestens morgen Abend. Wir bringen ihn direkt zu Ihrem Hotel.",
      "Mann: Frau Sommer, könnten wir den Termin verschieben? Mir ist etwas dazwischengekommen. Frau: Kein Problem. Passt Ihnen Donnerstag um zehn? Mann: Donnerstag geht leider nicht, aber Freitag wäre gut.",
      "Frau: Der Kurs ist leider schon voll. Aber ich kann Sie auf die Warteliste setzen. Meistens werden noch Plätze frei. Mann: Das wäre nett. Und wenn nicht? Frau: Dann beginnt der nächste Kurs im September.",
    ],
    questions: [
      { prompt: "1. Dem Mann fehlt eine Bescheinigung.", options: RF, answer: 0, explainAr: "ينقصه إثبات من المشغّل." },
      { prompt: "2. Der Mann entscheidet sich für das höhere Gehalt.", options: RF, answer: 1, explainAr: "الوقت مع العائلة أهم عنده." },
      { prompt: "3. Der Koffer wird ins Hotel gebracht.", options: RF, answer: 0, explainAr: "سيُسلَّم مباشرة إلى الفندق." },
      { prompt: "4. Der neue Termin ist am Donnerstag um zehn.", options: RF, answer: 1, explainAr: "الخميس لا يناسبه، الجمعة أفضل." },
      { prompt: "5. Im Kurs gibt es noch freie Plätze.", options: RF, answer: 1, explainAr: "الدورة ممتلئة، قائمة انتظار فقط." },
    ],
  },
);

// الدفعة الأولى B2: 6 مجموعات Lesen Teil 1 + 8 نصوص Sprachbausteine
EXERCISES.push(...BATCH_B2);

// الدفعة الثانية B2: 6 مجموعات Lesen Teil 3 + 4 نصوص Lesen Teil 2
EXERCISES.push(...BATCH2_B2);

// الدفعة الرابعة B2: Hören — 4 مجموعات كاملة (12 جزءًا) بصوت مولّد من نصوص أصلية
EXERCISES.push(...BATCH4_B2);

// الدفعة الخامسة B2: توسعة البنك — Lesen +16 وSprachbausteine +8
EXERCISES.push(...BATCH5_B2);

// الدفعة الأولى B1: Lesen 12+10+12 وSprachbausteine 16 — أصلية بصيغة telc B1
EXERCISES.push(...BATCH1_B1);

// الدفعة الثالثة B1: Hören — 8 مجموعات كاملة (24 جزءًا) بصوت مولّد من نصوص أصلية
EXERCISES.push(...BATCH3_B1);

// الدفعة الرابعة B1: توسعة البنك — Lesen +18 وSprachbausteine +8 وحزم حفظ بالمحاور
EXERCISES.push(...BATCH4_B1);

// الدفعة الأخيرة B1: Hören إضافي — 8 مجموعات كاملة جديدة (9–16)، المجموع 16 مجموعة
EXERCISES.push(...BATCH5_B1);

// دفعة تغطية مواضيع إضافية — تمارين أصلية كاملة بصيغة telc وشرح دارجة:
// B2 Lesen Teil 1/2/3 وSprachbausteine Teil 2، وB1 Lesen Teil 3 جغرافيا وSprachbausteine Teil 2،
// وHören ‏3 مجموعات كاملة B2 + 3 مجموعات كاملة B1 بصوت مولّد ونص بعد التصحيح.
EXERCISES.push(...EXTRA_LESEN_B2_A, ...EXTRA_LESEN_SPRACH_B2_B, ...EXTRA_B1_C, ...EXTRA_HOEREN_D);

// دفعة تغطية مواضيع تالية — 37 تمرينًا أصليًا و265 سؤالًا:
// B2 Lesen Teil 2 ‏(11) وSprachbausteine Teil 2 ‏(6) وTeil 1 ‏(4)،
// وB1 Lesen Teil 1 ‏(4) وTeil 2 ‏(6) وSprachbausteine Teil 1 ‏(6).
EXERCISES.push(...EXTRA_LESEN_SPRACH_E);
EXERCISES.push(...EXTRA_FRIEND_F);
// دفعة ثانية من مواضيع الصديق بنصوص أصلية مختلفة — 60 تمرينًا و450 سؤالًا.
EXERCISES.push(...EXTRA_FRIEND_G1, ...EXTRA_FRIEND_G2, ...EXTRA_FRIEND_G3, ...EXTRA_FRIEND_G4, ...EXTRA_FRIEND_G6);
EXERCISES.push(...EXTRA_FRIEND_H3);
EXERCISES.push(...EXTRA_FRIEND_I1);

// توزيع موضع الجواب الصحيح في أسئلة الخيارات الثلاثة: في البيانات الخام
// الجواب غالبًا هو الأول، فكنخلطو الخيارات بترتيب ثابت لكل تمرين وسؤال
// (نفس الترتيب في كل زيارة وكل جهاز، والجواب كيبقى هو نفسه بالنص).
// أسئلة richtig/falsch وقوائم المطابقة (أكثر من 4 خيارات) ما كتتخلطش.
for (const exercise of EXERCISES) {
  exercise.questions.forEach((question, qi) => {
    if (question.options.length !== 3) return;
    let seed = 2166136261;
    const key = `${exercise.id}#${qi}`;
    for (let i = 0; i < key.length; i++) {
      seed ^= key.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    const rand = () => {
      seed = Math.imul(seed ^ (seed >>> 15), 2246822519);
      seed ^= seed >>> 13;
      return (seed >>> 0) / 4294967296;
    };
    const order = [0, 1, 2];
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = order[i] as number;
      order[i] = order[j] as number;
      order[j] = tmp;
    }
    const original = question.options;
    question.options = order.map((i) => original[i] as string);
    question.answer = order.indexOf(question.answer);
  });
}

export const WRITING_TASKS: WritingTask[] = [
  {
    id: "b1-schreiben-1", level: "B1",
    titleAr: "الرد على دعوة عيد ميلاد",
    situationDe: "Ihre Freundin Lena hat Sie zu ihrer Geburtstagsparty eingeladen. Sie können leider nicht kommen. Schreiben Sie eine E-Mail an Lena.",
    leitpunkte: [
      "Bedanken Sie sich für die Einladung.",
      "Erklären Sie, warum Sie nicht kommen können.",
      "Schlagen Sie ein anderes Treffen vor.",
      "Fragen Sie, wie die Party war / wünschen Sie viel Spaß.",
    ],
    minWords: 80, minutes: 30,
    phrases: [
      { de: "Vielen Dank für deine Einladung!", ar: "شكرًا جزيلًا على دعوتك!" },
      { de: "Leider kann ich nicht kommen, weil …", ar: "للأسف لا أستطيع المجيء لأن…" },
      { de: "Hättest du nächste Woche Zeit?", ar: "هل لديك وقت الأسبوع المقبل؟" },
      { de: "Ich wünsche dir eine tolle Party!", ar: "أتمنى لك حفلة رائعة!" },
    ],
  },
  {
    id: "b1-schreiben-2", level: "B1",
    titleAr: "الاعتذار عن درس الألمانية",
    situationDe: "Sie besuchen einen Deutschkurs. Morgen können Sie nicht zum Unterricht kommen. Schreiben Sie eine E-Mail an Ihre Lehrerin, Frau Hoffmann.",
    leitpunkte: [
      "Entschuldigen Sie sich und erklären Sie den Grund.",
      "Fragen Sie nach den Hausaufgaben.",
      "Fragen Sie, ob Sie den Test nächste Woche schreiben können.",
      "Bedanken Sie sich für ihr Verständnis.",
    ],
    minWords: 80, minutes: 30,
    phrases: [
      { de: "Sehr geehrte Frau Hoffmann,", ar: "سيدتي المحترمة هوفمان، (بداية رسمية)" },
      { de: "Leider kann ich morgen nicht kommen, weil ich krank bin.", ar: "للأسف لا أستطيع المجيء غدًا لأنني مريض." },
      { de: "Könnten Sie mir bitte die Hausaufgaben schicken?", ar: "هل يمكنك إرسال الواجبات لي من فضلك؟" },
      { de: "Mit freundlichen Grüßen", ar: "مع أطيب التحيات (ختام رسمي)" },
    ],
  },
  {
    id: "b2-schreiben-1", level: "B2", kind: "Beschwerde",
    titleAr: "شكوى رسمية — دورة ملغاة",
    situationDe: "Sie haben sich für einen Computerkurs angemeldet und bereits bezahlt. Der Kurs wurde kurzfristig abgesagt, aber Sie haben Ihr Geld noch nicht zurückbekommen. Schreiben Sie eine E-Mail an die Kursleitung. Behandeln Sie mindestens drei der vier Punkte.",
    leitpunkte: [
      "Beschreiben Sie die Situation (Anmeldung, Zahlung, Absage).",
      "Erklären Sie, welche Probleme Ihnen dadurch entstanden sind.",
      "Fordern Sie die Rückzahlung des Betrags und setzen Sie eine Frist.",
      "Fragen Sie nach einem Ersatzkurs oder einer anderen Lösung.",
    ],
    minWords: 150, minutes: 30,
    phrases: [
      { de: "Sehr geehrte Damen und Herren,", ar: "سيداتي سادتي، (بداية رسمية جدًا)" },
      { de: "Ich wende mich an Sie, weil …", ar: "أتواصل معكم لأن…" },
      { de: "Ich bitte Sie, mir den Betrag bis zum … zurückzuerstatten.", ar: "أرجو إعادة المبلغ قبل تاريخ…" },
      { de: "Über eine baldige Antwort würde ich mich freuen.", ar: "سأكون ممتنًا لرد قريب." },
    ],
  },
  {
    id: "b2-schreiben-2", level: "B2", kind: "Anfrage",
    titleAr: "طلب معلومات — عمل تطوعي",
    situationDe: "Sie haben eine Anzeige gelesen: Eine Organisation sucht Ehrenamtliche, die Kinder bei den Hausaufgaben unterstützen. Sie interessieren sich dafür. Schreiben Sie eine E-Mail an die Organisation. Behandeln Sie mindestens drei der vier Punkte.",
    leitpunkte: [
      "Stellen Sie sich kurz vor und erklären Sie Ihr Interesse.",
      "Beschreiben Sie Ihre Erfahrungen mit Kindern / im Unterricht.",
      "Fragen Sie nach Zeiten, Ort und Voraussetzungen.",
      "Fragen Sie, wie es weitergeht (Gespräch, Probetag).",
    ],
    minWords: 150, minutes: 30,
    phrases: [
      { de: "Mit großem Interesse habe ich Ihre Anzeige gelesen.", ar: "قرأت إعلانكم باهتمام كبير." },
      { de: "Ich verfüge über Erfahrung im Umgang mit Kindern.", ar: "لدي خبرة في التعامل مع الأطفال." },
      { de: "Könnten Sie mir mitteilen, …?", ar: "هل يمكنكم إخباري بـ…؟" },
      { de: "Ich stehe Ihnen für ein Gespräch gern zur Verfügung.", ar: "أنا رهن إشارتكم لمقابلة." },
    ],
  },
];

// الدفعة الثانية B1: Schreiben 24 مهمة (12 زوج اختيار A ودي / B شبه رسمي) بنماذج للحفظ
WRITING_TASKS.push(...BATCH2_B1_WRITING);

// الدفعة الرابعة B1: Schreiben +12 مهمة (6 أزواج جديدة) بنماذج للحفظ
WRITING_TASKS.push(...BATCH4_B1_WRITING);

WRITING_TASKS.push(...BATCH3_WRITING);
// الدفعة الخامسة: 6 مهام Anfrage إضافية (المصادر شكاوى فقط)
WRITING_TASKS.push(...BATCH5_WRITING);

// مهام Schreiben إضافية بصياغة مهمة ونقاط وعبارات ونماذج من Atlas Deutsch
WRITING_TASKS.push(...EXTRA_WRITING_B1);
WRITING_TASKS.push(...EXTRA_WRITING_B1_2, ...EXTRA_WRITING_B2);
WRITING_TASKS.push(...EXTRA_FRIEND_F_WRITING);
WRITING_TASKS.push(...EXTRA_FRIEND_G5_WRITING);
WRITING_TASKS.push(...EXTRA_FRIEND_H1_WRITING);
WRITING_TASKS.push(...EXTRA_FRIEND_I1_WRITING);

export const SPEAKING_CARDS: SpeakingCard[] = [
  {
    id: "b1-sprechen-1", level: "B1", teil: 1,
    titleDe: "Einander kennenlernen — Fragen stellen", titleAr: "التعارف: اسأل شريكك وتفاعل معه",
    taskDe: "Sie lernen Ihren Partner / Ihre Partnerin kennen. Stellen Sie Fragen zu: Herkunft, Wohnort, Beruf oder Studium, Familie, Sprachen, Hobbys und Plänen. Reagieren Sie auf die Antworten und erzählen Sie auch kurz von sich.",
    taskAr: "تدرّب على نصف التعارف الذي ينساه كثيرون: طرح الأسئلة والتفاعل مع أجوبة الشريك (لا مونولوغ). اسأل عن الأصل والسكن والمهنة والعائلة واللغات والهوايات والخطط، وعلّق على كل جواب بجملة. حوالي 3 دقائق.",
    points: 15, prepMinutes: 5, speakMinutes: 3,
    redemittel: [
      { de: "Woher kommst du und wo wohnst du jetzt?", ar: "من أين أنت وأين تسكن الآن؟" },
      { de: "Was machst du beruflich? Gefällt dir deine Arbeit?", ar: "ما عملك؟ وهل يعجبك؟" },
      { de: "Hast du Geschwister? Erzähl mir von deiner Familie.", ar: "هل لديك إخوة؟ حدثني عن عائلتك." },
      { de: "Welche Sprachen sprichst du? Warum lernst du Deutsch?", ar: "ما اللغات التي تتكلمها؟ ولماذا تتعلم الألمانية؟" },
      { de: "Das ist interessant! Bei mir ist es ähnlich: …", ar: "هذا مثير للاهتمام! عندي الأمر مشابه:… (تفاعل ثم اربط بنفسك)" },
      { de: "Was machst du gern in deiner Freizeit? Und was planst du für die Zukunft?", ar: "ماذا تحب في وقت فراغك؟ وماذا تخطط للمستقبل؟" },
    ],
  },
  {
    id: "b1-sprechen-2", level: "B1", teil: 2,
    titleDe: "Über ein Thema sprechen", titleAr: "الحديث عن موضوع",
    taskDe: "Thema: „Kinder sollten in der Schule kein Handy benutzen.“ Geben Sie die Meinung auf Ihrer Karte wieder, sagen Sie Ihre eigene Meinung und erzählen Sie von Ihren Erfahrungen.",
    taskAr: "الموضوع: «لا ينبغي للأطفال استعمال الهاتف في المدرسة». اعرض رأي البطاقة، ثم رأيك، ثم تجربتك الشخصية. حوالي 6 دقائق مع الشريك.",
    points: 30, prepMinutes: 8, speakMinutes: 6,
    redemittel: [
      { de: "Auf meiner Karte steht, dass …", ar: "في بطاقتي مكتوب أن…" },
      { de: "Ich bin der Meinung, dass …", ar: "أنا أرى أن…" },
      { de: "Einerseits …, andererseits …", ar: "من جهة… ومن جهة أخرى…" },
      { de: "Aus eigener Erfahrung kann ich sagen, …", ar: "من تجربتي الشخصية أستطيع القول…" },
      { de: "Was denkst du darüber?", ar: "ما رأيك في ذلك؟" },
    ],
  },
  {
    id: "b1-sprechen-3", level: "B1", teil: 3,
    titleDe: "Gemeinsam etwas planen", titleAr: "التخطيط المشترك",
    taskDe: "Sie möchten mit Ihrem Partner / Ihrer Partnerin einen Ausflug am Wochenende planen. Sprechen Sie über: Wohin? Wann? Wie fahren wir? Was nehmen wir mit? Was machen wir dort?",
    taskAr: "خطّطا معًا لرحلة في عطلة نهاية الأسبوع: إلى أين؟ متى؟ كيف نسافر؟ ماذا نأخذ؟ ماذا نفعل هناك؟ حوالي 6 دقائق.",
    points: 30, prepMinutes: 7, speakMinutes: 6,
    redemittel: [
      { de: "Wollen wir am Samstag …?", ar: "هل نريد يوم السبت أن…؟" },
      { de: "Ich schlage vor, dass wir …", ar: "أقترح أن…" },
      { de: "Das ist eine gute Idee, aber …", ar: "فكرة جيدة، لكن…" },
      { de: "Wer bringt … mit?", ar: "من سيحضر…؟" },
      { de: "Dann treffen wir uns um … Uhr am Bahnhof.", ar: "إذن نلتقي على الساعة… في المحطة." },
    ],
  },
  {
    id: "b2-sprechen-1", level: "B2", teil: 1,
    titleDe: "Über Erfahrungen sprechen", titleAr: "الحديث عن تجربة",
    taskDe: "Wählen Sie ein Thema: eine Reise, ein Umzug, eine neue Arbeit oder das Deutschlernen. Erzählen Sie Ihrem Partner / Ihrer Partnerin von Ihren Erfahrungen und beantworten Sie Fragen.",
    taskAr: "اختر موضوعًا: سفر، انتقال سكن، عمل جديد، أو تعلّم الألمانية. احكِ تجربتك وأجب عن أسئلة الشريك. حوالي 5 دقائق.",
    points: 25, prepMinutes: 7, speakMinutes: 5,
    redemittel: [
      { de: "Ich möchte über … sprechen, weil …", ar: "أريد الحديث عن… لأن…" },
      { de: "Am Anfang war es schwierig, aber dann …", ar: "في البداية كان صعبًا، لكن بعد ذلك…" },
      { de: "Besonders in Erinnerung geblieben ist mir …", ar: "ما بقي في ذاكرتي خصوصًا هو…" },
      { de: "Daraus habe ich gelernt, dass …", ar: "تعلّمت من ذلك أن…" },
      { de: "Hast du ähnliche Erfahrungen gemacht?", ar: "هل مررت بتجارب مشابهة؟" },
    ],
  },
  {
    id: "b2-sprechen-2", level: "B2", teil: 2,
    titleDe: "Diskussion", titleAr: "نقاش حول موضوع",
    taskDe: "Thema: „Homeoffice sollte für alle Arbeitnehmer möglich sein.“ Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin. Vertreten Sie Ihre Meinung, reagieren Sie auf Argumente und finden Sie gemeinsam ein Fazit.",
    taskAr: "ناقش: «يجب أن يكون العمل من البيت ممكنًا لجميع الموظفين». دافع عن رأيك، ردّ على الحجج، واخلصا إلى نتيجة مشتركة. حوالي 5 دقائق.",
    points: 25, prepMinutes: 7, speakMinutes: 5,
    redemittel: [
      { de: "Meiner Ansicht nach spricht vieles dafür, dass …", ar: "في رأيي هناك الكثير مما يؤيد أن…" },
      { de: "Da muss ich dir widersprechen, denn …", ar: "هنا يجب أن أخالفك، لأن…" },
      { de: "Ein weiteres Argument ist …", ar: "حجة أخرى هي…" },
      { de: "Man darf nicht vergessen, dass …", ar: "لا يجب أن ننسى أن…" },
      { de: "Zusammenfassend können wir sagen, …", ar: "خلاصة القول يمكننا أن نقول…" },
    ],
  },
  {
    id: "b2-sprechen-3", level: "B2", teil: 3,
    titleDe: "Gemeinsam etwas planen", titleAr: "تخطيط فعالية",
    taskDe: "Planen Sie mit Ihrem Partner / Ihrer Partnerin ein Fest für Ihren Deutschkurs am Ende des Semesters. Sprechen Sie über: Ort, Datum, Programm, Essen und Trinken, Kosten, Aufgabenverteilung.",
    taskAr: "خطّطا حفلة لدورة الألمانية في نهاية الفصل: المكان، التاريخ، البرنامج، الأكل، التكاليف، توزيع المهام. حوالي 5 دقائق.",
    points: 25, prepMinutes: 6, speakMinutes: 5,
    redemittel: [
      { de: "Zuerst sollten wir klären, …", ar: "أولًا يجب أن نوضّح…" },
      { de: "Wie wäre es, wenn wir …?", ar: "ما رأيك لو…؟" },
      { de: "Ich könnte mich um … kümmern.", ar: "يمكنني التكفل بـ…" },
      { de: "Was das Budget betrifft, …", ar: "فيما يخص الميزانية…" },
      { de: "Einverstanden! Dann halten wir fest: …", ar: "متفق! إذن نثبّت ما يلي:…" },
    ],
  },
];

// الدفعة الثانية B1: Sprechen تعارف 6 + محادثة موضوع 24 + تخطيط مشترك 24 بنماذج للحفظ
SPEAKING_CARDS.push(...BATCH2_B1_SPEAKING, ...BATCH2_B1_TEIL3);

// الدفعة الرابعة B1: Sprechen +18 بطاقة (تعارف 4 + محادثة موضوع 7 + تخطيط 7)
SPEAKING_CARDS.push(...BATCH4_B1_SPEAKING);

SPEAKING_CARDS.push(...BATCH3_SPEAKING);
// الدفعة الخامسة: 6 بطاقات Sprechen Teil 1 (Über Erfahrungen sprechen)
SPEAKING_CARDS.push(...BATCH5_SPEAKING);

// مواضيع Sprechen إضافية بمهمة وعبارات وشرح من أطلس
SPEAKING_CARDS.push(...EXTRA_SPEAKING_B1, ...EXTRA_SPEAKING_B2);
SPEAKING_CARDS.push(...EXTRA_SPEAKING_B1_2, ...EXTRA_SPEAKING_B2_2);
SPEAKING_CARDS.push(...EXTRA_FRIEND_F_SPEAKING);
SPEAKING_CARDS.push(...EXTRA_FRIEND_G5_SPEAKING);
SPEAKING_CARDS.push(...EXTRA_FRIEND_H2_SPEAKING);
SPEAKING_CARDS.push(...EXTRA_FRIEND_I1_SPEAKING);

export const REDEMITTEL: { groupAr: string; groupDe: string; phrases: { de: string; ar: string }[] }[] = [
  { groupAr: "إبداء الرأي", groupDe: "Meinung äußern", phrases: [
    { de: "Ich bin der Meinung, dass …", ar: "أرى أن…" },
    { de: "Meiner Ansicht nach …", ar: "من وجهة نظري…" },
    { de: "Ich halte es für wichtig, dass …", ar: "أعتبر من المهم أن…" },
    { de: "Dafür spricht, dass … / Dagegen spricht, dass …", ar: "مما يؤيد… / مما يعارض…" },
  ]},
  { groupAr: "الموافقة والمخالفة", groupDe: "Zustimmen / Widersprechen", phrases: [
    { de: "Da stimme ich dir zu.", ar: "أوافقك في ذلك." },
    { de: "Das sehe ich anders, weil …", ar: "أرى الأمر بشكل مختلف لأن…" },
    { de: "Einerseits hast du recht, aber …", ar: "من جهة أنت محق، لكن…" },
    { de: "Genau! Das finde ich auch.", ar: "بالضبط! أظن ذلك أيضًا." },
  ]},
  { groupAr: "التخطيط المشترك", groupDe: "Gemeinsam planen", phrases: [
    { de: "Ich schlage vor, dass wir …", ar: "أقترح أن…" },
    { de: "Wie wäre es mit …?", ar: "ما رأيك في…؟" },
    { de: "Wer kümmert sich um …?", ar: "من سيتكفل بـ…؟" },
    { de: "Dann machen wir es so: …", ar: "إذن سنفعل هكذا:…" },
  ]},
  { groupAr: "بدايات وختام الإيميل", groupDe: "E-Mail Anfang & Schluss", phrases: [
    { de: "Sehr geehrte Damen und Herren,", ar: "سيداتي سادتي، (رسمي)" },
    { de: "Liebe Lena, / Lieber Karim,", ar: "عزيزتي لينا / عزيزي كريم (ودّي)" },
    { de: "Ich freue mich auf Ihre Antwort.", ar: "أتطلع إلى ردكم." },
    { de: "Mit freundlichen Grüßen / Viele Grüße", ar: "مع التحيات (رسمي / ودّي)" },
  ]},
  { groupAr: "روابط ترفع مستواك", groupDe: "Konnektoren", phrases: [
    { de: "deshalb / deswegen / daher", ar: "لذلك (نتيجة)" },
    { de: "trotzdem / obwohl", ar: "رغم ذلك / رغم أن" },
    { de: "außerdem / darüber hinaus", ar: "بالإضافة إلى ذلك" },
    { de: "zuerst …, dann …, schließlich …", ar: "أولًا… ثم… أخيرًا…" },
  ]},
];

export const VOCAB: { themeAr: string; themeDe: string; level: Level; words: { de: string; ar: string; example: string }[] }[] = [
  { themeAr: "العمل والمهنة", themeDe: "Arbeit & Beruf", level: "B1", words: [
    { de: "die Bewerbung, -en", ar: "طلب العمل / الترشيح", example: "Ich schreibe eine Bewerbung an die Firma." },
    { de: "der Lebenslauf, -läufe", ar: "السيرة الذاتية", example: "Mein Lebenslauf ist zwei Seiten lang." },
    { de: "die Erfahrung, -en", ar: "الخبرة / التجربة", example: "Sie hat viel Erfahrung im Verkauf." },
    { de: "der Kollege, -n", ar: "الزميل", example: "Meine Kollegen sind sehr hilfsbereit." },
    { de: "die Weiterbildung, -en", ar: "التكوين المستمر", example: "Ich mache eine Weiterbildung im Bereich IT." },
    { de: "sich bewerben um", ar: "يترشح لوظيفة", example: "Er bewirbt sich um eine Stelle als Fahrer." },
  ]},
  { themeAr: "الصحة", themeDe: "Gesundheit", level: "B1", words: [
    { de: "der Termin, -e", ar: "الموعد", example: "Ich habe morgen einen Termin beim Arzt." },
    { de: "die Schmerzen (Pl.)", ar: "الآلام", example: "Ich habe seit gestern Rückenschmerzen." },
    { de: "die Krankmeldung, -en", ar: "شهادة المرض", example: "Der Arzt gibt mir eine Krankmeldung für drei Tage." },
    { de: "sich erholen", ar: "يستريح / يتعافى", example: "Am Wochenende erhole ich mich zu Hause." },
    { de: "die Versicherung, -en", ar: "التأمين", example: "Die Krankenversicherung bezahlt die Behandlung." },
    { de: "gesund / krank", ar: "بصحة جيدة / مريض", example: "Sport hält gesund." },
  ]},
  { themeAr: "السكن والمدينة", themeDe: "Wohnen & Stadt", level: "B1", words: [
    { de: "die Miete, -n", ar: "الكراء", example: "Die Miete beträgt 650 Euro warm." },
    { de: "der Vermieter, -", ar: "المكري / صاحب السكن", example: "Der Vermieter repariert die Heizung." },
    { de: "umziehen", ar: "ينتقل سكنه", example: "Nächsten Monat ziehen wir um." },
    { de: "die Nachbarschaft, -en", ar: "الحي / الجيران", example: "Unsere Nachbarschaft ist ruhig und freundlich." },
    { de: "der Vertrag, -träge", ar: "العقد", example: "Ich unterschreibe den Mietvertrag." },
    { de: "die Kaution, -en", ar: "الضمانة (الكفالة)", example: "Die Kaution sind drei Monatsmieten." },
  ]},
  { themeAr: "البيئة والمجتمع", themeDe: "Umwelt & Gesellschaft", level: "B2", words: [
    { de: "die Umwelt, -en", ar: "البيئة", example: "Wir müssen die Umwelt schützen." },
    { de: "der Klimawandel", ar: "التغير المناخي", example: "Der Klimawandel betrifft alle Länder." },
    { de: "die Verantwortung", ar: "المسؤولية", example: "Jeder trägt Verantwortung für die Zukunft." },
    { de: "ehrenamtlich", ar: "تطوعي", example: "Sie arbeitet ehrenamtlich im Sportverein." },
    { de: "die Gesellschaft, -en", ar: "المجتمع", example: "Bildung ist wichtig für die ganze Gesellschaft." },
    { de: "nachhaltig", ar: "مستدام", example: "Nachhaltiges Leben beginnt im Alltag." },
  ]},
  { themeAr: "الإعلام والتقنية", themeDe: "Medien & Technik", level: "B2", words: [
    { de: "die künstliche Intelligenz", ar: "الذكاء الاصطناعي", example: "Künstliche Intelligenz verändert viele Berufe." },
    { de: "soziale Medien", ar: "وسائل التواصل الاجتماعي", example: "Viele Jugendliche nutzen soziale Medien täglich." },
    { de: "der Datenschutz", ar: "حماية المعطيات", example: "Datenschutz ist in Europa sehr wichtig." },
    { de: "die Voraussetzung, -en", ar: "الشرط المسبق", example: "Gute Deutschkenntnisse sind eine Voraussetzung." },
    { de: "sich entwickeln", ar: "يتطور", example: "Die Technik entwickelt sich schnell." },
    { de: "der Einfluss, -flüsse", ar: "التأثير", example: "Das Internet hat großen Einfluss auf unser Leben." },
  ]},
  { themeAr: "التعليم والامتحان", themeDe: "Bildung & Prüfung", level: "B2", words: [
    { de: "die Prüfung, -en", ar: "الامتحان", example: "Die Prüfung besteht aus fünf Teilen." },
    { de: "sich vorbereiten auf", ar: "يستعد لـ", example: "Ich bereite mich auf die B2-Prüfung vor." },
    { de: "die Anerkennung", ar: "الاعتراف (بالشهادة)", example: "Die Anerkennung meines Diploms dauert drei Monate." },
    { de: "der Abschluss, -schlüsse", ar: "الشهادة / التخرج", example: "Sie hat einen Abschluss in Informatik." },
    { de: "die Fähigkeit, -en", ar: "القدرة / المهارة", example: "Kommunikation ist eine wichtige Fähigkeit." },
    { de: "bestehen / durchfallen", ar: "ينجح / يرسب", example: "Ich möchte die Prüfung beim ersten Mal bestehen." },
  ]},
];
