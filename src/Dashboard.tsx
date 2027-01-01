import { useMemo, useState } from "react";
import {
  BookOpen, Brain, CalendarCheck, CalendarClock, Check, ChevronLeft, ChevronRight,
  Dumbbell, FileText, Flame, Headphones, History, LayoutDashboard, Library,
  Link2, MessagesSquare, Mic, NotebookPen, PenLine, Play, Puzzle, Sparkles, Stethoscope,
  Target, Timer, TrendingUp, UserRound, UserRoundPlus, Users, Video, Award, ListChecks,
} from "lucide-react";
import type { Attempt, State } from "./api";
import {
  EXAM, EXERCISES, MEMO_PACKS_B1, SPEAKING_CARDS, WRITING_TASKS,
  type Exercise, type Level, type Section,
} from "./content";

export interface DashboardViewProps {
  level: Level;
  data: State;
  go: (view: string) => void;
  openExercise: (exercise: Exercise) => void;
  startLevel: (level: Level) => void;
  lang?: "ar" | "de";
}

type Lang = "ar" | "de";
type Icon = typeof BookOpen;

const SECTION_ICON: Record<Section, Icon> = {
  Lesen: BookOpen, Sprachbausteine: Puzzle, Hören: Headphones,
  Schreiben: PenLine, Sprechen: MessagesSquare,
};
const SECTION_COLOR: Record<Section, string> = {
  Lesen: "#0B2D4E", Sprachbausteine: "#B44A2E", Hören: "#146B7A",
  Schreiben: "#96690F", Sprechen: "#0E7A5E",
};
const SECTION_GRAD: Record<Section, string> = {
  Lesen: "linear-gradient(135deg,#0B2D4E,#1d5a8a)",
  Sprachbausteine: "linear-gradient(135deg,#B44A2E,#d97a4e)",
  Hören: "linear-gradient(135deg,#146B7A,#2a9db3)",
  Schreiben: "linear-gradient(135deg,#96690F,#c79a2e)",
  Sprechen: "linear-gradient(135deg,#0E7A5E,#1fae86)",
};
const SECTION_SUB: Record<Lang, Record<Section, string>> = {
  ar: {
    Lesen: "القراءة", Sprachbausteine: "القواعد والمفردات", Hören: "الاستماع",
    Schreiben: "الكتابة", Sprechen: "المحادثة",
  },
  de: {
    Lesen: "Leseverstehen", Sprachbausteine: "Grammatik und Wortschatz",
    Hören: "Hörverstehen", Schreiben: "Schriftlicher Ausdruck",
    Sprechen: "Mündlicher Ausdruck",
  },
};

const AR = {
  dashboard: "لوحة الطالب",
  morning: "صباح الخير", day: "نهارك سعيد", evening: "مساء الخير",
  welcomeStarted: "هذا ملخص تقدمك الحقيقي وخطوتك التالية، كلها في مكان واحد.",
  welcomeNew: "ابدأ بأول تمرين، وستظهر نتائجك ونشاطك وخطتك هنا.",
  goal: "هدفك: النجاح في telc — 135 من 225 في الكتابي و45 من 75 في الشفهي، كلٌّ على حدة.",
  currentLevel: "مستواك الحالي",
  materials: "مواد المستوى",
  overall: "إنجاز البنك",
  itemsDone: "عنصرًا منجزًا",
  attempts: "محاولة مسجلة",
  streak: "سلسلة أيام",
  dayUnit: "يوم",
  today: "اليوم",
  accountSaved: "حسابك متصل وتقدمك يُحفظ",
  addName: "أضف اسمك في «ملفي» باش نرحّبو بيك باسمك",
  guestTitle: "أنت تتصفح كزائر — التدرب مفتوح دون حجب",
  guestText: "يمكنك التدرب والمحاكاة مجانًا. لكن النتائج ودفتر الأخطاء لا يُحفظان في حساب، لذلك قد تبدو هذه اللوحة فارغة حتى بعد التدرب. علامات حزم الحفظ تبقى في متصفحك فقط.",
  guestTextNoAuth: "يمكنك التدرب والمحاكاة مجانًا. الحسابات وحفظ التقدم قيد التفعيل حاليًا، لذلك لا تُحفظ النتائج ودفتر الأخطاء بعد، وقد تبدو هذه اللوحة فارغة. علامات حزم الحفظ تبقى في متصفحك فقط.",
  guestCta: "إنشاء حساب مجاني",
  authStatus: "حالة الحسابات",
  continueTraining: "كمّل التدرب كزائر",
  readiness: "جاهزية الامتحان التقديرية",
  readinessNote: "تقدير من أحسن نتائجك المسجلة في كل قسم؛ الأقسام التي لم تبدأها تُحسب صفرًا، لذلك قد يكون التقدير جزئيًا.",
  written: "الكتابي", oral: "الشفهي Sprechen",
  passFrom: "النجاح من",
  sectionsStarted: "أقسام كتابية بدأتها",
  skills: "المهارات الخمس",
  skillsSub: "نسبة الإنجاز من عناصر البنك الحقيقية في مستواك، مع أحسن محاولة وتقدير النقاط.",
  doneOf: "أنجزت",
  bestAttempt: "أحسن محاولة",
  estimate: "التقدير",
  notStarted: "لم تبدأ بعد",
  activity: "نشاط آخر 7 أيام",
  activitySub: "عدد المحاولات المسجلة في مستواك كل يوم.",
  weekAttempts: "محاولة هذا الأسبوع",
  noActivity: "لا نشاط مسجل في آخر 7 أيام بعد.",
  lastActivity: "آخر نشاط",
  noLast: "لا توجد محاولة مسجلة في هذا المستوى بعد.",
  continueTitle: "أكمل من حيث توقفت",
  continueSub: "العنصر التالي غير المنجز، بدءًا من آخر قسم تدربت عليه أو أضعف مهارة عندك.",
  allDone: "أنجزت عناصر البنك المتاحة — جرّب محاكاة كاملة لقياس جاهزيتك.",
  openNow: "افتح الآن",
  practice: "تدريب", mock: "محاكاة",
  plan: "خطة اليوم",
  planSub: "ثلاث خطوات مركزة: أضعف مهارة، أخطاؤك، ومراجعة الحفظ. علّم ما أنجزته.",
  planWeak: "قوِّ أضعف مهارة",
  planErrors: "راجع أخطاءك",
  planMemo: "راجع حزم الحفظ",
  planProgress: "من خطة اليوم",
  weakestNotStarted: "لم تبدأ هذه المهارة بعد، وهي أولويتك اليوم.",
  weakestBest: "أحسن نتيجة مسجلة عندك فيها",
  reviewOpenErrors: "خطأ غير متقن ينتظر المراجعة",
  reviewSome: "راجع حتى",
  noOpenErrors: "لا أخطاء غير متقنة في هذا المستوى. أحسنت — واصل بتمرين جديد.",
  dueReviews: "مراجعة مستحقة اليوم",
  noDue: "لا مراجعة مستحقة اليوم.",
  nextReview: "المراجعة المقبلة",
  errorsTitle: "دفتر الأخطاء",
  openErrors: "غير متقنة",
  mastered: "متقنة",
  latestError: "أحدث خطأ غير متقن",
  openErrorsBook: "افتح دفتر الأخطاء",
  memoTitle: "حزم الحفظ والمراجعة",
  memoKnown: "عنصرًا محفوظًا",
  memoDue: "مستحقة اليوم",
  memoNote: "حزم الحفظ الحالية بمحاور B1، بمراجعة متباعدة.",
  openMemo: "افتح حزم الحفظ",
  mockTitle: "آخر محاكاة",
  noMock: "لا محاكاة مسجلة في هذا المستوى بعد. المحاكاة الكاملة 300 نقطة بمؤقّتات حقيقية.",
  recordedParts: "جزءًا مسجلًا في ذلك اليوم",
  sectionsCovered: "أقسام مغطاة",
  recordedTotal: "مجموع الأجزاء المسجلة",
  mockNote: "المحاكاة تُحفظ أجزاءً منفصلة بلا معرّف جلسة، لذلك نجمع أجزاء أحدث يوم محاكاة فقط؛ إن درّبت أكثر من محاكاة في اليوم نفسه فقد تختلط أجزاؤها.",
  mockPass: "الأجزاء المسجلة كاملة وتجاوزت خطي النجاح الكتابي والشفهي.",
  mockFail: "الأجزاء المسجلة كاملة، لكن أحد خطي النجاح لم يُبلغ بعد.",
  newMock: "محاكاة جديدة",
  quickLinks: "روابط سريعة",
  disclaimer: "كل الأرقام من محاولاتك وأخطائك ومراجعاتك المسجلة ومن بنك المنصة الحالي. التقديرات للتدريب فقط وليست نتيجة رسمية.",
  teil: "Teil", minutes: "دقيقة", questions: "سؤالًا",
  startLevelLabel: "ابدأ",
  markDone: "علّم كمُنجز",
  spaceEyebrow: "جديد · تدرب مع طالب حقيقي",
  spaceTitle: "مساحة Sprechen مع صديق",
  spaceText: "مكالمة صوتية (وفيديو اختياري) مع طالب آخر: نفس بطاقة Sprechen، مؤقّت واحد، وتبادل أدوار — بحال الامتحان الشفهي تمامًا. أنشئ مساحة وابعث رابط الدعوة لصديقك.",
  spaceStep1: "أنشئ المساحة",
  spaceStep2: "ابعث رابط الدعوة",
  spaceStep3: "تكلّما بالتناوب",
  spaceNote: "للطالبين المسجّلين، ولا تُسجَّل المكالمة أبدًا.",
  spaceCta: "افتح مساحة Sprechen",
  goalTitle: "هدفك في telc",
  goalSub: "خطا نجاح منفصلان: لا يعوّض أحدهما الآخر.",
  bestDay: "أحسن يوم هذا الأسبوع",
  planAllDone: "أنجزت خطة اليوم كاملة — أحسنت!",
  weakestBadge: "أولوية اليوم",
  startHere: "ابدأ من هنا",
  points: "نقطة",
};

const DE: typeof AR = {
  dashboard: "Dein Dashboard",
  morning: "Guten Morgen", day: "Guten Tag", evening: "Guten Abend",
  welcomeStarted: "Hier siehst du deinen echten Fortschritt und deinen nächsten Schritt auf einen Blick.",
  welcomeNew: "Beginne mit der ersten Übung – Ergebnisse, Aktivität und dein Plan erscheinen dann hier.",
  goal: "Dein Ziel: telc bestehen – mindestens 135 von 225 Punkten schriftlich und 45 von 75 mündlich, jeweils getrennt.",
  currentLevel: "Dein aktuelles Niveau",
  materials: "Material zum Niveau",
  overall: "Fortschritt im Aufgabenpool",
  itemsDone: "Aufgaben erledigt",
  attempts: "gespeicherte Versuche",
  streak: "Tage in Folge",
  dayUnit: "Tage",
  today: "Heute",
  accountSaved: "Du bist angemeldet, dein Fortschritt wird gespeichert",
  addName: "Trage deinen Namen in „Mein Profil“ ein, damit wir dich damit begrüßen",
  guestTitle: "Du bist als Gast unterwegs – Üben ist ohne Sperre möglich",
  guestText: "Du kannst kostenlos üben und eine Prüfungssimulation machen. Ergebnisse und Fehlerheft werden aber nicht in einem Konto gespeichert, deshalb kann dieses Dashboard auch nach dem Üben leer wirken. Deine Lernpaket-Markierungen bleiben nur in diesem Browser.",
  guestTextNoAuth: "Du kannst kostenlos üben und eine Prüfungssimulation machen. Konten und das Speichern des Fortschritts werden gerade eingerichtet, deshalb werden Ergebnisse und Fehlerheft noch nicht gespeichert und dieses Dashboard kann leer wirken. Deine Lernpaket-Markierungen bleiben nur in diesem Browser.",
  guestCta: "Kostenloses Konto erstellen",
  authStatus: "Status der Konten",
  continueTraining: "Als Gast weiterüben",
  readiness: "Geschätzte Prüfungsbereitschaft",
  readinessNote: "Schätzung aus deinen besten gespeicherten Ergebnissen pro Teil. Noch nicht begonnene Teile zählen als null, die Schätzung kann also unvollständig sein.",
  written: "Schriftlich", oral: "Mündlich – Sprechen",
  passFrom: "Bestehen ab",
  sectionsStarted: "begonnene schriftliche Teile",
  skills: "Die fünf Fertigkeiten",
  skillsSub: "Erledigte Anteile aus dem echten Aufgabenpool deines Niveaus, mit bestem Versuch und Punkteschätzung.",
  doneOf: "Erledigt",
  bestAttempt: "Bester Versuch",
  estimate: "Schätzung",
  notStarted: "Noch nicht begonnen",
  activity: "Aktivität der letzten 7 Tage",
  activitySub: "Gespeicherte Versuche auf deinem Niveau pro Tag.",
  weekAttempts: "Versuche in dieser Woche",
  noActivity: "In den letzten 7 Tagen ist noch keine Aktivität gespeichert.",
  lastActivity: "Letzte Aktivität",
  noLast: "Auf diesem Niveau ist noch kein Versuch gespeichert.",
  continueTitle: "Weiter, wo du aufgehört hast",
  continueSub: "Die nächste unerledigte Aufgabe – zuerst aus deinem letzten Teil oder deiner schwächsten Fertigkeit.",
  allDone: "Du hast die verfügbaren Aufgaben erledigt – miss deine Bereitschaft mit einer vollständigen Simulation.",
  openNow: "Jetzt öffnen",
  practice: "Übung", mock: "Simulation",
  plan: "Dein Plan für heute",
  planSub: "Drei fokussierte Schritte: schwächste Fertigkeit, deine Fehler und Lernpaket-Wiederholung. Hake ab, was du geschafft hast.",
  planWeak: "Schwächste Fertigkeit stärken",
  planErrors: "Fehler wiederholen",
  planMemo: "Lernpakete wiederholen",
  planProgress: "vom Tagesplan",
  weakestNotStarted: "Diese Fertigkeit hast du noch nicht begonnen – sie ist heute deine Priorität.",
  weakestBest: "Dein bestes gespeichertes Ergebnis darin",
  reviewOpenErrors: "offene Fehler warten auf Wiederholung",
  reviewSome: "Wiederhole bis zu",
  noOpenErrors: "Keine offenen Fehler auf diesem Niveau. Gut gemacht – weiter mit einer neuen Übung.",
  dueReviews: "Wiederholungen sind heute fällig",
  noDue: "Heute ist keine Wiederholung fällig.",
  nextReview: "Nächste Wiederholung",
  errorsTitle: "Fehlerheft",
  openErrors: "offen",
  mastered: "gemeistert",
  latestError: "Neuester offener Fehler",
  openErrorsBook: "Fehlerheft öffnen",
  memoTitle: "Lernpakete und Wiederholung",
  memoKnown: "Elemente gelernt",
  memoDue: "heute fällig",
  memoNote: "Die aktuellen Lernpakete behandeln B1-Themen mit verteilter Wiederholung.",
  openMemo: "Lernpakete öffnen",
  mockTitle: "Letzte Simulation",
  noMock: "Auf diesem Niveau ist noch keine Simulation gespeichert. Die vollständige Simulation hat 300 Punkte mit echten Zeitlimits.",
  recordedParts: "gespeicherte Teile an diesem Tag",
  sectionsCovered: "abgedeckte Teile",
  recordedTotal: "Summe der gespeicherten Teile",
  mockNote: "Eine Simulation wird in einzelnen Teilen ohne Sitzungs-ID gespeichert. Deshalb fassen wir nur die Teile des jüngsten Simulationstages zusammen; mehrere Simulationen am selben Tag können sich vermischen.",
  mockPass: "Die gespeicherten Teile sind vollständig und beide Bestehensgrenzen sind erreicht.",
  mockFail: "Die gespeicherten Teile sind vollständig, aber eine Bestehensgrenze ist noch nicht erreicht.",
  newMock: "Neue Simulation",
  quickLinks: "Schnellzugriff",
  disclaimer: "Alle Zahlen stammen aus deinen gespeicherten Versuchen, Fehlern und Wiederholungen sowie aus dem aktuellen Aufgabenpool. Schätzungen dienen nur dem Üben und sind kein offizielles Ergebnis.",
  teil: "Teil", minutes: "Min.", questions: "Fragen",
  startLevelLabel: "Starten",
  markDone: "Als erledigt markieren",
  spaceEyebrow: "Neu · Übe mit einem echten Schüler",
  spaceTitle: "Sprechen-Space mit einem Partner",
  spaceText: "Ein Audioanruf (Video optional) mit einem anderen Schüler: dieselbe Sprechen-Karte, ein Timer und abwechselnd sprechen – genau wie in der mündlichen Prüfung. Erstelle einen Space und sende deinem Partner den Einladungslink.",
  spaceStep1: "Space erstellen",
  spaceStep2: "Einladungslink senden",
  spaceStep3: "Abwechselnd sprechen",
  spaceNote: "Für zwei angemeldete Schüler. Das Gespräch wird nie aufgezeichnet.",
  spaceCta: "Sprechen-Space öffnen",
  goalTitle: "Dein telc-Ziel",
  goalSub: "Zwei getrennte Bestehensgrenzen: Eine gleicht die andere nicht aus.",
  bestDay: "Bester Tag in dieser Woche",
  planAllDone: "Tagesplan komplett erledigt – gut gemacht!",
  weakestBadge: "Priorität heute",
  startHere: "Hier starten",
  points: "Punkte",
};

/* ---- small estimation helpers copied from App.tsx (same formulas) ---- */
function bestFor(data: State, level: Level, section: Section): number | null {
  const rows = data.attempts.filter((a) => a.level === level && a.section === section);
  if (!rows.length) return null;
  return Math.max(...rows.map((a) => (a.maxPoints ? a.points / a.maxPoints : 0)));
}
function sectionEstimate(data: State, level: Level, section: Section, max: number): number | null {
  const b = bestFor(data, level, section);
  return b === null ? null : Math.round(b * max * 10) / 10;
}
function oralEstimate(data: State, level: Level): number | null {
  const latest = new Map<string, number>();
  for (const a of data.attempts) {
    if (a.level !== level || a.section !== "Sprechen") continue;
    if (!latest.has(a.exerciseId)) latest.set(a.exerciseId, a.maxPoints ? a.points / a.maxPoints : 0);
  }
  if (!latest.size) return null;
  const avg = [...latest.values()].reduce((s, v) => s + v, 0) / latest.size;
  return Math.round(avg * 75 * 10) / 10;
}
function sectionItemCount(level: Level, section: Section): number {
  if (section === "Schreiben") return WRITING_TASKS.filter((t) => t.level === level).length;
  if (section === "Sprechen") return SPEAKING_CARDS.filter((c) => c.level === level).length;
  return EXERCISES.filter((e) => e.level === level && e.section === section).length;
}
function sectionDoneCount(data: State, level: Level, section: Section): number {
  const ids = new Set(data.attempts.filter((a) => a.level === level && a.section === section).map((a) => a.exerciseId));
  if (section === "Schreiben") return WRITING_TASKS.filter((t) => t.level === level && ids.has(t.id)).length;
  if (section === "Sprechen") return SPEAKING_CARDS.filter((c) => c.level === level && ids.has(c.id)).length;
  return EXERCISES.filter((e) => e.level === level && e.section === section && ids.has(e.id)).length;
}
function memoItems(data: State): State["memo"] {
  if (data.personal) return data.memo;
  try {
    const raw = localStorage.getItem("memo-b1-v1");
    const parsed = raw ? (JSON.parse(raw) as State["memo"]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

/* ---- date helpers (local calendar days) ---- */
function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function parseDate(value: string): Date | null {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function DashboardView({ level, data, go, openExercise, startLevel, lang = "ar" }: DashboardViewProps) {
  const t = lang === "de" ? DE : AR;
  const locale = lang === "de" ? "de-DE" : "ar-MA";
  const Forward = lang === "de" ? ChevronRight : ChevronLeft;
  const pct = (n: number) => `${Math.round(n)}${lang === "ar" ? "٪" : "%"}`;
  const num = (n: number) => {
    const v = Math.round(n * 10) / 10;
    const s = Number.isInteger(v) ? String(v) : v.toFixed(1);
    return lang === "de" ? s.replace(".", ",") : s;
  };
  const fmtDate = (d: Date, withTime = false) =>
    new Intl.DateTimeFormat(locale, withTime
      ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }
      : { day: "numeric", month: "short", year: "numeric" }).format(d);

  const derived = useMemo(() => {
    const attempts = data.attempts
      .filter((a) => a.level === level)
      .slice()
      .sort((a, b) => (parseDate(b.createdAt)?.getTime() ?? 0) - (parseDate(a.createdAt)?.getTime() ?? 0) || b.id - a.id);
    const doneIds = new Set(attempts.map((a) => a.exerciseId));

    const skills = EXAM.sections.map((s) => {
      const total = sectionItemCount(level, s.name);
      const done = sectionDoneCount(data, level, s.name);
      const estimate = s.name === "Sprechen"
        ? oralEstimate(data, level)
        : sectionEstimate(data, level, s.name, s.points);
      return {
        section: s.name, max: s.points, total, done,
        completion: total ? done / total : 0,
        best: bestFor(data, level, s.name),
        estimate,
        ratio: estimate === null ? null : estimate / s.points,
        attempts: attempts.filter((a) => a.section === s.name).length,
      };
    });
    const totalItems = skills.reduce((sum, s) => sum + s.total, 0);
    const doneItems = skills.reduce((sum, s) => sum + s.done, 0);
    const writtenSkills = skills.filter((s) => s.section !== "Sprechen");
    const writtenEst = writtenSkills.reduce((sum, s) => sum + (s.estimate ?? 0), 0);
    const writtenStarted = writtenSkills.filter((s) => s.estimate !== null).length;
    const oralEst = oralEstimate(data, level);

    const weakest = skills.reduce((worst, s) => {
      const a = s.ratio ?? -1;
      const b = worst.ratio ?? -1;
      if (a !== b) return a < b ? s : worst;
      return s.completion < worst.completion ? s : worst;
    }, skills[0] as (typeof skills)[number]);

    const unfinishedExercises = EXERCISES.filter((e) => e.level === level && !doneIds.has(e.id));
    const unfinishedWriting = WRITING_TASKS.filter((w) => w.level === level && !doneIds.has(w.id));
    const unfinishedSpeaking = SPEAKING_CARDS.filter((c) => c.level === level && !doneIds.has(c.id));

    type Target =
      | { kind: "exercise"; exercise: Exercise }
      | { kind: "schreiben"; taskId?: string }
      | { kind: "sprechen"; cardId?: string }
      | { kind: "mock" };
    const targetForSection = (section: Section): Target | null => {
      if (section === "Schreiben") {
        const task = unfinishedWriting[0];
        return task ? { kind: "schreiben", taskId: task.id } : null;
      }
      if (section === "Sprechen") {
        const card = unfinishedSpeaking[0];
        return card ? { kind: "sprechen", cardId: card.id } : null;
      }
      const ex = unfinishedExercises.find((e) => e.section === section);
      return ex ? { kind: "exercise", exercise: ex } : null;
    };

    const last = attempts[0] ?? null;
    const lastSection = last && (EXAM.sections.some((s) => s.name === last.section))
      ? (last.section as Section) : null;
    const continueTarget: Target =
      (lastSection ? targetForSection(lastSection) : null)
      ?? targetForSection(weakest.section)
      ?? (unfinishedExercises[0] ? { kind: "exercise", exercise: unfinishedExercises[0] } : null)
      ?? (unfinishedWriting[0] ? { kind: "schreiben", taskId: unfinishedWriting[0].id } : null)
      ?? (unfinishedSpeaking[0] ? { kind: "sprechen", cardId: unfinishedSpeaking[0].id } : null)
      ?? { kind: "mock" };
    const weakTarget: Target = targetForSection(weakest.section) ?? continueTarget;

    /* last 7 days + streak, from attempts.createdAt (local days) */
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const countByDay = new Map<string, number>();
    for (const a of attempts) {
      const d = parseDate(a.createdAt);
      if (d) countByDay.set(dayKey(d), (countByDay.get(dayKey(d)) ?? 0) + 1);
    }
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - i));
      return { date: d, key: dayKey(d), count: countByDay.get(dayKey(d)) ?? 0, isToday: i === 6 };
    });
    let streak = 0;
    const cursor = new Date(today);
    if (!countByDay.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (countByDay.has(dayKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    const levelErrors = data.errors.filter((e) => e.level === level);
    const openErrors = levelErrors.filter((e) => !e.mastered)
      .slice()
      .sort((a, b) => (parseDate(b.createdAt)?.getTime() ?? 0) - (parseDate(a.createdAt)?.getTime() ?? 0));
    const errorSections = [...openErrors.reduce((map, e) => {
      map.set(e.section, (map.get(e.section) ?? 0) + 1);
      return map;
    }, new Map<string, number>())].sort((a, b) => b[1] - a[1]).slice(0, 3);

    /* memo: 4 review elements per B1 pack (vocab/redemittel/schreiben/sprechen) */
    const validMemoIds = new Set(MEMO_PACKS_B1.flatMap((p) =>
      ["vocab", "redemittel", "schreiben", "sprechen"].map((k) => `${p.id}-${k}`)));
    const memo = memoItems(data).filter((m) => validMemoIds.has(m.itemId));
    const endOfToday = new Date(today);
    endOfToday.setHours(23, 59, 59, 999);
    const memoDue = memo.filter((m) => {
      const d = parseDate(m.dueAt);
      return d !== null && d <= endOfToday;
    }).length;
    const memoKnown = memo.filter((m) => m.status === "known").length;
    const nextDue = memo
      .map((m) => parseDate(m.dueAt))
      .filter((d): d is Date => d !== null && d > endOfToday)
      .sort((a, b) => a.getTime() - b.getTime())[0] ?? null;

    /* last mock: group mock attempts of the most recent mock day,
       de-duplicated by exerciseId (latest attempt per part) */
    const mockAttempts = attempts.filter((a) => a.mode === "mock");
    const latestMock = mockAttempts[0] ?? null;
    const latestMockDate = latestMock ? parseDate(latestMock.createdAt) : null;
    const mockParts: Attempt[] = [];
    if (latestMockDate) {
      const key = dayKey(latestMockDate);
      const seen = new Set<string>();
      for (const a of mockAttempts) {
        const d = parseDate(a.createdAt);
        if (!d || dayKey(d) !== key || seen.has(a.exerciseId)) continue;
        seen.add(a.exerciseId);
        mockParts.push(a);
      }
    }
    const mockBySection = EXAM.sections
      .map((s) => {
        const rows = mockParts.filter((a) => a.section === s.name);
        return {
          section: s.name, count: rows.length,
          points: rows.reduce((sum, a) => sum + a.points, 0),
          max: rows.reduce((sum, a) => sum + a.maxPoints, 0),
        };
      })
      .filter((r) => r.count > 0);
    const mockWritten = mockBySection.filter((r) => r.section !== "Sprechen");
    const mockWrittenMax = mockWritten.reduce((sum, r) => sum + r.max, 0);
    const mockOralMax = mockBySection.find((r) => r.section === "Sprechen")?.max ?? 0;
    const mockComplete = mockWrittenMax === 225 && mockOralMax === 75;

    return {
      attempts, skills, totalItems, doneItems, writtenEst, writtenStarted, oralEst,
      weakest, last, continueTarget, weakTarget, week, streak,
      todayCount: countByDay.get(dayKey(today)) ?? 0,
      weekTotal: week.reduce((sum, d) => sum + d.count, 0),
      openErrors, masteredErrors: levelErrors.length - openErrors.length, errorSections,
      memoTotal: validMemoIds.size, memoKnown, memoDue, nextDue,
      latestMockDate, mockParts, mockBySection, mockComplete,
      mockPoints: mockParts.reduce((sum, a) => sum + a.points, 0),
      mockMax: mockParts.reduce((sum, a) => sum + a.maxPoints, 0),
      mockWrittenPoints: mockWritten.reduce((sum, r) => sum + r.points, 0),
      mockOralPoints: mockBySection.find((r) => r.section === "Sprechen")?.points ?? 0,
    };
  }, [data, level]);

  const {
    attempts, skills, totalItems, doneItems, writtenEst, writtenStarted, oralEst,
    weakest, last, continueTarget, weakTarget, week, streak, todayCount, weekTotal,
    openErrors, masteredErrors, errorSections, memoTotal, memoKnown, memoDue, nextDue,
    latestMockDate, mockParts, mockBySection, mockComplete,
    mockPoints, mockMax, mockWrittenPoints, mockOralPoints,
  } = derived;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? t.morning : hour < 18 ? t.day : t.evening;
  const otherLevel: Level = level === "B1" ? "B2" : "B1";
  const completionPct = totalItems ? (doneItems / totalItems) * 100 : 0;

  /* titles: never show Arabic exercise/task titles in German mode */
  const exerciseTitle = (ex: Exercise) =>
    lang === "de" ? `${ex.section} ${t.teil} ${ex.teil}` : ex.titleAr;
  const attemptTitle = (a: Attempt): string => {
    if (lang === "ar") return a.exerciseTitle;
    const ex = EXERCISES.find((e) => e.id === a.exerciseId);
    if (ex) return `${ex.section} ${t.teil} ${ex.teil}`;
    const card = SPEAKING_CARDS.find((c) => c.id === a.exerciseId);
    if (card) return `Sprechen ${t.teil} ${card.teil} – ${card.titleDe}`;
    const task = WRITING_TASKS.find((w) => w.id === a.exerciseId);
    if (task) return `Schreiben – ${task.kind ?? (task.register === "freundlich" ? "freundliche E-Mail" : "halbformelle E-Mail")}`;
    if (a.section === "Diagnose") return "Einstufungstest";
    if (a.section === "Sprechen") return "Sprechen – Gespräch mit Yasmin";
    return a.section;
  };
  const targetTitle = (target: typeof continueTarget): string => {
    if (target.kind === "exercise") return exerciseTitle(target.exercise);
    if (target.kind === "schreiben") {
      const task = WRITING_TASKS.find((w) => w.id === target.taskId);
      if (!task) return "Schreiben";
      return lang === "de"
        ? `Schreiben – ${task.kind ?? (task.register === "freundlich" ? "freundliche E-Mail" : "halbformelle E-Mail")}`
        : task.titleAr;
    }
    if (target.kind === "sprechen") {
      const card = SPEAKING_CARDS.find((c) => c.id === target.cardId);
      if (!card) return "Sprechen";
      return lang === "de" ? card.titleDe : card.titleAr;
    }
    return lang === "de" ? "Vollständige Prüfungssimulation" : "محاكاة الامتحان الكامل";
  };
  const targetMeta = (target: typeof continueTarget): string => {
    if (target.kind === "exercise") {
      const ex = target.exercise;
      return `${ex.section} · ${t.teil} ${ex.teil} · ${ex.questions.length} ${t.questions} · ca. ${ex.minutes} ${t.minutes}`;
    }
    if (target.kind === "schreiben") return `Schreiben · 45 ${t.points} · 30 ${t.minutes}`;
    if (target.kind === "sprechen") return `Sprechen · 75 ${t.points}`;
    return `300 ${t.points}`;
  };
  const runTarget = (target: typeof continueTarget) => {
    if (target.kind === "exercise") openExercise(target.exercise);
    else go(target.kind);
  };

  /* today's plan checkmarks, stored locally per level and day */
  const planKey = `atlas-dashboard-plan-${level}-${dayKey(new Date())}`;
  const [planState, setPlanState] = useState<{ key: string; ids: string[] }>(() => {
    try {
      const raw = localStorage.getItem(planKey);
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      return { key: planKey, ids: Array.isArray(ids) ? ids : [] };
    } catch { return { key: planKey, ids: [] }; }
  });
  const planChecked = planState.key === planKey ? planState.ids : [];
  const togglePlan = (id: string) => {
    const ids = planChecked.includes(id)
      ? planChecked.filter((x) => x !== id)
      : [...planChecked, id];
    setPlanState({ key: planKey, ids });
    try { localStorage.setItem(planKey, JSON.stringify(ids)); } catch { /* ignore */ }
  };

  const bar = (value: number, max: number, passAt?: number, color = "var(--gold)") => (
    <div className="relative h-2.5 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr" role="progressbar"
      aria-valuenow={Math.min(max, Math.max(0, Math.round(value)))} aria-valuemin={0} aria-valuemax={max}>
      <div className="h-full rounded-full transition-all"
        style={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%`, background: color }} />
      {passAt !== undefined && (
        <div className="absolute top-0 h-full w-0.5 bg-[var(--bad-btn)]" style={{ left: `${(passAt / max) * 100}%` }} aria-hidden="true" />
      )}
    </div>
  );

  const ringR = 50;
  const ringC = 2 * Math.PI * ringR;
  const maxWeek = Math.max(1, ...week.map((d) => d.count));
  const skillView = (section: Section) =>
    section === "Schreiben" ? "schreiben" : section === "Sprechen" ? "sprechen" : "train";

  const planItems = [
    {
      id: "weak", icon: Target, title: `${t.planWeak}: ${weakest.section}`,
      desc: weakest.ratio === null
        ? t.weakestNotStarted
        : `${t.weakestBest}: ${pct(weakest.ratio * 100)} · ${targetTitle(weakTarget)}`,
      action: () => runTarget(weakTarget),
    },
    {
      id: "errors", icon: NotebookPen, title: t.planErrors,
      desc: openErrors.length
        ? `${t.reviewSome} ${Math.min(5, openErrors.length)} / ${openErrors.length} ${t.reviewOpenErrors}`
        : t.noOpenErrors,
      action: () => go("errors"),
    },
    {
      id: "memo", icon: Brain, title: t.planMemo,
      desc: memoDue > 0
        ? `${memoDue} ${t.dueReviews} · ${memoKnown}/${memoTotal} ${t.memoKnown}`
        : `${t.noDue}${nextDue ? ` ${t.nextReview}: ${fmtDate(nextDue)}.` : ""}`,
      action: () => go("memo"),
    },
  ];

  const quickLinks: { view: string; label: string; desc: string; icon: Icon }[] = lang === "de" ? [
    { view: "space", label: "Sprechen-Space mit einem Partner", desc: "Audioanruf mit einem anderen Schüler", icon: Video },
    { view: "level", label: `${level}-Material`, desc: "Die fünf Teile mit Zählern", icon: LayoutDashboard },
    { view: "train", label: "Aufgabenpool", desc: "Lesen, Sprachbausteine, Hören", icon: Dumbbell },
    { view: "mock", label: "Prüfungssimulation", desc: "300 Punkte, echte Zeitlimits", icon: Timer },
    { view: "partner", label: "Yasmin – Gesprächspartnerin", desc: "Sprich laut und erhalte Feedback", icon: MessagesSquare },
    { view: "memo", label: "Lernpakete", desc: `${memoKnown}/${memoTotal} gelernt · ${memoDue} heute fällig`, icon: Brain },
    { view: "errors", label: "Fehlerheft", desc: `${openErrors.length} offene Fehler`, icon: NotebookPen },
    { view: "progress", label: "Mein Fortschritt", desc: "Schriftlich und mündlich gegen 60 %", icon: TrendingUp },
    { view: "diagnostic", label: "Einstufungstest", desc: "Kurzer Test deiner Bereitschaft", icon: Stethoscope },
    { view: "redemittel", label: "Redemittel & Wortschatz", desc: "Fertige Wendungen für mehr Punkte", icon: Sparkles },
    { view: "coverage", label: "Abdeckung & Material", desc: "Was der Pool abdeckt, in Zahlen", icon: Library },
    { view: "pdfs", label: "PDF-Bibliothek", desc: "Deine Prüfungsdateien an einem Ort", icon: FileText },
    { view: "community", label: "Community & WhatsApp", desc: "Austausch und Sprechpartner", icon: Users },
  ] : [
    { view: "space", label: "مساحة Sprechen مع صديق", desc: "مكالمة صوتية مع طالب آخر بنفس البطاقة", icon: Video },
    { view: "level", label: `مواد ${level} مرتبة`, desc: "الأقسام الخمسة بأجزائها وعدّاداتها", icon: LayoutDashboard },
    { view: "train", label: "بنك التمارين", desc: "Lesen وSprachbausteine وHören", icon: Dumbbell },
    { view: "mock", label: "محاكاة الامتحان الكامل", desc: "300 نقطة بمؤقّتات حقيقية", icon: Timer },
    { view: "partner", label: "ياسمين — شريك المحادثة", desc: "تكلّم بصوتك واحصل على تقييم", icon: MessagesSquare },
    { view: "memo", label: "حزم الحفظ والمراجعة", desc: `حفظت ${memoKnown}/${memoTotal} · ${memoDue} مستحقة اليوم`, icon: Brain },
    { view: "errors", label: "دفتر الأخطاء", desc: `${openErrors.length} خطأ غير متقن`, icon: NotebookPen },
    { view: "progress", label: "تقدّمي والجاهزية", desc: "الكتابي والشفهي مقابل خط 60٪", icon: TrendingUp },
    { view: "diagnostic", label: "تشخيص المستوى", desc: "اختبار قصير يقدّر جاهزيتك", icon: Stethoscope },
    { view: "redemittel", label: "Redemittel والمفردات", desc: "عبارات جاهزة ترفع نقاطك", icon: Sparkles },
    { view: "coverage", label: "التغطية والمواد", desc: "شنو غطينا بالأرقام وشنو ناقص", icon: Library },
    { view: "pdfs", label: "مكتبة PDF", desc: "ملفات امتحاناتك في مكان واحد", icon: FileText },
    { view: "community", label: "المجتمع وواتساب", desc: "تعاون وشركاء Sprechen", icon: Users },
  ];

  /* ---------- visual building blocks ---------- */
  const Ring = ({ value, max, color, size = 112, stroke = 10, center, sub, track = "var(--surface2)" }: {
    value: number; max: number; color: string; size?: number; stroke?: number;
    center: string; sub?: string; track?: string;
  }) => {
    const r = 50; const c = 2 * Math.PI * r;
    const frac = max ? Math.min(1, Math.max(0, value / max)) : 0;
    return (
      <div className="relative shrink-0" style={{ width: size, height: size }} role="img"
        aria-label={`${center}${sub ? ` ${sub}` : ""}`}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth={stroke} stroke={track} />
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth={stroke} strokeLinecap="round"
            stroke={color} strokeDasharray={c} strokeDashoffset={c - frac * c}
            className="transition-all duration-700" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
          <span className="font-display font-black leading-none" dir="ltr"
            style={{ fontSize: size >= 120 ? 30 : size >= 90 ? 22 : 17 }}>{center}</span>
          {sub && <span dir="ltr" className="mt-1 max-w-full text-[11px] font-black leading-tight opacity-80">{sub}</span>}
        </div>
      </div>
    );
  };
  const Head = ({ icon: HIcon, title, sub, badge }: {
    icon: Icon; title: string; sub?: string; badge?: string;
  }) => (
    <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <span className="dash-head-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--panel)] text-[var(--gold)] shadow">
          <HIcon size={22} />
        </span>
        <div className="min-w-0">
          <h2 className="font-display break-words text-xl font-black leading-snug sm:text-2xl">{title}</h2>
          {sub && <p className="mt-0.5 max-w-2xl text-sm font-bold leading-relaxed text-[var(--dim)]">{sub}</p>}
        </div>
      </div>
      {badge && (
        <span className="shrink-0 rounded-full bg-[var(--surface2)] px-3.5 py-2 text-sm font-black">{badge}</span>
      )}
    </div>
  );
  const planColors = ["#B44A2E", "#8a2f4b", "#0B6B52"];
  const planDoneCount = planItems.filter((i) => planChecked.includes(i.id)).length;
  const bestWeekDay = Math.max(0, ...week.map((d) => d.count));

  return (
    <div dir={lang === "de" ? "ltr" : "rtl"} lang={lang} className="pop-in dash min-w-0 pt-4">
      {/* ---------- hero: greeting, overall ring, stat tiles ---------- */}
      <section className="peak-readiness dash-hero zellige relative overflow-hidden rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-xl sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full bg-[var(--gold)] opacity-15 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 start-1/3 h-56 w-56 rounded-full bg-[var(--terra-btn)] opacity-25 blur-3xl" />
        <div className="relative grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-black text-[var(--gold)]">
              <LayoutDashboard size={14} /> {t.dashboard} · telc Deutsch {level}
            </p>
            <h1 className="font-display mt-3 break-words text-3xl font-black leading-snug sm:text-4xl">
              {greeting}{data.personal && data.userName
                ? <>{lang === "de" ? ", " : "، "}<span data-no-translate>{data.userName.split(/\s+/)[0]}</span></>
                : ""}!
            </h1>
            <p className="mt-2 max-w-2xl font-bold leading-relaxed opacity-95">
              {attempts.length ? t.welcomeStarted : t.welcomeNew}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--gold)] px-4 py-2.5 text-sm font-black text-[#1e2a22]">
                {t.currentLevel}: {level}
              </span>
              <button onClick={() => runTarget(continueTarget)}
                className="flex items-center gap-1.5 rounded-full bg-[var(--terra-btn)] px-5 py-2.5 font-black text-white shadow transition hover:brightness-110">
                <Play size={17} /> {t.continueTitle} <Forward size={16} />
              </button>
              <button onClick={() => go("space")}
                className="flex items-center gap-1.5 rounded-full bg-[#0E7A5E] px-5 py-2.5 font-black text-white shadow transition hover:brightness-110">
                <Video size={17} /> {t.spaceTitle}
              </button>
              <button onClick={() => go("level")}
                className="rounded-full border border-white/40 px-5 py-2.5 font-black transition hover:bg-white/10">
                {t.materials} {level}
              </button>
              <button onClick={() => startLevel(otherLevel)}
                className="rounded-full border border-white/40 px-5 py-2.5 font-black transition hover:bg-white/10">
                {t.startLevelLabel} {otherLevel}
              </button>
            </div>
            {data.personal && (
              <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm font-bold text-[var(--gold)]">
                <Check size={16} /> {t.accountSaved}
                {!data.userName && (
                  <button onClick={() => go("profile")}
                    className="rounded-full border border-[var(--gold)]/60 px-3 py-1 font-black transition hover:bg-white/10">
                    {t.addName}
                  </button>
                )}
              </p>
            )}
          </div>

          <div className="dash-hero-stats flex min-w-0 flex-wrap items-center justify-center gap-4 rounded-3xl bg-white/10 p-4 sm:p-5">
            <Ring value={doneItems} max={totalItems} color="var(--gold)" size={140} stroke={11}
              center={pct(completionPct)} sub={t.overall} track="rgba(255,255,255,0.18)" />
            <dl className="grid min-w-[160px] flex-1 grid-cols-1 gap-2 text-sm font-bold sm:flex-none">
              {[
                { icon: ListChecks, v: `${doneItems} / ${totalItems}`, l: t.itemsDone },
                { icon: Flame, v: `${streak} · ${t.today}: ${todayCount}`, l: t.streak },
                { icon: History, v: `${attempts.length}`, l: `${t.attempts} · ${level}` },
              ].map((x) => (
                <div key={x.l} className="flex items-center gap-3 rounded-2xl bg-black/20 px-3 py-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--gold)]">
                    <x.icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <dd className="font-display text-base font-black leading-tight" dir="ltr" style={{ textAlign: lang === "de" ? "left" : "right" }}>{x.v}</dd>
                    <dt className="truncate opacity-85">{x.l}</dt>
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- honest guest state, no blocking ---------- */}
      {!data.personal && (
        <section className="mt-4 rounded-[2rem] border-2 border-[var(--gold)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
          aria-label={t.guestTitle}>
          <div className="flex min-w-0 flex-wrap items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface2)] text-[var(--terra)]">
              <UserRoundPlus size={24} />
            </span>
            <div className="min-w-0 flex-1 basis-64">
              <h2 className="break-words text-xl font-black">{t.guestTitle}</h2>
              <p className="mt-1 font-bold leading-relaxed text-[var(--dim)]">
                {data.authConfigured ? t.guestText : t.guestTextNoAuth}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => go("auth")}
                className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-3 font-black text-[var(--on-accent)] shadow transition hover:brightness-105">
                <UserRoundPlus size={17} /> {data.authConfigured ? t.guestCta : t.authStatus}
              </button>
              <button onClick={() => go("train")}
                className="rounded-full border border-[var(--border)] bg-[var(--surface2)] px-5 py-3 font-black transition hover:shadow">
                {t.continueTraining}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ---------- telc goal card + Sprechen space card ---------- */}
      <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-2">
        <section className="dash-goal min-w-0 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={Target} title={`${t.goalTitle} — ${level}`} sub={t.goalSub} />
          <p className="mt-3 rounded-2xl bg-[var(--surface2)] p-3 text-sm font-black leading-relaxed">{t.goal}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="flex flex-col items-center rounded-3xl border border-[var(--border)] p-4 text-center">
              <Ring value={writtenEst} max={225} color="#0B2D4E" size={112}
                center={`${num(writtenEst)}`} sub={`/ 225`} />
              <p className="mt-2 font-black">{t.written}</p>
              <p className="text-sm font-bold text-[var(--dim)]">
                {t.passFrom} 135 · {writtenStarted}/4 {t.sectionsStarted}
              </p>
            </div>
            <div className="flex flex-col items-center rounded-3xl border border-[var(--border)] p-4 text-center">
              <Ring value={oralEst ?? 0} max={75} color="#0E7A5E" size={112}
                center={oralEst === null ? "—" : num(oralEst)} sub="/ 75" />
              <p className="mt-2 font-black">{t.oral}</p>
              <p className="text-sm font-bold text-[var(--dim)]">
                {t.passFrom} 45{oralEst === null ? ` · ${t.notStarted}` : ""}
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm font-bold leading-relaxed text-[var(--dim)]">{t.readinessNote}</p>
          <button onClick={() => go("progress")}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-5 py-3 font-black transition hover:shadow">
            <TrendingUp size={17} /> {t.readiness} <Forward size={16} />
          </button>
        </section>

        <section className="dash-space relative min-w-0 overflow-hidden rounded-[2rem] p-5 text-white shadow-xl sm:p-6"
          style={{ background: "linear-gradient(135deg,#063f31 0%,#0E7A5E 55%,#146B7A 100%)" }}>
          <div aria-hidden="true" className="pointer-events-none absolute -end-10 -top-14 h-48 w-48 rounded-full bg-white opacity-10 blur-2xl" />
          <div className="relative">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-black">
              <Sparkles size={14} /> {t.spaceEyebrow}
            </p>
            <div className="mt-3 flex min-w-0 flex-wrap items-center gap-4">
              <span className="relative flex shrink-0" aria-hidden="true">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0E7A5E] shadow-lg ring-4 ring-white/25">
                  <UserRound size={28} />
                </span>
                <span className="-ms-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#E9B44C] text-[#1e2a22] shadow-lg ring-4 ring-white/25">
                  <Video size={26} />
                </span>
              </span>
              <h2 className="font-display min-w-0 flex-1 basis-48 break-words text-2xl font-black leading-snug sm:text-3xl">
                {t.spaceTitle}
              </h2>
            </div>
            <p className="mt-3 max-w-xl font-bold leading-relaxed opacity-95">{t.spaceText}</p>
            <ol className="mt-4 grid grid-cols-3 gap-2 text-center text-sm font-black">
              {[
                { icon: Users, l: t.spaceStep1 },
                { icon: Link2, l: t.spaceStep2 },
                { icon: Mic, l: t.spaceStep3 },
              ].map((x, i) => (
                <li key={x.l} className="rounded-2xl bg-white/12 px-2 py-3" style={{ background: "rgba(255,255,255,0.12)" }}>
                  <x.icon size={20} className="mx-auto" />
                  <span className="mt-1 block leading-tight">{i + 1}. {x.l}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button onClick={() => go("space")}
                className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-black text-[#063f31] shadow-xl transition hover:brightness-105">
                <Video size={19} /> {t.spaceCta} <Forward size={17} />
              </button>
              <p className="text-sm font-bold opacity-90">{t.spaceNote}</p>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- five skill cards ---------- */}
      <section className="mt-4 min-w-0 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <Head icon={Award} title={`${t.skills} — ${level}`} sub={t.skillsSub}
          badge={`${doneItems}/${totalItems} · ${pct(completionPct)}`} />
        <ul className="mt-5 grid min-w-0 grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {skills.map((s) => {
            const Icon = SECTION_ICON[s.section];
            const isWeak = s.section === weakest.section && attempts.length > 0;
            return (
              <li key={s.section} className="min-w-0">
                <button onClick={() => go(skillView(s.section))}
                  aria-label={`${s.section}: ${s.done}/${s.total}, ${pct(s.completion * 100)}`}
                  className="dash-skill group flex h-full w-full min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                  <span className="dash-skill-top flex w-full flex-col items-center px-3 pb-3 pt-4 text-white"
                    style={{ background: SECTION_GRAD[s.section] }}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 shadow ring-1 ring-white/40">
                      <Icon size={24} />
                    </span>
                    <b className="mt-2 break-words leading-tight" dir="ltr">{s.section}</b>
                    <span className="text-xs font-black opacity-90" dir="ltr">{s.max} Punkte</span>
                  </span>
                  <span className="flex w-full flex-1 flex-col items-center px-3 py-3">
                    <Ring value={s.done} max={s.total} color={SECTION_COLOR[s.section]} size={86} stroke={9}
                      center={pct(s.completion * 100)} />
                    <span className="mt-2 text-sm font-black">{SECTION_SUB[lang][s.section]}</span>
                    <span className="text-sm font-bold text-[var(--dim)]">{t.doneOf} {s.done}/{s.total}</span>
                    <span className="mt-1 text-xs font-bold leading-relaxed text-[var(--dim)]">
                      {s.best === null
                        ? t.notStarted
                        : `${t.bestAttempt}: ${pct(s.best * 100)} · ${t.estimate}: ${s.estimate === null ? "—" : num(s.estimate)}/${s.max}`}
                    </span>
                    {isWeak && (
                      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--terra-btn)] px-2.5 py-1 text-[11px] font-black text-white">
                        <Target size={12} /> {t.weakestBadge}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- today's plan as task cards ---------- */}
      <section className="mt-4 min-w-0 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <Head icon={CalendarCheck} title={`${t.plan} — ${level}`} sub={t.planSub} />
          <div className="flex shrink-0 items-center gap-2.5">
            <Ring value={planDoneCount} max={planItems.length} color="var(--accent)" size={64} stroke={9}
              center={`${planDoneCount}/${planItems.length}`} />
            <span className="max-w-[110px] text-sm font-black leading-tight">
              {planDoneCount === planItems.length ? t.planAllDone : t.planProgress}
            </span>
          </div>
        </div>
        <ul className="mt-5 grid min-w-0 gap-3 md:grid-cols-3">
          {planItems.map((item, i) => {
            const checked = planChecked.includes(item.id);
            return (
              <li key={item.id}
                className={`dash-plan relative flex min-w-0 flex-col overflow-hidden rounded-3xl border-2 p-4 transition ${checked ? "border-[var(--good)] bg-[var(--surface2)]" : "border-[var(--border)] hover:shadow-md"}`}>
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5"
                  style={{ background: checked ? "var(--good)" : planColors[i] }} />
                <div className="flex min-w-0 items-start gap-2.5 pt-1">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow"
                    style={{ background: checked ? "var(--good-btn)" : planColors[i] }}>
                    {checked ? <Check size={22} /> : <item.icon size={21} />}
                  </span>
                  <h3 className={`min-w-0 flex-1 break-words font-black leading-snug ${checked ? "line-through opacity-60" : ""}`}>
                    {i + 1}. {item.title}
                  </h3>
                  <input type="checkbox" checked={checked} onChange={() => togglePlan(item.id)}
                    aria-label={`${t.markDone}: ${item.title}`}
                    className="mt-1 h-6 w-6 shrink-0 cursor-pointer accent-[#14532d]" />
                </div>
                <button onClick={item.action} className="mt-2 flex-1 text-start"
                  aria-label={`${t.openNow}: ${item.title}`}>
                  <span className="block break-words text-sm font-bold leading-relaxed text-[var(--dim)]">
                    {item.desc}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-black text-[var(--on-accent)]">
                    {t.openNow} <Forward size={15} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- weekly activity columns + continue ---------- */}
      <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-2">
        <section className="min-w-0 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={CalendarClock} title={t.activity} sub={t.activitySub}
            badge={`${weekTotal} ${t.weekAttempts}`} />
          <div className="mt-5 flex h-44 items-end gap-1.5 rounded-3xl bg-[var(--surface2)] px-3 pb-3 pt-4 sm:gap-2.5" dir="ltr"
            role="img" aria-label={`${t.activity}: ${weekTotal} ${t.weekAttempts}`}>
            {week.map((d) => (
              <div key={d.key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-sm font-black ${d.count ? "bg-[var(--surface)] shadow-sm" : "text-[var(--dim)]"}`}>
                  {d.count}
                </span>
                <div className="dash-col w-full max-w-11 rounded-t-2xl rounded-b-md transition-all"
                  style={{
                    height: `${d.count ? Math.max(16, (d.count / maxWeek) * 92) : 7}px`,
                    background: d.isToday
                      ? "linear-gradient(180deg,#d97a4e,var(--terra-btn))"
                      : "linear-gradient(180deg,var(--gold),var(--accent))",
                    opacity: d.count ? 1 : 0.22,
                  }} />
                <span className={`w-full truncate text-center text-[11px] font-black ${d.isToday ? "text-[var(--terra)]" : "text-[var(--dim)]"}`}
                  dir={lang === "de" ? "ltr" : "rtl"}>
                  {d.isToday ? t.today : new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d.date)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-sm font-black">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2">
              <Flame size={16} className="text-[var(--terra)]" /> {streak} {t.dayUnit} · {t.streak}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2">
              <TrendingUp size={16} className="text-[var(--terra)]" /> {t.bestDay}: {bestWeekDay}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3.5 py-2">
              {t.today}: {todayCount}
            </span>
          </div>
          {weekTotal === 0 && <p className="mt-2 text-sm font-bold text-[var(--dim)]">{t.noActivity}</p>}
        </section>

        <section className="flex min-w-0 flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={History} title={t.lastActivity} />
          {last ? (
            <div className="mt-4 min-w-0 rounded-3xl bg-[var(--surface2)] p-4">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-black ${last.mode === "mock" ? "bg-[var(--terra-btn)] text-white" : "bg-[var(--surface)]"}`}>
                  {last.mode === "mock" ? t.mock : t.practice}
                </span>
                <span className="text-sm font-black text-[var(--terra)]" dir="ltr">{last.section}</span>
                <span className="ms-auto text-sm font-bold text-[var(--dim)]">
                  {parseDate(last.createdAt) ? fmtDate(parseDate(last.createdAt) as Date, true) : ""}
                </span>
              </div>
              <p className="mt-2 break-words font-black leading-relaxed">{attemptTitle(last)}</p>
              <p className="mt-1 font-bold text-[var(--dim)]" dir="ltr">
                {last.correct}/{last.total} · {num(last.points)}/{num(last.maxPoints)} P.
                {last.maxPoints ? ` · ${pct((last.points / last.maxPoints) * 100)}` : ""}
              </p>
            </div>
          ) : (
            <p className="mt-4 rounded-3xl border border-dashed border-[var(--border)] p-4 font-bold text-[var(--dim)]">
              {t.noLast}
            </p>
          )}

          <h3 className="mt-5 flex items-center gap-2 text-lg font-black">
            <Play size={19} className="shrink-0 text-[var(--terra)]" /> {t.continueTitle}
          </h3>
          <p className="mt-1 text-sm font-bold leading-relaxed text-[var(--dim)]">
            {continueTarget.kind === "mock" && doneItems >= totalItems && totalItems > 0
              ? t.allDone : t.continueSub}
          </p>
          <button onClick={() => runTarget(continueTarget)}
            className="dash-continue mt-3 flex min-w-0 flex-1 flex-wrap items-center gap-3 rounded-3xl border-2 border-[var(--gold)] p-4 text-start transition hover:shadow-lg"
            style={{ background: "linear-gradient(120deg,color-mix(in srgb,var(--gold) 16%,var(--surface)),var(--surface))" }}>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--gold)] text-[#1e2a22] shadow-lg">
              <Play size={26} />
            </span>
            <span className="min-w-0 flex-1 basis-52">
              <span className="block text-xs font-black text-[var(--terra)]">{t.startHere}</span>
              <span className="block break-words font-black leading-relaxed">{targetTitle(continueTarget)}</span>
              <span className="mt-0.5 block text-sm font-bold text-[var(--dim)]" dir="ltr">{targetMeta(continueTarget)}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
              {t.openNow} <Forward size={17} />
            </span>
          </button>
        </section>
      </div>

      {/* ---------- errors / memo / last mock ---------- */}
      <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-3">
        <section className="flex min-w-0 flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={NotebookPen} title={t.errorsTitle} />
          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-3xl bg-[var(--surface2)] px-2 py-4">
              <span className="font-display block text-3xl font-black text-[var(--bad)]" dir="ltr">{openErrors.length}</span>
              <span className="text-xs font-bold text-[var(--dim)]">{t.openErrors} · {level}</span>
            </div>
            <div className="rounded-3xl bg-[var(--surface2)] px-2 py-4">
              <span className="font-display block text-3xl font-black text-[var(--good)]" dir="ltr">{masteredErrors}</span>
              <span className="text-xs font-bold text-[var(--dim)]">{t.mastered}</span>
            </div>
          </div>
          {errorSections.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {errorSections.map(([section, count]) => (
                <span key={section} className="rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-black" dir="ltr">
                  {section} · {count}
                </span>
              ))}
            </div>
          )}
          <div className="mt-3 flex-1">
            {openErrors[0] ? (
              <>
                <p className="text-xs font-black text-[var(--terra)]">{t.latestError}</p>
                <p className="mt-1 break-words font-bold leading-relaxed">
                  {lang === "de"
                    ? `${openErrors[0].section}${parseDate(openErrors[0].createdAt) ? ` · ${fmtDate(parseDate(openErrors[0].createdAt) as Date)}` : ""}`
                    : openErrors[0].exerciseTitle}
                </p>
                {lang === "ar" && (
                  <p className="mt-1 line-clamp-2 break-words text-sm font-bold text-[var(--dim)]" dir="ltr" lang="de">
                    {openErrors[0].question}
                  </p>
                )}
              </>
            ) : (
              <p className="flex items-start gap-2 font-bold leading-relaxed text-[var(--dim)]">
                <Check size={19} className="mt-0.5 shrink-0 text-[var(--good)]" /> {t.noOpenErrors}
              </p>
            )}
          </div>
          <button onClick={() => go("errors")}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-3 font-black text-[var(--on-accent)] transition hover:brightness-105">
            {t.openErrorsBook} <Forward size={16} />
          </button>
        </section>

        <section className="flex min-w-0 flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={Brain} title={t.memoTitle} />
          <div className="mt-4 flex items-center justify-center gap-4">
            <Ring value={memoKnown} max={memoTotal} color="var(--accent)" size={104}
              center={`${memoKnown}/${memoTotal}`} sub={t.memoKnown} />
            <div className="rounded-3xl bg-[var(--surface2)] px-4 py-4 text-center">
              <span className={`font-display block text-3xl font-black ${memoDue ? "text-[var(--bad)]" : "text-[var(--good)]"}`} dir="ltr">
                {memoDue}
              </span>
              <span className="text-xs font-bold text-[var(--dim)]">{t.memoDue}</span>
            </div>
          </div>
          <p className="mt-3 flex-1 text-sm font-bold leading-relaxed text-[var(--dim)]">
            {t.memoNote}
            {memoDue > 0
              ? ` ${memoDue} ${t.dueReviews}.`
              : ` ${t.noDue}${nextDue ? ` ${t.nextReview}: ${fmtDate(nextDue)}.` : ""}`}
            {!data.personal && (lang === "de"
              ? " Als Gast bleiben deine Markierungen nur in diesem Browser."
              : " كزائر تبقى علاماتك في متصفحك فقط.")}
          </p>
          <button onClick={() => go("memo")}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-3 font-black text-[var(--on-accent)] transition hover:brightness-105">
            {t.openMemo} <Forward size={16} />
          </button>
        </section>

        <section className="flex min-w-0 flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <Head icon={Timer} title={t.mockTitle} />
          {latestMockDate && mockParts.length ? (
            <>
              <p className="mt-3 font-black">
                {fmtDate(latestMockDate)} · {mockParts.length} {t.recordedParts}
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--dim)]">
                {mockBySection.length}/5 {t.sectionsCovered} · {t.recordedTotal}:{" "}
                <span dir="ltr">{num(mockPoints)}/{num(mockMax)} P.</span>
              </p>
              <ul className="mt-3 flex-1 space-y-1.5">
                {mockBySection.map((r) => (
                  <li key={r.section}
                    className="flex min-w-0 items-center justify-between gap-2 rounded-2xl bg-[var(--surface2)] px-3 py-2 text-sm font-black">
                    <span className="min-w-0 truncate" dir="ltr">{r.section}</span>
                    <span className="shrink-0" dir="ltr">{num(r.points)}/{num(r.max)} P.</span>
                  </li>
                ))}
              </ul>
              {mockComplete && (
                <p className={`mt-3 rounded-2xl p-3 text-sm font-black leading-relaxed ${mockWrittenPoints >= 135 && mockOralPoints >= 45 ? "bg-[var(--good-btn)] text-white" : "bg-[var(--surface2)]"}`}>
                  {mockWrittenPoints >= 135 && mockOralPoints >= 45 ? t.mockPass : t.mockFail}
                  <span className="block" dir="ltr">
                    {num(mockWrittenPoints)}/225 · {num(mockOralPoints)}/75
                  </span>
                </p>
              )}
              <p className="mt-3 text-xs font-bold leading-relaxed text-[var(--dim)]">{t.mockNote}</p>
            </>
          ) : (
            <p className="mt-3 flex-1 rounded-3xl border border-dashed border-[var(--border)] p-4 font-bold leading-relaxed text-[var(--dim)]">
              {t.noMock}
            </p>
          )}
          <button onClick={() => go("mock")}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--terra-btn)] px-5 py-3 font-black text-white transition hover:brightness-110">
            <Timer size={17} /> {t.newMock} {level}
          </button>
        </section>
      </div>

      {/* ---------- quick links ---------- */}
      <h2 className="font-display mt-8 text-2xl font-black">{t.quickLinks}</h2>
      <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {quickLinks.map((link) => (
          <button key={link.view} onClick={() => go(link.view)}
            className={`flex min-w-0 items-center gap-3 rounded-3xl border p-4 text-start shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${link.view === "space" ? "border-[#0E7A5E] bg-[#0E7A5E] text-white" : "border-[var(--border)] bg-[var(--surface)]"}`}>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${link.view === "space" ? "bg-white text-[#0E7A5E]" : "bg-[var(--accent)] text-[var(--on-accent)]"}`}>
              <link.icon size={21} />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block break-words leading-snug">{link.label}</b>
              <span className={`block break-words text-sm font-bold leading-snug ${link.view === "space" ? "opacity-90" : "text-[var(--dim)]"}`}>{link.desc}</span>
            </span>
            <Forward size={17} className={`shrink-0 ${link.view === "space" ? "" : "text-[var(--dim)]"}`} />
          </button>
        ))}
      </div>

      <p className="mt-6 break-words text-center text-xs font-bold leading-relaxed text-[var(--dim)]">
        {t.disclaimer}
      </p>
    </div>
  );
}

export default DashboardView;
