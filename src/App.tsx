import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen, Headphones, PenLine, MessagesSquare, Puzzle, Timer, Target,
  Library, NotebookPen, TrendingUp, Home, Dumbbell, Play, Square, Check,
  X, ChevronLeft, ChevronRight, Upload, Trash2, Sparkles, CalendarCheck, Stethoscope,
  Award, RotateCcw, Eye, EyeOff, FileText, Volume2, Brain, CalendarClock,
  LayoutDashboard, Users, MessageCircle, Map as MapIcon, Menu, UserRound, ShieldCheck, Scale, Info, Mail, Settings2 as SettingsIcon, Sun, Moon, Palette, Route, GraduationCap, ListChecks, CircleHelp, UserRoundPlus,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { AuthBar } from "./AuthBar";
import { AuthPage, ProfilePage, type AuthMode } from "./AuthPages";
import { InfoPageView } from "./LegalPages";
import { EXAM_STRATEGIES } from "./exam-strategy";
import {
  EXAM, EXERCISES, WRITING_TASKS, SPEAKING_CARDS, REDEMITTEL, VOCAB, MEMO_PACKS_B1,
  type Exercise, type Level, type Section, type WritingTask, type SpeakingCard
} from "./content";
import { Lion, LION_LINES, type LionMood } from "./Lion";
import { BrandLockup } from "./Brand";
import { PartnerView } from "./Partner";
import { ExerciseAssistant, WritingAssistant, SpeakingAssistant } from "./Assistant";
import { PanoramicHero, PromoFilmModal, CommunityView, WhatsAppButton, FloatingWhatsApp } from "./Showcase";

// قراءة ملف PDF المختار كـ base64 قبل رفعه إلى Supabase Storage
async function fileToBase64(file: File): Promise<{ dataBase64: string; mimeType: string }> {
  const buf = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  for (let i = 0; i < buf.length; i += 0x8000) binary += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return { dataBase64: btoa(binary), mimeType: file.type };
}

type State = ApiResponse<typeof api, "getState">;
type WritingFeedback = ApiResponse<typeof api, "correctWriting">["feedback"];
type SpeakingFeedback = ApiResponse<typeof api, "evaluateSpeaking">["feedback"];
type View = "home" | "dashboard" | "level" | "section" | "community" | "train" | "exercise" | "mock" | "schreiben" | "sprechen" | "redemittel" | "diagnostic" | "errors" | "pdfs" | "progress" | "coverage" | "memo" | "partner" | "auth" | "profile" | "privacy" | "terms" | "about" | "contact";

const SECTION_ICON: Record<Section, typeof BookOpen> = {
  Lesen: BookOpen, Sprachbausteine: Puzzle, Hören: Headphones, Schreiben: PenLine, Sprechen: MessagesSquare,
};
// لون مميز لكل مادة من لوحة Atlas Peak، بدرجات داكنة كافية لنص أبيض فوقها
const SECTION_COLOR: Record<Section, string> = {
  Lesen: "#0B2D4E", Sprachbausteine: "#B44A2E", Hören: "#146B7A",
  Schreiben: "#96690F", Sprechen: "#0E7A5E",
};
const SECTION_AR: Record<Section, string> = {
  Lesen: "القراءة", Sprachbausteine: "القواعد والمفردات", Hören: "الاستماع", Schreiben: "الكتابة", Sprechen: "المحادثة",
};

function useCountdown(totalSeconds: number, running: boolean) {
  const [left, setLeft] = useState(totalSeconds);
  useEffect(() => { setLeft(totalSeconds); }, [totalSeconds]);
  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [running, left]);
  return left;
}
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

let speechRun = 0;
function speakGerman(lines: string[], onEnd: () => void, onProgress?: (current: number, total: number) => void) {
  const clean = lines.map((l) => l.trim()).filter(Boolean);
  if (!("speechSynthesis" in window) || clean.length === 0) { onEnd(); return; }
  const run = ++speechRun;
  window.speechSynthesis.cancel();
  let rate = 0.92;
  try { rate = Math.min(1.1, Math.max(0.7, Number(localStorage.getItem("atlas-speech-rate") ?? "0.92") || 0.92)); } catch { /* ignore */ }
  const start = () => {
    if (run !== speechRun) return;
    const voices = window.speechSynthesis.getVoices();
    const de = voices.find((v) => v.lang.toLowerCase().startsWith("de-de"))
      ?? voices.find((v) => v.lang.toLowerCase().startsWith("de"));
    let index = 0;
    let finished = false;
    const finish = () => { if (!finished && run === speechRun) { finished = true; onEnd(); } };
    const next = () => {
      if (run !== speechRun) return;
      if (index >= clean.length) { finish(); return; }
      const u = new SpeechSynthesisUtterance(clean[index]);
      index += 1;
      onProgress?.(index, clean.length);
      u.lang = "de-DE";
      if (de) u.voice = de;
      u.rate = rate;
      u.onend = next;
      u.onerror = (e) => { if (e.error === "canceled" || e.error === "interrupted") finish(); else next(); };
      window.speechSynthesis.speak(u);
      // بعض متصفحات الهاتف توقف النطق الطويل؛ resume دوري يحافظ على التشغيل.
      window.setTimeout(() => { if (run === speechRun && window.speechSynthesis.paused) window.speechSynthesis.resume(); }, 250);
    };
    next();
  };
  // الأصوات قد لا تكون جاهزة عند أول ضغطة، خصوصًا في الهاتف.
  if (window.speechSynthesis.getVoices().length > 0) start();
  else {
    let started = false;
    const once = () => { if (!started) { started = true; start(); } };
    window.speechSynthesis.addEventListener("voiceschanged", once, { once: true });
    window.setTimeout(once, 700);
  }
}

export function App() {
  const queryClient = useQueryClient();
  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const [level, setLevel] = useState<Level>("B1");
  const [view, setView] = useState<View>(() => {
    const q = new URLSearchParams(window.location.search).get("view");
    if (window.location.hash.includes("type=recovery") || q === "reset") return "auth";
    return (["auth", "profile", "privacy", "terms", "about", "contact"].includes(q ?? "") ? q : "home") as View;
  });
  const [authMode, setAuthMode] = useState<AuthMode>(() =>
    window.location.hash.includes("type=recovery") || new URLSearchParams(window.location.search).get("view") === "reset" ? "reset" : "login");
  const [sectionSel, setSectionSel] = useState<Section>("Lesen");
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);
  const [sprechenCardId, setSprechenCardId] = useState<string | null>(null);
  const [mood, setMood] = useState<LionMood>("welcome");
  const [menuOpen, setMenuOpen] = useState(false);
  // الوضع الأبيض/الداكن: القيمة الابتدائية من سكربت index.html (اختيار محفوظ أو تفضيل النظام)
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.background = next === "dark" ? "#071c30" : "#ffffff";
    document.getElementById("theme-color-meta")?.setAttribute("content", next === "dark" ? "#06182b" : "#ffffff");
    try { localStorage.setItem("atlas-theme", next); } catch { /* ignore */ }
  };
  // مظهر Atlas Peak الجديد خيار ثانٍ مستقل عن الوضع الأبيض/الداكن
  const [design, setDesign] = useState<"classic" | "peak">(() =>
    document.documentElement.dataset.design === "peak" ? "peak" : "classic");
  const [designMenuOpen, setDesignMenuOpen] = useState(false);
  const designMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.documentElement.dataset.design = design;
    document.documentElement.style.background = design === "peak"
      ? (theme === "dark" ? "#071426" : "#fbf5e8")
      : (theme === "dark" ? "#071c30" : "#ffffff");
    try { localStorage.setItem("atlas-design", design); } catch { /* التفضيل يبقى لهذه الجلسة */ }
  }, [design, theme]);
  useEffect(() => {
    if (!designMenuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!designMenuRef.current?.contains(e.target as Node)) setDesignMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDesignMenuOpen(false); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [designMenuOpen]);
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const go = (v: View) => { setView(v); setMenuOpen(false); window.scrollTo({ top: 0 }); if (v !== "mock") setMood("welcome"); };
  const openExercise = (ex: Exercise) => { setActiveExercise(ex); setMood("thinking"); go("exercise"); };
  const startLevel = (l: Level) => { setLevel(l); go("level"); };
  const goSection = (s: Section) => { setSectionSel(s); go("section"); };
  const openSprechen = (cardId?: string) => { setSprechenCardId(cardId ?? null); go("sprechen"); };

  const nav: { view: View; label: string; icon: typeof Home }[] = [
    { view: "home", label: "الرئيسية", icon: Home },
    { view: "dashboard", label: "لوحتي", icon: LayoutDashboard },
    { view: "level", label: "المواد", icon: MapIcon },
    { view: "mock", label: "المحاكاة", icon: Timer },
    { view: "community", label: "المجتمع", icon: Users },
  ];
  const desktopNav: { view: View; label: string; icon: typeof Home; cls: string }[] = [
    { view: "home", label: "الرئيسية", icon: Home, cls: "" },
    { view: "dashboard", label: "لوحتي", icon: LayoutDashboard, cls: "" },
    { view: "level", label: "المواد", icon: MapIcon, cls: "" },
    { view: "train", label: "بنك التمارين", icon: Dumbbell, cls: "hidden 2xl:flex" },
    { view: "mock", label: "المحاكاة", icon: Timer, cls: "" },
    { view: "partner", label: "ياسمين", icon: MessagesSquare, cls: "hidden 2xl:flex" },
    { view: "community", label: "المجتمع", icon: Users, cls: "" },
  ];
  const menuNav: { view: View; label: string; icon: typeof Home }[] = [
    ...nav,
    { view: "train", label: "بنك التمارين", icon: Dumbbell },
    { view: "partner", label: "ياسمين — شريك المحادثة", icon: MessagesSquare },
    { view: "memo", label: "حزم الحفظ", icon: Brain },
    { view: "errors", label: "دفتر الأخطاء", icon: NotebookPen },
    { view: "progress", label: "تقدّمي", icon: TrendingUp },
    { view: "diagnostic", label: "تشخيص المستوى", icon: Stethoscope },
    { view: "redemittel", label: "Redemittel والمفردات", icon: Sparkles },
    { view: "coverage", label: "التغطية والمواد", icon: Library },
    { view: "pdfs", label: "مكتبة PDF", icon: FileText },
    { view: "auth", label: "دخول / إنشاء حساب", icon: UserRound },
    { view: "profile", label: "ملفي وإعداداتي", icon: SettingsIcon },
    { view: "about", label: "من نحن", icon: Info },
    { view: "contact", label: "اتصل بنا", icon: Mail },
    { view: "privacy", label: "الخصوصية", icon: ShieldCheck },
    { view: "terms", label: "شروط الاستعمال", icon: Scale },
  ];

  return (
    <div dir="rtl" lang="ar" className="min-h-screen text-[var(--text)]">
      {/* شريط تنقل احترافي: زجاجي ثابت، شعار وروابط وحالة نشطة وإجراءات */}
      <header className="sticky top-0 z-40 pt-safe">
        <div className="mx-auto max-w-[1440px] px-3 pt-2 sm:px-5 lg:px-8">
          <div className="nav-glass relative rounded-3xl text-[var(--nav-text)] shadow-xl ring-1 ring-[var(--nav-border)]">
            <div className="german-ribbon h-1 rounded-t-3xl" aria-hidden="true" />
            <div className="flex items-center gap-1.5 px-2 py-2.5 sm:gap-3 sm:px-4">
              <button onClick={() => go("home")} aria-label="Atlas Deutsch — الصفحة الرئيسية"
                className="flex shrink-0 items-center text-start">
                <BrandLockup size={44} tone={theme === "dark" ? "dark" : "light"} tagline="telc B1 · B2 Vorbereitung" hideTaglineOnMobile />
              </button>

              <nav className="mx-auto hidden min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] lg:flex" aria-label="التنقل الرئيسي">
                {desktopNav.map((n) => (
                  <button key={n.view} onClick={() => go(n.view)} aria-current={view === n.view ? "page" : undefined}
                    className={`${n.cls} relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-black transition xl:px-3.5 ${
                      view === n.view ? "bg-[var(--gold)] text-[#1e2a22] shadow" : "opacity-90 hover:bg-[var(--nav-chip-hover)] hover:opacity-100"}`}>
                    <n.icon size={17} strokeWidth={2.2} /> {n.label}
                  </button>
                ))}
              </nav>

              <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-1.5 lg:ms-0">
                <div className="hidden items-center gap-0.5 rounded-full bg-[var(--nav-chip)] p-1 min-[420px]:flex" role="group" aria-label="اختيار المستوى">
                  {(["B1", "B2"] as Level[]).map((l) => (
                    <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l}
                      className={`rounded-full px-3 py-1 font-black transition ${level === l ? "bg-[var(--gold)] text-[#1e2a22]" : "text-[var(--nav-text)] hover:bg-[var(--nav-chip-hover)]"}`}>
                      {l}
                    </button>
                  ))}
                </div>
                <button onClick={() => go("community")} aria-label="مجموعة Atlas Deutsch على واتساب — تعاون واستفسارات، قريبًا"
                  className="hidden items-center gap-1.5 rounded-full bg-[#147a3f] px-3.5 py-2 text-sm font-black text-white shadow transition hover:bg-[#0f6534] xl:flex">
                  <MessageCircle size={17} strokeWidth={2.2} /> واتساب
                  <span className="rounded-full bg-white/25 px-1.5 text-[10px] font-black">قريبًا</span>
                </button>
                <button onClick={() => startLevel(level)}
                  className="hidden items-center gap-1 rounded-full bg-[var(--terra-btn)] px-4 py-2 text-sm font-black text-white shadow transition hover:brightness-110 2xl:flex">
                  ابدأ {level} <ChevronLeft size={16} strokeWidth={2.4} />
                </button>
                <button onClick={() => go("auth")} aria-label="تسجيل الدخول أو إنشاء حساب"
                  className="hidden h-10 items-center gap-1.5 rounded-full bg-[var(--nav-chip)] px-3 text-sm font-black transition hover:bg-[var(--nav-chip-hover)] min-[1600px]:flex">
                  <UserRound size={18} /> <span className="hidden md:inline">حسابي</span>
                </button>
                <div ref={designMenuRef} className="relative shrink-0">
                  <button onClick={() => setDesignMenuOpen((v) => !v)} aria-expanded={designMenuOpen}
                    aria-haspopup="menu" aria-label="المظهر: اختيار التصميم"
                    className="flex h-10 items-center gap-1.5 rounded-full bg-[var(--nav-chip)] px-2.5 text-sm font-black transition hover:bg-[var(--nav-chip-hover)] sm:px-3.5">
                    <Palette size={18} /> <span className="hidden min-[430px]:inline">المظهر</span>
                  </button>
                  {designMenuOpen && (
                    <div role="menu" aria-label="اختيار مظهر الموقع"
                      className="pop-in absolute end-0 top-[calc(100%+0.6rem)] z-50 w-64 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text)] shadow-2xl">
                      {([
                        { value: "classic", label: "التصميم الحالي", desc: "الهوية والمظهر المعتادان" },
                        { value: "peak", label: "Atlas Peak الجديد", desc: "بطاقات ملونة وأقواس وزليج" },
                      ] as const).map((option) => (
                        <button key={option.value} role="menuitemradio" aria-checked={design === option.value}
                          onClick={() => { setDesign(option.value); setDesignMenuOpen(false); }}
                          className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-start transition ${design === option.value ? "bg-[var(--surface2)] ring-1 ring-[var(--gold)]" : "hover:bg-[var(--surface2)]"}`}>
                          <span className="flex shrink-0 -space-x-1" dir="ltr" aria-hidden="true">
                            <span className={`h-5 w-5 rounded-full ring-2 ring-[var(--surface)] ${option.value === "peak" ? "bg-[#0E7A5E]" : "bg-[#0B2D4E]"}`} />
                            <span className={`h-5 w-5 rounded-full ring-2 ring-[var(--surface)] ${option.value === "peak" ? "bg-[#E9B44C]" : "bg-[#C85A3C]"}`} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <b className="block">{option.label}</b>
                            <span className="block text-xs font-bold text-[var(--dim)]">{option.desc}</span>
                          </span>
                          {design === option.value && <Check size={19} className="shrink-0 text-[var(--accent)]" aria-label="المختار" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button onClick={toggleTheme} aria-pressed={theme === "dark"}
                  aria-label={theme === "dark" ? "التبديل إلى الوضع الأبيض" : "التبديل إلى الوضع الداكن"}
                  title={theme === "dark" ? "الوضع الأبيض" : "الوضع الداكن"}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--nav-chip)] transition hover:bg-[var(--nav-chip-hover)]">
                  {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                </button>
                <button onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen}
                  aria-label={menuOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--nav-chip)] transition hover:bg-[var(--nav-chip-hover)] lg:hidden">
                  {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
              </div>
            </div>

            {menuOpen && (
              <nav className="pop-in border-t border-[var(--nav-border)] px-3 pb-4 pt-3 lg:hidden" aria-label="قائمة التنقل">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {menuNav.map((n) => (
                    <button key={n.view} onClick={() => go(n.view)} aria-current={view === n.view ? "page" : undefined}
                      className={`flex items-center gap-2 rounded-2xl px-3 py-2.5 text-start text-sm font-black transition ${
                        view === n.view ? "bg-[var(--gold)] text-[#1e2a22]" : "bg-[var(--nav-chip)] hover:bg-[var(--nav-chip-hover)]"}`}>
                      <n.icon size={18} strokeWidth={2.2} className="shrink-0" /> {n.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={() => startLevel(level)}
                    className="flex items-center gap-1 rounded-full bg-[var(--terra-btn)] px-5 py-2.5 font-black text-white shadow">
                    ابدأ تدريب {level} <ChevronLeft size={17} />
                  </button>
                  <button onClick={() => go("community")} aria-label="مجموعة Atlas Deutsch على واتساب — قريبًا"
                    className="flex items-center gap-1.5 rounded-full bg-[#147a3f] px-5 py-2.5 font-black text-white shadow">
                    <MessageCircle size={18} /> مجموعة واتساب
                    <span className="rounded-full bg-white/25 px-1.5 text-[10px] font-black">قريبًا</span>
                  </button>
                </div>
              </nav>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-3 pb-28 sm:px-5 md:pb-12 lg:px-8">
        <AuthBar onAuth={() => go("auth")} onProfile={() => go("profile")} />
        {(view === "auth") && <AuthPage key={authMode} initialMode={authMode} onTrain={() => startLevel(level)} onProfile={() => go("profile")} />}
        {view === "profile" && <ProfilePage onTrain={() => startLevel(level)} onAuth={() => go("auth")} />}
        {(view === "privacy" || view === "terms" || view === "about" || view === "contact") && (
          <InfoPageView page={view} onCommunity={() => go("community")} onTrain={() => startLevel(level)} />
        )}
        {state.isPending && !["auth", "profile", "privacy", "terms", "about", "contact"].includes(view) && <p className="py-16 text-center font-bold">أطلس كيجهّز ليك المنصة…</p>}
        {state.error && (
          <div className="py-16 text-center">
            <p className="font-bold">تعذّر تحميل بياناتك.</p>
            <button className="mt-3 rounded-full bg-[var(--accent)] px-5 py-2 font-bold text-[var(--on-accent)]" onClick={() => state.refetch()}>عاود المحاولة</button>
          </div>
        )}
        {state.data && (
          <>
            {view === "home" && <HomeView level={level} data={state.data} go={go} openExercise={openExercise} startLevel={startLevel} goSection={goSection} />}
            {view === "dashboard" && <DashboardView level={level} data={state.data} go={go} openExercise={openExercise} startLevel={startLevel} />}
            {view === "level" && <LevelView level={level} data={state.data} go={go} startLevel={startLevel} goSection={goSection} />}
            {view === "section" && <SectionView key={`${level}-${sectionSel}`} level={level} section={sectionSel} data={state.data} go={go} openExercise={openExercise} onOpenSprechen={openSprechen} />}
            {view === "community" && <CommunityView onStart={startLevel} onPartner={() => go("partner")} />}
            {view === "train" && <TrainView level={level} data={state.data} openExercise={openExercise} go={go} />}
            {view === "exercise" && activeExercise && (
              <ExerciseRunner key={activeExercise.id} exercise={activeExercise} mode="practice"
                setMood={setMood} onSaved={invalidate} onBack={() => go("train")} />
            )}
            {view === "mock" && <MockView key={level} level={level} data={state.data} setMood={setMood} onSaved={invalidate} go={go} />}
            {view === "coverage" && <CoverageView key={level} data={state.data} go={go} initialLevel={level} />}
            {view === "schreiben" && <SchreibenView key={level} level={level} data={state.data} setMood={setMood} onSaved={invalidate} />}
            {view === "sprechen" && <SprechenView key={`${level}-${sprechenCardId ?? "all"}`} level={level} data={state.data} setMood={setMood} onSaved={invalidate} goPartner={() => go("partner")} goCommunity={() => go("community")} initialCardId={sprechenCardId} />}
            {view === "partner" && <PartnerView key={level} level={level} data={state.data} setMood={setMood} onSaved={invalidate} goSprechen={() => go("sprechen")} />}
            {view === "redemittel" && <RedemittelView level={level} />}
            {view === "memo" && <MemoView data={state.data} openExercise={openExercise} go={go} onSaved={invalidate} />}
            {view === "diagnostic" && <DiagnosticView key={level} level={level} setMood={setMood} onSaved={invalidate} go={go} />}
            {view === "errors" && <ErrorsView data={state.data} level={level} onSaved={invalidate} />}
            {view === "pdfs" && <PdfsView data={state.data} onSaved={invalidate} />}
            {view === "progress" && <ProgressView data={state.data} level={level} go={go} />}
          </>
        )}
        <footer className="mt-14 overflow-hidden rounded-[2rem] bg-[var(--panel)] text-[var(--panel-text)] shadow-lg">
          <div className="german-ribbon h-1.5" aria-hidden="true" />
          <div className="zellige grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:p-10">
            <div>
              <p>
                <BrandLockup size={52} tone="dark" tagline="telc B1 · B2 Vorbereitung" />
              </p>
              <p className="mt-3 max-w-sm font-bold leading-relaxed opacity-90">
                تحضير telc B1 وB2 بنظام الامتحان نفسه وبشرح الدارجة، من المغرب حتى برلين.
              </p>
              <p className="mt-2 text-sm font-bold opacity-75" dir="ltr">Lesen · Sprachbausteine · Hören · Schreiben · Sprechen</p>
            </div>
            <nav aria-label="مواد الامتحان في أسفل الصفحة">
              <h2 className="font-black text-[var(--gold)]">مواد الامتحان</h2>
              <ul className="mt-3 space-y-2 font-bold">
                <li><button onClick={() => go("level")} className="hover:underline">مواد {level} مرتبة بالأجزاء</button></li>
                <li><button onClick={() => go("train")} className="hover:underline">بنك التمارين الكامل</button></li>
                <li><button onClick={() => go("mock")} className="hover:underline">محاكاة الامتحان الكامل</button></li>
                <li><button onClick={() => go("diagnostic")} className="hover:underline">تشخيص المستوى</button></li>
                <li><button onClick={() => go("coverage")} className="hover:underline">التغطية والمواد بالأرقام</button></li>
              </ul>
            </nav>
            <nav aria-label="أدوات الطالب في أسفل الصفحة">
              <h2 className="font-black text-[var(--gold)]">أدوات الطالب</h2>
              <ul className="mt-3 space-y-2 font-bold">
                <li><button onClick={() => go("dashboard")} className="hover:underline">لوحة الطالب والمسار اليومي</button></li>
                <li><button onClick={() => go("partner")} className="hover:underline">ياسمين — شريك المحادثة</button></li>
                <li><button onClick={() => go("memo")} className="hover:underline">حزم الحفظ والمراجعة</button></li>
                <li><button onClick={() => go("errors")} className="hover:underline">دفتر الأخطاء</button></li>
                <li><button onClick={() => go("progress")} className="hover:underline">تقدّمي والجاهزية</button></li>
              </ul>
            </nav>
            <div>
              <h2 className="font-black text-[var(--gold)]">ابدأ دابا</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => startLevel("B1")} className="rounded-full bg-[var(--gold)] px-5 py-3 font-black text-[#1e2a22] shadow">ابدأ B1</button>
                <button onClick={() => startLevel("B2")} className="rounded-full bg-[var(--terra-btn)] px-5 py-3 font-black text-white shadow">ابدأ B2</button>
              </div>
              <div className="mt-3">
                <WhatsAppButton onOpenCommunity={() => go("community")} />
              </div>
              <p className="mt-3 text-sm font-bold opacity-85">مجموعة واتساب للتعاون والاستفسارات — قريبًا.</p>
            </div>
          </div>
          <nav aria-label="روابط الموقع" className="flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-white/10 px-6 py-4 text-sm font-black">
            <button onClick={() => go("auth")} className="hover:underline">دخول / إنشاء حساب</button>
            <button onClick={() => go("profile")} className="hover:underline">ملفي وإعداداتي</button>
            <button onClick={() => go("about")} className="hover:underline">من نحن</button>
            <button onClick={() => go("contact")} className="hover:underline">اتصل بنا</button>
            <button onClick={() => go("privacy")} className="hover:underline">الخصوصية</button>
            <button onClick={() => go("terms")} className="hover:underline">شروط الاستعمال</button>
          </nav>
          <p className="border-t border-white/10 px-6 py-4 text-center text-xs leading-relaxed opacity-75">
            منصة تحضير مستقلة من صنع طلبة مغاربة، غير رسمية وغير مرتبطة بـ telc. التمارين بصيغة مهام الامتحان،
            وصوت Hören وياسمين والتعليق الصوتي للفيديو مولّد، والنقاط التقديرية للتدريب فقط.
          </p>
        </footer>
      </main>

      {view !== "exercise" && view !== "mock" && view !== "community" && (
        <FloatingWhatsApp onOpenCommunity={() => go("community")} />
      )}

      {/* تنقّل سفلي للهاتف */}
      <nav className="fixed inset-x-0 bottom-0 z-30 md:hidden" aria-label="التنقل السفلي">
        <div className="pb-safe border-t border-[var(--nav-border)] text-[var(--nav-text)] shadow-[0_-4px_20px_rgba(0,0,0,0.18)]" style={{ background: "var(--nav-bg)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
          <div className="grid grid-cols-5">
            {nav.map((n) => (
              <button key={n.view} onClick={() => go(n.view)} aria-current={view === n.view ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 py-1.5 text-[11px] font-black ${view === n.view ? "" : "opacity-75"}`}>
                <span className={`flex items-center justify-center rounded-full px-4 py-1 ${view === n.view ? "bg-[var(--gold)] text-[#1e2a22] shadow" : ""}`}>
                  <n.icon size={21} strokeWidth={2.2} />
                </span>
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      <span className="hidden">{mood}</span>
    </div>
  );
}

function LionBubble({ mood, size = 150, line }: { mood: LionMood; size?: number; line?: string }) {
  const text = line ?? LION_LINES[mood][0];
  return (
    <div className="flex items-center gap-3">
      <Lion mood={mood} size={size} />
      <div className="relative min-w-[190px] max-w-xs flex-1 rounded-3xl rounded-ss-md bg-[var(--surface)] p-3 font-bold leading-relaxed text-[var(--text)] shadow">
        {text}
      </div>
    </div>
  );
}

function bestFor(data: State, level: Level, section: Section): number | null {
  const rows = data.attempts.filter((a) => a.level === level && a.section === section);
  if (!rows.length) return null;
  return Math.max(...rows.map((a) => (a.maxPoints ? a.points / a.maxPoints : 0)));
}
function sectionEstimate(data: State, level: Level, section: Section, max: number): number | null {
  const b = bestFor(data, level, section);
  return b === null ? null : Math.round(b * max * 10) / 10;
}
// تقدير الشفهي: متوسط أحدث نتيجة لكل جزء مُدرَّب، مضروبًا في 75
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

// عدّادات حزم الحفظ: من الخادم للمسجّل، ومن متصفح الزائر محليًا
function memoStats(data: State): { known: number; due: number } {
  let items = data.memo;
  if (!data.personal) {
    try { items = JSON.parse(localStorage.getItem("memo-b1-v1") ?? "[]") as State["memo"]; } catch { items = []; }
  }
  const now = new Date();
  return {
    known: items.filter((m) => m.status === "known").length,
    due: items.filter((m) => new Date(m.dueAt) <= now).length,
  };
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <div className="mt-14">
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3 py-1 text-xs font-black text-[var(--terra)]">
        {eyebrow}
      </p>
      <h2 className="font-display mt-2.5 text-2xl font-black leading-snug sm:text-3xl">{title}</h2>
      {sub && <p className="mt-1.5 max-w-3xl font-bold leading-relaxed text-[var(--dim)]">{sub}</p>}
    </div>
  );
}

function HomeView({ level, data, go, startLevel, goSection }: {
  level: Level; data: State; go: (v: View) => void;
  openExercise: (e: Exercise) => void;
  startLevel: (l: Level) => void; goSection: (s: Section) => void;
}) {
  const started = data.attempts.some((a) => a.level === level);
  const [filmOpen, setFilmOpen] = useState(false);
  const levelStats = (l: Level) => ({
    exercises: EXERCISES.filter((e) => e.level === l).length,
    questions: EXERCISES.filter((e) => e.level === l).reduce((n, e) => n + e.questions.length, 0),
    schreiben: WRITING_TASKS.filter((t) => t.level === l).length,
    sprechen: SPEAKING_CARDS.filter((c) => c.level === l).length,
  });
  const steps = [
    {
      icon: GraduationCap, title: "1 · اختر مستواك",
      text: "B1 أو B2 من الشريط العلوي، أو ابدأ بتشخيص قصير يقدّر جاهزيتك قبل ما تختار.",
      cta: "تشخيص المستوى", action: () => go("diagnostic"),
    },
    {
      icon: ListChecks, title: "2 · تدرّب قسمًا قسمًا",
      text: "كل مادة مرتبة بأجزائها ونقاطها وعدّاد إنجازك، وشرح كل سؤال بالدارجة بعد محاولتك.",
      cta: `مواد ${level}`, action: () => startLevel(level),
    },
    {
      icon: NotebookPen, title: "3 · راجع أخطاءك واحفظ",
      text: "دفتر الأخطاء يجمع ما غلطت فيه، وحزم الحفظ بالمحاور فيها مفردات ونماذج بمراجعة متباعدة.",
      cta: "حزم الحفظ", action: () => go("memo"),
    },
    {
      icon: Timer, title: "4 · حاكي الامتحان كاملًا",
      text: "300 نقطة بمؤقّتات حقيقية وقاعدة 60٪ في الكتابي والشفهي كلٌّ على حدة، حتى تعرف موقفك.",
      cta: "ابدأ المحاكاة", action: () => go("mock"),
    },
  ];
  const features = [
    {
      icon: MessagesSquare, title: "ياسمين، شريكتك في Sprechen",
      text: "تكلّم بصوتك بالألمانية وياسمين ترد عليك وتسولك أسئلة متابعة بحال شريك الامتحان، بتصحيح لطيف بالدارجة وتقييم تقديري /75. ياسمين والذكاء للمسجلين، والتدرب الأساسي مجاني للزائر.",
      cta: "تكلّم مع ياسمين", action: () => go("partner"),
    },
    {
      icon: Sparkles, title: "مساعد أطلس داخل التمرين",
      text: "تلميحات متدرجة بثلاث درجات من بيانات التمرين، وسؤال حر بالذكاء للمسجلين — بلا كشف الجواب قبل محاولتك، ومخفي تمامًا في الامتحانات.",
      cta: "جرّب في تمرين", action: () => go("level"),
    },
    {
      icon: Brain, title: "حزم حفظ بالمحاور",
      text: "عشرة محاور متكررة في telc: مفردات بالنطق، عبارات جاهزة، ونماذج كتابة ومحادثة للحفظ والتكييف، مع مراجعة متباعدة.",
      cta: "افتح حزم الحفظ", action: () => go("memo"),
    },
  ];
  const faqs = [
    {
      q: "هل التسجيل إجباري قبل التدرب؟",
      a: "لا. الزائر يتصفح ويتدرّب ويحاكي مجانًا. الحساب المجاني فقط لحفظ التقدم ودفتر الأخطاء والمزامنة واستعمال ميزات الذكاء مثل تصحيح Schreiben وتقييم Sprechen.",
    },
    {
      q: "كيف تُحسب النجاح في telc؟",
      a: "الامتحان 300 نقطة: كتابي 225 وشفهي 75. خاصك 60٪ في كل واحد بوحدو — 135 على الأقل في الكتابي و45 في الشفهي — فلا يعوّض أحدهما الآخر.",
    },
    {
      q: "هل صوت Hören تسجيل رسمي من telc؟",
      a: "لا. الصوت مولّد من نصوص أصلية بصيغة مهام الامتحان، مع تنبيه صريح داخل كل تمرين، والنص الكامل يظهر بعد التصحيح فقط حتى تتدرّب بصدق.",
    },
    {
      q: "هل Atlas Deutsch منصة رسمية؟",
      a: "لا، منصة تحضير مستقلة من صنع طلبة مغاربة، غير مرتبطة بـ telc. التمارين بصيغة مهام الامتحان والنقاط التقديرية للتدريب فقط.",
    },
  ];
  return (
    <div className="pop-in peak-home">
      <PanoramicHero level={level} started={started} onStart={startLevel} onWatchFilm={() => setFilmOpen(true)} />
      <PromoFilmModal open={filmOpen} onClose={() => setFilmOpen(false)}
        onStart={startLevel} onOpenCommunity={() => go("community")} />

      {/* اختيار المستوى بأرقام حقيقية من البنك */}
      <SectionHead eyebrow="ابدأ من مستواك" title="اختر B1 أو B2 — التدرب مجاني بلا تسجيل"
        sub="الأرقام من بنك المنصة الحالي: تمارين تفاعلية بأسئلتها، وتضاف مهام Schreiben وبطاقات Sprechen في كل مستوى." />
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {(["B1", "B2"] as Level[]).map((l) => {
          const st = levelStats(l);
          const active = level === l;
          return (
            <section key={l} aria-label={`مستوى ${l}`}
              className={`rounded-[2rem] border bg-[var(--surface)] p-5 shadow-sm sm:p-6 ${active ? "border-[var(--gold)] ring-2 ring-[var(--gold)]/50" : "border-[var(--border)]"}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-black" dir="ltr">telc Deutsch {l}</h3>
                {active && <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-xs font-black text-[#1e2a22]">مستواك الحالي</span>}
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                {[
                  { v: st.exercises, t: "تمرينًا تفاعليًا" },
                  { v: st.questions, t: "سؤالًا" },
                  { v: st.schreiben, t: "مهمة Schreiben" },
                  { v: st.sprechen, t: "بطاقة Sprechen" },
                ].map((x) => (
                  <div key={x.t} className="rounded-2xl bg-[var(--surface2)] px-2 py-3">
                    <dd className="font-display text-xl font-black" dir="ltr">{x.v}</dd>
                    <dt className="mt-0.5 text-xs font-bold text-[var(--dim)]">{x.t}</dt>
                  </div>
                ))}
              </dl>
              <button onClick={() => startLevel(l)}
                className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-full px-6 py-3 font-black shadow transition hover:brightness-105 ${l === "B1" ? "bg-[var(--gold)] text-[#1e2a22]" : "bg-[var(--terra-btn)] text-white"}`}>
                ابدأ تدريب {l} مجانًا <ChevronLeft size={17} />
              </button>
            </section>
          );
        })}
      </div>

      {/* أقسام الامتحان الخمسة */}
      <SectionHead eyebrow="مواد الامتحان" title="المهارات الخمس، مرتبة قسمًا قسمًا"
        sub={`كل مادة بصفحة خاصة: أجزاؤها ونقاطها وعدد تمارينها في ${level} وعدّاد إنجازك. اضغط أي قسم لتدخل صفحته مباشرة.`} />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {EXAM.sections.map((s) => {
          const Icon = SECTION_ICON[s.name];
          const best = bestFor(data, level, s.name);
          const count = sectionItemCount(level, s.name);
          const done = sectionDoneCount(data, level, s.name);
          return (
            <button key={s.name} onClick={() => goSection(s.name)}
              className="peak-section-card arch border border-[var(--border)] bg-[var(--surface)] p-5 pt-7 text-start shadow-sm transition hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow" style={{ background: SECTION_COLOR[s.name] }}>
                <Icon size={24} />
              </span>
              <span className="mt-3 block text-lg font-black" dir="ltr">{s.name} <span className="text-[var(--terra)]">· {s.points} P.</span></span>
              <span className="block font-bold text-[var(--dim)]">{s.ar} — {s.teile} {s.teile === 1 ? "جزء" : "أجزاء"} · {count} {s.name === "Schreiben" ? "مهمة" : s.name === "Sprechen" ? "بطاقة" : "تمرينًا"} في {level}</span>
              <span className="mt-1 block text-sm text-[var(--dim)]">{s.timeAr}</span>
              <span className="mt-3 block h-2 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr" aria-hidden="true">
                <span className="block h-full rounded-full bg-[var(--gold)]" style={{ width: `${count ? (done / count) * 100 : 0}%` }} />
              </span>
              <span className="mt-1.5 block text-sm font-bold">
                أنجزت {done} من {count}
                {best !== null && <> · أحسن نتيجة {Math.round(best * 100)}٪</>}
              </span>
            </button>
          );
        })}
        <button onClick={() => go("redemittel")}
          className="peak-section-card arch border border-[var(--border)] bg-[var(--surface)] p-5 pt-7 text-start shadow-sm transition hover:shadow-md">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--terra-btn)] text-white">
            <Sparkles size={24} />
          </span>
          <span className="mt-3 block text-lg font-black" dir="ltr">Redemittel & Wortschatz</span>
          <span className="block font-bold text-[var(--dim)]">عبارات جاهزة ومفردات الامتحان</span>
          <span className="mt-1 block text-sm text-[var(--dim)]">عبارات ترفع نقاطك في Schreiben وSprechen</span>
        </button>
      </div>

      {/* كيف يعمل التحضير */}
      <SectionHead eyebrow="خطة واضحة" title="كيف يعمل التحضير في Atlas Deutsch؟"
        sub="أربع خطوات من أول تمرين حتى محاكاة كاملة، بلا تشتت وبلا ما تضيع في بنك كبير." />
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((st) => (
          <li key={st.title} className="flex flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--panel)] text-[var(--gold)]">
              <st.icon size={24} />
            </span>
            <h3 className="mt-3 text-lg font-black">{st.title}</h3>
            <p className="mt-1 flex-1 leading-relaxed text-[var(--dim)]">{st.text}</p>
            <button onClick={st.action} className="mt-4 flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-4 py-2 text-sm font-black transition hover:shadow">
              {st.cta} <ChevronLeft size={15} />
            </button>
          </li>
        ))}
      </ol>

      {/* المحاكاة 300 نقطة */}
      <section className="zellige mt-12 overflow-hidden rounded-[2rem] bg-[var(--panel)] p-6 text-[var(--panel-text)] shadow-xl sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-black text-[var(--gold)]">
              <Timer size={14} /> محاكاة كاملة
            </p>
            <h2 className="font-display mt-3 text-2xl font-black leading-snug sm:text-3xl">
              امتحان كامل من 300 نقطة، بحال يوم الامتحان
            </h2>
            <p className="mt-2 max-w-xl font-bold leading-relaxed opacity-95">
              Lesen وSprachbausteine في 90 دقيقة مشتركة، Hören بمرات الاستماع الحقيقية،
              Schreiben في 30 دقيقة، وشفهي بتحضير 20 دقيقة — ونتيجة مفصلة بأضعف قسم عندك.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => go("mock")} className="flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow-xl transition hover:brightness-105">
                ابدأ محاكاة {level} <ChevronLeft size={17} />
              </button>
              <button onClick={() => go("dashboard")} className="flex items-center gap-1.5 rounded-full border border-white/40 px-6 py-3 font-black transition hover:bg-white/10">
                <LayoutDashboard size={17} /> جاهزيتي ومساري اليومي
              </button>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-center">
            {[
              { v: "225", t: "نقطة كتابي · نجاح من 135" },
              { v: "75", t: "نقطة شفهي · نجاح من 45" },
              { v: "90 دقيقة", t: "Lesen + Sprachbausteine" },
              { v: "60٪ + 60٪", t: "كل جزء بوحدو" },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl bg-white/10 px-3 py-4">
                <dd className="font-display text-2xl font-black text-[var(--gold)]" dir="ltr">{x.v}</dd>
                <dt className="mt-1 text-xs font-bold leading-tight opacity-90">{x.t}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ياسمين ومساعد أطلس وحزم الحفظ */}
      <SectionHead eyebrow="أدوات ترفع نقاطك" title="ياسمين ومساعد أطلس وحزم الحفظ"
        sub="محادثة بصوتك، تلميحات بلا كشف الجواب، ونماذج للحفظ والتكييف بالمحاور المتكررة." />
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {features.map((f) => (
          <section key={f.title} className="flex flex-col rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--panel)] text-[var(--gold)]">
              <f.icon size={24} />
            </span>
            <h3 className="mt-3 text-xl font-black">{f.title}</h3>
            <p className="mt-1 flex-1 leading-relaxed text-[var(--dim)]">{f.text}</p>
            <button onClick={f.action} className="mt-4 flex w-fit items-center gap-1 rounded-full bg-[var(--accent)] px-5 py-2.5 font-black text-[var(--on-accent)]">
              {f.cta} <ChevronLeft size={17} />
            </button>
          </section>
        ))}
      </div>

      {/* بنية الامتحان */}
      <section className="mt-12 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-7">
        <h2 className="font-display flex items-center gap-2 text-2xl font-black">
          <Route className="shrink-0 text-[var(--terra)]" /> كيفاش داير امتحان telc {level}؟
        </h2>
        <ol className="mt-4 space-y-3 leading-relaxed">
          <li><b>1. Lesen + Sprachbausteine — 90 دقيقة مشتركة:</b> أنت اللي كتقرر كيفاش تقسّم الوقت. القراءة 3 أجزاء (عناوين، نص طويل، إعلانات) والقواعد جزآن (فراغات اختيار وبنك كلمات).</li>
          <li><b>2. Hören — حوالي {level === "B1" ? "30" : "20"} دقيقة:</b> 3 أجزاء صحيح/خطأ. {level === "B1" ? "الجزء الأول مرة واحدة، والجزآن الثاني والثالث مرتين." : "في B2 كل نص يُسمع مرة واحدة فقط!"}</li>
          <li><b>3. Schreiben — 30 دقيقة:</b> إيميل واحد{level === "B2" ? " تختاره من مهمتين (Anfrage / Beschwerde)، 150 كلمة على الأقل، وتغطي 3 من 4 نقاط" : " تختاره من مهمتين (A ودي / B شبه رسمي) وتغطي فيه النقاط الأربع كلها"}.</li>
          <li><b>4. Sprechen — 20 دقيقة تحضير + حوالي 15 دقيقة:</b> مع شريك وأمام ممتحِنَين، 3 أجزاء.</li>
        </ol>
        <p className="mt-4 rounded-2xl bg-[var(--surface2)] p-3 text-center font-black text-[var(--terra)]">
          قاعدة telc الذهبية: خاصك 60٪ في الكتابي (135/225) و60٪ في الشفهي (45/75)، كل واحد بوحدو.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button onClick={() => go("diagnostic")} className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-[var(--on-accent)]">
            <Stethoscope size={18} /> اختبر مستواك أولًا
          </button>
          <button onClick={() => go("coverage")} className="flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-bold">
            <Library size={18} /> التغطية والمواد بالأرقام
          </button>
        </div>
      </section>

      {/* استراتيجية الامتحان: تظهر في التدريب فقط، لا داخل المحاكاة */}
      <SectionHead eyebrow="قبل يوم الامتحان" title="استراتيجية الامتحان بالدارجة"
        sub="ثلاث قواعد عملية قبل يوم الامتحان. هاد المساعدات ما كتظهرش داخل المحاكاة." />
      <div className="mt-5 grid gap-3 lg:grid-cols-3">
        {EXAM_STRATEGIES.map((s) => (
          <section key={s.id} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
            <p className="font-brand text-sm font-black text-[var(--terra)]" dir="ltr">{s.titleDe}</p>
            <h3 className="mt-1 text-xl font-black">{s.titleAr}</h3>
            <p className="mt-2 leading-relaxed text-[var(--dim)]">{s.ruleAr}</p>
            <ol className="mt-3 list-decimal space-y-1.5 ps-5 font-bold leading-relaxed">
              {s.stepsAr.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p className="mt-4 rounded-2xl bg-[var(--surface2)] p-3 text-sm font-black leading-relaxed">تحقق سريع: {s.checkAr}</p>
          </section>
        ))}
      </div>

      {/* الحساب المجاني */}
      <section className="mt-12 grid items-center gap-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-3 py-1 text-xs font-black text-[var(--terra)]">
            <UserRoundPlus size={14} /> معاينة مجانية
          </p>
          <h2 className="font-display mt-3 text-2xl font-black leading-snug sm:text-3xl">
            تدرّب كزائر، وسجّل غير باش يتحفظ تقدمك
          </h2>
          <p className="mt-2 max-w-xl font-bold leading-relaxed text-[var(--dim)]">
            كل التمارين والمحاكاة خدامين بلا حساب. {data.authConfigured
              ? "الحساب المجاني يحفظ تقدمك ودفتر أخطائك ويزامنه، ويفتح ميزات الذكاء: تصحيح Schreiben، تقييم Sprechen، مساعد أطلس وياسمين."
              : "الحسابات وحفظ التقدم وميزات الذكاء قيد التفعيل حاليًا — التدرب كزائر كامل ومجاني حتى تفتح."}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={() => go("auth")} className="flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-black text-[var(--on-accent)] shadow transition hover:brightness-105">
            <UserRoundPlus size={18} /> {data.authConfigured ? "إنشاء حساب مجاني" : "حالة الحسابات"}
          </button>
          <button onClick={() => startLevel(level)} className="flex items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-6 py-3.5 font-black transition hover:shadow">
            كمّل كزائر — ابدأ {level} <ChevronLeft size={17} />
          </button>
        </div>
      </section>

      {/* مجتمع واتساب */}
      <section className="zellige mt-10 overflow-hidden rounded-[2rem] bg-[var(--panel)] p-6 text-center text-[var(--panel-text)] shadow-xl sm:p-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#147a3f] text-white shadow-2xl">
          <MessageCircle size={34} />
        </span>
        <h2 className="font-display mt-4 text-3xl font-black">ونتدرّبو معاك في مجموعة واتساب</h2>
        <p className="mx-auto mt-2 max-w-xl font-bold leading-relaxed opacity-95">
          تعاون واستفسارات وشركاء Sprechen في مستواك. المجموعة قيد الإنشاء وستُفتح قريبًا —
          الرابط سيظهر في هذا الزر فور جاهزيته.
        </p>
        <div className="mt-5 flex justify-center">
          <WhatsAppButton onOpenCommunity={() => go("community")} />
        </div>
      </section>

      {/* أسئلة سريعة وخطوة أخيرة */}
      <SectionHead eyebrow="أسئلة سريعة" title="قبل ما تبدا، هادو أكثر الأسئلة تكرارًا" />
      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <summary className="flex cursor-pointer items-center gap-2 font-black">
              <CircleHelp size={19} className="shrink-0 text-[var(--terra)]" /> {f.q}
            </summary>
            <p className="mt-2.5 leading-relaxed text-[var(--dim)]">{f.a}</p>
          </details>
        ))}
      </div>
      <section className="mt-10 rounded-[2rem] border border-[var(--border)] bg-[var(--surface2)] p-6 text-center sm:p-8">
        <h2 className="font-display text-2xl font-black sm:text-3xl">جاهز تبدا الطريق من المغرب حتى برلين؟</h2>
        <p className="mx-auto mt-2 max-w-lg font-bold text-[var(--dim)]">
          اختر مستواك وافتح أول تمرين دابا — بلا تسجيل، وبشرح الدارجة من أول سؤال.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button onClick={() => startLevel("B1")} className="rounded-full bg-[var(--gold)] px-7 py-3.5 font-black text-[#1e2a22] shadow transition hover:brightness-105">
            ابدأ B1 مجانًا
          </button>
          <button onClick={() => startLevel("B2")} className="rounded-full bg-[var(--terra-btn)] px-7 py-3.5 font-black text-white shadow transition hover:brightness-110">
            ابدأ B2 مجانًا
          </button>
          <button onClick={() => setFilmOpen(true)} className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 font-black transition hover:shadow">
            <Play size={17} /> فيديو توضيحي
          </button>
        </div>
      </section>
    </div>
  );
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

function DashboardView({ level, data, go, openExercise, startLevel }: {
  level: Level; data: State; go: (v: View) => void;
  openExercise: (e: Exercise) => void; startLevel: (l: Level) => void;
}) {
  const writtenParts: { section: Section; max: number }[] = [
    { section: "Lesen", max: 75 }, { section: "Sprachbausteine", max: 30 },
    { section: "Hören", max: 75 }, { section: "Schreiben", max: 45 },
  ];
  const writtenEst = writtenParts.reduce((s, p) => s + (sectionEstimate(data, level, p.section, p.max) ?? 0), 0);
  const oralEst = oralEstimate(data, level);
  const started = data.attempts.some((a) => a.level === level);
  const links: { view: View; label: string; desc: string; icon: typeof Home }[] = [
    { view: "level", label: `مواد ${level} مرتبة`, desc: "الأقسام الخمسة بأجزائها وعدّاداتها", icon: MapIcon },
    { view: "mock", label: "محاكاة الامتحان الكامل", desc: "300 نقطة بمؤقّتات حقيقية", icon: Timer },
    { view: "partner", label: "ياسمين — شريك المحادثة", desc: "تكلّم بصوتك واحصل على تقييم /75", icon: MessagesSquare },
    { view: "memo", label: "حزم الحفظ والمراجعة", desc: `حفظت ${memoStats(data).known} من 40 · ${memoStats(data).due} مستحقة اليوم`, icon: Brain },
    { view: "errors", label: "دفتر الأخطاء", desc: `${data.errors.filter((e) => e.level === level && !e.mastered).length} خطأ ينتظر المراجعة`, icon: NotebookPen },
    { view: "progress", label: "تقدّمي والجاهزية", desc: "الكتابي والشفهي مقابل خط 60٪", icon: TrendingUp },
    { view: "diagnostic", label: "تشخيص المستوى", desc: "اختبار قصير يقدّر جاهزيتك", icon: Stethoscope },
    { view: "redemittel", label: "Redemittel والمفردات", desc: "عبارات جاهزة ترفع نقاطك", icon: Sparkles },
    { view: "coverage", label: "التغطية والمواد", desc: "شنو غطينا بالأرقام وشنو ناقص", icon: Library },
    { view: "pdfs", label: "مكتبة PDF", desc: "ملفات امتحاناتك في مكان واحد", icon: FileText },
    { view: "community", label: "المجتمع وواتساب", desc: "تعاون واستفسارات — المجموعة قريبًا", icon: Users },
  ];
  return (
    <div className="pop-in peak-dashboard pt-4">
      <div className="flex flex-wrap items-center gap-3">
        <Lion mood={started ? "encourage" : "welcome"} size={76} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-black sm:text-3xl">لوحة الطالب — {level}</h1>
          <p className="font-bold text-[var(--dim)]">
            {started
              ? "مسارك اليومي وجاهزيتك وكل أدواتك في صفحة واحدة."
              : "ابدأ بتشخيص قصير أو أول تمرين، وغادي تظهر جاهزيتك هنا."}
          </p>
        </div>
        <div className="flex gap-2" role="group" aria-label="تبديل المستوى">
          {(["B1", "B2"] as Level[]).map((l) => (
            <button key={l} onClick={() => startLevel(l)} aria-pressed={level === l}
              className={`rounded-full px-5 py-2.5 font-black ${level === l ? "bg-[var(--gold)] text-[#1e2a22]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* الجاهزية 300 نقطة */}
      <section className="peak-readiness zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-xl sm:p-7">
        <h2 className="font-display text-2xl font-black">جاهزيتك للامتحان — 300 نقطة</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/10 p-4">
            <div className="flex items-baseline justify-between">
              <h3 className="font-black">الامتحان الكتابي</h3>
              <span className="text-sm opacity-80" dir="ltr">225 Punkte · نجاح من 135</span>
            </div>
            <div className="relative mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr">
              <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${Math.min(100, (writtenEst / 225) * 100)}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-[#ff8a75]" style={{ left: "60%" }} />
            </div>
            <p className="mt-2 text-sm font-bold opacity-95">
              {started ? `تقديرك من تدريباتك: ${Math.round(writtenEst * 10) / 10} / 225 — خاصك 135 على الأقل (60٪).` : "Lesen ‏75 + Sprachbausteine ‏30 + Hören ‏75 + Schreiben ‏45"}
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-4">
            <div className="flex items-baseline justify-between">
              <h3 className="font-black">الامتحان الشفهي Sprechen</h3>
              <span className="text-sm opacity-80" dir="ltr">75 Punkte · نجاح من 45</span>
            </div>
            <div className="relative mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr">
              <div className="h-full rounded-full bg-[var(--terra-btn)] transition-all" style={{ width: `${Math.min(100, ((oralEst ?? 0) / 75) * 100)}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-[#ff8a75]" style={{ left: "60%" }} />
            </div>
            <p className="mt-2 text-sm font-bold opacity-95">
              {oralEst !== null ? `تقديرك الحالي: ${oralEst} / 75 — خاصك 45 على الأقل (60٪).` : "3 أجزاء مع شريك، 20 دقيقة تحضير. النجاح في الشفهي منفصل عن الكتابي!"}
            </p>
          </div>
        </div>
        {!data.personal && (
          <p className="mt-3 text-sm font-bold text-[var(--gold)]">
            راك كتتصفّح كزائر: التدريب خدام، لكن التقدّم ودفتر الأخطاء كيتسجّلو غير ملي تكون مسجّل الدخول.
          </p>
        )}
      </section>

      <DailyPath level={level} data={data} go={go} openExercise={openExercise} />

      <h2 className="font-display mt-8 text-2xl font-black">أدواتك</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {links.map((l) => (
          <button key={l.view + l.label} onClick={() => go(l.view)}
            className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow-md">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)]">
              <l.icon size={21} />
            </span>
            <span className="min-w-0">
              <b className="block">{l.label}</b>
              <span className="block text-sm font-bold text-[var(--dim)]">{l.desc}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

const TEIL_AR: Record<string, string> = {
  "Lesen-1": "مطابقة العناوين مع النصوص القصيرة",
  "Lesen-2": "فهم نص طويل بالتفصيل",
  "Lesen-3": "مطابقة المواقف مع الإعلانات",
  "Sprachbausteine-1": "فراغات اختيار a/b/c",
  "Sprachbausteine-2": "فراغات من بنك كلمات",
  "Hören-1": "نصوص قصيرة — صحيح/خطأ",
  "Hören-2": "محادثة أو مقابلة — صحيح/خطأ",
  "Hören-3": "إعلانات قصيرة — صحيح/خطأ",
};

function LevelView({ level, data, go, startLevel, goSection }: {
  level: Level; data: State; go: (v: View) => void;
  startLevel: (l: Level) => void; goSection: (s: Section) => void;
}) {
  const bank = {
    B1: { exercises: EXERCISES.filter((e) => e.level === "B1").length, questions: EXERCISES.filter((e) => e.level === "B1").reduce((s, e) => s + e.questions.length, 0) },
    B2: { exercises: EXERCISES.filter((e) => e.level === "B2").length, questions: EXERCISES.filter((e) => e.level === "B2").reduce((s, e) => s + e.questions.length, 0) },
  } as const;
  return (
    <div className="pop-in pt-4">
      <h1 className="font-display text-3xl font-black">مواد امتحان telc {level}</h1>
      <p className="mt-1 font-bold text-[var(--dim)]">
        كل قسم بصفحة خاصة مرتبة بأجزائه. اختر مستواك ثم المادة التي تريد تدريبها اليوم.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {(["B1", "B2"] as Level[]).map((l) => (
          <button key={l} onClick={() => startLevel(l)} aria-pressed={level === l}
            className={`arch p-6 pt-8 text-start shadow-lg transition ${
              level === l
                ? "zellige bg-[var(--panel)] text-[var(--panel-text)] ring-2 ring-[var(--gold)]"
                : "border border-[var(--border)] bg-[var(--surface)] hover:shadow-md"}`}>
            <span className="font-display block text-4xl font-black" dir="ltr">telc {l}</span>
            <span className="mt-2 block font-bold opacity-90">
              {bank[l].exercises} تمرينًا تفاعليًا أصليًا (قراءة/قواعد/استماع) · {bank[l].questions} سؤالًا ·{" "}
              {WRITING_TASKS.filter((t) => t.level === l).length} مهمة كتابة ·{" "}
              {SPEAKING_CARDS.filter((c) => c.level === l).length} بطاقة محادثة
            </span>
            <span className="mt-3 inline-block rounded-full bg-[var(--gold)] px-4 py-1.5 font-black text-[#1e2a22]">
              {level === l ? "أنت هنا — موادك تحت" : `انتقل إلى ${l}`}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 xl:grid-cols-2">
        {EXAM.sections.map((s) => {
          const Icon = SECTION_ICON[s.name];
          const count = sectionItemCount(level, s.name);
          const done = sectionDoneCount(data, level, s.name);
          const teile = s.name === "Schreiben"
            ? [{ teil: 1, label: level === "B2" ? "إيميل: Anfrage أو Beschwerde" : "إيميل: A ودي أو B شبه رسمي", n: count, d: done }]
            : s.name === "Sprechen"
              ? [1, 2, 3].map((t) => ({
                  teil: t,
                  label: level === "B1"
                    ? ["Einander kennenlernen — التعارف", "Über ein Thema sprechen — محادثة موضوع", "Gemeinsam etwas planen — تخطيط مشترك"][t - 1] ?? ""
                    : ["Über Erfahrungen sprechen — عن تجربة", "Diskussion — مناقشة رأي", "Gemeinsam etwas planen — تخطيط مشترك"][t - 1] ?? "",
                  n: SPEAKING_CARDS.filter((c) => c.level === level && c.teil === t).length,
                  d: SPEAKING_CARDS.filter((c) => c.level === level && c.teil === t &&
                    data.attempts.some((a) => a.exerciseId === c.id)).length,
                }))
              : [1, 2, 3].filter((t) => s.teile >= t).map((t) => ({
                  teil: t,
                  label: TEIL_AR[`${s.name}-${t}`] ?? "",
                  n: EXERCISES.filter((e) => e.level === level && e.section === s.name && e.teil === t).length,
                  d: EXERCISES.filter((e) => e.level === level && e.section === s.name && e.teil === t &&
                    data.attempts.some((a) => a.exerciseId === e.id)).length,
                }));
          return (
            <section key={s.name} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow" style={{ background: SECTION_COLOR[s.name] }}>
                  <Icon size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-black">
                    <span dir="ltr">{s.name}</span> · {s.ar}
                    <span className="ms-2 text-[var(--terra)]" dir="ltr">{s.points} Punkte</span>
                  </h2>
                  <p className="text-sm font-bold text-[var(--dim)]">{s.timeAr} · أنجزت {done} من {count}</p>
                </div>
                <button onClick={() => goSection(s.name)}
                  className="flex items-center gap-1 rounded-full bg-[var(--gold)] px-5 py-2.5 font-black text-[#1e2a22] shadow">
                  افتح صفحة {s.name} <ChevronLeft size={17} />
                </button>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr" role="progressbar"
                aria-valuenow={done} aria-valuemin={0} aria-valuemax={count} aria-label={`إنجاز ${s.name}`}>
                <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${count ? (done / count) * 100 : 0}%` }} />
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {teile.map((t) => (
                  <li key={t.teil} className="rounded-2xl bg-[var(--surface2)] p-3">
                    <b className="text-sm text-[var(--terra)]" dir="ltr">Teil {t.teil}</b>
                    <span className="block font-bold leading-snug">{t.label}</span>
                    <span className="text-sm font-bold text-[var(--dim)]">{t.d}/{t.n} منجزة</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button onClick={() => go("mock")} className="flex items-center gap-3 rounded-3xl bg-[var(--panel)] p-5 text-start text-[var(--panel-text)] shadow-lg">
          <Timer size={28} className="shrink-0 text-[var(--gold)]" />
          <span><b className="block text-lg">محاكاة الامتحان الكامل {level}</b>300 نقطة بمؤقّتات حقيقية وقاعدة 60٪ لكل جزء</span>
        </button>
        <button onClick={() => go("train")} className="flex items-center gap-3 rounded-3xl bg-[var(--panel)] p-5 text-start text-[var(--panel-text)] shadow-lg">
          <Dumbbell size={28} className="shrink-0 text-[var(--gold)]" />
          <span><b className="block text-lg">بنك التمارين الكامل</b>كل دفعات {level} وعدّاداتها وتغطية المصادر</span>
        </button>
        <button onClick={() => go("memo")} className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-start shadow-sm">
          <Brain size={28} className="shrink-0 text-[var(--terra)]" />
          <span><b className="block text-lg">حزم الحفظ والمراجعة المتباعدة</b>عشرة محاور بنماذج للحفظ والتكييف</span>
        </button>
        <button onClick={() => go("coverage")} className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-start shadow-sm">
          <Library size={28} className="shrink-0 text-[var(--terra)]" />
          <span><b className="block text-lg">التغطية والمواد بالأرقام</b>مصادر {level} وشنو بنينا منها وشنو ناقص</span>
        </button>
      </div>
    </div>
  );
}

function SectionView({ level, section, data, go, openExercise, onOpenSprechen }: {
  level: Level; section: Section; data: State;
  go: (v: View) => void; openExercise: (e: Exercise) => void;
  onOpenSprechen: (cardId?: string) => void;
}) {
  const meta = EXAM.sections.find((s) => s.name === section);
  const Icon = SECTION_ICON[section];
  const count = sectionItemCount(level, section);
  const done = sectionDoneCount(data, level, section);
  const best = bestFor(data, level, section);
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const exercises = EXERCISES.filter((e) => e.level === level && e.section === section);
  const teile = [...new Set(exercises.map((e) => e.teil))].sort((a, b) => a - b);
  return (
    <div className="pop-in pt-4">
      <button onClick={() => go("level")} className="flex items-center gap-1 font-black text-[var(--terra)]">
        <ChevronRight size={18} /> مواد {level}
      </button>
      <section className="zellige mt-3 overflow-hidden rounded-[2rem] bg-[var(--panel)] p-6 text-[var(--panel-text)] shadow-xl sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <span className="arch flex h-20 w-20 items-center justify-center bg-[var(--gold)] pt-3 text-[#1e2a22]">
            <Icon size={38} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-3xl font-black sm:text-4xl">
              <span dir="ltr">{section}</span> · {SECTION_AR[section]} — {level}
            </h1>
            <p className="mt-1 font-bold opacity-95">
              <span dir="ltr">{meta?.points} Punkte</span> · {meta?.timeAr} · {count}{" "}
              {section === "Schreiben" ? "مهمة" : section === "Sprechen" ? "بطاقة" : "تمرينًا"}
              {best !== null && <> · أحسن نتيجة {Math.round(best * 100)}٪</>}
            </p>
            <div className="mt-3 h-2.5 max-w-md overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
              aria-valuenow={done} aria-valuemin={0} aria-valuemax={count} aria-label={`إنجاز ${section}`}>
              <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${count ? (done / count) * 100 : 0}%` }} />
            </div>
            <p className="mt-1.5 text-sm font-black text-[var(--gold)]">أنجزت {done} من {count}</p>
          </div>
          {section === "Schreiben" && (
            <button onClick={() => go("schreiben")} className="rounded-full bg-[var(--gold)] px-6 py-3.5 font-black text-[#1e2a22] shadow-xl">
              ابدأ الكتابة والتصحيح
            </button>
          )}
          {section === "Sprechen" && (
            <div className="flex flex-wrap gap-2">
              <button onClick={() => onOpenSprechen()} className="rounded-full bg-[var(--gold)] px-6 py-3.5 font-black text-[#1e2a22] shadow-xl">
                بطاقات Sprechen
              </button>
              <button onClick={() => go("partner")} className="rounded-full bg-[var(--terra-btn)] px-6 py-3.5 font-black text-white shadow-xl">
                تكلّم مع ياسمين
              </button>
            </div>
          )}
        </div>
        {section === "Hören" && (
          <p className="mt-4 rounded-2xl bg-white/10 p-3 font-bold">
            النصوص أصلية وتُقرأ بصوت ألماني مولّد في متصفحك، ماشي تسجيل telc ولا صوت بشري.
            وضع الامتحان يفرض مرات الاستماع الحقيقية، ووضع التدريب يسمح بالإعادة.
          </p>
        )}
        {section === "Sprechen" && (
          <div className="mt-4">
            <WhatsAppButton onOpenCommunity={() => go("community")} label="وجد شريك Sprechen في مجموعة واتساب" />
          </div>
        )}
      </section>

      {section === "Schreiben" && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {WRITING_TASKS.filter((t) => t.level === level).map((t) => (
            <button key={t.id} onClick={() => go("schreiben")}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow-md">
              <span className="text-xs font-black text-[var(--terra)]" dir="ltr">
                {t.kind ?? (t.register === "freundlich" ? "A · freundlich" : "B · halbformell")} · 45 Punkte · {t.minutes} Min.
              </span>
              <span className="mt-1 block font-black">{t.titleAr}</span>
              <span className="mt-1 block text-sm font-bold text-[var(--dim)]">
                {doneIds.has(t.id) ? "أنجزتها — عاودها لترفع نتيجتك" : "جديدة — اضغط لفتح صفحة الكتابة"}
              </span>
            </button>
          ))}
        </div>
      )}

      {section === "Sprechen" && [1, 2, 3].map((teil) => (
        <section key={teil} className="mt-7">
          <h2 className="text-xl font-black">
            <span dir="ltr">Teil {teil}</span> ·{" "}
            {level === "B1"
              ? ["Einander kennenlernen — التعارف", "Über ein Thema sprechen — محادثة موضوع", "Gemeinsam etwas planen — تخطيط مشترك"][teil - 1]
              : ["Über Erfahrungen sprechen — عن تجربة", "Diskussion — مناقشة رأي", "Gemeinsam etwas planen — تخطيط مشترك"][teil - 1]}
            <span className="ms-2 text-sm font-bold text-[var(--dim)]">
              {SPEAKING_CARDS.filter((c) => c.level === level && c.teil === teil && doneIds.has(c.id)).length}/
              {SPEAKING_CARDS.filter((c) => c.level === level && c.teil === teil).length} منجزة
            </span>
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SPEAKING_CARDS.filter((c) => c.level === level && c.teil === teil).map((c) => (
              <button key={c.id} onClick={() => onOpenSprechen(c.id)}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow-md">
                <span className="text-xs font-black text-[var(--terra)]" dir="ltr">{c.points} Punkte · ca. {c.speakMinutes} Min.</span>
                <span className="mt-1 block font-black" dir="ltr">{c.titleDe}</span>
                <span className="block font-bold text-[var(--dim)]">{c.titleAr}</span>
                <span className="mt-2 inline-block rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">
                  {doneIds.has(c.id) ? "أنجزتها" : "جديدة"}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}

      {teile.map((teil) => (
        <section key={teil} className="mt-7">
          <h2 className="text-xl font-black">
            <span dir="ltr">Teil {teil}</span> · {TEIL_AR[`${section}-${teil}`] ?? ""}
            <span className="ms-2 text-sm font-bold text-[var(--dim)]">
              {exercises.filter((e) => e.teil === teil && doneIds.has(e.id)).length}/
              {exercises.filter((e) => e.teil === teil).length} منجزة
            </span>
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {exercises.filter((e) => e.teil === teil).map((ex) => {
              const rows = data.attempts.filter((a) => a.exerciseId === ex.id);
              const exBest = rows.length ? Math.max(...rows.map((a) => a.correct / a.total)) : null;
              return (
                <button key={ex.id} onClick={() => openExercise(ex)}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow-md">
                  <span className="text-xs font-black text-[var(--terra)]" dir="ltr">
                    Teil {ex.teil} · {ex.points} Punkte · ca. {ex.minutes} Min.
                  </span>
                  <span className="mt-1 block font-black">{ex.titleAr}</span>
                  <span className="mt-1 block text-sm font-bold text-[var(--dim)]">{ex.questions.length} أسئلة</span>
                  {exBest !== null
                    ? <span className="mt-2 inline-block rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">أحسن نتيجة: {Math.round(exBest * 100)}٪</span>
                    : <span className="mt-2 inline-block rounded-full bg-[var(--gold)] px-3 py-1 text-sm font-bold text-[#1e2a22]">جديد</span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function DailyPath({ level, data, go, openExercise }: {
  level: Level; data: State; go: (v: View) => void; openExercise: (e: Exercise) => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const key = `daily-${level}-${today}`;
  const [done, setDone] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? "[]") as string[]; } catch { return []; }
  });
  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((d) => d !== id) : [...done, id];
    setDone(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  // أضعف قسم عند الطالب يتصدّر المسار
  const sections: Section[] = ["Lesen", "Sprachbausteine", "Hören"];
  const weakest = [...sections].sort((a, b) => (bestFor(data, level, a) ?? -1) - (bestFor(data, level, b) ?? -1))[0] ?? "Lesen";
  const weakEx = EXERCISES.find((e) => e.level === level && e.section === weakest);
  const tasks = [
    { id: "weak", label: `تمرين ${weakest} — أضعف قسم عندك دابا`, action: () => weakEx && openExercise(weakEx) },
    { id: "write", label: "إيميل Schreiben واحد مع التصحيح", action: () => go("schreiben") },
    { id: "speak", label: "محادثة مع شريك Sprechen الذكي — 5 دقائق بصوتك", action: () => go("partner") },
    { id: "vocab", label: "10 عبارات Redemittel جديدة", action: () => go("redemittel") },
    { id: "errors", label: "مراجعة 5 أخطاء من دفتر الأخطاء", action: () => go("errors") },
    ...(level === "B1" ? [{ id: "memo", label: "مراجعة حزم الحفظ المستحقة اليوم", action: () => go("memo") }] : []),
  ];
  return (
    <section className="mt-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <h2 className="flex items-center gap-2 text-2xl font-black">
        <CalendarCheck className="text-[var(--terra)]" /> مسارك اليومي — {level}
      </h2>
      <p className="mt-1 text-[var(--dim)]">مهام قصيرة كل نهار أحسن من جلسة طويلة مرة في الأسبوع. علّم على اللي كمّلتي.</p>
      <ul className="mt-4 space-y-2">
        {tasks.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface2)] p-3">
            <input type="checkbox" checked={done.includes(t.id)} onChange={() => toggle(t.id)}
              aria-label={`إتمام: ${t.label}`} className="h-6 w-6 shrink-0 accent-[#14532d]" />
            <span className={`flex-1 font-bold ${done.includes(t.id) ? "line-through opacity-60" : ""}`}>{t.label}</span>
            <button onClick={t.action} className="flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--on-accent)]">
              ابدأ <ChevronLeft size={16} />
            </button>
          </li>
        ))}
      </ul>
      {done.length === tasks.length && (
        <div className="mt-4"><LionBubble mood="celebrate" size={90} line="كمّلتي مسار اليوم كامل! أطلس فخور بيك. غدًا نكملو." /></div>
      )}
    </section>
  );
}

function BatchBanner({ prefix, title, desc, data, openExercise }: {
  prefix: string; title: string; desc: ReactNode; data: State; openExercise: (e: Exercise) => void;
}) {
  const batch = EXERCISES.filter((e) => e.id.startsWith(prefix));
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const doneCount = batch.filter((e) => doneIds.has(e.id)).length;
  const next = batch.find((e) => !doneIds.has(e.id));
  return (
    <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-black">{title}</h2>
          <p className="mt-1 font-bold opacity-90">
            {desc} أنجزت {doneCount} من {batch.length}.
            {!data.personal && " سجّل الدخول باش يتحسب تقدّمك وأخطاؤك في العدّاد."}
          </p>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
            aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={batch.length} aria-label={`تقدم ${title}`}>
            <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${batch.length ? (doneCount / batch.length) * 100 : 0}%` }} />
          </div>
        </div>
        {next ? (
          <button onClick={() => openExercise(next)}
            className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
            {doneCount === 0 ? "ابدأ أول مجموعة" : "كمّل الدفعة"}
          </button>
        ) : (
          <span className="rounded-full bg-[var(--gold)] px-5 py-2.5 font-black text-[#1e2a22]">كمّلت الدفعة كاملة، برافو!</span>
        )}
      </div>
    </section>
  );
}

function SourceCoverageB1({ data, go }: { data: State; go: (v: View) => void }) {
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const batch = EXERCISES.filter((e) => e.id.startsWith("b1-batch1-"));
  const done = batch.filter((e) => doneIds.has(e.id)).length;
  const doneCount = (prefix: string) =>
    new Set(data.attempts.filter((a) => a.exerciseId.startsWith(prefix)).map((a) => a.exerciseId)).size;
  const stats = [
    { n: "207", label: "ملف مصدر B1 راجعناه" },
    { n: "170", label: "محتوى فريد فُحص كله" },
    { n: "37", label: "نسخة مكررة تمامًا" },
    { n: "0", label: "صوتيات Hören في المصادر" },
  ];
  return (
    <section className="mt-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-black">
        <Library className="text-[var(--terra)]" /> تغطية مصادر B1 — شنو عندنا وشنو بنينا منها
      </h2>
      <p className="mt-1 font-bold text-[var(--dim)]">
        جردنا مصادر B1 الـ207 وفحصنا محتوى كل ملف فريد من الـ170 فعليًا في تدقيق شامل.
        لقينا خلط صيغ كبير: مواد Goethe وDTZ وÖSD وحتى ملفات B2 داخل المصادر، وحلولًا غير موثقة —
        لذلك حوّلنا كل شيء إلى صيغة telc B1 الحقيقية، والتمارين هنا أصلية مكتوبة للمنصة من أنماط ومواضيع تلك المصادر،
        وملفات PDF نفسها ماشي منشورة داخل المنصة.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((st) => (
          <div key={st.label} className="rounded-2xl bg-[var(--surface2)] p-3 text-center">
            <span className="block text-2xl font-black text-[var(--accent)]">{st.n}</span>
            <span className="text-sm font-bold text-[var(--dim)]">{st.label}</span>
          </div>
        ))}
      </div>
      <ul className="mt-4 space-y-2 font-bold">
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الأولى منجزة: <span dir="ltr">Lesen Teil 1</span> ‏12 مجموعة + <span dir="ltr">Teil 2</span> ‏10 نصوص + <span dir="ltr">Teil 3</span> ‏12 مجموعة + <span dir="ltr">Sprachbausteine</span> ‏16 نصًا (8+8) — أنجزت {done} من {batch.length}.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الثانية منجزة: <span dir="ltr">Schreiben</span> ‏24 مهمة في 12 زوج اختيار (<span dir="ltr">A</span> رد ودي / <span dir="ltr">B</span> شبه رسمي، 30 دقيقة و45 نقطة ونقاط أربع كلها) — أنجزت {doneCount("b1-batch2-schreiben")} من 24؛ و<span dir="ltr">Sprechen</span> ‏54 بطاقة (تعارف 6 بـ15 نقطة + محادثة موضوع ببطاقتي رأي 24 + تخطيط مشترك 24 بـ30 نقطة لكل جزء، ماشي عرض Präsentation على طريقة Goethe) — أنجزت {doneCount("b1-batch2-teil")} من 54. لكل مهمة وبطاقة نموذج إجابة أصلي للحفظ والتكييف، لأن نماذج المصادر مليئة بالأخطاء وغير موثقة.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الثالثة منجزة: <span dir="ltr">Hören</span> ‏8 مجموعات كاملة أصلية (24 جزءًا، 160 سؤالًا، 75 نقطة للمجموعة) بصيغة telc B1 الحقيقية — <span dir="ltr">Teil 1</span> مرة واحدة و<span dir="ltr">Teil 2</span> و<span dir="ltr">Teil 3</span> مرتين — لأن المصادر ما فيهاش أي صوتيات ولا نصوص استماع، فالنصوص من عندنا وتُقرأ بصوت ألماني مولّد، ماشي تسجيل telc ولا صوت بشري. أنجزت {doneCount("b1-batch3-")} من 24 جزءًا.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الرابعة منجزة — توسعة وحزم حفظ: <span dir="ltr">Lesen</span> ‏+18 (6+6+6) و<span dir="ltr">Sprachbausteine</span> ‏+8 (4+4) بمواضيع جديدة — أنجزت {doneCount("b1-batch4-")} من 26 تمرينًا (200 سؤال)؛ و<span dir="ltr">Schreiben</span> ‏+12 مهمة (أنجزت {doneCount("b1-batch4-schreiben")} من 12) و<span dir="ltr">Sprechen</span> ‏+18 بطاقة (أنجزت {doneCount("b1-batch4-teil")} من 18) بنماذج للحفظ؛ و10 حزم حفظ بالمحاور العشرة (مفردات بالنطق + عبارات + نموذجا كتابة ومحادثة) مع مراجعة متباعدة — حفظت {memoStats(data).known} من 40 عنصرًا.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الأخيرة منجزة: <span dir="ltr">Hören</span> إضافي ‏8 مجموعات كاملة أصلية جديدة (المجموعات 9–16: طقس وطبيعة، هاتف وإنترنت، أكل ومطعم، انتقال وسكن، نقل ودراجة، أعياد وثقافة، حيوانات أليفة، رياضة ونادٍ) — صار مجموع <span dir="ltr">Hören</span> ‏16 مجموعة كاملة (48 جزءًا، 320 سؤالًا) بصوت ألماني مولّد وتنبيه صريح، وضع امتحان بمرات الاستماع الحقيقية ووضع تدريب بالإعادة، والنص بعد التصحيح فقط. أنجزت {doneCount("b1-batch5-")} من 24 جزءًا جديدًا.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>واكتملت خطة B1 كلها: الامتحان التجريبي الكامل B1 بنقاط telc الحقيقية من 300 (كتابي 225: <span dir="ltr">Lesen + Sprachbausteine</span> في 90 دقيقة مشتركة، <span dir="ltr">Hören</span> ‏75، <span dir="ltr">Schreiben</span> ‏45 في 30 دقيقة باختيار <span dir="ltr">A/B</span>؛ وشفهي 75 بأجزائه الثلاثة مع تحضير 20 دقيقة، وقاعدة 60٪ في كل جزء على حدة، بلا شرح أثناء الامتحان ثم نتيجة مفصلة ومراجعة أخطاء بالدارجة) + مراجعة تغطية B1 بالأرقام قسمًا قسمًا. الدفعات الخمس والتدقيق الشامل والامتحان الكامل كلها كاملة.</span>
        </li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => go("mock")} className="rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white">ابدأ الامتحان التجريبي الكامل B1</button>
        <button onClick={() => go("coverage")} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-bold">مراجعة تغطية B1 الكاملة بالأرقام</button>
      </div>
    </section>
  );
}

function SourceCoverageB2({ data, go }: { data: State; go: (v: View) => void }) {
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const doneOf = (prefix: string) => {
    const batch = EXERCISES.filter((e) => e.id.startsWith(prefix));
    return { done: batch.filter((e) => doneIds.has(e.id)).length, total: batch.length };
  };
  const b1 = doneOf("b2-batch1-");
  const b2 = doneOf("b2-batch2-");
  const b3wDone = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-schreiben")).map((a) => a.exerciseId)).size;
  const b3sDone = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-") && !a.exerciseId.includes("schreiben")).map((a) => a.exerciseId)).size;
  const b4 = doneOf("b2-batch4-");
  const b5 = doneOf("b2-batch5-");
  const b5wDone = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-schreiben")).map((a) => a.exerciseId)).size;
  const b5sDone = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-teil1")).map((a) => a.exerciseId)).size;
  const stats = [
    { n: "53", label: "ملف مصدر B2 راجعناه" },
    { n: "39", label: "محتوى فريد فعلًا" },
    { n: "14", label: "نسخة مكررة تمامًا" },
    { n: "0", label: "صوتيات Hören في المصادر" },
  ];
  return (
    <section className="mt-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-black">
        <Library className="text-[var(--terra)]" /> تغطية مصادر B2 — شنو عندنا وشنو بنينا منها
      </h2>
      <p className="mt-1 font-bold text-[var(--dim)]">
        جردنا مداخل مصادر B2 الـ53 وفحصنا محتوى كل ملف فريد من الـ39 فعليًا في تدقيق شامل،
        وباش ما يتنسى حتى قسم ولا موضوع كنبنو الدفعات على قوائم مواضيع هاد التدقيق.
        التمارين هنا أصلية مكتوبة للمنصة بصيغة telc ومستوحاة من أنماط ومواضيع تلك المصادر؛
        ملفات PDF نفسها ماشي منشورة داخل المنصة.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((st) => (
          <div key={st.label} className="rounded-2xl bg-[var(--surface2)] p-3 text-center">
            <span className="block text-2xl font-black text-[var(--accent)]">{st.n}</span>
            <span className="text-sm font-bold text-[var(--dim)]">{st.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 font-bold">
        الأقسام الموجودة في المصادر:{" "}
        {["Lesen", "Sprachbausteine", "Hören", "Schreiben", "Mündlich / Sprechen"].map((x) => (
          <span key={x} dir="ltr" className="mx-0.5 inline-block rounded-full bg-[var(--surface2)] px-2.5 py-0.5 text-sm font-black">{x}</span>
        ))}
      </p>
      <ul className="mt-3 space-y-2 font-bold">
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الأولى منجزة: 6 مجموعات <span dir="ltr">Lesen Teil 1</span> + 8 نصوص <span dir="ltr">Sprachbausteine</span> — أنجزت {b1.done} من {b1.total}.</span>
        </li>
        <li className="flex items-start gap-2">
          <Sparkles className="mt-0.5 shrink-0 text-[var(--terra)]" size={18} />
          <span>الدفعة الثانية منجزة: 6 مجموعات <span dir="ltr">Lesen Teil 3</span> (مطابقة المواقف مع الإعلانات <span dir="ltr">a–l / x</span>) + 4 نصوص <span dir="ltr">Lesen Teil 2</span> — أنجزت {b2.done} من {b2.total}.</span>
        </li>
        <li className="flex items-start gap-2">
          <Sparkles className="mt-0.5 shrink-0 text-[var(--terra)]" size={18} />
          <span>الدفعة الثالثة منجزة: <span dir="ltr">Schreiben</span> 6 مهام (اختيار بين <span dir="ltr">Anfrage</span> و<span dir="ltr">Beschwerde</span>) — أنجزت {b3wDone} من 6؛ و<span dir="ltr">Sprechen</span> ‏12 بطاقة <span dir="ltr">Diskussion</span> + 8 مهام <span dir="ltr">Planung</span> — أنجزت {b3sDone} من 20.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الرابعة منجزة: <span dir="ltr">Hören</span> 4 مجموعات كاملة (12 جزءًا، 80 سؤالًا) بنصوص أصلية وصوت ألماني مولّد، لأن المصادر ما فيهاش صوتيات — أنجزت {b4.done} من {b4.total} جزءًا.</span>
        </li>
        <li className="flex items-start gap-2">
          <Sparkles className="mt-0.5 shrink-0 text-[var(--terra)]" size={18} />
          <span>الدفعة الخامسة منجزة — توسعة البنك من المواضيع غير المغطاة في التدقيق: <span dir="ltr">Lesen</span> ‏16 مجموعة/نصًا (تقنية، مال، سكن مستقبل، نوم وذاكرة، حيوانات، رياضة، إعلام، مجتمع، بيئة، تعليم، حمل وصحة، سيارات، تصوير، مرشد مدينة، هاتف أطفال، زفاف) + <span dir="ltr">Sprachbausteine</span> ‏8 نصوص (روابط، حروف جر، <span dir="ltr">da-</span>، <span dir="ltr">Konjunktiv</span>، مبني للمجهول) — أنجزت {b5.done} من {b5.total}؛ و<span dir="ltr">Schreiben Anfrage</span> ‏6 مهام إضافية لأن المصادر شكاوى فقط — أنجزت {b5wDone} من 6؛ و<span dir="ltr">Sprechen Teil 1</span> ‏6 بطاقات بصيغته الحقيقية (تجربة شخصية: كتاب/فيلم/رحلة/موسيقى/رياضة/شخص مهم) — أنجزت {b5sDone} من 6.</span>
        </li>
        <li className="flex items-start gap-2">
          <Check className="mt-0.5 shrink-0 text-[var(--good)]" size={18} />
          <span>الدفعة الأخيرة منجزة: الامتحان التجريبي الكامل بنقاط telc الحقيقية (كتابي 225 + شفهي 75، والنجاح 60٪ في كل جزء على حدة، بمؤقّتات حقيقية وبلا شرح حتى النهاية) + صفحة مراجعة التغطية بالأرقام موضوعًا موضوعًا. الدفعات الخمس والتدقيق الشامل والامتحان الكامل كلها كاملة — وملفات B1 وصلات واكتملت دفعاتها الخمس وامتحانها الكامل ومراجعة تغطيتها بنفس الطريقة.</span>
        </li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => go("mock")} className="rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white">ابدأ الامتحان التجريبي الكامل</button>
        <button onClick={() => go("coverage")} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-bold">مراجعة التغطية الكاملة بالأرقام</button>
      </div>
    </section>
  );
}

function topicChips(titles: string[]): string[] {
  const seen = new Set<string>();
  for (const t of titles) {
    const topic = (t.includes("—") ? t.split("—").slice(1).join("—") : t).trim();
    if (topic) seen.add(topic);
  }
  return [...seen];
}

function CoverageViewB2({ data, go }: { data: State; go: (v: View) => void }) {
  const b2 = EXERCISES.filter((e) => e.level === "B2");
  const b1 = EXERCISES.filter((e) => e.level === "B1");
  const count = (section: Section, teil?: number) =>
    b2.filter((e) => e.section === section && (teil === undefined || e.teil === teil));
  const questions = (list: Exercise[]) => list.reduce((s, e) => s + e.questions.length, 0);
  const writingB2 = WRITING_TASKS.filter((t) => t.level === "B2");
  const speakingB2 = SPEAKING_CARDS.filter((c) => c.level === "B2");
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const doneOf = (prefix: string) => {
    const batch = EXERCISES.filter((e) => e.id.startsWith(prefix));
    return { done: batch.filter((e) => doneIds.has(e.id)).length, total: batch.length };
  };
  const batches = [
    { name: "الدفعة الأولى — Lesen Teil 1 + Sprachbausteine", ...doneOf("b2-batch1-") },
    { name: "الدفعة الثانية — Lesen Teil 3 + Teil 2", ...doneOf("b2-batch2-") },
    { name: "الدفعة الرابعة — Hören (أجزاء)", ...doneOf("b2-batch4-") },
    { name: "الدفعة الخامسة — توسعة البنك", ...doneOf("b2-batch5-") },
  ];
  const b3w = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-schreiben")).map((a) => a.exerciseId)).size;
  const b3s = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-") && !a.exerciseId.includes("schreiben")).map((a) => a.exerciseId)).size;
  const b5w = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-schreiben")).map((a) => a.exerciseId)).size;
  const b5s = new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-teil1")).map((a) => a.exerciseId)).size;
  const mockAttempts = data.attempts.filter((a) => a.level === "B2" && a.mode === "mock").length;

  const sections: {
    de: string; ar: string; source: string; platform: string; topics?: string[]; note: string;
  }[] = [
    {
      de: "Lesen Teil 1", ar: "مطابقة العناوين",
      source: "مئات المجموعات في تجميعات متداخلة (240 مجموعة في ملفين وحدهما)، أكثرها الأسرة والأطفال والعلاقات، ثم الحيوانات والتعليم والبيئة والرياضة والصحة والنوم والسكن والمال والإعلام",
      platform: `${count("Lesen", 1).length} مجموعة أصلية · ${questions(count("Lesen", 1))} نصًا`,
      topics: topicChips(count("Lesen", 1).map((e) => e.titleAr)),
      note: "غطينا المواضيع الأكثر تكرارًا في المصادر، وزدنا مواضيع أحدث ظهرت فيها: التقنية والذكاء الاصطناعي وسكن المستقبل والنوم والذاكرة.",
    },
    {
      de: "Lesen Teil 2", ar: "مقال وأسئلة تفصيلية",
      source: "نصوص متكررة عبر التجميعات: الغذاء والتغليف والقهوة في الصدارة، ثم العمل والأسرة والتعليم والسفر والمجتمع والإعلام والصحة والبيئة",
      platform: `${count("Lesen", 2).length} نصوص أصلية · ${questions(count("Lesen", 2))} سؤالًا`,
      topics: topicChips(count("Lesen", 2).map((e) => e.titleAr)),
      note: "كل نص بصيغة المقال الحقيقية مع 5 أسئلة اختيار من متعدد وشرح يبيّن الجملة المفتاح والفخ.",
    },
    {
      de: "Lesen Teil 3", ar: "مطابقة المواقف مع الإعلانات",
      source: "مخزون فريد حوالي 30 مجموعة نصوص: عمل وسكن وصحة وسفر ومرشد مدينة وحمل وسيارات وتصوير وهاتف أطفال وزفاف وغيرها",
      platform: `${count("Lesen", 3).length} مجموعة أصلية · ${questions(count("Lesen", 3))} موقفًا`,
      topics: topicChips(count("Lesen", 3).map((e) => e.titleAr)),
      note: "الصيغة الحقيقية: 10 مواقف مقابل 12 إعلانًا (a–l) أو x، مع فخاخ العمر والوقت والشرط كما في المصادر.",
    },
    {
      de: "Sprachbausteine", ar: "القواعد والمفردات",
      source: "حوالي 52 نصًا فريدًا (26 + 26): رسائل شخصية ورسمية ومقالات بيئة ومجتمع وعمل وتقنية؛ الظواهر: الروابط وحروف الجر وda- وKonjunktiv والمبني للمجهول والتلازمات",
      platform: `${count("Sprachbausteine").length} نصًا أصليًا · ${questions(count("Sprachbausteine"))} فراغًا (Teil 1: ${count("Sprachbausteine", 1).length} · Teil 2: ${count("Sprachbausteine", 2).length})`,
      note: "ركّزنا على الظواهر الغالبة في المصادر، وكل فراغ بشرح الدارجة: علاش هذا الجواب وعلاش البديل غلط.",
    },
    {
      de: "Hören", ar: "الاستماع",
      source: "حوالي 123 مجموعة فريدة على الورق (أخبار ومقابلات وإعلانات: عمل وسفر ومجتمع وتعليم وبيئة وصحة وثقافة) — لكن 0 صوتيات و0 نصوص مكتوبة (Transkripte) في كل الملفات",
      platform: `4 مجموعات كاملة أصلية من الدفعة الرابعة (12 جزءًا · 80 سؤالًا) + ثلاثية أولى مبكرة = ${count("Hören").length} جزءًا · ${questions(count("Hören"))} سؤالًا`,
      note: "لأن المصادر بلا صوت، النصوص من عندنا وتُقرأ بصوت ألماني مولّد في المتصفح — ماشي تسجيل telc ولا صوت بشري. النص الكامل يبان بعد التصحيح فقط.",
    },
    {
      de: "Schreiben", ar: "الكتابة",
      source: "شكاوى فقط (Beschwerde): حوالي 55–65 موضوعًا فريدًا (فنادق وسيارات ودورات وسكن وهواتف ورحلات وتأمين…) — و0 مهمة Anfrage إطلاقًا",
      platform: `${writingB2.length} مهمة في المجموع: ${writingB2.filter((t) => t.kind === "Anfrage").length} Anfrage (طلب معلومات) + ${writingB2.filter((t) => t.kind === "Beschwerde").length} Beschwerde (شكوى)، كلها مصنفة حسب النوع وقابلة للتصفية`,
      topics: topicChips(writingB2.map((t) => t.titleAr)),
      note: "مهام Anfrage بُنيت من الصفر لأن المصادر ما فيهاش حتى واحدة، بعبارات مصنفة وتصحيح بمعايير telc الأربعة من 45 نقطة.",
    },
    {
      de: "Sprechen", ar: "المحادثة",
      source: "Teil 1 في مصدر واحد ضيق فقط؛ Teil 2 حوالي 54 موضوع نقاش؛ Teil 3 حوالي 45–55 مهمة تخطيط؛ ولا قوائم Redemittel صريحة في أي ملف",
      platform: `${speakingB2.length} بطاقة: Teil 1 ‏${speakingB2.filter((c) => c.teil === 1).length} (تجربة شخصية بصيغتها الحقيقية) · Teil 2 ‏${speakingB2.filter((c) => c.teil === 2).length} Diskussion · Teil 3 ‏${speakingB2.filter((c) => c.teil === 3).length} Planung`,
      note: "العبارات الجاهزة (Redemittel) بُنيت أصليًا لكل بطاقة لأن المصادر ما فيهاش قوائم، والتقييم تقديري من نص مكتوب.",
    },
    {
      de: "Redemittel & Wortschatz", ar: "العبارات والمفردات",
      source: "لا قوائم صريحة؛ الترجمة العربية في المصادر غالبًا عناوين مواضيع أو ترجمة حرفية بأخطاء، والحلول مفاتيح حروف بلا شرح وبعضها مكشوف داخل الصفحات",
      platform: `${REDEMITTEL.reduce((s, g) => s + g.phrases.length, 0)} عبارة جاهزة في ${REDEMITTEL.length} مجموعات + ${VOCAB.reduce((s, v) => s + v.words.length, 0)} كلمة مفردات بصوت النطق`,
      note: "كل الشرح بالدارجة أصلي، وكل مفتاح حل رُوجع بحل مستقل قبل النشر — ما نقلنا حتى مفتاح من المصادر لأنها غير موثقة.",
    },
  ];

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="welcome" size={84} />
        <div>
          <h1 className="text-2xl font-black">مراجعة التغطية — شنو غطينا من المصادر وشنو ما زال</h1>
          <p className="text-[var(--dim)]">
            أرقام صريحة قسمًا قسمًا وموضوعًا موضوعًا: مخزون مصادر B2 كما وجده التدقيق الشامل،
            مقابل بنك المنصة الحالي ({b2.length} تمرينًا و{questions(b2)} سؤالًا في B2 وحده).
            التمارين كلها أصلية بصيغة telc؛ ملفات PDF نفسها ماشي منشورة داخل المنصة، والمنصة ماشي رسمية ولا مرتبطة بـ telc.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { n: "53", label: "ملف مصدر B2 في الجرد" },
          { n: "39", label: "محتوى فريد فُحص كلها فعليًا" },
          { n: "14", label: "نسخة مكررة تمامًا" },
          { n: "0", label: "صوتيات Hören في المصادر" },
        ].map((st) => (
          <div key={st.label} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            <span className="block text-3xl font-black text-[var(--accent)]">{st.n}</span>
            <span className="font-bold text-[var(--dim)]">{st.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-3xl bg-[var(--surface2)] p-4 font-bold leading-relaxed">
        التكرار الحقيقي في المصادر أكبر من عدد الملفات: تجميعات كاملة تتكرر بمحتوى مطابق بصيغ متعددة،
        فالمحتوى المميز عمليًا بنك واحد كبير لكل قسم. أعداد مجموعات الملفات الممسوحة ضوئيًا تقديرية بهامش بسيط (±2)
        لأنها قُرئت بصريًا بلا OCR ألماني موثوق — كنقولوها كما هي.
      </p>

      {sections.map((s) => (
        <section key={s.de} className="mt-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-xl font-black"><span dir="ltr">{s.de}</span> · {s.ar}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl bg-[var(--surface2)] p-4">
              <h3 className="font-black text-[var(--terra)]">في المصادر (التدقيق)</h3>
              <p className="mt-1 font-bold leading-relaxed">{s.source}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface2)] p-4">
              <h3 className="font-black text-[var(--accent)]">في المنصة دابا</h3>
              <p className="mt-1 font-bold leading-relaxed">{s.platform}</p>
            </div>
          </div>
          {s.topics && s.topics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5" aria-label={`مواضيع ${s.de} في المنصة`}>
              {s.topics.map((t) => (
                <span key={t} className="rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">{t}</span>
              ))}
            </div>
          )}
          <p className="mt-3 font-bold leading-relaxed text-[var(--dim)]">{s.note}</p>
        </section>
      ))}

      <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)]">
        <h2 className="text-xl font-black">الدفعات الست — كلها منجزة</h2>
        <ul className="mt-3 space-y-2 font-bold leading-relaxed">
          {batches.map((b) => (
            <li key={b.name} className="flex items-start gap-2">
              <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
              <span>{b.name} — أنجزت {b.done} من {b.total}.</span>
            </li>
          ))}
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
            <span>الدفعة الثالثة — Schreiben وSprechen: أنجزت {b3w} من 6 كتابة و{b3s} من 20 محادثة؛
              ومهام Anfrage الإضافية {b5w} من 6 وبطاقات Teil 1 ‏{b5s} من 6.</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
            <span>الدفعة الأخيرة — الامتحان التجريبي الكامل (كتابي 225 + شفهي 75، 60٪ لكل جزء) وهذه المراجعة.
              {mockAttempts > 0 ? ` عندك ${mockAttempts} نتيجة أجزاء مسجلة من محاكاة B2.` : " ما زال ما درتي حتى محاكاة كاملة."}</span>
          </li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => go("mock")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22]">ابدأ الامتحان التجريبي الكامل</button>
          <button onClick={() => go("train")} className="rounded-full border border-white/40 px-6 py-3 font-bold">كمّل التدريب قسمًا قسمًا</button>
        </div>
      </section>

      <section className="mt-5 rounded-[2rem] border-2 border-[var(--terra)] bg-[var(--surface)] p-5">
        <h2 className="text-xl font-black">شنو ما زال ناقصًا — بصراحة</h2>
        <ul className="mt-3 list-disc space-y-2 ps-5 font-bold leading-relaxed">
          <li>ملفات B1 وصلات وفُحصت كلها (207 ملفات، 170 فريدًا) واكتملت خطتها كلها: الدفعات الخمس (Lesen وSprachbausteine، وSchreiben وSprechen بنماذج للحفظ، وHören ‏16 مجموعة كاملة بصوت مولّد، وتوسعة وحزم حفظ بالمحاور العشرة) + امتحان كامل B1 من 300 نقطة + مراجعة تغطية B1 بالأرقام — بدّل إلى B1 في الأعلى لتراها. بنك تمارين B1 صار {b1.length} تمرينًا و{questions(b1)} سؤالًا.</li>
          <li>صوت Hören مولّد آليًا، ماشي تسجيلات بشرية ولا تسجيلات telc — مزيان للتدريب على الصيغة والسرعة، لكن الصوت الحقيقي في الامتحان مختلف.</li>
          <li>تقييم الشفهي والكتابة تقديري بمعايير telc، ماشي تصحيح مصحّح رسمي؛ النطق والتفاعل مع شريك ما كيتحسبوش.</li>
          <li>بنك المنصة أصغر من مخزون المصادر الورقي عمدًا: كل تمرين أصلي بمفتاح مراجع وشرح دارجة، بدل نسخ تجميعات بمفاتيح غير موثقة وبعضها مكشوف.</li>
          <li>أعداد التدقيق للممسوحات تقديرية (±2)، وحلول المصادر ما تحققناش منها دلاليًا — لذلك ما اعتمدناهاش.</li>
        </ul>
      </section>
    </div>
  );
}

function CoverageViewB1({ data, go }: { data: State; go: (v: View) => void }) {
  const b1 = EXERCISES.filter((e) => e.level === "B1");
  const count = (section: Section, teil?: number) =>
    b1.filter((e) => e.section === section && (teil === undefined || e.teil === teil));
  const questions = (list: Exercise[]) => list.reduce((s, e) => s + e.questions.length, 0);
  const writingB1 = WRITING_TASKS.filter((t) => t.level === "B1");
  const speakingB1 = SPEAKING_CARDS.filter((c) => c.level === "B1");
  const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
  const doneOf = (prefix: string) => {
    const batch = EXERCISES.filter((e) => e.id.startsWith(prefix));
    return { done: batch.filter((e) => doneIds.has(e.id)).length, total: batch.length };
  };
  const doneCount = (prefix: string) =>
    new Set(data.attempts.filter((a) => a.exerciseId.startsWith(prefix)).map((a) => a.exerciseId)).size;
  const mockAttempts = data.attempts.filter((a) => a.level === "B1" && a.mode === "mock").length;
  const memoVocab = MEMO_PACKS_B1.reduce((s, p) => s + p.vocab.length, 0);
  const memoPhrases = MEMO_PACKS_B1.reduce((s, p) => s + p.redemittelSchreiben.length + p.redemittelSprechen.length, 0);

  const sections: {
    de: string; ar: string; source: string; platform: string; topics?: string[]; note: string;
  }[] = [
    {
      de: "Lesen Teil 1", ar: "مطابقة العناوين",
      source: "تجميعات ضخمة متداخلة تتكرر داخليًا بنسبة عالية، مع خلط صيغ Goethe وDTZ وÖSD وحلول غير موثقة — المحتوى المميز فعليًا أقل بكثير من عدد الصفحات",
      platform: `${count("Lesen", 1).length} مجموعة أصلية · ${questions(count("Lesen", 1))} نصًا`,
      topics: topicChips(count("Lesen", 1).map((e) => e.titleAr)),
      note: "حوّلنا المواضيع المتكررة في المصادر (أسرة وسكن وعمل وصحة وسفر وبيئة وإعلام…) إلى صيغة telc الحقيقية: 5 نصوص مقابل 10 عناوين، بشرح دارجة يبيّن علاش العنوان المشتت غلط.",
    },
    {
      de: "Lesen Teil 2", ar: "نص طويل وأسئلة تفصيلية",
      source: "نصوص مقالية متكررة عبر التجميعات بصيغ مختلطة، بعضها من امتحانات غير telc، ومفاتيح حل بلا شرح وغير موثقة",
      platform: `${count("Lesen", 2).length} نصًا أصليًا · ${questions(count("Lesen", 2))} سؤالًا`,
      topics: topicChips(count("Lesen", 2).map((e) => e.titleAr)),
      note: "كل نص بصيغة المقال الحقيقية مع 5 أسئلة a/b/c، والشرح يقتبس الجملة المفتاحية ويشرح فخ البديل الذي يذكر كلمة من النص ويغيّر المعنى.",
    },
    {
      de: "Lesen Teil 3", ar: "مطابقة المواقف مع الإعلانات",
      source: "مجموعات إعلانات كثيرة مكررة داخليًا، مخلوطة بصيغ DTZ وGoethe، وحلولها غير موثقة وبعضها مكشوف داخل الصفحات",
      platform: `${count("Lesen", 3).length} مجموعة أصلية · ${questions(count("Lesen", 3))} موقفًا`,
      topics: topicChips(count("Lesen", 3).map((e) => e.titleAr)),
      note: "الصيغة الحقيقية: 10 مواقف مقابل 12 إعلانًا (a–l) أو x، مع فخاخ العمر والوقت والسعر والشرط، وموقف x واحد في كل مجموعة.",
    },
    {
      de: "Sprachbausteine", ar: "القواعد والمفردات",
      source: "نصوص فراغات كثيرة لكن بصيغ مختلطة (Goethe/DTZ/ÖSD) ومفاتيح حروف بلا شرح، فلا تصلح للاعتماد دون مراجعة مستقلة",
      platform: `${count("Sprachbausteine").length} نصًا أصليًا · ${questions(count("Sprachbausteine"))} فراغًا (Teil 1: ${count("Sprachbausteine", 1).length} · Teil 2: ${count("Sprachbausteine", 2).length})`,
      note: "Teil 1 فراغات قواعد a/b/c في إيميلات، وTeil 2 بنك 15 كلمة لعشرة فراغات بحل واحد قابل للدفاع لكل فراغ، وكل فراغ بشرح الدارجة.",
    },
    {
      de: "Hören", ar: "الاستماع",
      source: "قائمة مواضيع استماع على الورق (88 موضوعًا في التدقيق) — لكن 0 صوتيات و0 نصوص مكتوبة (Transkripte) في كل الملفات الـ207",
      platform: `16 مجموعة كاملة أصلية (الدفعة الثالثة 8 + الدفعة الأخيرة 8: المجموعات 9–16) + ثلاثية أولى مبكرة = ${count("Hören").length} جزءًا · ${questions(count("Hören"))} سؤالًا، 75 نقطة للمجموعة الكاملة`,
      topics: topicChips(count("Hören", 1).map((e) => e.titleAr)),
      note: "لأن المصادر بلا صوت، النصوص كلها من عندنا وتُقرأ بصوت ألماني مولّد في المتصفح — ماشي تسجيل telc ولا صوت بشري، والتنبيه صريح داخل كل تمرين. Teil 1 مرة واحدة وTeil 2 و3 مرتين كما في الامتحان، والنص الكامل يبان بعد التصحيح فقط، والشرح يقتبس الجملة المفتاحية.",
    },
    {
      de: "Schreiben", ar: "الكتابة",
      source: "عشرات مهام الإيميل في التجميعات، لكن النماذج النموذجية مليئة بالأخطاء وغير موثقة، والصيغ مخلوطة بين telc وGoethe وDTZ",
      platform: `${writingB1.length} مهمة في المجموع: 36 مهمة أصلية في 18 زوج اختيار (A رد ودي / B شبه رسمي) + مهمتان مبكرتان، كلها بنموذج إجابة أصلي للحفظ والتكييف`,
      topics: topicChips(writingB1.map((t) => t.titleAr)),
      note: "30 دقيقة و45 نقطة والنقاط الأربع كلها، بعبارات مصنفة وشرح دارجة وتصحيح بمعايير telc من 45 — والنماذج بُنيت أصليًا لأن نماذج المصادر لا تُعتمد.",
    },
    {
      de: "Sprechen", ar: "المحادثة",
      source: "قوائم غنية على الورق: Teil 2 فيه 66 موضوعًا وTeil 3 فيه 54 مهمة تخطيط، لكن Teil 1 (التعارف) شبه غائب، وكثير من المواد بصيغة Goethe (Präsentation) لا telc، ولا عبارات Redemittel صريحة",
      platform: `${speakingB1.length} بطاقة: Teil 1 تعارف ${speakingB1.filter((c) => c.teil === 1).length} (15 نقطة) · Teil 2 محادثة موضوع ببطاقتي رأي ${speakingB1.filter((c) => c.teil === 2).length} (30 نقطة) · Teil 3 تخطيط مشترك ${speakingB1.filter((c) => c.teil === 3).length} (30 نقطة)، ولكل بطاقة نموذج قصير للحفظ`,
      note: "حوّلنا كل شيء إلى صيغة telc B1 الحقيقية لا عرض Goethe، وبنينا Teil 1 والعبارات الجاهزة والنماذج أصليًا لغيابها من المصادر. التقييم تقديري من نص مكتوب.",
    },
    {
      de: "Redemittel, Wortschatz & Memorieren", ar: "العبارات والمفردات وحزم الحفظ",
      source: "لا قوائم Redemittel صريحة في المصادر، والترجمات العربية فيها غالبًا عناوين أو حرفية بأخطاء، والحلول مفاتيح بلا شرح",
      platform: `${MEMO_PACKS_B1.length} حزم حفظ بالمحاور العشرة: ${memoVocab} كلمة أساسية بالنطق + ${memoPhrases} عبارة Schreiben/Sprechen بشرح الدارجة + نموذج كتابة ونموذج محادثة في كل حزمة، مع مراجعة متباعدة (حفظت ${memoStats(data).known} من 40 عنصر مراجعة)`,
      note: "كل الشرح بالدارجة أصلي، وكل مفتاح حل رُوجع بحل مستقل قبل النشر — ما نقلنا حتى مفتاح من المصادر لأنها غير موثقة.",
    },
  ];

  const batches = [
    { name: "الدفعة الأولى — Lesen (12+10+12) + Sprachbausteine 16", ...doneOf("b1-batch1-") },
    { name: "الدفعة الثالثة — Hören (أجزاء المجموعات 1–8)", ...doneOf("b1-batch3-") },
    { name: "الدفعة الرابعة — توسعة Lesen وSprachbausteine", ...doneOf("b1-batch4-") },
    { name: "الدفعة الأخيرة — Hören إضافي (أجزاء المجموعات 9–16)", ...doneOf("b1-batch5-") },
  ];

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="welcome" size={84} />
        <div>
          <h1 className="text-2xl font-black">مراجعة تغطية B1 — شنو غطينا من المصادر وشنو ما زال</h1>
          <p className="text-[var(--dim)]">
            أرقام صريحة قسمًا قسمًا: مصادر B1 كما وجدها التدقيق الشامل، مقابل بنك المنصة الحالي
            ({b1.length} تمرينًا و{questions(b1)} سؤالًا في B1 وحده، + {writingB1.length} مهمة كتابة و{speakingB1.length} بطاقة محادثة).
            التمارين كلها أصلية بصيغة telc؛ ملفات PDF نفسها ماشي منشورة داخل المنصة، والمنصة ماشي رسمية ولا مرتبطة بـ telc.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { n: "207", label: "ملف مصدر B1 في الجرد" },
          { n: "170", label: "محتوى فريد فُحص كلها فعليًا" },
          { n: "37", label: "نسخة مكررة تمامًا" },
          { n: "0", label: "صوتيات Hören في المصادر" },
        ].map((st) => (
          <div key={st.label} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            <span className="block text-3xl font-black text-[var(--accent)]">{st.n}</span>
            <span className="font-bold text-[var(--dim)]">{st.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-3xl bg-[var(--surface2)] p-4 font-bold leading-relaxed">
        التكرار الحقيقي أكبر من عدد الملفات: قلب المصادر تجميعة نماذج واحدة بصور وأسماء متعددة،
        وعشرات النماذج المفردة موجودة داخلها بنسبة شبه كاملة، مع خلط واسع لصيغ Goethe وDTZ وÖSD وحتى ملفات B2 دخيلة.
        لذلك حوّلنا كل شيء إلى صيغة telc B1 الحقيقية بدل تقديمه كما هو، وبنينا أصليًا ما غاب:
        صوت Hören ونصوصه، وSprechen Teil 1، وعبارات Redemittel، ونماذج الإجابة، وشرح الدارجة كله.
      </p>

      {sections.map((s) => (
        <section key={s.de} className="mt-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-xl font-black"><span dir="ltr">{s.de}</span> · {s.ar}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl bg-[var(--surface2)] p-4">
              <h3 className="font-black text-[var(--terra)]">في المصادر (التدقيق)</h3>
              <p className="mt-1 font-bold leading-relaxed">{s.source}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface2)] p-4">
              <h3 className="font-black text-[var(--accent)]">في المنصة دابا</h3>
              <p className="mt-1 font-bold leading-relaxed">{s.platform}</p>
            </div>
          </div>
          {s.topics && s.topics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5" aria-label={`مواضيع ${s.de} في المنصة`}>
              {s.topics.map((t) => (
                <span key={t} className="rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">{t}</span>
              ))}
            </div>
          )}
          <p className="mt-3 font-bold leading-relaxed text-[var(--dim)]">{s.note}</p>
        </section>
      ))}

      <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)]">
        <h2 className="text-xl font-black">الدفعات الخمس — كلها منجزة</h2>
        <ul className="mt-3 space-y-2 font-bold leading-relaxed">
          {batches.map((b) => (
            <li key={b.name} className="flex items-start gap-2">
              <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
              <span>{b.name} — أنجزت {b.done} من {b.total}.</span>
            </li>
          ))}
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
            <span>الدفعة الثانية — Schreiben وSprechen بنماذج للحفظ: أنجزت {doneCount("b1-batch2-schreiben")} من 24 كتابة
              و{doneCount("b1-batch2-teil")} من 54 محادثة؛ وتوسعة الدفعة الرابعة {doneCount("b1-batch4-schreiben")} من 12 كتابة
              و{doneCount("b1-batch4-teil")} من 18 محادثة، وحزم الحفظ {memoStats(data).known} من 40 عنصرًا.</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 shrink-0 text-[var(--gold)]" size={18} />
            <span>الدفعة الأخيرة — Hören صار 16 مجموعة كاملة، والامتحان التجريبي الكامل B1 (كتابي 225 + شفهي 75،
              60٪ لكل جزء على حدة، بمؤقّتات حقيقية وبلا شرح حتى النهاية) وهذه المراجعة.
              {mockAttempts > 0 ? ` عندك ${mockAttempts} نتيجة أجزاء مسجلة من محاكاة B1.` : " ما زال ما درتي حتى محاكاة كاملة B1."}</span>
          </li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => go("mock")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22]">ابدأ الامتحان التجريبي الكامل B1</button>
          <button onClick={() => go("train")} className="rounded-full border border-white/40 px-6 py-3 font-bold">كمّل التدريب قسمًا قسمًا</button>
        </div>
      </section>

      <section className="mt-5 rounded-[2rem] border-2 border-[var(--terra)] bg-[var(--surface)] p-5">
        <h2 className="text-xl font-black">شنو ما زال ناقصًا — بصراحة</h2>
        <ul className="mt-3 list-disc space-y-2 ps-5 font-bold leading-relaxed">
          <li>صوت Hören مولّد آليًا، ماشي تسجيلات بشرية ولا تسجيلات telc — مزيان للتدريب على الصيغة والسرعة ومرات الاستماع، لكن الصوت الحقيقي في الامتحان مختلف، وسماعه على هاتفك ما يزال يحتاج تأكيدك.</li>
          <li>تقييم الشفهي والكتابة تقديري بمعايير telc، ماشي تصحيح مصحّح رسمي؛ النطق والتفاعل مع شريك ما كيتحسبوش في الشفهي.</li>
          <li>بنك المنصة أصغر من مخزون المصادر الورقي عمدًا: كل تمرين أصلي بمفتاح مراجع بحل مستقل وشرح دارجة، بدل نسخ تجميعات مكررة بصيغ مختلطة ومفاتيح غير موثقة.</li>
          <li>حلول ونماذج المصادر ما اعتمدناهاش لأنها غير موثقة وبعضها مليء بالأخطاء — لذلك كل نموذج وشرح هنا أصلي.</li>
        </ul>
      </section>
    </div>
  );
}

function CoverageView({ data, go, initialLevel }: { data: State; go: (v: View) => void; initialLevel: Level }) {
  const [covLevel, setCovLevel] = useState<Level>(initialLevel);
  return (
    <div>
      <div className="mt-4 flex items-center gap-2" role="group" aria-label="مستوى مراجعة التغطية">
        <span className="font-black">مراجعة تغطية:</span>
        {(["B1", "B2"] as Level[]).map((l) => (
          <button key={l} onClick={() => setCovLevel(l)} aria-pressed={covLevel === l}
            className={`rounded-full px-5 py-2 font-black ${covLevel === l ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
            {l}
          </button>
        ))}
      </div>
      {covLevel === "B1" ? <CoverageViewB1 data={data} go={go} /> : <CoverageViewB2 data={data} go={go} />}
    </div>
  );
}

function TrainView({ level, data, openExercise, go }: {
  level: Level; data: State; openExercise: (e: Exercise) => void; go: (v: View) => void;
}) {
  const sections: Section[] = ["Lesen", "Sprachbausteine", "Hören"];
  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="thinking" size={84} />
        <div>
          <h1 className="text-2xl font-black">التدريب بصيغة الامتحان — {level}</h1>
          <p className="text-[var(--dim)]">اختر قسمًا وجزءًا. كل تمرين بنفس نوع مهمة telc ونقاطها، مع شرح بالعربية بعد التصحيح.</p>
        </div>
      </div>
      {level === "B2" && (
        <>
          <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
            <h2 className="text-xl font-black">الدفعة الأخيرة وصلت — الامتحان التجريبي الكامل ومراجعة التغطية</h2>
            <p className="mt-1 font-bold opacity-90">
              امتحان كامل بصيغة telc ونقاطها: كتابي 225 (<span dir="ltr">Lesen + Sprachbausteine</span> في 90 دقيقة،
              <span dir="ltr"> Hören</span> مرة واحدة، <span dir="ltr">Schreiben</span> اختيار من مهمتين في 30 دقيقة)
              + شفهي 75 بتحضير 20 دقيقة — والنجاح 60٪ في كل جزء على حدة، بلا شرح حتى النهاية ثم مراجعة أخطاء بالدارجة.
              وصفحة مراجعة تغطية تعرض بالأرقام شنو غطينا من مصادر B2 وشنو ما زال ناقصًا.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => go("mock")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">ابدأ الامتحان الكامل</button>
              <button onClick={() => go("coverage")} className="rounded-full border border-white/40 px-6 py-3 font-black">مراجعة التغطية بالأرقام</button>
            </div>
          </section>
          <BatchBanner prefix="b2-batch5-" title="الدفعة الخامسة B2 وصلت — توسعة البنك" data={data} openExercise={openExercise}
            desc={<>16 مجموعة/نص <span dir="ltr">Lesen</span> بمواضيع جديدة من التدقيق الشامل (تقنية، مال، سكن مستقبل، نوم، حيوانات، رياضة، حمل وصحة، سيارات، تصوير، زفاف…) + 8 نصوص <span dir="ltr">Sprachbausteine</span> (روابط، <span dir="ltr">da-</span>، <span dir="ltr">Konjunktiv</span>، مبني للمجهول)، بتصحيح فوري وشرح بالدارجة. وزدنا 6 مهام <span dir="ltr">Anfrage</span> في Schreiben و6 بطاقات <span dir="ltr">Sprechen Teil 1</span>.</>} />
          {(() => {
            const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
            const setsDone = [1, 2, 3, 4].filter((n) => [1, 2, 3].every((t) => doneIds.has(`b2-batch4-set${n}-teil${t}`))).length;
            const partsDone = EXERCISES.filter((e) => e.id.startsWith("b2-batch4-") && doneIds.has(e.id)).length;
            const next = EXERCISES.find((e) => e.id.startsWith("b2-batch4-") && !doneIds.has(e.id));
            return (
              <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
                <h2 className="text-xl font-black">الدفعة الرابعة B2 وصلت — Hören بصوت مولّد</h2>
                <p className="mt-1 font-bold opacity-90">
                  4 مجموعات كاملة بصيغة telc B2 الحقيقية: <span dir="ltr">Teil 1</span> أخبار (6 أخبار و5 عبارات)،
                  <span dir="ltr"> Teil 2</span> مقابلة (10 عبارات)، <span dir="ltr">Teil 3</span> إعلانات (5 عبارات) —
                  20 سؤالًا و75 نقطة في كل مجموعة، وكل نص مرة واحدة في وضع الامتحان.
                  النصوص أصلية من عندنا وتُقرأ بصوت ألماني مولّد في متصفحك، لأن مصادر B2 ما فيهاش صوتيات.
                  أنجزت {setsDone} من 4 مجموعات ({partsDone} من 12 جزءًا).
                  {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّاد."}
                </p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
                  aria-valuenow={setsDone} aria-valuemin={0} aria-valuemax={4} aria-label="تقدم الدفعة الرابعة Hören">
                  <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${(setsDone / 4) * 100}%` }} />
                </div>
                {next ? (
                  <button onClick={() => openExercise(next)} className="mt-3 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
                    {partsDone === 0 ? "ابدأ المجموعة الأولى — Teil 1" : "كمّل Hören"}
                  </button>
                ) : (
                  <span className="mt-3 inline-block rounded-full bg-[var(--gold)] px-5 py-2.5 font-black text-[#1e2a22]">كمّلت مجموعات Hören الأربع، برافو!</span>
                )}
              </section>
            );
          })()}
          <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
            <h2 className="text-xl font-black">الدفعة الثالثة B2 وصلت — Schreiben وSprechen</h2>
            <p className="mt-1 font-bold opacity-90">
              6 مهام <span dir="ltr">Schreiben</span> تختار فيها بين <span dir="ltr">Anfrage</span> و<span dir="ltr">Beschwerde</span> كما في الامتحان،
              و12 بطاقة <span dir="ltr">Diskussion</span> + 8 مهام <span dir="ltr">Planung</span>، بعبارات مصنفة وشرح بالدارجة وتصحيح بمعايير telc.
              أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-schreiben")).map((a) => a.exerciseId)).size} من 6 كتابة
              و{new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-") && !a.exerciseId.includes("schreiben")).map((a) => a.exerciseId)).size} من 20 محادثة.
              {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّاد."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => go("schreiben")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">ابدأ Schreiben</button>
              <button onClick={() => go("sprechen")} className="rounded-full border border-white/40 px-6 py-3 font-black">ابدأ Sprechen</button>
            </div>
          </section>
          <BatchBanner prefix="b2-batch2-" title="الدفعة الثانية B2 وصلت" data={data} openExercise={openExercise}
            desc={<>6 مجموعات <span dir="ltr">Lesen Teil 3</span> (مطابقة المواقف مع الإعلانات) + 4 نصوص <span dir="ltr">Lesen Teil 2</span> أصلية، بتصحيح فوري وشرح بالدارجة.</>} />
          <BatchBanner prefix="b2-batch1-" title="الدفعة الأولى B2" data={data} openExercise={openExercise}
            desc={<>6 مجموعات <span dir="ltr">Lesen Teil 1</span> + 8 نصوص <span dir="ltr">Sprachbausteine</span> أصلية، بتصحيح فوري وشرح بالدارجة.</>} />
          <SourceCoverageB2 data={data} go={go} />
        </>
      )}
      {level === "B1" && (
        <>
          {(() => {
            const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
            const newSetsDone = [9, 10, 11, 12, 13, 14, 15, 16].filter((n) => [1, 2, 3].every((t) => doneIds.has(`b1-batch5-set${n}-teil${t}`))).length;
            const allSetsDone = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => [1, 2, 3].every((t) => doneIds.has(`b1-batch3-set${n}-teil${t}`))).length + newSetsDone;
            const partsDone = EXERCISES.filter((e) => e.id.startsWith("b1-batch5-") && doneIds.has(e.id)).length;
            const next = EXERCISES.find((e) => e.id.startsWith("b1-batch5-") && !doneIds.has(e.id));
            return (
              <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
                <h2 className="text-xl font-black">الدفعة الأخيرة B1 وصلت — Hören صار 16 مجموعة + الامتحان الكامل</h2>
                <p className="mt-1 font-bold opacity-90">
                  8 مجموعات <span dir="ltr">Hören</span> كاملة أصلية جديدة (المجموعات 9–16: طقس وطبيعة، هاتف وإنترنت، أكل ومطعم،
                  انتقال وسكن، نقل ودراجة، أعياد وثقافة، حيوانات أليفة، رياضة ونادٍ) بصيغة telc B1 الحقيقية —
                  <span dir="ltr"> Teil 1</span> مرة واحدة (30 ثانية قراءة)، <span dir="ltr">Teil 2</span> محادثة مرتين (60 ثانية)،
                  <span dir="ltr"> Teil 3</span> إعلانات مرتين — 20 سؤالًا و75 نقطة في كل مجموعة، وضع امتحان بمرات الاستماع الحقيقية
                  ووضع تدريب بالإعادة، والنص الكامل ما كيبان حتى بعد التصحيح مع شرح دارجة يقتبس الجملة المفتاحية.
                  النصوص أصلية وتُقرأ بصوت ألماني مولّد في متصفحك، ماشي تسجيل telc ولا صوت بشري، لأن مصادر B1 ما فيهاش صوتيات.
                  أنجزت {newSetsDone} من 8 مجموعات جديدة ({partsDone} من 24 جزءًا) — ومجموع <span dir="ltr">Hören</span> الكامل عندك {allSetsDone} من 16 مجموعة.
                  واكتملت خطة B1: امتحان تجريبي كامل من 300 نقطة بمؤقّتات حقيقية وقاعدة 60٪ لكل جزء، ومراجعة تغطية B1 بالأرقام.
                  {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّاد."}
                </p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
                  aria-valuenow={allSetsDone} aria-valuemin={0} aria-valuemax={16} aria-label="تقدم مجموعات Hören B1 الست عشرة">
                  <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${(allSetsDone / 16) * 100}%` }} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {next ? (
                    <button onClick={() => openExercise(next)} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
                      {partsDone === 0 ? "ابدأ المجموعة 9 — Teil 1" : "كمّل Hören الجديد"}
                    </button>
                  ) : (
                    <span className="inline-block rounded-full bg-[var(--gold)] px-5 py-2.5 font-black text-[#1e2a22]">كمّلت مجموعات Hören الجديدة الثماني، برافو!</span>
                  )}
                  <button onClick={() => go("mock")} className="rounded-full border border-white/40 px-6 py-3 font-black">الامتحان التجريبي الكامل B1</button>
                  <button onClick={() => go("coverage")} className="rounded-full border border-white/40 px-6 py-3 font-black">مراجعة تغطية B1 بالأرقام</button>
                </div>
              </section>
            );
          })()}
          <BatchBanner prefix="b1-batch4-" title="الدفعة الرابعة B1 وصلت — توسعة البنك" data={data} openExercise={openExercise}
            desc={<>Lesen ‏+18 مجموعة/نصًا بمواضيع جديدة (الحي والجيرة، المهن، القرية، كبار السن، التطوع، اللغة والاندماج، العمل الليلي، الإصلاح بدل الرمي…) + Sprachbausteine ‏+8 نصوص — 200 سؤال بتصحيح فوري وشرح بالدارجة. وزدنا Schreiben ‏+12 مهمة وSprechen ‏+18 بطاقة بنماذج للحفظ.</>} />
          <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
            <h2 className="flex items-center gap-2 text-xl font-black"><Brain className="text-[var(--gold)]" /> حزم الحفظ بالمحاور — احفظ المواضيع وكيّفها</h2>
            <p className="mt-1 font-bold opacity-90">
              10 حزم لعشرة محاور متكررة في telc B1 (سكن، عمل، تعليم، صحة، سفر، أسرة، بيئة، إعلام، مال، هوايات):
              مفردات أساسية بالنطق، عبارات Schreiben وSprechen بشرح الدارجة، ونموذج كتابة ونموذج محادثة قابلان للحفظ والتكييف في كل حزمة —
              مع مراجعة متباعدة: علّم «حفظتها» فيبتعد موعدها، و«أعيدها» فتعود غدًا في مراجعة اليوم.
              حفظت {memoStats(data).known} من 40 عنصرًا.
              {!data.personal && " كزائر تُحفظ علاماتك في متصفحك فقط."}
            </p>
            <button onClick={() => go("memo")} className="mt-3 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
              افتح حزم الحفظ ومراجعة اليوم
            </button>
          </section>
          {(() => {
            const doneIds = new Set(data.attempts.map((a) => a.exerciseId));
            const setsDone = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => [1, 2, 3].every((t) => doneIds.has(`b1-batch3-set${n}-teil${t}`))).length;
            const partsDone = EXERCISES.filter((e) => e.id.startsWith("b1-batch3-") && doneIds.has(e.id)).length;
            const next = EXERCISES.find((e) => e.id.startsWith("b1-batch3-") && !doneIds.has(e.id));
            return (
              <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
                <h2 className="text-xl font-black">الدفعة الثالثة B1 وصلت — Hören بصوت مولّد</h2>
                <p className="mt-1 font-bold opacity-90">
                  8 مجموعات كاملة أصلية بصيغة telc B1 الحقيقية: <span dir="ltr">Teil 1</span> خمسة نصوص قصيرة مرة واحدة (30 ثانية قراءة)،
                  <span dir="ltr"> Teil 2</span> محادثة مرتين (60 ثانية قراءة، 10 عبارات)،
                  <span dir="ltr"> Teil 3</span> خمسة إعلانات كل واحد مرتين —
                  20 سؤالًا و75 نقطة في كل مجموعة، وضع امتحان بمرات الاستماع الحقيقية ووضع تدريب بالإعادة،
                  ونص الاستماع الكامل ما كيبان حتى بعد التصحيح.
                  النصوص أصلية من عندنا وتُقرأ بصوت ألماني مولّد في متصفحك، ماشي تسجيل telc ولا صوت بشري، لأن مصادر B1 ما فيهاش صوتيات.
                  أنجزت {setsDone} من 8 مجموعات ({partsDone} من 24 جزءًا).
                  {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّاد."}
                </p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
                  aria-valuenow={setsDone} aria-valuemin={0} aria-valuemax={8} aria-label="تقدم الدفعة الثالثة Hören B1">
                  <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${(setsDone / 8) * 100}%` }} />
                </div>
                {next ? (
                  <button onClick={() => openExercise(next)} className="mt-3 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
                    {partsDone === 0 ? "ابدأ المجموعة الأولى — Teil 1" : "كمّل Hören"}
                  </button>
                ) : (
                  <span className="mt-3 inline-block rounded-full bg-[var(--gold)] px-5 py-2.5 font-black text-[#1e2a22]">كمّلت مجموعات Hören الثماني، برافو!</span>
                )}
              </section>
            );
          })()}
          <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
            <h2 className="text-xl font-black">الدفعة الثانية B1 وصلت — Schreiben وSprechen بنماذج للحفظ</h2>
            <p className="mt-1 font-bold opacity-90">
              24 مهمة <span dir="ltr">Schreiben</span> في 12 زوج اختيار (<span dir="ltr">A</span> ودي / <span dir="ltr">B</span> شبه رسمي)
              و54 بطاقة <span dir="ltr">Sprechen</span> (تعارف 6 + محادثة موضوع ببطاقتي رأي 24 + تخطيط مشترك 24)،
              كلها أصلية بصيغة telc B1 الحقيقية، بعبارات مصنفة وشرح بالدارجة ونموذج إجابة قابل للحفظ والتكييف لكل مهمة وبطاقة.
              أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-schreiben")).map((a) => a.exerciseId)).size} من 24 كتابة
              و{new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-teil")).map((a) => a.exerciseId)).size} من 54 محادثة.
              {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّادات."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => go("schreiben")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">ابدأ Schreiben</button>
              <button onClick={() => go("sprechen")} className="rounded-full border border-white/40 px-6 py-3 font-black">ابدأ Sprechen</button>
            </div>
          </section>
          <BatchBanner prefix="b1-batch1-" title="الدفعة الأولى B1" data={data} openExercise={openExercise}
            desc={<>50 تمرينًا أصليًا بصيغة telc B1: قراءة بأجزائها الثلاثة (12+10+12) وقواعد ومفردات 16 نصًا — 390 سؤالًا بتصحيح فوري وشرح بالدارجة.</>} />
          <SourceCoverageB1 data={data} go={go} />
        </>
      )}
      {sections.map((section) => {
        const Icon = SECTION_ICON[section];
        return (
          <section key={section} className="mt-6">
            <h2 className="flex items-center gap-2 text-xl font-black">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow" style={{ background: SECTION_COLOR[section] }}><Icon size={18} /></span>
              <span dir="ltr">{section}</span> · {SECTION_AR[section]}
              <span className="text-sm font-bold text-[var(--terra)]">{EXAM.sections.find((s) => s.name === section)?.points} نقطة</span>
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {EXERCISES.filter((e) => e.level === level && e.section === section)
                .sort((a, b) => (Number(b.id.startsWith("b1-batch5")) * 64 + Number(b.id.startsWith("b1-batch4")) * 32 + Number(b.id.startsWith("b1-batch3")) * 16 + Number(b.id.includes("batch5")) * 8 + Number(b.id.startsWith("b2-batch4")) * 4 + Number(b.id.includes("batch2")) * 2 + Number(b.id.includes("batch1"))) - (Number(a.id.startsWith("b1-batch5")) * 64 + Number(a.id.startsWith("b1-batch4")) * 32 + Number(a.id.startsWith("b1-batch3")) * 16 + Number(a.id.includes("batch5")) * 8 + Number(a.id.startsWith("b2-batch4")) * 4 + Number(a.id.includes("batch2")) * 2 + Number(a.id.includes("batch1"))) || a.teil - b.teil || a.id.localeCompare(b.id))
                .map((ex) => {
                const rows = data.attempts.filter((a) => a.exerciseId === ex.id);
                const best = rows.length ? Math.max(...rows.map((a) => a.correct / a.total)) : null;
                return (
                  <button key={ex.id} onClick={() => openExercise(ex)}
                    className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow-md">
                    <span className="text-xs font-black text-[var(--terra)]" dir="ltr">Teil {ex.teil} · {ex.points} Punkte · ca. {ex.minutes} Min.</span>
                    {ex.id.startsWith("b1-batch5") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--gold)] px-2 py-0.5 text-[11px] font-black text-[#1e2a22]">الدفعة الأخيرة · Hören</span>
                    )}
                    {ex.id.startsWith("b2-batch5") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--gold)] px-2 py-0.5 text-[11px] font-black text-[#1e2a22]">الدفعة الخامسة · توسعة</span>
                    )}
                    {ex.id.startsWith("b1-batch4") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--gold)] px-2 py-0.5 text-[11px] font-black text-[#1e2a22]">الدفعة الرابعة · توسعة</span>
                    )}
                    {ex.id.startsWith("b2-batch4") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--gold)] px-2 py-0.5 text-[11px] font-black text-[#1e2a22]">الدفعة الرابعة · Hören</span>
                    )}
                    {ex.id.startsWith("b1-batch3") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--gold)] px-2 py-0.5 text-[11px] font-black text-[#1e2a22]">الدفعة الثالثة · Hören</span>
                    )}
                    {ex.id.includes("batch2") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--terra-btn)] px-2 py-0.5 text-[11px] font-black text-white">الدفعة الثانية</span>
                    )}
                    {ex.id.includes("batch1") && (
                      <span className="ms-2 inline-block rounded-full bg-[var(--accent)] px-2 py-0.5 text-[11px] font-black text-[var(--on-accent)]">الدفعة الأولى</span>
                    )}
                    <span className="mt-1 block font-black">{ex.titleAr}</span>
                    <span className="mt-1 block text-sm text-[var(--dim)]">{ex.questions.length} أسئلة</span>
                    {best !== null
                      ? <span className="mt-2 inline-block rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">أحسن نتيجة: {Math.round(best * 100)}٪</span>
                      : <span className="mt-2 inline-block rounded-full bg-[var(--gold)] px-3 py-1 text-sm font-bold text-[#1e2a22]">جديد</span>}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button onClick={() => go("schreiben")} className="flex items-center gap-3 rounded-3xl bg-[var(--panel)] p-5 text-start text-[var(--panel-text)]">
          <PenLine size={28} className="text-[var(--gold)]" />
          <span><b className="block text-lg" dir="ltr">Schreiben · 45 Punkte</b>اكتب إيميلًا واحصل على تصحيح بمعايير telc</span>
        </button>
        <button onClick={() => go("sprechen")} className="flex items-center gap-3 rounded-3xl bg-[var(--panel)] p-5 text-start text-[var(--panel-text)]">
          <MessagesSquare size={28} className="text-[var(--gold)]" />
          <span><b className="block text-lg" dir="ltr">Sprechen · 75 Punkte</b>بطاقات الأجزاء الثلاثة مع عبارات جاهزة وتقييم</span>
        </button>
      </div>
    </div>
  );
}

interface RunResult { correct: number; total: number; points: number; answers: (number | null)[] }

function ExerciseRunner({ exercise, mode, setMood, onSaved, onBack, onFinish, showFeedback = true,
  controlledAnswers, onAnswersChange, hideFinish = false, allowBlank = false, forceExamHoren = false }: {
  exercise: Exercise;
  mode: "practice" | "mock";
  setMood: (m: LionMood) => void;
  onSaved: () => void;
  onBack?: () => void;
  onFinish?: (r: RunResult) => void;
  showFeedback?: boolean;
  controlledAnswers?: (number | null)[];
  onAnswersChange?: (a: (number | null)[]) => void;
  hideFinish?: boolean;
  allowBlank?: boolean;
  forceExamHoren?: boolean;
}) {
  const [innerAnswers, setInnerAnswers] = useState<(number | null)[]>(exercise.questions.map(() => null));
  const answers = controlledAnswers ?? innerAnswers;
  const setAnswers = (updater: (prev: (number | null)[]) => (number | null)[]) => {
    const next = updater(answers);
    if (onAnswersChange) onAnswersChange(next);
    else setInnerAnswers(next);
  };
  const [checked, setChecked] = useState(false);
  // مساعد أطلس داخل التمرين (التدريب فقط): تلميحات مسجلة بعلامة «بتلميح»
  const [hintedQuestions, setHintedQuestions] = useState<Set<number>>(new Set());
  const [sessionHints, setSessionHints] = useState(0);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [playLine, setPlayLine] = useState<{ current: number; total: number } | null>(null);
  const [speechFailed, setSpeechFailed] = useState(false);
  const [plays, setPlays] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const isBatchHoren = exercise.id.startsWith("b2-batch4-") || exercise.id.startsWith("b1-batch3-") || exercise.id.startsWith("b1-batch5-");
  const examHoren = isBatchHoren || forceExamHoren;
  const [examMode, setExamMode] = useState(examHoren);
  // B1: Teil 1 مرة واحدة، وTeil 2 وTeil 3 مرتين في الامتحان الحقيقي؛ B2 كله مرة واحدة
  const maxPlays = exercise.level === "B1" && exercise.teil >= 2 ? 2 : 1;
  const readSeconds = exercise.teil === 1 ? 30 : exercise.teil === 2 ? 60 : 0;
  const [readLeft, setReadLeft] = useState(readSeconds);
  const [readSkipped, setReadSkipped] = useState(false);
  const speechOk = typeof window !== "undefined" && "speechSynthesis" in window;
  useEffect(() => {
    if (!examHoren || !examMode || readSkipped || plays > 0 || readLeft <= 0) return;
    const t = setInterval(() => setReadLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [examHoren, examMode, readSkipped, plays, readLeft]);
  const examPlayUsed = examHoren && examMode && plays >= maxPlays && !checked;
  const readingPhase = examHoren && examMode && plays === 0 && !readSkipped && readLeft > 0;
  const saveAttempt = useMutation({ mutationFn: api.saveAttempt, onSuccess: onSaved, onError: () => {} });
  const saveErrors = useMutation({ mutationFn: api.saveErrors, onSuccess: onSaved, onError: () => {} });

  useEffect(() => () => window.speechSynthesis.cancel(), []);

  const correct = exercise.questions.filter((q, i) => answers[i] === q.answer).length;
  const points = Math.round((correct / exercise.questions.length) * exercise.points * 10) / 10;
  const allAnswered = answers.every((a) => a !== null);

  const finish = () => {
    saveAttempt.mutate({
      level: exercise.level, section: exercise.section, exerciseId: exercise.id,
      exerciseTitle: `${exercise.section} Teil ${exercise.teil} — ${exercise.titleAr}`,
      mode, correct, total: exercise.questions.length, points, maxPoints: exercise.points,
    });
    // الأخطاء + الأسئلة اللي احتاجت تلميح أطلس (حتى إلا كانت صحيحة) تدخل دفتر الأخطاء بعلامة «بتلميح»
    const wrong = exercise.questions
      .map((q, i) => ({ q, a: answers[i], hinted: hintedQuestions.has(i) }))
      .filter(({ q, a, hinted }) => a !== q.answer || hinted)
      .map(({ q, a, hinted }) => ({
        question: `${exercise.section} Teil ${exercise.teil}: ${q.prompt}${hinted ? " — بتلميح" : ""}`.slice(0, 600),
        yourAnswer: a === null || a === undefined
          ? "(بلا جواب)"
          : `${q.options[a] ?? ""}${hinted && a === q.answer ? " (صحيحة بتلميح)" : ""}`,
        correctAnswer: q.options[q.answer] ?? "",
        explainAr: hinted
          ? `${q.explainAr} احتجت تلميح أطلس هنا — عاود هاد السؤال حتى تجاوب عليه بلا مساعدة.`.slice(0, 600)
          : q.explainAr,
      }));
    if (wrong.length) {
      saveErrors.mutate({
        level: exercise.level, section: exercise.section,
        exerciseTitle: `${exercise.section} Teil ${exercise.teil} — ${exercise.titleAr}`,
        items: wrong,
      });
    }
    if (showFeedback) {
      setChecked(true);
      setMood(correct / exercise.questions.length >= 0.6 ? "celebrate" : "encourage");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      onFinish?.({ correct, total: exercise.questions.length, points, answers });
    }
  };

  const play = () => {
    if (!exercise.audio) return;
    setPlaying(true);
    setSpeechFailed(false);
    setPlayLine({ current: 1, total: exercise.audio.length });
    setPlays((p) => p + 1);
    const startedAt = Date.now();
    const totalChars = exercise.audio.join(" ").length;
    speakGerman(exercise.audio,
      () => {
        setPlaying(false); setPlayLine(null);
        // إلا سالى الصوت في أقل من ثانية ونص طويل، المتصفح ما عندوش صوت ألماني:
        // ما نحسبوش هاد الاستماع على الطالب ونعلموه بالمشكل بدل الصمت.
        if (Date.now() - startedAt < 1500 && totalChars > 100) {
          setSpeechFailed(true);
          setPlays((p) => Math.max(0, p - 1));
        }
      },
      (current, total) => setPlayLine({ current, total }));
  };

  return (
    <div className="pop-in mx-auto max-w-5xl pt-4">
      <div className="flex flex-wrap items-center gap-3">
        {mode !== "mock" && <Lion mood={checked ? (correct / exercise.questions.length >= 0.6 ? "celebrate" : "encourage") : "thinking"} size={76} />}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black text-[var(--terra)]" dir="ltr">
            {exercise.level} · {exercise.section} Teil {exercise.teil} · {exercise.points} Punkte
          </p>
          <h1 className="text-xl font-black sm:text-2xl">{exercise.titleAr}</h1>
        </div>
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-bold">
            <RotateCcw size={16} /> رجوع للتدريب
          </button>
        )}
      </div>

      {checked && (
        <div className={`mt-4 rounded-3xl p-5 text-center font-black ${correct / exercise.questions.length >= 0.6 ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--terra-btn)] text-white"}`}>
          <p className="text-2xl">{correct} / {exercise.questions.length} صحيحة — {points} من {exercise.points} نقطة</p>
          <p className="mt-1 font-bold opacity-90">
            {correct / exercise.questions.length >= 0.6
              ? "برافو! فوق خط 60٪ في هذا الجزء. شوف الشرح لتحت باش تثبّت."
              : "ما شي مشكل، الأخطاء مشات لدفتر الأخطاء. قرا الشرح وعاود التمرين غدًا."}
          </p>
        </div>
      )}

      <div className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <p className="font-bold leading-relaxed">{exercise.instructionAr}</p>
        <p className="mt-1 text-sm text-[var(--dim)]" dir="ltr" lang="de">{exercise.instructionDe}</p>
      </div>

      {exercise.audio && (
        <div className="mt-4 rounded-3xl bg-[var(--panel)] p-5 text-[var(--panel-text)]">
          {examHoren && (
            <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="وضع الاستماع">
              {!forceExamHoren && (
                <>
                  <button onClick={() => setExamMode(true)} aria-pressed={examMode}
                    className={`rounded-full px-4 py-1.5 text-sm font-black ${examMode ? "bg-[var(--gold)] text-[#1e2a22]" : "border border-white/40"}`}>
                    وضع الامتحان: {maxPlays === 2 ? "مرتين" : "مرة واحدة"}
                  </button>
                  <button onClick={() => setExamMode(false)} aria-pressed={!examMode}
                    className={`rounded-full px-4 py-1.5 text-sm font-black ${!examMode ? "bg-[var(--gold)] text-[#1e2a22]" : "border border-white/40"}`}>
                    وضع التدريب: إعادة مسموحة
                  </button>
                </>
              )}
              <span className="text-sm font-bold opacity-90">
                {examMode
                  ? `وضع الامتحان — الاستماعات المسموحة: ${maxPlays} · استعملت ${Math.min(plays, maxPlays)}`
                  : `سمعتي ${plays} مرات — عاود كما بغيتي للتدريب`}
              </span>
              {mode === "practice" && examMode && (
                <span className="text-sm font-bold text-[var(--gold)]">
                  مساعد أطلس مخفي في وضع امتحان Hören — بدّل لوضع التدريب إلا بغيتي تلميحات.
                </span>
              )}
            </div>
          )}
          {!speechOk && (
            <p role="alert" className="mb-3 rounded-2xl bg-[var(--terra-btn)] p-3 font-black text-white">
              الصوت غير متاح على هذا الجهاز أو المتصفح، لذا لن تسمع النص. جرّب متصفحًا آخر أو فعّل الصوت، وبعد التصحيح يمكنك قراءة النص الكامل هنا.
            </p>
          )}
          {readingPhase ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-black">
                <Timer size={20} className="text-[var(--gold)]" />
                وقت قراءة العبارات: <span dir="ltr">{readLeft}</span> ثانية — اقرأ الأسئلة لتحت أولًا
              </span>
              <button onClick={() => setReadSkipped(true)} className="rounded-full border border-white/40 px-5 py-3 font-bold">
                أنا جاهز، شغّل دابا
              </button>
            </div>
          ) : (
          <div className="flex flex-wrap items-center gap-3">
            {!playing ? (
              <button onClick={play} disabled={!speechOk || examPlayUsed}
                className="flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] disabled:opacity-40">
                <Play size={20} /> {plays === 0 ? "استمع" : examPlayUsed ? "استعملت الاستماعات المسموحة" : "عاود الاستماع"}
              </button>
            ) : (
              <>
                <span role="status" className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-black">
                  <span className="flex items-end gap-1" aria-hidden="true">
                    <span className="h-3 w-1 animate-pulse rounded bg-[var(--gold)]" />
                    <span className="h-5 w-1 animate-pulse rounded bg-[var(--gold)] [animation-delay:150ms]" />
                    <span className="h-4 w-1 animate-pulse rounded bg-[var(--gold)] [animation-delay:300ms]" />
                  </span>
                  كيتصنّت دابا{playLine ? ` — الجزء ${playLine.current} من ${playLine.total}` : ""}…
                </span>
                <button onClick={() => { window.speechSynthesis.cancel(); setPlaying(false); setPlayLine(null); }}
                  className="flex items-center gap-2 rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white">
                  <Square size={18} /> وقّف
                </button>
              </>
            )}
            <span className="font-bold opacity-90">{exercise.audioNoteAr}{!examHoren && ` (سمعتي ${plays} مرات)`}</span>
          </div>
          )}
          {speechFailed && !playing && (
            <p role="alert" className="mt-3 rounded-2xl bg-[var(--terra-btn)] p-3 font-black leading-relaxed text-white">
              الصوت ما اشتغلش في هاد المتصفح — غالبًا ما فيهش صوت ألماني مثبّت. ما حسبناش هاد المحاولة من استماعاتك.
              جرّب Chrome على الهاتف أو الحاسوب، أو فعّل صوتًا ألمانيًا في إعدادات الجهاز، وعاود الاستماع.
            </p>
          )}
          {examPlayUsed && !playing && (
            <p className="mt-2 font-bold text-[var(--gold)]">
              في وضع الامتحان ما كايناش إعادة زائدة — جاوب من ذاكرتك.
              {!forceExamHoren && " أو بدّل لوضع التدريب إلا بغيتي تعاود تسمع."}
            </p>
          )}
          {checked && (
            <button onClick={() => setShowTranscript(!showTranscript)} className="mt-3 flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-bold">
              {showTranscript ? <EyeOff size={16} /> : <Eye size={16} />} {showTranscript ? "خبّي النص" : "شوف نص الاستماع الكامل (Transkript)"}
            </button>
          )}
          {showTranscript && checked && (
            <div dir="ltr" lang="de" className="mt-3 space-y-2 rounded-2xl bg-white/10 p-4 leading-relaxed">
              {exercise.audio.map((line, i) => <p key={i}>{line}</p>)}
            </div>
          )}
        </div>
      )}

      {exercise.passage?.map((block, i) => (
        <article key={i} dir="ltr" lang="de" className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          {block.heading && <h2 className="mb-2 font-black text-[var(--terra)]">{block.heading}</h2>}
          {block.text.split("\n").map((para, j) => (
            <p key={j} className="mb-2 whitespace-pre-line text-[17px] leading-8 last:mb-0">
              {highlight && para.includes(highlight)
                ? para.split(highlight).map((part, k, arr) => (
                    <span key={k}>
                      {part}
                      {k < arr.length - 1 && (
                        <mark className="rounded-md bg-[var(--gold)]/50 px-1 py-0.5 font-bold text-inherit" aria-label="الجملة المفتاحية التي ظلّلها أطلس">
                          {highlight}
                        </mark>
                      )}
                    </span>
                  ))
                : para}
            </p>
          ))}
        </article>
      ))}

      <div className="mt-5 space-y-4">
        {exercise.questions.map((q, qi) => {
          const chosen = answers[qi];
          const isRight = chosen === q.answer;
          return (
            <fieldset key={qi} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
              <legend className="sr-only">سؤال {qi + 1}</legend>
              <p dir="ltr" lang="de" className="text-[17px] font-bold leading-relaxed">
                <span className="me-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface2)] text-sm font-black">{qi + 1}</span>
                {q.prompt}
              </p>
              <div dir="ltr" className={`mt-3 flex flex-wrap gap-2 ${q.options.length > 4 ? "" : "flex-col sm:flex-row"}`}>
                {q.options.map((opt, oi) => {
                  const selected = chosen === oi;
                  let cls = "border-[var(--border)] bg-[var(--surface2)]";
                  if (checked && oi === q.answer) cls = "border-[var(--good)] bg-[var(--good-btn)] text-white";
                  else if (checked && selected && !isRight) cls = "border-[var(--bad)] bg-[var(--bad-btn)] text-white";
                  else if (selected) cls = "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]";
                  return (
                    <button key={oi} disabled={checked} aria-pressed={selected}
                      onClick={() => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))}
                      className={`rounded-2xl border-2 px-4 py-2.5 text-start font-bold transition ${cls} ${q.options.length <= 4 ? "flex-1" : ""}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {checked && (
                <p className={`mt-3 flex items-start gap-2 font-bold leading-relaxed ${isRight ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                  {isRight ? <Check size={20} className="mt-0.5 shrink-0" /> : <X size={20} className="mt-0.5 shrink-0" />}
                  <span className="text-[var(--text)]">{q.explainAr}</span>
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      {!checked && !hideFinish && (
        <div className="sticky bottom-20 z-20 mt-6 md:bottom-4">
          <button onClick={finish} disabled={!allAnswered && !allowBlank}
            className="w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow-xl disabled:opacity-40">
            {allAnswered
              ? (showFeedback ? "صحّح ليا وشوف الشرح" : "أنهي هذا الجزء وكمّل الامتحان")
              : allowBlank
                ? `أنهي هذا الجزء وكمّل (${answers.filter((a) => a !== null).length}/${exercise.questions.length} مجاب — الخاوي = 0 نقطة)`
                : `جاوب على كل الأسئلة (${answers.filter((a) => a !== null).length}/${exercise.questions.length})`}
          </button>
        </div>
      )}
      {checked && onBack && (
        <button onClick={onBack} className="mt-6 w-full rounded-full bg-[var(--accent)] py-4 text-lg font-black text-[var(--on-accent)]">
          رجوع لأقسام التدريب
        </button>
      )}
      {/* مساعد أطلس: التدريب فقط — مخفي تمامًا في الامتحان التجريبي ووضع امتحان Hören */}
      {mode === "practice" && showFeedback && !forceExamHoren && !(examHoren && examMode) && (
        <ExerciseAssistant
          exercise={exercise}
          answers={answers}
          checked={checked}
          hintedQuestions={hintedQuestions}
          sessionHints={sessionHints}
          setMood={setMood}
          onHighlight={setHighlight}
          onHintUsed={(qi) => {
            if (checked) return;
            setHintedQuestions((prev) => new Set(prev).add(qi));
            setSessionHints((n) => n + 1);
          }}
        />
      )}
    </div>
  );
}

function WritingFeedbackView({ fb }: { fb: WritingFeedback }) {
  return (
    <section className="pop-in mt-6 space-y-4">
      <div className={`rounded-3xl p-5 text-center text-white ${fb.score45 >= 27 ? "bg-[var(--accent)]" : "bg-[var(--terra-btn)]"}`}>
        <p className="text-4xl font-black" dir="ltr">{fb.score45} / 45</p>
        <p className="mt-1 font-bold">{fb.verdictAr}</p>
        <p className="text-sm opacity-85">تقدير تدريبي، ليس تصحيحًا رسميًا من telc. 27 نقطة = خط 60٪ لهذا القسم.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {fb.criteria.map((c, i) => (
          <div key={i} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h3 className="font-black" dir="ltr" lang="de">{c.nameDe}</h3>
            <p className="font-bold text-[var(--terra)]">{c.nameAr}</p>
            <p className="mt-1 leading-relaxed">{c.commentAr}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h3 className="font-black">النقاط المطلوبة Leitpunkte</h3>
        <ul className="mt-2 space-y-2">
          {fb.leitpunkte.map((l, i) => (
            <li key={i} className="flex items-start gap-2">
              {l.covered ? <Check className="mt-1 shrink-0 text-[var(--good)]" size={18} /> : <X className="mt-1 shrink-0 text-[var(--bad)]" size={18} />}
              <span><span dir="ltr" lang="de" className="font-bold">{l.point}</span> — {l.commentAr}</span>
            </li>
          ))}
        </ul>
      </div>
      {fb.corrections.length > 0 && (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="font-black">أهم الأخطاء والتصحيح</h3>
          <ul className="mt-3 space-y-3">
            {fb.corrections.map((c, i) => (
              <li key={i} className="rounded-2xl bg-[var(--surface2)] p-3 leading-relaxed">
                <span dir="ltr" lang="de" className="font-bold text-[var(--bad)] line-through decoration-2">{c.original}</span>
                {" ← "}
                <span dir="ltr" lang="de" className="font-bold text-[var(--good)]">{c.corrected}</span>
                <span className="block text-[var(--dim)]">{c.explainAr}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div dir="ltr" lang="de" className="rounded-3xl border-2 border-[var(--accent)] bg-[var(--surface)] p-5">
        <h3 className="font-black text-[var(--accent)]">Verbesserte Version — نسخة محسّنة من نصّك</h3>
        <p className="mt-2 whitespace-pre-line text-[17px] leading-8">{fb.improvedVersion}</p>
      </div>
      <div className="rounded-3xl bg-[var(--surface2)] p-5">
        <h3 className="font-black">نصائح أطلس للامتحان</h3>
        <ul className="mt-2 list-disc space-y-1 ps-5 leading-relaxed">
          {fb.tipsAr.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}

function SpeakingFeedbackView({ fb, points }: { fb: SpeakingFeedback; points: number }) {
  const scaled = Math.round((fb.score25 / 25) * points * 10) / 10;
  return (
    <section className="pop-in mt-6 space-y-4">
      <div className={`rounded-3xl p-5 text-center text-white ${fb.score25 >= 15 ? "bg-[var(--accent)]" : "bg-[var(--terra-btn)]"}`}>
        <p className="text-4xl font-black" dir="ltr">{scaled} / {points}</p>
        <p className="mt-1 font-bold">{fb.verdictAr}</p>
        <p className="text-sm opacity-85">تقدير لهذا الجزء من نص مكتوب — النطق والتفاعل مع شريك لا يُقيَّمان هنا.</p>
      </div>
      {fb.strengthsAr.length > 0 && (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="font-black text-[var(--good)]">نقاط قوتك</h3>
          <ul className="mt-2 list-disc space-y-1 ps-5 leading-relaxed">{fb.strengthsAr.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      )}
      {fb.corrections.length > 0 && (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="font-black">تصحيحات</h3>
          <ul className="mt-3 space-y-3">
            {fb.corrections.map((c, i) => (
              <li key={i} className="rounded-2xl bg-[var(--surface2)] p-3 leading-relaxed">
                <span dir="ltr" lang="de" className="font-bold text-[var(--bad)] line-through decoration-2">{c.original}</span>
                {" ← "}
                <span dir="ltr" lang="de" className="font-bold text-[var(--good)]">{c.corrected}</span>
                <span className="block text-[var(--dim)]">{c.explainAr}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="rounded-3xl bg-[var(--surface2)] p-5">
        <h3 className="font-black">عبارات ترفع مستواك في هذا الجزء</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {fb.betterPhrases.map((p, i) => (
            <span key={i} className="rounded-2xl bg-[var(--surface)] px-3 py-2 text-sm">
              <b dir="ltr" lang="de">{p.phraseDe}</b> <span className="text-[var(--dim)]">— {p.meaningAr}</span>
            </span>
          ))}
        </div>
        <ul className="mt-3 list-disc space-y-1 ps-5 leading-relaxed">{fb.tipsAr.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>
    </section>
  );
}

// ============ الامتحان التجريبي الكامل (الدفعة الأخيرة) ============
// يُجمَّع من بنك التمارين الأصلي: الأقل تدريبًا أولًا حتى تتجدد كل محاولة،
// بالنقاط والأوقات الحقيقية: كتابي 225 + شفهي 75، والنجاح 60٪ في كلٍّ على حدة.
interface ExamSet {
  block: Exercise[]; // Lesen 1-3 + Sprachbausteine 1-2 في 90 دقيقة مشتركة
  hoeren: Exercise[]; // 3 أجزاء
  writingChoices: WritingTask[]; // مهمتان تختار واحدة
  teil1Options: SpeakingCard[];
  teil2: SpeakingCard;
  teil3: SpeakingCard;
}

function pickLeast<T extends { id: string }>(items: T[], counts: Map<string, number>, n: number): T[] {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  shuffled.sort((a, b) => (counts.get(a.id) ?? 0) - (counts.get(b.id) ?? 0));
  return shuffled.slice(0, n);
}

function assembleExam(level: Level, data: State): ExamSet | null {
  const counts = new Map<string, number>();
  for (const a of data.attempts) counts.set(a.exerciseId, (counts.get(a.exerciseId) ?? 0) + 1);
  const one = (section: Section, teil: number) =>
    pickLeast(EXERCISES.filter((e) => e.level === level && e.section === section && e.teil === teil), counts, 1)[0];
  const block = [one("Lesen", 1), one("Lesen", 2), one("Lesen", 3), one("Sprachbausteine", 1), one("Sprachbausteine", 2)]
    .filter((e): e is Exercise => !!e);
  let hoeren: Exercise[] = [];
  {
    // مجموعة Hören كاملة واحدة (الصيغة الحقيقية: 5+10+5) — B2 من الدفعة الرابعة (4 مجموعات)،
    // B1 من الدفعتين الثالثة والأخيرة (16 مجموعة: 1–8 و9–16)
    const setRefs: [string, number][] = level === "B2"
      ? [1, 2, 3, 4].map((n): [string, number] => ["b2-batch4", n])
      : [...[1, 2, 3, 4, 5, 6, 7, 8].map((n): [string, number] => ["b1-batch3", n]),
         ...[9, 10, 11, 12, 13, 14, 15, 16].map((n): [string, number] => ["b1-batch5", n])];
    const sets = setRefs.map(([prefix, n]) => [1, 2, 3]
      .map((t) => EXERCISES.find((e) => e.id === `${prefix}-set${n}-teil${t}`))
      .filter((e): e is Exercise => !!e));
    const scored = sets.filter((s) => s.length === 3)
      .map((s) => ({ s, used: s.reduce((sum, e) => sum + (counts.get(e.id) ?? 0), 0), rnd: Math.random() }))
      .sort((a, b) => a.used - b.used || a.rnd - b.rnd);
    hoeren = scored[0]?.s ?? [];
  }
  const writingPool = WRITING_TASKS.filter((t) => t.level === level);
  const writingChoices = level === "B2"
    ? [...pickLeast(writingPool.filter((t) => t.kind === "Anfrage"), counts, 1),
       ...pickLeast(writingPool.filter((t) => t.kind === "Beschwerde"), counts, 1)]
    : [...pickLeast(writingPool.filter((t) => t.register === "freundlich"), counts, 1),
       ...pickLeast(writingPool.filter((t) => t.register === "halbformell"), counts, 1)];
  const teil1Options = pickLeast(SPEAKING_CARDS.filter((c) => c.level === level && c.teil === 1), counts, level === "B2" ? 3 : 1);
  const teil2 = pickLeast(SPEAKING_CARDS.filter((c) => c.level === level && c.teil === 2), counts, 1)[0];
  const teil3 = pickLeast(SPEAKING_CARDS.filter((c) => c.level === level && c.teil === 3), counts, 1)[0];
  if (block.length !== 5 || hoeren.length !== 3 || writingChoices.length !== 2 || !teil1Options.length || !teil2 || !teil3) return null;
  return { block, hoeren, writingChoices, teil1Options, teil2, teil3 };
}

type MockPhase = "intro" | "block" | "hoeren" | "writingChoice" | "writing" | "break" | "prep" | "speaking" | "evaluating" | "done";

function SpeakTimer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [running, left]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span dir="ltr" className={`flex items-center gap-1 rounded-full px-4 py-2 font-black ${left <= 30 ? "bg-[var(--terra-btn)] text-white" : "bg-[var(--surface2)]"}`}>
        <Timer size={18} /> {fmt(left)}
      </span>
      <button onClick={() => setRunning(!running)} className="rounded-full bg-[var(--accent)] px-4 py-2 font-bold text-[var(--on-accent)]">
        {running ? "وقّف المؤقّت" : left < minutes * 60 ? "كمّل المؤقّت" : "ابدأ الكلام بصوت عالٍ"}
      </button>
      <button onClick={() => { setRunning(false); setLeft(minutes * 60); }} className="rounded-full border border-[var(--border)] px-4 py-2 font-bold">
        إعادة المؤقّت
      </button>
      {left <= 0 && <span className="font-black text-[var(--terra)]">انتهى وقت الكلام لهذا الجزء.</span>}
    </div>
  );
}

function MockView({ level, data, setMood, onSaved, go }: {
  level: Level; data: State; setMood: (m: LionMood) => void; onSaved: () => void; go: (v: View) => void;
}) {
  const [phase, setPhase] = useState<MockPhase>("intro");
  const [exam, setExam] = useState<ExamSet | null>(null);
  const [blockIdx, setBlockIdx] = useState(0);
  const [blockAnswers, setBlockAnswers] = useState<Record<string, (number | null)[]>>({});
  const [blockResults, setBlockResults] = useState<Record<string, RunResult>>({});
  const [blockLeft, setBlockLeft] = useState(90 * 60);
  const [blockTimedOut, setBlockTimedOut] = useState(false);
  const [confirmBlock, setConfirmBlock] = useState(false);
  const [hoerenIdx, setHoerenIdx] = useState(0);
  const [hoerenResults, setHoerenResults] = useState<Record<string, RunResult>>({});
  const [writingTaskId, setWritingTaskId] = useState<string | null>(null);
  const [writingSeconds, setWritingSeconds] = useState(30 * 60);
  const [writingScore, setWritingScore] = useState<number | null>(null);
  const [writingFeedback, setWritingFeedback] = useState<WritingFeedback | null>(null);
  const [teil1Id, setTeil1Id] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [prepLeft, setPrepLeft] = useState(20 * 60);
  const [speakIdx, setSpeakIdx] = useState(0);
  const [speakTexts, setSpeakTexts] = useState<string[]>(["", "", ""]);
  const [speakFeedback, setSpeakFeedback] = useState<(SpeakingFeedback | null)[]>([null, null, null]);
  const [speakScores, setSpeakScores] = useState<number[]>([0, 0, 0]);
  const [evalError, setEvalError] = useState("");
  const [confirmQuit, setConfirmQuit] = useState(false);

  const saveAttempt = useMutation({ mutationFn: api.saveAttempt, onSuccess: onSaved, onError: () => {} });
  const saveErrors = useMutation({ mutationFn: api.saveErrors, onSuccess: onSaved, onError: () => {} });

  const blockAnswersRef = useRef(blockAnswers);
  blockAnswersRef.current = blockAnswers;
  const examRef = useRef(exam);
  examRef.current = exam;
  const blockDoneRef = useRef(false);
  const writingChoiceStartRef = useRef(0);

  const recordExercise = (ex: Exercise, ans: (number | null)[]): RunResult => {
    const correct = ex.questions.filter((q, i) => ans[i] === q.answer).length;
    const points = Math.round((correct / ex.questions.length) * ex.points * 10) / 10;
    saveAttempt.mutate({
      level: ex.level, section: ex.section, exerciseId: ex.id,
      exerciseTitle: `${ex.section} Teil ${ex.teil} — ${ex.titleAr}`,
      mode: "mock", correct, total: ex.questions.length, points, maxPoints: ex.points,
    });
    const wrong = ex.questions
      .map((q, i) => ({ q, a: ans[i] }))
      .filter(({ q, a }) => a !== q.answer)
      .map(({ q, a }) => ({
        question: `${ex.section} Teil ${ex.teil}: ${q.prompt}`,
        yourAnswer: a === null || a === undefined ? "(بلا جواب)" : (q.options[a] ?? ""),
        correctAnswer: q.options[q.answer] ?? "",
        explainAr: q.explainAr,
      }));
    if (wrong.length) {
      saveErrors.mutate({
        level: ex.level, section: ex.section,
        exerciseTitle: `${ex.section} Teil ${ex.teil} — ${ex.titleAr}`,
        items: wrong,
      });
    }
    return { correct, total: ex.questions.length, points, answers: ans };
  };

  const finishBlock = (timedOut: boolean) => {
    const ex = examRef.current;
    if (!ex || blockDoneRef.current) return;
    blockDoneRef.current = true;
    const results: Record<string, RunResult> = {};
    for (const e of ex.block) {
      results[e.id] = recordExercise(e, blockAnswersRef.current[e.id] ?? e.questions.map(() => null));
    }
    setBlockResults(results);
    setBlockTimedOut(timedOut);
    setConfirmBlock(false);
    setHoerenIdx(0);
    setPhase("hoeren");
    setMood("focus");
    window.scrollTo({ top: 0 });
  };
  const finishBlockRef = useRef(finishBlock);
  finishBlockRef.current = finishBlock;

  // مؤقّت مرحلة القراءة والقواعد: 90 دقيقة حقيقية، وعند الانتهاء تُسلَّم الإجابات كما هي
  useEffect(() => {
    if (phase !== "block") return;
    const end = Date.now() + 90 * 60 * 1000;
    const t = setInterval(() => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      setBlockLeft(left);
      if (left <= 0) { clearInterval(t); finishBlockRef.current(true); }
    }, 500);
    return () => clearInterval(t);
  }, [phase]);

  // مؤقّت اختيار مهمة الكتابة محسوب من 30 دقيقة كما في الامتحان
  useEffect(() => {
    if (phase !== "writingChoice") return;
    const t = setInterval(() => {
      const elapsed = Math.floor((Date.now() - writingChoiceStartRef.current) / 1000);
      setWritingSeconds(Math.max(0, 30 * 60 - elapsed));
    }, 500);
    return () => clearInterval(t);
  }, [phase]);

  const startSpeaking = () => {
    if (!teil1Id && exam) setTeil1Id(exam.teil1Options[0]?.id ?? null);
    setSpeakIdx(0);
    setPhase("speaking");
    setMood("focus");
    window.scrollTo({ top: 0 });
  };
  const startSpeakingRef = useRef(startSpeaking);
  startSpeakingRef.current = startSpeaking;

  // مؤقّت تحضير الشفهي: 20 دقيقة، ثم يبدأ الكلام تلقائيًا
  useEffect(() => {
    if (phase !== "prep") return;
    const end = Date.now() + 20 * 60 * 1000;
    const t = setInterval(() => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      setPrepLeft(left);
      if (left <= 0) { clearInterval(t); startSpeakingRef.current(); }
    }, 500);
    return () => clearInterval(t);
  }, [phase]);

  const start = () => {
    const ex = assembleExam(level, data);
    if (!ex) return;
    blockDoneRef.current = false;
    setExam(ex);
    setBlockIdx(0);
    setBlockAnswers(Object.fromEntries(ex.block.map((e) => [e.id, e.questions.map(() => null)])));
    setBlockResults({});
    setBlockLeft(90 * 60);
    setBlockTimedOut(false);
    setConfirmBlock(false);
    setHoerenIdx(0);
    setHoerenResults({});
    setWritingTaskId(null);
    setWritingSeconds(30 * 60);
    setWritingScore(null);
    setWritingFeedback(null);
    setTeil1Id(ex.teil1Options.length === 1 ? (ex.teil1Options[0]?.id ?? null) : null);
    setNotes("");
    setPrepLeft(20 * 60);
    setSpeakIdx(0);
    setSpeakTexts(["", "", ""]);
    setSpeakFeedback([null, null, null]);
    setSpeakScores([0, 0, 0]);
    setEvalError("");
    setConfirmQuit(false);
    setPhase("block");
    setMood("focus");
    window.scrollTo({ top: 0 });
  };

  const speakCards: (SpeakingCard | undefined)[] = exam
    ? [exam.teil1Options.find((c) => c.id === teil1Id) ?? exam.teil1Options[0], exam.teil2, exam.teil3]
    : [];

  const sectionSum = (results: Record<string, RunResult>, exercises: Exercise[], section: Section) =>
    exercises.filter((e) => e.section === section).reduce((s, e) => s + (results[e.id]?.points ?? 0), 0);

  const writtenTotal = () => {
    if (!exam) return 0;
    const lesen = sectionSum(blockResults, exam.block, "Lesen");
    const sprach = sectionSum(blockResults, exam.block, "Sprachbausteine");
    const hoeren = sectionSum(hoerenResults, exam.hoeren, "Hören");
    return Math.round((lesen + sprach + hoeren + (writingScore ?? 0)) * 10) / 10;
  };

  const finishExam = (scores: number[], fbs: (SpeakingFeedback | null)[]) => {
    setSpeakScores(scores);
    setSpeakFeedback(fbs);
    const oral = Math.round(scores.reduce((s, v) => s + v, 0) * 10) / 10;
    setMood(writtenTotal() >= 135 && oral >= 45 ? "celebrate" : "encourage");
    setPhase("done");
    window.scrollTo({ top: 0 });
  };

  const evaluateAll = async () => {
    setPhase("evaluating");
    setEvalError("");
    window.scrollTo({ top: 0 });
    try {
      const fbs = await Promise.all(speakCards.map(async (card, i) => {
        const text = (speakTexts[i] ?? "").trim();
        if (!card || text.length < 40) return null;
        const r = await api.evaluateSpeaking({
          level, teilTitle: `Teil ${card.teil}: ${card.titleDe}`, taskDe: card.taskDe, text,
        });
        return r.feedback;
      }));
      const scores = fbs.map((fb, i) => (fb ? Math.round((fb.score25 / 25) * (speakCards[i]?.points ?? 25) * 10) / 10 : 0));
      speakCards.forEach((card, i) => {
        if (!card) return;
        saveAttempt.mutate({
          level, section: "Sprechen", exerciseId: card.id,
          exerciseTitle: `Sprechen Teil ${card.teil} — ${card.titleAr}`,
          mode: "mock", correct: Math.round(scores[i] ?? 0), total: card.points,
          points: scores[i] ?? 0, maxPoints: card.points,
        });
      });
      finishExam(scores, fbs);
    } catch {
      setEvalError("تعذّر تقييم الشفهي بالذكاء الآن (قد يحتاج تسجيل الدخول). إجاباتك محفوظة هنا — عاود التقييم، أو شوف النتيجة بلا نقاط شفهي.");
    }
  };

  const examHeader = (label: string, timer?: number) => (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-full bg-[var(--panel)] px-5 py-2.5 font-black text-[var(--panel-text)]">
      <span>{label}</span>
      <span className="flex items-center gap-2">
        {timer !== undefined && (
          <span className={`flex items-center gap-1 ${timer < 600 ? "text-[#ff8a75]" : "text-[var(--gold)]"}`} dir="ltr">
            <Timer size={18} /> {fmt(timer)}
          </span>
        )}
        <button onClick={() => setConfirmQuit(true)} className="rounded-full border border-white/40 px-3 py-1 text-sm font-bold">
          انسحاب
        </button>
      </span>
    </div>
  );

  const quitPanel = confirmQuit && (
    <div className="mt-3 rounded-3xl border-2 border-[var(--terra)] bg-[var(--surface)] p-4 font-bold">
      <p>متأكد بغيتي تنسحب من الامتحان؟ الأجزاء اللي سلّمتيها تسجّلت في تقدّمك ودفتر أخطائك، والباقي ما غاديش يتحسب.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => { setConfirmQuit(false); setPhase("intro"); setMood("welcome"); window.scrollTo({ top: 0 }); }}
          className="rounded-full bg-[var(--terra-btn)] px-5 py-2.5 font-black text-white">نعم، انسحاب</button>
        <button onClick={() => setConfirmQuit(false)} className="rounded-full border border-[var(--border)] px-5 py-2.5 font-bold">لا، كمّل الامتحان</button>
      </div>
    </div>
  );

  if (phase === "intro" || !exam) {
    const rows = [
      { de: "Lesen", ar: "القراءة — 3 أجزاء، 20 سؤالًا", pts: "75", time: "مع Sprachbausteine في 90 دقيقة" },
      { de: "Sprachbausteine", ar: "القواعد والمفردات — جزآن، 20 فراغًا", pts: "30", time: "ضمن نفس 90 دقيقة، تنقّل حر" },
      { de: "Hören", ar: "الاستماع — 3 أجزاء، 20 سؤالًا", pts: "75", time: level === "B2" ? "كل نص مرة واحدة" : "Teil 1 مرة واحدة، وTeil 2 و3 مرتين" },
      { de: "Schreiben", ar: level === "B2" ? "إيميل تختاره من مهمتين (Anfrage / Beschwerde)" : "إيميل تختاره من مهمتين (A ودي / B شبه رسمي) وتغطي النقاط الأربع", pts: "45", time: "30 دقيقة شاملة وقت الاختيار" },
      { de: "Sprechen", ar: level === "B2" ? "المحادثة — 3 أجزاء" : "المحادثة — تعارف 15 + محادثة موضوع 30 + تخطيط مشترك 30", pts: "75", time: "20 دقيقة تحضير ثم الكلام" },
    ];
    return (
      <div className="pop-in pt-4">
        <section className="zellige rounded-[2rem] bg-[var(--panel)] p-6 text-[var(--panel-text)] sm:p-8">
          <LionBubble mood="focus" size={150} line="الامتحان التجريبي الكامل: تركيز تام، بلا شرح ولا تصحيح حتى النهاية — بحال النهار الحقيقي تمامًا." />
          <h1 className="mt-5 text-3xl font-black">امتحان تجريبي كامل — telc {level} · 300 نقطة</h1>
          <div className="mt-5 space-y-2">
            {rows.map((r) => (
              <div key={r.de} className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 font-bold">
                <span dir="ltr" className="font-black text-[var(--gold)]">{r.de} · {r.pts} P.</span>
                <span className="flex-1">{r.ar}</span>
                <span className="text-sm opacity-85">{r.time}</span>
              </div>
            ))}
          </div>
          <ul className="mt-5 list-disc space-y-1.5 ps-5 font-bold leading-relaxed">
            <li>الكتابي 225 نقطة والنجاح من 135 (60٪)، والشفهي 75 والنجاح من 45 (60٪) — كلٌّ على حدة، واحد ما كيعوّضش الآخر.</li>
            <li>الامتحان يُجمَّع من بنك التمارين الأصلي، بالأجزاء الأقل تدريبًا عندك أولًا حتى تتجدد كل محاولة.</li>
            <li>بلا شرح ولا تصحيح أثناء الامتحان؛ الأسئلة الخاوية = 0 نقطة، وملي يسالي مؤقّت مرحلة كتتسلّم كما هي.</li>
            <li>صوت Hören ألماني مولّد في متصفحك (نصوصنا الأصلية)، ماشي تسجيل telc ولا صوت بشري.{level === "B1" && " مجموعة Hören تُختار من 16 مجموعة كاملة (الأقل تدريبًا عندك أولًا)."}</li>
            <li>نتيجة الشفهي تقديرية: تتكلم بصوت عالٍ ثم تكتب ما قلته، والتقييم من النص المكتوب — النطق والتفاعل مع شريك ما كيتحسبوش هنا.</li>
            <li>المدة الكاملة حوالي ساعتين ونصف مع التحضير. تقدر تنسحب في أي وقت.</li>
            {!data.personal && <li>راك زائر: النتيجة غادي تبان ليك، لكن التقدّم والأخطاء ما غاديش يتسجّلو حتى تسجّل الدخول.</li>}
          </ul>
          <button onClick={start} className="mt-6 rounded-full bg-[var(--gold)] px-8 py-4 text-lg font-black text-[#1e2a22]">
            ابدأ الامتحان الكامل
          </button>
        </section>
      </div>
    );
  }

  if (phase === "block") {
    const current = exam.block[blockIdx] ?? exam.block[0];
    if (!current) return null;
    const answeredOf = (e: Exercise) => (blockAnswers[e.id] ?? []).filter((a) => a !== null).length;
    const totalAnswered = exam.block.reduce((s, e) => s + answeredOf(e), 0);
    const totalQuestions = exam.block.reduce((s, e) => s + e.questions.length, 0);
    return (
      <div className="pt-4">
        {examHeader("المرحلة 1 — Lesen + Sprachbausteine · 105 نقاط", blockLeft)}
        {quitPanel}
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="أجزاء مرحلة القراءة والقواعد">
          {exam.block.map((e, i) => (
            <button key={e.id} onClick={() => { setBlockIdx(i); window.scrollTo({ top: 0 }); }} aria-pressed={i === blockIdx}
              className={`rounded-full px-4 py-2 text-sm font-black ${i === blockIdx ? "bg-[var(--terra-btn)] text-white" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              <span dir="ltr">{e.section} T{e.teil}</span> · {answeredOf(e)}/{e.questions.length}
              {answeredOf(e) === e.questions.length && <Check size={15} className="ms-1 inline" />}
            </button>
          ))}
        </div>
        <p className="mt-2 font-bold text-[var(--dim)]">
          تنقّل بحرية بين الأجزاء الخمسة كما في الامتحان الحقيقي — أنت اللي كتقسّم 90 دقيقة. أجبت على {totalAnswered} من {totalQuestions}.
        </p>
        <ExerciseRunner key={current.id} exercise={current} mode="mock" showFeedback={false} hideFinish
          controlledAnswers={blockAnswers[current.id] ?? current.questions.map(() => null)}
          onAnswersChange={(a) => setBlockAnswers((prev) => ({ ...prev, [current.id]: a }))}
          setMood={setMood} onSaved={onSaved} />
        <div className="sticky bottom-20 z-20 mt-6 md:bottom-4">
          {confirmBlock ? (
            <div className="rounded-3xl border-2 border-[var(--terra)] bg-[var(--surface)] p-4 font-bold shadow-xl">
              <p>عندك {totalQuestions - totalAnswered} أسئلة خاوية (0 نقطة) وما غاديش تقدر ترجع لهذه المرحلة. متأكد؟</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => finishBlock(false)} className="rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white">نعم، سلّم وكمّل لـ Hören</button>
                <button onClick={() => setConfirmBlock(false)} className="rounded-full border border-[var(--border)] px-6 py-3 font-bold">رجوع للإجابة</button>
              </div>
            </div>
          ) : (
            <button onClick={() => (totalAnswered === totalQuestions ? finishBlock(false) : setConfirmBlock(true))}
              className="w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow-xl">
              سلّم مرحلة القراءة والقواعد وكمّل لـ Hören ({totalAnswered}/{totalQuestions})
            </button>
          )}
        </div>
      </div>
    );
  }

  if (phase === "hoeren") {
    const current = exam.hoeren[hoerenIdx];
    if (!current) return null;
    return (
      <div className="pt-4">
        {examHeader(`المرحلة 2 — Hören Teil ${current.teil} من 3 · 75 نقطة`)}
        {quitPanel}
        {blockTimedOut && hoerenIdx === 0 && (
          <p className="mt-3 rounded-2xl bg-[var(--terra-btn)] p-3 font-black text-white">
            انتهت 90 دقيقة — تسلّمت مرحلة القراءة والقواعد كما هي. دابا ركّز في الاستماع.
          </p>
        )}
        <ExerciseRunner key={current.id} exercise={current} mode="mock" showFeedback={false} allowBlank forceExamHoren
          setMood={setMood} onSaved={onSaved}
          onFinish={(r) => {
            setHoerenResults((prev) => ({ ...prev, [current.id]: r }));
            if (hoerenIdx + 1 < exam.hoeren.length) { setHoerenIdx(hoerenIdx + 1); window.scrollTo({ top: 0 }); }
            else {
              writingChoiceStartRef.current = Date.now();
              setWritingSeconds(30 * 60);
              setPhase("writingChoice");
              window.scrollTo({ top: 0 });
            }
          }} />
      </div>
    );
  }

  if (phase === "writingChoice") {
    return (
      <div className="pop-in pt-4">
        {examHeader("المرحلة 3 — Schreiben · اختر مهمة واحدة · 45 نقطة", writingSeconds)}
        {quitPanel}
        {writingSeconds <= 0 ? (
          <section className="mt-5 rounded-[2rem] bg-[var(--terra-btn)] p-6 text-center text-white">
            <h2 className="text-2xl font-black">انتهى وقت الكتابة أثناء الاختيار</h2>
            <p className="mt-2 font-bold">في الامتحان الحقيقي وقت قراءة المهمتين محسوب من 30 دقيقة. Schreiben = 0 نقطة في هذه المحاولة.</p>
            <button onClick={() => { setWritingScore(0); setPhase("break"); window.scrollTo({ top: 0 }); }}
              className="mt-5 rounded-full bg-white px-8 py-3.5 font-black text-[#A93F24]">كمّل الامتحان</button>
          </section>
        ) : (
          <>
            <p className="mt-3 font-bold leading-relaxed">
              اقرأ المهمتين واختر واحدة — المؤقّت خدام، ووقت الاختيار محسوب من 30 دقيقة كما في الامتحان.
              {level === "B2" ? " غطِّ 3 من 4 نقاط بعمق، و150 كلمة على الأقل." : " المهمة A رد ودي والمهمة B شبه رسمية — غطِّ النقاط الأربع كلها."}
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {exam.writingChoices.map((t) => (
                <article key={t.id} className="flex flex-col rounded-[2rem] border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
                  <p className="flex flex-wrap items-center gap-2 font-black">
                    {t.kind && <span dir="ltr" className="rounded-full bg-[var(--accent)] px-3 py-1 text-sm text-[var(--on-accent)]">{t.kind}</span>}
                    {t.register && <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-sm text-[var(--on-accent)]">{t.register === "freundlich" ? "A · ودي" : "B · شبه رسمي"}</span>}
                    <span>{t.titleAr}</span>
                  </p>
                  <div dir="ltr" lang="de" className="mt-3 flex-1 text-start leading-7">
                    <p>{t.situationDe}</p>
                    <ul className="mt-2 list-disc space-y-1 ps-5">
                      {t.leitpunkte.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                  <button onClick={() => { setWritingTaskId(t.id); setPhase("writing"); window.scrollTo({ top: 0 }); }}
                    className="mt-4 w-full rounded-full bg-[var(--terra-btn)] py-3.5 font-black text-white">
                    اختر هذه المهمة وابدأ الكتابة
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  if (phase === "writing") {
    return (
      <div className="pt-4">
        {examHeader("المرحلة 3 — Schreiben · 45 نقطة")}
        {quitPanel}
        <SchreibenView key={writingTaskId ?? "writing"} level={level} setMood={setMood} onSaved={onSaved}
          mock examStrict fixedTaskId={writingTaskId ?? undefined} initialSeconds={Math.max(30, writingSeconds)}
          onScored={(score, fb) => { setWritingScore(score); setWritingFeedback(fb); setPhase("break"); window.scrollTo({ top: 0 }); }} />
        <button onClick={() => { setWritingScore(0); setWritingFeedback(null); setPhase("break"); window.scrollTo({ top: 0 }); }}
          className="mt-4 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-3 font-bold">
          تخطّي الكتابة (0 نقطة) وكمّل الامتحان
        </button>
      </div>
    );
  }

  if (phase === "break") {
    return (
      <div className="pop-in pt-4">
        <section className="zellige rounded-[2rem] bg-[var(--panel)] p-6 text-center text-[var(--panel-text)] sm:p-8">
          <div className="flex justify-center"><Lion mood="encourage" size={150} /></div>
          <h2 className="mt-3 text-3xl font-black">انتهى الامتحان الكتابي</h2>
          <p className="mx-auto mt-2 max-w-xl font-bold leading-relaxed opacity-90">
            في الامتحان الحقيقي الشفهي غالبًا في نفس اليوم بعد استراحة. خذ نفسًا، اشرب الماء،
            وملي تكون جاهز ابدأ تحضير الشفهي: 20 دقيقة تحضير ثم 3 أجزاء كلام.
            النتيجة الكاملة غادي تبان في النهاية.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button onClick={() => { setPrepLeft(20 * 60); setPhase("prep"); setMood("focus"); window.scrollTo({ top: 0 }); }}
              className="rounded-full bg-[var(--gold)] px-8 py-4 text-lg font-black text-[#1e2a22]">
              ابدأ تحضير الشفهي (20 دقيقة)
            </button>
            <button onClick={() => finishExam([0, 0, 0], [null, null, null])}
              className="rounded-full border border-white/40 px-6 py-4 font-bold">
              أنهي بلا شفهي وشوف نتيجة الكتابي
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === "prep") {
    return (
      <div className="pop-in pt-4">
        {examHeader("الشفهي — وقت التحضير · 75 نقطة", prepLeft)}
        {quitPanel}
        <p className="mt-3 font-bold leading-relaxed">
          حضّر الأجزاء الثلاثة ودوّن ملاحظاتك لتحت — غادي تبقى قدامك أثناء الكلام.
          {level === "B2" && " في Teil 1 اختر موضوعًا واحدًا من ثلاثة (في الامتحان الحقيقي تختار من سبعة مواضيع تجربة)."}
          {" "}ملي يسالي المؤقّت كيبدأ الكلام تلقائيًا.
        </p>
        <h2 className="mt-5 text-xl font-black"><span dir="ltr">Teil 1</span> — {level === "B2" ? "اختر موضوع تجربتك" : "التعارف (Einander kennenlernen) — حضّر تقديم نفسك والأسئلة لشريكك"}</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3" role="group" aria-label="اختيار موضوع الجزء الأول">
          {exam.teil1Options.map((c) => (
            <button key={c.id} onClick={() => setTeil1Id(c.id)} aria-pressed={teil1Id === c.id}
              className={`rounded-3xl border-2 p-4 text-start ${teil1Id === c.id ? "border-[var(--terra)] bg-[var(--surface2)]" : "border-[var(--border)] bg-[var(--surface)]"}`}>
              <span className="block font-black" dir="ltr" lang="de">{c.titleDe}</span>
              <span className="mt-1 block font-bold text-[var(--dim)]">{c.titleAr}</span>
              <span dir="ltr" lang="de" className="mt-2 block text-start text-sm leading-6">{c.taskDe}</span>
              {teil1Id === c.id && <span className="mt-2 inline-block rounded-full bg-[var(--terra-btn)] px-3 py-1 text-sm font-black text-white">موضوعك المختار</span>}
            </button>
          ))}
        </div>
        {[exam.teil2, exam.teil3].map((c) => (
          <section key={c.id} className="mt-4 rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
            <h3 className="font-black"><span dir="ltr">Teil {c.teil} · {c.points} Punkte</span> — {c.titleAr}</h3>
            <p dir="ltr" lang="de" className="mt-2 text-start text-[17px] leading-8">{c.taskDe}</p>
            <p className="mt-1 font-bold text-[var(--dim)]">{c.taskAr}</p>
            {c.helpPoints && c.helpPoints.length > 0 && (
              <ul dir="ltr" lang="de" className="mt-2 list-disc space-y-1 ps-5 text-start leading-relaxed">
                {c.helpPoints.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            )}
          </section>
        ))}
        <label className="mt-5 block font-black" htmlFor="prep-notes">ملاحظات التحضير (كلمات مفتاحية وحجج — ماشي نص كامل تحفظه)</label>
        <textarea id="prep-notes" dir="ltr" lang="de" value={notes} onChange={(e) => setNotes(e.target.value)}
          rows={6} placeholder="Stichworte: …"
          className="mt-2 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[17px] leading-8 outline-none focus:border-[var(--accent)]" />
        <button onClick={startSpeaking} disabled={exam.teil1Options.length > 1 && !teil1Id}
          className="mt-4 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow disabled:opacity-40">
          {exam.teil1Options.length > 1 && !teil1Id ? "اختر موضوع Teil 1 أولًا" : "أنا جاهز — ابدأ الكلام"}
        </button>
      </div>
    );
  }

  if (phase === "speaking") {
    const card = speakCards[speakIdx];
    if (!card) return null;
    const text = speakTexts[speakIdx] ?? "";
    return (
      <div className="pop-in pt-4">
        {examHeader(`الشفهي — Teil ${card.teil} من 3 · ${card.points} نقطة`)}
        {quitPanel}
        <section className="mt-4 rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-black" dir="ltr" lang="de">{card.titleDe}</h2>
          <p dir="ltr" lang="de" className="mt-2 text-start text-[17px] leading-8">{card.taskDe}</p>
          <p className="mt-1 font-bold text-[var(--dim)]">{card.taskAr}</p>
          {card.helpPoints && card.helpPoints.length > 0 && (
            <ul dir="ltr" lang="de" className="mt-2 list-disc space-y-1 ps-5 text-start leading-relaxed">
              {card.helpPoints.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          )}
        </section>
        {notes.trim() && (
          <details className="mt-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4" open>
            <summary className="cursor-pointer font-black">ملاحظات تحضيرك</summary>
            <p dir="ltr" lang="de" className="mt-2 whitespace-pre-line text-start leading-7">{notes}</p>
          </details>
        )}
        <div className="mt-4 rounded-3xl bg-[var(--surface2)] p-4">
          <p className="mb-3 font-bold leading-relaxed">
            تكلّم بصوت عالٍ بالمؤقّت كما أمام الممتحِن (حوالي {card.speakMinutes} دقائق)،
            ثم اكتب لتحت ما قلته فعلًا — التقييم التقديري من هذا النص، والنطق ما كيتحسبش هنا.
          </p>
          <SpeakTimer key={card.id} minutes={card.speakMinutes} />
        </div>
        <label className="mt-5 block font-black" htmlFor="mock-speaking-text">اكتب ما قلته بالألمانية — Teil {card.teil}</label>
        <textarea id="mock-speaking-text" dir="ltr" lang="de" value={text}
          onChange={(e) => setSpeakTexts((prev) => prev.map((t, i) => (i === speakIdx ? e.target.value : t)))}
          rows={8} placeholder="Ich möchte über … sprechen. …"
          className="mt-2 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[17px] leading-8 outline-none focus:border-[var(--accent)]" />
        <p className="mt-1 text-sm font-bold text-[var(--dim)]">
          {text.trim() ? text.trim().split(/\s+/).length : 0} كلمة
          {text.trim().length < 40 && " — نص قصير جدًا غادي ياخد 0 في هذا الجزء، زيد جملًا قبل ما تكمل."}
        </p>
        {speakIdx + 1 < 3 ? (
          <button onClick={() => { setSpeakIdx(speakIdx + 1); window.scrollTo({ top: 0 }); }}
            className="mt-4 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow">
            أنهي Teil {card.teil} وكمّل لـ Teil {card.teil + 1}
          </button>
        ) : (
          <button onClick={() => void evaluateAll()}
            className="mt-4 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow">
            أنهي الشفهي وشوف النتيجة الكاملة
          </button>
        )}
      </div>
    );
  }

  if (phase === "evaluating") {
    return (
      <div className="pop-in pt-4">
        <section className="zellige rounded-[2rem] bg-[var(--panel)] p-6 text-center text-[var(--panel-text)] sm:p-8">
          <div className="flex justify-center"><Lion mood="thinking" size={150} /></div>
          <h2 className="mt-3 text-2xl font-black">أطلس كيقيّم الشفهي وكيجمع النتيجة…</h2>
          <p className="mt-2 font-bold opacity-90">تقدير من النصوص المكتوبة بمعايير telc — لحظات وتبان النتيجة قسمًا قسمًا.</p>
          {evalError && (
            <div className="mt-5">
              <p role="alert" className="font-black text-[var(--gold)]">{evalError}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button onClick={() => void evaluateAll()} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22]">عاود التقييم</button>
                <button onClick={() => finishExam([0, 0, 0], [null, null, null])} className="rounded-full border border-white/40 px-6 py-3 font-bold">شوف النتيجة بلا نقاط شفهي</button>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  // النتيجة النهائية
  const lesen = sectionSum(blockResults, exam.block, "Lesen");
  const sprach = sectionSum(blockResults, exam.block, "Sprachbausteine");
  const hoerenPts = sectionSum(hoerenResults, exam.hoeren, "Hören");
  const schreibenPts = writingScore ?? 0;
  const written = writtenTotal();
  const oral = Math.round(speakScores.reduce((s, v) => s + v, 0) * 10) / 10;
  const total = Math.round((written + oral) * 10) / 10;
  const writtenPass = written >= 135;
  const oralPass = oral >= 45;
  const sectionRows = [
    { name: "Lesen", got: lesen, max: 75, view: "train" as View },
    { name: "Sprachbausteine", got: sprach, max: 30, view: "train" as View },
    { name: "Hören", got: hoerenPts, max: 75, view: "train" as View },
    { name: "Schreiben", got: schreibenPts, max: 45, view: "schreiben" as View },
    { name: "Sprechen", got: oral, max: 75, view: "sprechen" as View },
  ];
  const weakest = [...sectionRows].sort((a, b) => a.got / a.max - b.got / b.max)[0];
  const readiness = writtenPass && oralPass
    ? (total >= 210
      ? "جاهزية عالية: نجحتي في الجزأين بهامش مريح. حافظ على المستوى بمحاكاة أخرى بعد أيام، وراجع أخطاءك لتحت باش ما تعاودش."
      : "نجحتي في المحاكاة في الجزأين، لكن الهامش ضيّق في واحد منهما على الأقل. ركّز على أضعف قسم وعاود محاكاة كاملة قبل ما تحجز الامتحان الحقيقي.")
    : writtenPass
      ? "الكتابي ناجح والشفهي تحت خط 45 — الشفهي ما كيتعوّضش بالكتابي. درّب بطاقات Sprechen بصوت عالٍ كل نهار، خصوصًا العبارات الجاهزة."
      : oralPass
        ? "الشفهي ناجح والكتابي تحت خط 135. شوف أضعف قسم كتابي لتحت وركّز عليه في المسار اليومي، ثم عاود المحاكاة."
        : "ما وصلتيش لخط النجاح في حتى جزء بعد — وهذا عادي في أول محاكاة كاملة. راجع الأخطاء قسمًا قسمًا، درّب الأضعف، وعاود بعد أسبوع من التدريب المركّز.";
  const reviewExercises = [...exam.block, ...exam.hoeren]
    .map((e) => ({ e, r: blockResults[e.id] ?? hoerenResults[e.id] }))
    .filter(({ r }) => r && r.correct < r.total);

  return (
    <div className="pop-in pt-4">
      <section className={`zellige rounded-[2rem] p-6 text-center text-white sm:p-8 ${writtenPass && oralPass ? "bg-[var(--accent)]" : "bg-[var(--terra-btn)]"}`}>
        <div className="flex justify-center"><Lion mood={writtenPass && oralPass ? "celebrate" : "encourage"} size={160} /></div>
        <h1 className="text-3xl font-black">
          {writtenPass && oralPass ? "نجحتي في الامتحان التجريبي الكامل!" : "نتيجة الامتحان التجريبي الكامل"}
        </h1>
        <p className="mt-2 text-5xl font-black" dir="ltr">{total} / 300</p>
        <div className="mx-auto mt-4 grid max-w-lg gap-2 sm:grid-cols-2">
          <p className="rounded-2xl bg-black/20 px-4 py-3 font-black">
            الكتابي: <span dir="ltr">{written} / 225</span> — {writtenPass ? "ناجح ✓" : "تحت خط 135"}
          </p>
          <p className="rounded-2xl bg-black/20 px-4 py-3 font-black">
            الشفهي (تقديري): <span dir="ltr">{oral} / 75</span> — {oralPass ? "ناجح ✓" : "تحت خط 45"}
          </p>
        </div>
        <p className="mt-3 text-sm font-bold opacity-90">النجاح في telc خاصو 60٪ في الكتابي و60٪ في الشفهي كلٌّ على حدة. هذه محاكاة تدريبية، ماشي نتيجة رسمية.</p>
      </section>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {sectionRows.map((r) => (
          <div key={r.name} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex justify-between font-black">
              <span dir="ltr">{r.name}</span>
              <span dir="ltr">{Math.round(r.got * 10) / 10} / {r.max} · {Math.round((r.got / r.max) * 100)}٪</span>
            </div>
            <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr">
              <div className={`h-full rounded-full ${r.got / r.max >= 0.6 ? "bg-[var(--good-btn)]" : "bg-[var(--bad-btn)]"}`}
                style={{ width: `${Math.min(100, (r.got / r.max) * 100)}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-[var(--text)]" style={{ left: "60%" }} />
            </div>
            <p className="mt-1 text-sm font-bold text-[var(--dim)]">الخط الأسود = 60٪</p>
          </div>
        ))}
        <div className="rounded-3xl bg-[var(--surface2)] p-5">
          <h2 className="font-black">تقدير أطلس لجاهزيتك</h2>
          <p className="mt-1 font-bold leading-relaxed">{readiness}</p>
          {weakest && (
            <p className="mt-2 font-bold">أضعف قسم عندك دابا: <span dir="ltr">{weakest.name}</span> ({Math.round((weakest.got / weakest.max) * 100)}٪) — ابدأ به في تدريبك الجاي.</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => go("errors")} className="rounded-full bg-[var(--accent)] px-6 py-3 font-black text-[var(--on-accent)]">راجع أخطاء الامتحان في الدفتر</button>
        {weakest && (
          <button onClick={() => go(weakest.view)} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-bold">
            درّب أضعف قسم: <span dir="ltr">{weakest.name}</span>
          </button>
        )}
        <button onClick={() => { setPhase("intro"); setMood("welcome"); window.scrollTo({ top: 0 }); }}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-bold">امتحان تجريبي جديد</button>
        <button onClick={() => go("progress")} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-bold">شوف تقدّمي العام</button>
      </div>

      <h2 className="mt-8 text-2xl font-black">مراجعة الأخطاء بشرح الدارجة</h2>
      {reviewExercises.length === 0
        ? <p className="mt-3 rounded-3xl bg-[var(--surface2)] p-5 font-bold">ما كاين حتى خطأ في الأسئلة المغلقة — عمل ممتاز! راجع غير تغذية الكتابة والشفهي لتحت.</p>
        : reviewExercises.map(({ e, r }, idx) => (
          <details key={e.id} open={idx === 0} className="mt-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <summary className="cursor-pointer font-black">
              <span dir="ltr">{e.section} Teil {e.teil}</span> — {e.titleAr} · {r?.correct}/{r?.total} صحيحة
            </summary>
            <ul className="mt-3 space-y-3">
              {e.questions.map((q, qi) => {
                const a = r?.answers[qi];
                if (a === q.answer) return null;
                return (
                  <li key={qi} className="rounded-2xl bg-[var(--surface2)] p-3 leading-relaxed">
                    <p dir="ltr" lang="de" className="text-start font-bold">{q.prompt}</p>
                    <p className="mt-1">
                      جوابك: <b dir="ltr" lang="de" className="text-[var(--bad)]">{a === null || a === undefined ? "(بلا جواب)" : (q.options[a] ?? "")}</b>
                      {" · "}الصحيح: <b dir="ltr" lang="de" className="text-[var(--good)]">{q.options[q.answer]}</b>
                    </p>
                    <p className="mt-1">{q.explainAr}</p>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}

      <h2 className="mt-8 text-2xl font-black"><span dir="ltr">Schreiben</span> — تغذية الكتابة</h2>
      {writingFeedback
        ? <WritingFeedbackView fb={writingFeedback} />
        : <p className="mt-3 rounded-3xl bg-[var(--surface2)] p-5 font-bold">تخطّيتي الكتابة أو سالا وقتها قبل التسليم — 0 نقطة. في المحاكاة الجاية خصّص 5 دقائق للتخطيط و20 للكتابة و5 للمراجعة.</p>}

      <h2 className="mt-8 text-2xl font-black"><span dir="ltr">Sprechen</span> — تغذية الشفهي (تقديرية)</h2>
      {speakCards.map((card, i) => {
        if (!card) return null;
        const fb = speakFeedback[i];
        return (
          <div key={card.id} className="mt-4">
            <h3 className="font-black"><span dir="ltr">Teil {card.teil}</span> — {card.titleAr} · <span dir="ltr">{speakScores[i] ?? 0} / {card.points}</span></h3>
            {fb
              ? <SpeakingFeedbackView fb={fb} points={card.points} />
              : <p className="mt-2 rounded-3xl bg-[var(--surface2)] p-4 font-bold">ما تقيّمش هذا الجزء (نص خاوٍ أو قصير جدًا، أو أنهى الامتحان بلا شفهي) — 0 نقطة.</p>}
          </div>
        );
      })}
    </div>
  );
}

function ModelAnswer({ text, noteAr, autoShow }: { text: string; noteAr?: string; autoShow: boolean }) {
  const [show, setShow] = useState<boolean | null>(null);
  const visible = show ?? autoShow;
  return (
    <section className="mt-4 rounded-3xl border-2 border-dashed border-[var(--gold)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-black">
          <BookOpen className="text-[var(--terra)]" size={20} /> نموذج إجابة أصلي — احفظ البنية وكيّفها على موضوعك
        </h3>
        <button onClick={() => setShow(!visible)} aria-expanded={visible}
          className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-black text-[var(--on-accent)]">
          {visible ? <><EyeOff size={16} /> إخفاء النموذج</> : <><Eye size={16} /> شوف النموذج</>}
        </button>
      </div>
      {visible ? (
        <>
          <p dir="ltr" lang="de" className="mt-3 whitespace-pre-line text-start text-[17px] leading-8">{text}</p>
          {noteAr && <p className="mt-3 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold leading-relaxed">{noteAr}</p>}
          <button onClick={() => speakGerman(text.split(/\n+/).filter(Boolean), () => {})}
            aria-label="استمع إلى نموذج الإجابة بالألمانية"
            className="mt-3 flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-4 py-2 font-bold">
            <Volume2 size={16} className="text-[var(--terra)]" /> اسمع النموذج بصوت ألماني
          </button>
        </>
      ) : (
        <p className="mt-2 font-bold text-[var(--dim)]">حاول بنفسك أولًا، والنموذج يظهر تلقائيًا بعد التصحيح — أو افتحه الآن إن كنت تحفظ وتتدرّب على البنية.</p>
      )}
    </section>
  );
}

function SchreibenView({ level, data, setMood, onSaved, mock = false, onScored, examStrict = false, fixedTaskId, initialSeconds }: {
  level: Level; data?: State; setMood: (m: LionMood) => void; onSaved: () => void;
  mock?: boolean; onScored?: (score: number, feedback: WritingFeedback) => void;
  examStrict?: boolean; fixedTaskId?: string; initialSeconds?: number;
}) {
  const tasks = (fixedTaskId
    ? WRITING_TASKS.filter((t) => t.id === fixedTaskId)
    : WRITING_TASKS.filter((t) => t.level === level))
    .sort((a, b) => (Number(b.id.startsWith("extra-b1-schreiben")) * 5 + Number(b.id.startsWith("b1-batch4")) * 4 + Number(b.id.startsWith("b1-batch2")) * 3 + Number(b.id.includes("batch5")) * 2 + Number(b.id.includes("batch3"))) - (Number(a.id.startsWith("extra-b1-schreiben")) * 5 + Number(a.id.startsWith("b1-batch4")) * 4 + Number(a.id.startsWith("b1-batch2")) * 3 + Number(a.id.includes("batch5")) * 2 + Number(a.id.includes("batch3"))));
  const [taskId, setTaskId] = useState(tasks[0]?.id ?? "");
  const [kindFilter, setKindFilter] = useState<string>("all");
  const visibleTasks = kindFilter === "all" ? tasks : tasks.filter((t) =>
    level === "B2" ? t.kind === kindFilter : t.register === kindFilter);
  const task = visibleTasks.find((t) => t.id === taskId) ?? visibleTasks[0] ?? tasks[0];
  const [text, setText] = useState("");
  const [started, setStarted] = useState(false);
  const [error, setError] = useState("");
  const [checks, setChecks] = useState<Set<string>>(new Set());
  const [sessionHints, setSessionHints] = useState(0);
  const hintedTasksRef = useRef<Set<string>>(new Set());
  const left = useCountdown(initialSeconds ?? 30 * 60, started);
  useEffect(() => { if (examStrict) setStarted(true); }, [examStrict]);
  const timeUp = examStrict && started && left <= 0;
  const saveErrors = useMutation({ mutationFn: api.saveErrors, onSuccess: onSaved, onError: () => {} });
  const correct = useMutation({
    mutationFn: api.correctWriting,
    onSuccess: (r) => {
      onSaved(); setMood(r.feedback.score45 >= 27 ? "celebrate" : "encourage");
      if (!mock && task && r.feedback.corrections.length > 0) {
        saveErrors.mutate({
          level, section: "Schreiben", exerciseTitle: `Schreiben — ${task.titleAr}`,
          items: r.feedback.corrections.slice(0, 10).map((c) => ({
            question: `${task.titleAr}: ${c.original}`.slice(0, 600),
            yourAnswer: c.original.slice(0, 600),
            correctAnswer: c.corrected.slice(0, 600),
            explainAr: c.explainAr.slice(0, 600),
          })),
        });
      }
      if (!mock && task && hintedTasksRef.current.has(task.id)) {
        saveErrors.mutate({
          level, section: "Schreiben", exerciseTitle: `Schreiben — ${task.titleAr} · بتلميح`,
          items: [{
            question: `Schreiben: ${task.titleAr} — بتلميح`.slice(0, 600),
            yourAnswer: "(استعملت مساعد أطلس في هاد المهمة)",
            correctAnswer: (task.phraseGroups?.[0]?.phrases[0]?.de ?? task.phrases[0]?.de ?? "").slice(0, 600),
            explainAr: "احتجت تلميحات أطلس (خطة فقرات وعبارات) في هاد المهمة — عاود كتابتها بلا مساعدة حتى تثبت البنية عندك.",
          }],
        });
      }
    },
    onError: (e) => setError(e instanceof Error ? `${e.message} نصّك محفوظ هنا.` : "تعذّر التصحيح الآن. نصّك محفوظ هنا."),
  });
  if (!task) return null;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const fb = correct.data?.feedback;

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={correct.isPending ? "thinking" : fb ? (fb.score45 >= 27 ? "celebrate" : "encourage") : "thinking"} size={84} />
        <div>
          <h1 className="text-2xl font-black"><span dir="ltr">Schreiben</span> — الكتابة · 45 نقطة</h1>
          <p className="text-[var(--dim)]">30 دقيقة، إيميل واحد، {level === "B2" ? "150 كلمة على الأقل و3 من 4 نقاط" : "غطِّ النقاط الأربع كلها وحوالي 100 كلمة (هدف تدريبي — telc ما كيفرضش عدد كلمات رسميًا)"}. التصحيح بمعايير telc: المحتوى وإنجاز المهمة، التواصل والتنظيم، الصواب اللغوي{level === "B2" ? "، المفردات والتراكيب" : ""}.
            {examStrict && " وضع الامتحان: بلا عبارات مساعدة ولا قائمة تحقق، والمؤقّت خدام من دابا — ملي يسالي الوقت كيتقفل النص."}</p>
        </div>
      </div>

      {!mock && level === "B2" && data && (
        <p className="mt-4 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold">
          في الامتحان الحقيقي تختار مهمة واحدة من زوجين — <span dir="ltr">Anfrage</span> (طلب معلومات) أو <span dir="ltr">Beschwerde</span> (شكوى).
          الدفعة الثالثة: 3 أزواج للتدريب، أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-schreiben")).map((a) => a.exerciseId)).size} من 6.
          الدفعة الخامسة زادت 6 مهام <span dir="ltr">Anfrage</span> أصلية (دورة لغة، تدريب عملي، روضة، نادٍ رياضي، شقة عطلات، تكوين مهني) لأن مصادر B2 فيها شكاوى فقط — أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-schreiben")).map((a) => a.exerciseId)).size} من 6.
        </p>
      )}
      {!mock && level === "B1" && data && (
        <p className="mt-4 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold leading-relaxed">
          الدفعة الثانية B1: 24 مهمة أصلية في 12 زوج اختيار كما في الامتحان — <span dir="ltr">A</span> رد ودي على إيميل صديق
          أو <span dir="ltr">B</span> إيميل شبه رسمي (مالك شقة، مدير، عيادة، مدرسة…)، تختار واحدًا وتغطي نقاطه الأربع في 30 دقيقة.
          لكل مهمة عبارات مصنفة بشرح الدارجة ونموذج إجابة للحفظ يظهر بعد محاولتك أو عند الطلب.
          أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-schreiben")).map((a) => a.exerciseId)).size} من 24
          ({new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-schreiben") && a.exerciseId.endsWith("a")).map((a) => a.exerciseId)).size} ودية
          و{new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-schreiben") && a.exerciseId.endsWith("b")).map((a) => a.exerciseId)).size} شبه رسمية).
          وزدنا 5 مهام جديدة في مواضيع العطلة والتدريب العملي والسفر وتغيير الدورة والجيران، والدفعة الرابعة زادت 12 مهمة في 6 أزواج (الحي والجيران، العمل والتكوين، الأسرة، السفر، الصحة، المال) بنماذج للحفظ —
          أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch4-schreiben")).map((a) => a.exerciseId)).size} من 12.
          {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّاد."}
        </p>
      )}
      {!mock && tasks.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="تصفية مهام الكتابة حسب النوع">
          {(level === "B2"
            ? [{ v: "all", label: "كل الأنواع" }, { v: "Anfrage", label: "Anfrage · طلب معلومات" }, { v: "Beschwerde", label: "Beschwerde · شكوى" }]
            : [{ v: "all", label: "كل الأنواع" }, { v: "freundlich", label: "A · ودي" }, { v: "halbformell", label: "B · شبه رسمي" }])
            .map((f) => (
              <button key={f.v} onClick={() => { setKindFilter(f.v); correct.reset(); setChecks(new Set()); }}
                aria-pressed={kindFilter === f.v}
                className={`rounded-full px-4 py-2 font-black ${kindFilter === f.v ? "bg-[var(--terra-btn)] text-white shadow" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
                {f.label} ({f.v === "all" ? tasks.length : tasks.filter((t) => level === "B2" ? t.kind === f.v : t.register === f.v).length})
              </button>
            ))}
        </div>
      )}
      {!mock && visibleTasks.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="اختيار مهمة الكتابة">
          {visibleTasks.map((t) => (
            <button key={t.id} onClick={() => { setTaskId(t.id); correct.reset(); setChecks(new Set()); }}
              className={`rounded-2xl px-4 py-2 text-start font-bold ${t.id === task.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              {t.pair && <span className="block text-xs opacity-80">{t.pair}{t.kind ? <> · <span dir="ltr">{t.kind}</span></> : null}</span>}
              {t.titleAr}
            </button>
          ))}
        </div>
      )}

      <section dir="ltr" lang="de" className="mt-4 rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
        <h2 className="font-black text-[var(--terra)]">Aufgabe</h2>
        <p className="mt-1 text-[17px] leading-8">{task.situationDe}</p>
        <ul className="mt-3 list-disc space-y-1 ps-5 leading-7">
          {task.leitpunkte.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      {examStrict ? null : task.phraseGroups ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {task.phraseGroups.map((g) => (
            <section key={g.groupDe} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <h3 className="font-black">{g.groupAr} · <span dir="ltr" lang="de" className="text-[var(--terra)]">{g.groupDe}</span></h3>
              <ul className="mt-2 space-y-2">
                {g.phrases.map((p, i) => (
                  <li key={i} className="rounded-2xl bg-[var(--surface2)] px-3 py-2 text-sm leading-relaxed">
                    <b dir="ltr" lang="de">{p.de}</b> <span className="text-[var(--dim)]">— {p.ar}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {task.phrases.map((p, i) => (
            <span key={i} className="rounded-2xl bg-[var(--surface2)] px-3 py-2 text-sm">
              <b dir="ltr" lang="de">{p.de}</b> <span className="text-[var(--dim)]">— {p.ar}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between font-black">
        <span className={words >= task.minWords ? "text-[var(--good)]" : "text-[var(--terra)]"}>
          {words} / {task.minWords} كلمة {level === "B1" ? "(هدف تدريبي حوالي)" : "على الأقل"}
        </span>
        {started
          ? <span dir="ltr" className={`flex items-center gap-1 ${left < 300 ? "text-[var(--bad)]" : ""}`}><Timer size={18} /> {fmt(left)}</span>
          : <button onClick={() => setStarted(true)} className="flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm text-[var(--on-accent)]"><Timer size={16} /> شغّل مؤقّت 30 دقيقة</button>}
      </div>
      {timeUp && (
        <p role="alert" className="mt-3 rounded-2xl bg-[var(--terra-btn)] p-3 font-black text-white">
          انتهى وقت الكتابة — النص تقفل كما في الامتحان. سلّم الإيميل دابا باش يتصحّح.
        </p>
      )}
      <label className="sr-only" htmlFor="writing-text">نص الإيميل بالألمانية</label>
      <textarea id="writing-text" dir="ltr" lang="de" value={text} onChange={(e) => setText(e.target.value)}
        disabled={timeUp || !!fb}
        rows={12} placeholder={"Sehr geehrte …,\n\n…"}
        className="mt-2 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[17px] leading-8 outline-none focus:border-[var(--accent)] disabled:opacity-70" />
      {error && <p role="alert" className="mt-2 font-bold text-[var(--bad)]">{error}</p>}
      {!examStrict && (
      <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h3 className="font-black">قائمة التحقق قبل الإرسال — علّم على ما غطّيته فعلًا في نصّك</h3>
        <div className="mt-2 space-y-1.5">
          {[...task.leitpunkte.map((lp, i) => ({ key: `lp-${i}`, label: lp, de: true })),
            { key: "words", label: level === "B1"
                ? `قريب من ${task.minWords} كلمة (عندك دابا ${words}) — الأهم تغطية النقاط الأربع`
                : `وصلت إلى ${task.minWords} كلمة على الأقل (عندك دابا ${words})`, de: false },
            { key: "form", label: task.register === "freundlich"
                ? "بداية ودية (Liebe/Lieber + الاسم) + فقرات منفصلة + Liebe Grüße في الختام"
                : "بداية شبه رسمية (Sehr geehrte/r …) + فقرات منفصلة + Mit freundlichen Grüßen في الختام", de: false },
            { key: "check", label: "راجعت نهايات الأفعال وأدوات التعريف وعلامات الترقيم", de: false },
          ].map((item) => (
            <label key={item.key} className="flex cursor-pointer items-start gap-2 rounded-2xl bg-[var(--surface2)] px-3 py-2 font-bold leading-relaxed">
              <input type="checkbox" className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
                checked={checks.has(item.key)}
                onChange={() => setChecks((prev) => { const n = new Set(prev); if (n.has(item.key)) n.delete(item.key); else n.add(item.key); return n; })} />
              <span {...(item.de ? { dir: "ltr", lang: "de" } : {})} className={item.de ? "text-start" : ""}>{item.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm font-bold text-[var(--dim)]">
          {level === "B2" ? "في B2 يكفي تغطية 3 من 4 نقاط بعمق، بدل 4 بسطحية." : "غطِّ النقاط كلها."}
          {" "}علّمت على {checks.size} عناصر.
        </p>
      </section>
      )}
      <button
        disabled={correct.isPending || words < 25 || !!fb}
        onClick={() => {
          setError("");
          if (words < 25) { setError("اكتب نصًا أطول قبل التصحيح."); return; }
          correct.mutate({
            level, taskId: task.id, taskTitle: task.titleAr,
            situationDe: task.situationDe, leitpunkte: task.leitpunkte,
            minWords: task.minWords, mode: mock ? "mock" : "practice", text,
          });
        }}
        className="mt-3 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow disabled:opacity-40">
        {correct.isPending ? "أطلس كيصحّح ليك بمعايير telc…" : examStrict ? "سلّم الإيميل وكمّل الامتحان" : "صحّح الإيميل واحسب نقاطي /45"}
      </button>

      {fb && mock && onScored && (
        <section className="pop-in mt-6 rounded-3xl bg-[var(--panel)] p-5 text-center text-[var(--panel-text)]">
          <p className="font-black">تسجّلت كتابتك وتصحّحت بمعايير telc.</p>
          <p className="mt-1 font-bold opacity-90">كما في الامتحان الحقيقي، النتيجة والشرح بالدارجة غادي يبانو في النهاية بعد الشفهي.</p>
          <button onClick={() => onScored(fb.score45, fb)} className="mt-4 w-full rounded-full bg-[var(--gold)] py-4 text-lg font-black text-[#1e2a22]">
            كمّل الامتحان — استراحة ثم الشفهي
          </button>
        </section>
      )}
      {!mock && !examStrict && task.modelAnswer && (
        <ModelAnswer key={task.id} text={task.modelAnswer} noteAr={task.modelNoteAr} autoShow={!!fb} />
      )}
      {fb && !mock && <WritingFeedbackView fb={fb} />}
      {/* مساعد أطلس: تدريب Schreiben فقط — مخفي في الامتحان التجريبي */}
      {!mock && !examStrict && (
        <WritingAssistant
          level={level}
          task={task}
          text={text}
          attempted={!!fb}
          sessionHints={sessionHints}
          setMood={setMood}
          onHintUsed={() => {
            if (fb) return;
            hintedTasksRef.current.add(task.id);
            setSessionHints((n) => n + 1);
          }}
        />
      )}
    </div>
  );
}

function SprechenView({ level, data, setMood, onSaved, goPartner, goCommunity, initialCardId }: {
  level: Level; data?: State; setMood: (m: LionMood) => void; onSaved: () => void;
  goPartner: () => void; goCommunity?: () => void; initialCardId?: string | null;
}) {
  const allCards = SPEAKING_CARDS.filter((c) => c.level === level).sort((a, b) => (Number(b.id.startsWith("b1-batch4")) * 4 + Number(b.id.startsWith("b1-batch2")) * 3 + Number(b.id.includes("batch5")) * 2 + Number(b.id.includes("batch3"))) - (Number(a.id.startsWith("b1-batch4")) * 4 + Number(a.id.startsWith("b1-batch2")) * 3 + Number(a.id.includes("batch5")) * 2 + Number(a.id.includes("batch3"))));
  const [teilFilter, setTeilFilter] = useState<number>(0);
  const cards = teilFilter === 0 ? allCards : allCards.filter((c) => c.teil === teilFilter);
  const [cardId, setCardId] = useState(initialCardId && allCards.some((c) => c.id === initialCardId) ? initialCardId : allCards.find((c) => c.id.includes("batch3") || c.id.startsWith("b1-batch2-teil1"))?.id ?? allCards[0]?.id ?? "");
  const card = cards.find((c) => c.id === cardId) ?? cards[0] ?? allCards[0];
  const [text, setText] = useState("");
  const [prepStarted, setPrepStarted] = useState(false);
  const [error, setError] = useState("");
  const [sessionHints, setSessionHints] = useState(0);
  const hintedCardsRef = useRef<Set<string>>(new Set());
  const prepLeft = useCountdown((card?.prepMinutes ?? 5) * 60, prepStarted);
  const saveAttempt = useMutation({ mutationFn: api.saveAttempt, onSuccess: onSaved, onError: () => {} });
  const saveErrors = useMutation({ mutationFn: api.saveErrors, onSuccess: onSaved, onError: () => {} });
  const evaluate = useMutation({
    mutationFn: api.evaluateSpeaking,
    onSuccess: (r) => {
      if (!card) return;
      setMood(r.feedback.score25 >= 15 ? "celebrate" : "encourage");
      const scaled = Math.round((r.feedback.score25 / 25) * card.points * 10) / 10;
      saveAttempt.mutate({
        level, section: "Sprechen", exerciseId: card.id,
        exerciseTitle: `Sprechen Teil ${card.teil} — ${card.titleAr}`,
        mode: "practice", correct: Math.round(scaled), total: card.points,
        points: scaled, maxPoints: card.points,
      });
      if (r.feedback.corrections.length > 0) {
        saveErrors.mutate({
          level, section: "Sprechen", exerciseTitle: `Sprechen Teil ${card.teil} — ${card.titleAr}`,
          items: r.feedback.corrections.slice(0, 10).map((c) => ({
            question: `${card.titleAr}: ${c.original}`.slice(0, 600),
            yourAnswer: c.original.slice(0, 600),
            correctAnswer: c.corrected.slice(0, 600),
            explainAr: c.explainAr.slice(0, 600),
          })),
        });
      }
      if (hintedCardsRef.current.has(card.id)) {
        saveErrors.mutate({
          level, section: "Sprechen", exerciseTitle: `Sprechen Teil ${card.teil} — ${card.titleAr} · بتلميح`,
          items: [{
            question: `Sprechen Teil ${card.teil}: ${card.titleDe} — بتلميح`.slice(0, 600),
            yourAnswer: "(استعملت مساعد أطلس في هاد البطاقة)",
            correctAnswer: (card.redemittel[0]?.de ?? "").slice(0, 600),
            explainAr: "احتجت تلميحات أطلس (بدايات جمل وعبارات) في هاد البطاقة — عاودها بصوت عالٍ بلا مساعدة حتى تثبت عندك.",
          }],
        });
      }
    },
    onError: (e) => setError(e instanceof Error ? `${e.message} نصّك محفوظ هنا.` : "تعذّر التقييم الآن. نصّك محفوظ هنا."),
  });
  if (!card) return null;
  const fb = evaluate.data?.feedback;

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={evaluate.isPending ? "thinking" : fb ? (fb.score25 >= 15 ? "celebrate" : "encourage") : "welcome"} size={84} />
        <div>
          <h1 className="text-2xl font-black"><span dir="ltr">Sprechen</span> — المحادثة · 75 نقطة</h1>
          <p className="text-[var(--dim)]">20 دقيقة تحضير في الامتحان الحقيقي، ثم 3 أجزاء مع شريك. تدرّب بصوت عالٍ، ثم اكتب ما قلته لتحصل على تقييم.</p>
        </div>
      </div>
      {/* مواضيع تدريبية: تصفّح واختر موضوعك قبل بدء التدرب */}
      <section className="mt-5" aria-label="مواضيع Sprechen التدريبية">
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
          <h2 className="font-display text-2xl font-black">مواضيع تدريبية — اختر قبل أن تبدأ</h2>
          <p className="font-bold text-[var(--dim)]">
            {allCards.length} موضوعًا في {level} مصنفة حسب أجزاء الامتحان الثلاثة
            {data ? <> · أنجزت {allCards.filter((c) => data.attempts.some((a) => a.exerciseId === c.id)).length} منها</> : null}
            {" "}— اضغط أي موضوع لفتح بطاقة التدرب عليه.
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="تصفية أجزاء المحادثة">
          {(level === "B1"
            ? [{ t: 0, label: "كل المواضيع" }, { t: 1, label: "Teil 1 · تعارف" }, { t: 2, label: "Teil 2 · محادثة موضوع" }, { t: 3, label: "Teil 3 · تخطيط مشترك" }]
            : [{ t: 0, label: "كل المواضيع" }, { t: 1, label: "Teil 1 · تجربة" }, { t: 2, label: "Teil 2 · Diskussion" }, { t: 3, label: "Teil 3 · Planung" }])
            .filter((f) => f.t === 0 || allCards.some((c) => c.teil === f.t))
            .map((f) => (
              <button key={f.t} onClick={() => setTeilFilter(f.t)} aria-pressed={teilFilter === f.t}
                className={`rounded-full px-4 py-2 font-black ${teilFilter === f.t ? "bg-[var(--terra-btn)] text-white shadow" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
                {f.label} ({f.t === 0 ? allCards.length : allCards.filter((c) => c.teil === f.t).length})
              </button>
            ))}
        </div>
        {[1, 2, 3].filter((teil) => teilFilter === 0 || teilFilter === teil).map((teil) => (
          <div key={teil} className="mt-5">
            <h3 className="flex flex-wrap items-center gap-2 text-lg font-black">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--plum)] font-black text-white" dir="ltr">{teil}</span>
              <span dir="ltr">Teil {teil}</span> ·{" "}
              {level === "B1"
                ? ["Einander kennenlernen — التعارف", "Über ein Thema sprechen — محادثة موضوع ببطاقتي رأي", "Gemeinsam etwas planen — تخطيط مشترك"][teil - 1]
                : ["Über Erfahrungen sprechen — الكلام عن تجربة", "Diskussion — مناقشة رأي", "Gemeinsam etwas planen — تخطيط مشترك"][teil - 1]}
              <span className="text-sm font-bold text-[var(--dim)]">
                {allCards.filter((c) => c.teil === teil).length} موضوعًا
                {data ? <> · أنجزت {allCards.filter((c) => c.teil === teil && data.attempts.some((a) => a.exerciseId === c.id)).length}</> : null}
              </span>
            </h3>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-label={`مواضيع Teil ${teil}`}>
              {cards.filter((c) => c.teil === teil).map((c) => {
                const doneCard = !!data?.attempts.some((a) => a.exerciseId === c.id);
                const selected = c.id === card.id;
                return (
                  <button key={c.id}
                    onClick={() => {
                      setCardId(c.id); evaluate.reset(); setPrepStarted(false);
                      document.getElementById("sprechen-training")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    aria-pressed={selected}
                    className={`rounded-3xl p-4 text-start shadow-sm transition hover:shadow-md ${selected
                      ? "border-2 border-[var(--plum)] bg-[var(--surface)] ring-2 ring-[var(--gold)]"
                      : "border border-[var(--border)] bg-[var(--surface)]"}`}>
                    <span className="flex items-center justify-between gap-2 text-xs font-black text-[var(--terra)]" dir="ltr">
                      <span>{c.points} Punkte · ca. {c.speakMinutes} Min.</span>
                      <span className={`rounded-full px-2 py-0.5 ${doneCard ? "bg-[var(--good-btn)] text-white" : "bg-[var(--surface2)] text-[var(--dim)]"}`} dir="rtl">
                        {selected ? "مختار للتدرب" : doneCard ? "أنجزته" : "جديد"}
                      </span>
                    </span>
                    <span className="mt-1.5 block font-black leading-snug" dir="ltr" lang="de">{c.titleDe}</span>
                    <span className="mt-0.5 block font-bold text-[var(--dim)]">{c.titleAr}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section id="sprechen-training" className="mt-6 scroll-mt-32 rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
        <h2 className="text-lg font-black" dir="ltr" lang="de">{card.titleDe}</h2>
        <p dir="ltr" lang="de" className="mt-2 text-[17px] leading-8">{card.taskDe}</p>
        <p className="mt-2 font-bold leading-relaxed text-[var(--dim)]">{card.taskAr}</p>
        {card.helpPoints && card.helpPoints.length > 0 && (
          <div className="mt-3 rounded-2xl bg-[var(--surface2)] p-3">
            <h3 className="font-black">نقاط مساعدة للتحضير — حضّر حجة أو مثالًا لكل نقطة</h3>
            <ul dir="ltr" lang="de" className="mt-1 list-disc space-y-1 ps-5 text-start leading-relaxed">
              {card.helpPoints.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {prepStarted
            ? <span dir="ltr" className="flex items-center gap-1 font-black"><Timer size={18} /> {fmt(prepLeft)}</span>
            : <button onClick={() => setPrepStarted(true)} className="flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 font-bold text-[var(--on-accent)]">
                <Timer size={16} /> ابدأ تحضير {card.prepMinutes} دقائق
              </button>}
          <span className="font-bold text-[var(--dim)]">وقت الكلام في الامتحان: حوالي {card.speakMinutes} دقائق</span>
        </div>
      </section>

      <h3 className="mt-5 font-black">عبارات جاهزة لهذا الجزء — احفظها واستعملها</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {card.redemittel.map((p, i) => (
          <button key={i} onClick={() => speakGerman([p.de.replace(/…/g, "")], () => {})}
            aria-label={`استمع إلى العبارة: ${p.de}`}
            className="rounded-2xl bg-[var(--surface2)] px-3 py-2 text-start text-sm">
            <b dir="ltr" lang="de">{p.de}</b> <span className="text-[var(--dim)]">— {p.ar}</span> <Volume2 size={15} className="inline text-[var(--terra)]" />
          </button>
        ))}
      </div>

      <label className="mt-5 block font-black" htmlFor="speaking-text">اكتب ما ستقوله (أو ما قلته بصوت عالٍ) بالألمانية</label>
      <textarea id="speaking-text" dir="ltr" lang="de" value={text} onChange={(e) => setText(e.target.value)}
        rows={7} placeholder="Ich möchte über … sprechen. …"
        className="mt-2 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[17px] leading-8 outline-none focus:border-[var(--accent)]" />
      {error && <p role="alert" className="mt-2 font-bold text-[var(--bad)]">{error}</p>}
      <button disabled={evaluate.isPending || text.trim().split(/\s+/).length < 15}
        onClick={() => {
          setError("");
          evaluate.mutate({ level, teilTitle: `Teil ${card.teil}: ${card.titleDe}`, taskDe: card.taskDe, text });
        }}
        className="mt-3 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow disabled:opacity-40">
        {evaluate.isPending ? "أطلس كيقيّم كلامك…" : `قيّم إجابتي /${card.points} نقطة`}
      </button>

      {card.modelAnswer && (
        <ModelAnswer key={card.id} text={card.modelAnswer} noteAr={card.modelNoteAr} autoShow={!!fb} />
      )}
      {fb && <SpeakingFeedbackView fb={fb} points={card.points} />}
      <section className="zellige mt-4 flex flex-wrap items-center gap-3 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-black">شريك محادثة Sprechen ذكي — ياسمين</h2>
          <p className="mt-1 font-bold leading-relaxed opacity-90">
            تكلّم بصوتك بالألمانية (أو اكتب) وياسمين ترد عليك بمستوى {level} وتسولك أسئلة متابعة بحال شريك الامتحان:
            محادثة حرة بتصحيح لطيف بالدارجة، أو محاكاة شفهي كاملة بأجزائها الثلاثة وتقييم /75 في النهاية.
          </p>
        </div>
        <button onClick={goPartner} className="flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
          <MessagesSquare size={18} /> ابدأ المحادثة
        </button>
      </section>
      <section className="mt-4 flex flex-wrap items-center gap-3 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#147a3f] text-white">
          <MessageCircle size={24} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-black">وجد شريك Sprechen حقيقي في مجموعة واتساب</h2>
          <p className="font-bold text-[var(--dim)]">تعاون واستفسارات وشركاء محادثة في مستواك {level} — المجموعة قيد الإنشاء وستُفتح قريبًا.</p>
        </div>
        <WhatsAppButton onOpenCommunity={goCommunity} label="مجموعة Atlas Deutsch على واتساب" />
      </section>
      {level === "B2" && data && (
        <p className="mt-4 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold">
          الدفعة الخامسة: 6 بطاقات <span dir="ltr">Teil 1 — Über Erfahrungen sprechen</span> بصيغته الحقيقية: تختار موضوعًا واحدًا من سبعة
          (كتاب، فيلم، رحلة، حدث موسيقي، حدث رياضي، شخص مهم، تجربة مهمة)، تتكلم حوالي دقيقة ونصف، ثم يطرح شريكك أسئلة — 25 نقطة.
          أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch5-teil1")).map((a) => a.exerciseId)).size} من 6.
          الدفعة الثالثة: 12 بطاقة <span dir="ltr">Diskussion</span> (Teil 2) + 8 مهام <span dir="ltr">Planung</span> (Teil 3) —
          أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b2-batch3-") && !a.exerciseId.includes("schreiben")).map((a) => a.exerciseId)).size} من 20.
        </p>
      )}
      {level === "B1" && data && (
        <p className="mt-4 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold leading-relaxed">
          الدفعة الثانية B1 بصيغة telc الحقيقية: <span dir="ltr">Teil 1</span> تعارف (15 نقطة) — أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-teil1")).map((a) => a.exerciseId)).size} من 6؛
          <span dir="ltr"> Teil 2</span> محادثة موضوع ببطاقتي رأي <span dir="ltr">A/B</span> وتجربة شخصية (30 نقطة، ماشي عرض Präsentation) — أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-teil2")).map((a) => a.exerciseId)).size} من 24؛
          <span dir="ltr"> Teil 3</span> تخطيط مشترك (30 نقطة) — أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch2-teil3")).map((a) => a.exerciseId)).size} من 24.
          لكل بطاقة نقاط مساعدة وعبارات بشرح الدارجة ونموذج إجابة قصير للحفظ يظهر بعد محاولتك أو عند الطلب.
          والدفعة الرابعة زادت 18 بطاقة جديدة (تعارف 4 + محادثة موضوع 7 + تخطيط 7) بمواضيع جديدة كالجيرة والإصلاح والملل —
          أنجزت {new Set(data.attempts.filter((a) => a.exerciseId.startsWith("b1-batch4-teil")).map((a) => a.exerciseId)).size} من 18.
          {!data.personal && " سجّل الدخول باش يتحسب تقدّمك في العدّادات."}
        </p>
      )}
      {/* مساعد أطلس: بطاقات تدريب Sprechen فقط — محاكاة ياسمين بلا مساعد */}
      <SpeakingAssistant
        level={level}
        card={card}
        text={text}
        attempted={!!fb}
        sessionHints={sessionHints}
        setMood={setMood}
        onHintUsed={() => {
          if (fb) return;
          hintedCardsRef.current.add(card.id);
          setSessionHints((n) => n + 1);
        }}
      />
    </div>
  );
}

// ============ حزم الحفظ بالمحاور + مراجعة متباعدة (الدفعة الرابعة B1) ============
type MemoKind = "vocab" | "redemittel" | "schreiben" | "sprechen";
const MEMO_KIND_AR: Record<MemoKind, string> = {
  vocab: "مفردات المحور", redemittel: "عبارات جاهزة",
  schreiben: "نموذج Schreiben", sprechen: "نموذج Sprechen",
};
interface MemoStateItem { itemId: string; status: "known" | "again"; intervalDays: number; dueAt: string }

function useMemoReviews(data: State, onSaved: () => void) {
  const [local, setLocal] = useState<MemoStateItem[]>(() => {
    try { return JSON.parse(localStorage.getItem("memo-b1-v1") ?? "[]") as MemoStateItem[]; } catch { return []; }
  });
  const markMut = useMutation({ mutationFn: api.markMemo, onSuccess: onSaved, onError: () => {} });
  const items: MemoStateItem[] = data.personal ? data.memo : local;
  const byId = new Map(items.map((m) => [m.itemId, m]));
  const mark = (itemId: string, result: "known" | "again") => {
    if (data.personal) { markMut.mutate({ itemId, result }); return; }
    const steps = [1, 3, 7, 14, 30];
    const prev = byId.get(itemId);
    const intervalDays = result === "known"
      ? (steps.find((d) => d > (prev?.status === "known" ? prev.intervalDays : 0)) ?? 30)
      : 1;
    const dueAt = new Date(Date.now() + intervalDays * 24 * 3600 * 1000).toISOString();
    const next = [...local.filter((m) => m.itemId !== itemId), { itemId, status: result, intervalDays, dueAt }];
    setLocal(next);
    try { localStorage.setItem("memo-b1-v1", JSON.stringify(next)); } catch { /* تجاهل */ }
  };
  return { byId, mark, marking: markMut.isPending };
}

function MemoMarkButtons({ itemId, state, mark, marking }: {
  itemId: string; state?: MemoStateItem;
  mark: (itemId: string, result: "known" | "again") => void; marking: boolean;
}) {
  const dueLabel = state
    ? `المراجعة المقبلة: ${new Date(state.dueAt).toLocaleDateString("ar-MA", { day: "numeric", month: "long" })} (بعد ${state.intervalDays} ${state.intervalDays === 1 ? "يوم" : "أيام"})`
    : "جديد — لم تحفظه بعد";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <button onClick={() => mark(itemId, "known")} disabled={marking}
        aria-label="حفظتها"
        className="flex items-center gap-1.5 rounded-full bg-[var(--good-btn)] px-5 py-2 font-black text-white disabled:opacity-60">
        <Check size={17} /> حفظتها
      </button>
      <button onClick={() => mark(itemId, "again")} disabled={marking}
        aria-label="أعيدها غدًا"
        className="flex items-center gap-1.5 rounded-full border-2 border-[var(--terra)] px-5 py-2 font-black text-[var(--terra)] disabled:opacity-60">
        <RotateCcw size={17} /> أعيدها
      </button>
      <span className={`text-sm font-bold ${state?.status === "known" ? "text-[var(--good)]" : "text-[var(--dim)]"}`}>
        {state?.status === "known" ? "محفوظة · " : state ? "للإعادة · " : ""}{dueLabel}
      </span>
    </div>
  );
}

function MemoView({ data, openExercise, go, onSaved }: {
  data: State; openExercise: (e: Exercise) => void; go: (v: View) => void; onSaved: () => void;
}) {
  const { byId, mark, marking } = useMemoReviews(data, onSaved);
  const [packId, setPackId] = useState(MEMO_PACKS_B1[0]?.id ?? "");
  const pack = MEMO_PACKS_B1.find((p) => p.id === packId) ?? MEMO_PACKS_B1[0];
  const allItems = MEMO_PACKS_B1.flatMap((p) =>
    (Object.keys(MEMO_KIND_AR) as MemoKind[]).map((kind) => ({ pack: p, kind, itemId: `${p.id}-${kind}` })));
  const todayEnd = new Date(); todayEnd.setHours(23, 59, 59, 999);
  const due = allItems.filter((it) => {
    const st = byId.get(it.itemId);
    return st && new Date(st.dueAt) <= todayEnd;
  });
  const fresh = allItems.filter((it) => !byId.has(it.itemId));
  const knownCount = allItems.filter((it) => byId.get(it.itemId)?.status === "known").length;
  if (!pack) return null;

  const phraseList = (phrases: { de: string; ar: string }[]) => (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      {phrases.map((ph, i) => (
        <button key={i} onClick={() => speakGerman([ph.de.replace(/…/g, "")], () => {})}
          aria-label={`استمع: ${ph.de}`}
          className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start">
          <b dir="ltr" lang="de" className="block text-[17px]">{ph.de} <Volume2 size={16} className="inline text-[var(--terra)]" /></b>
          <span className="text-[var(--dim)]">{ph.ar}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={due.length === 0 && knownCount > 0 ? "celebrate" : "thinking"} size={84} />
        <div>
          <h1 className="text-2xl font-black">حزم حفظ <span dir="ltr">B1</span> بالمحاور</h1>
          <p className="text-[var(--dim)]">
            عشرة محاور تتكرر في telc B1. احفظ مفردات كل محور وعباراته ونموذجيه، وكيّف النماذج على موضوع الامتحان.
            علّم «حفظتها» فيبتعد موعد مراجعتها (يوم، 3، 7، 14، 30)، و«أعيدها» فتعود غدًا.
          </p>
        </div>
      </div>

      <section className="zellige mt-5 rounded-[2rem] bg-[var(--panel)] p-5 text-[var(--panel-text)] shadow-lg">
        <h2 className="flex items-center gap-2 text-xl font-black">
          <CalendarClock className="text-[var(--gold)]" /> مراجعة اليوم
        </h2>
        <p className="mt-1 font-bold opacity-90">
          حفظت {knownCount} من {allItems.length} عنصرًا · مستحقة اليوم: {due.length} · جديدة لم تبدأها: {fresh.length}.
          {!data.personal && " راك زائر: علامات الحفظ تُحفظ في متصفحك فقط — سجّل الدخول باش تتبعك في كل أجهزتك."}
        </p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/30" dir="ltr" role="progressbar"
          aria-valuenow={knownCount} aria-valuemin={0} aria-valuemax={allItems.length} aria-label="تقدم حفظ الحزم">
          <div className="h-full rounded-full bg-[var(--gold)] transition-all" style={{ width: `${(knownCount / allItems.length) * 100}%` }} />
        </div>
        {due.length === 0 ? (
          <p className="mt-3 font-black text-[var(--gold)]">
            {knownCount > 0 ? "ما عندك حتى مراجعة مستحقة اليوم — أطلس فخور بيك! اختر حزمة جديدة تحت." : "ابدأ بأول حزمة تحت: اقرأ، اسمع، ثم علّم «حفظتها» أو «أعيدها»."}
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {due.map((it) => (
              <li key={it.itemId} className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/10 p-3">
                <span className="min-w-0 flex-1 font-black">
                  {it.pack.themeAr} — {MEMO_KIND_AR[it.kind]}
                  <span className="block text-sm font-bold opacity-80" dir="ltr" lang="de">{it.pack.themeDe}</span>
                </span>
                <button onClick={() => setPackId(it.pack.id)}
                  className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-black">افتح الحزمة</button>
                <button onClick={() => mark(it.itemId, "known")} disabled={marking}
                  aria-label={`حفظتها: ${it.pack.themeAr} ${MEMO_KIND_AR[it.kind]}`}
                  className="flex items-center gap-1 rounded-full bg-[var(--good-btn)] px-4 py-1.5 text-sm font-black text-white disabled:opacity-60">
                  <Check size={15} /> حفظتها
                </button>
                <button onClick={() => mark(it.itemId, "again")} disabled={marking}
                  aria-label={`أعيدها: ${it.pack.themeAr} ${MEMO_KIND_AR[it.kind]}`}
                  className="flex items-center gap-1 rounded-full bg-[var(--terra-btn)] px-4 py-1.5 text-sm font-black text-white disabled:opacity-60">
                  <RotateCcw size={15} /> أعيدها
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="اختيار حزمة الحفظ">
        {MEMO_PACKS_B1.map((p) => {
          const doneInPack = (Object.keys(MEMO_KIND_AR) as MemoKind[])
            .filter((k) => byId.get(`${p.id}-${k}`)?.status === "known").length;
          return (
            <button key={p.id} onClick={() => setPackId(p.id)} aria-pressed={p.id === pack.id}
              className={`rounded-full px-4 py-2 font-black ${p.id === pack.id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              {p.themeAr} <span className="text-xs opacity-80" dir="ltr" lang="de">{p.themeDe}</span>
              <span className="ms-1 rounded-full bg-[var(--gold)] px-1.5 text-[11px] font-black text-[#1e2a22]">{doneInPack}/4</span>
            </button>
          );
        })}
      </div>

      <section className="mt-5 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
        <h2 className="text-2xl font-black">{pack.themeAr} <span className="text-[var(--terra)]" dir="ltr" lang="de">· {pack.themeDe}</span></h2>
        <p className="mt-1 font-bold text-[var(--dim)]">{pack.introAr}</p>

        <h3 className="mt-6 text-lg font-black">مفردات المحور الأساسية — اسمع وانطق</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {pack.vocab.map((w) => (
            <div key={w.de} className="rounded-3xl bg-[var(--surface2)] p-4">
              <b dir="ltr" lang="de" className="block text-[17px]">{w.de}</b>
              <span className="font-bold">{w.ar}</span>
              <span dir="ltr" lang="de" className="block text-sm text-[var(--dim)]">{w.example}</span>
              <button onClick={() => speakGerman([w.de.split(",")[0] ?? w.de], () => {})}
                aria-label={`استمع إلى نطق ${w.de}`}
                className="mt-2 rounded-full bg-[var(--surface)] px-3 py-1 text-sm font-bold">
                <Volume2 size={15} className="inline" /> اسمع النطق
              </button>
            </div>
          ))}
        </div>
        <MemoMarkButtons itemId={`${pack.id}-vocab`} state={byId.get(`${pack.id}-vocab`)} mark={mark} marking={marking} />

        <h3 className="mt-7 text-lg font-black">عبارات <span dir="ltr">Schreiben</span> — بشرح الدارجة</h3>
        {phraseList(pack.redemittelSchreiben)}
        <h3 className="mt-6 text-lg font-black">عبارات <span dir="ltr">Sprechen</span> — بشرح الدارجة</h3>
        {phraseList(pack.redemittelSprechen)}
        <MemoMarkButtons itemId={`${pack.id}-redemittel`} state={byId.get(`${pack.id}-redemittel`)} mark={mark} marking={marking} />

        <h3 className="mt-7 text-lg font-black">{pack.modelSchreiben.titleAr}</h3>
        <div dir="ltr" lang="de" className="mt-3 whitespace-pre-line rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-5 text-[16px] leading-8">
          {pack.modelSchreiben.text}
        </div>
        <p className="mt-2 font-bold text-[var(--dim)]">{pack.modelSchreiben.noteAr}</p>
        <button onClick={() => speakGerman(pack.modelSchreiben.text.split("\n").filter(Boolean), () => {})}
          aria-label="اسمع نموذج الكتابة بصوت ألماني"
          className="mt-2 flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-4 py-2 font-bold">
          <Volume2 size={16} className="text-[var(--terra)]" /> اسمع النموذج بصوت ألماني
        </button>
        <MemoMarkButtons itemId={`${pack.id}-schreiben`} state={byId.get(`${pack.id}-schreiben`)} mark={mark} marking={marking} />

        <h3 className="mt-7 text-lg font-black">{pack.modelSprechen.titleAr}</h3>
        <div dir="ltr" lang="de" className="mt-3 whitespace-pre-line rounded-3xl border-2 border-[var(--terra)] bg-[var(--surface)] p-5 text-[16px] leading-8">
          {pack.modelSprechen.text}
        </div>
        <p className="mt-2 font-bold text-[var(--dim)]">{pack.modelSprechen.noteAr}</p>
        <button onClick={() => speakGerman([pack.modelSprechen.text], () => {})}
          aria-label="اسمع نموذج المحادثة بصوت ألماني"
          className="mt-2 flex items-center gap-1.5 rounded-full bg-[var(--surface2)] px-4 py-2 font-bold">
          <Volume2 size={16} className="text-[var(--terra)]" /> اسمع النموذج بصوت ألماني
        </button>
        <MemoMarkButtons itemId={`${pack.id}-sprechen`} state={byId.get(`${pack.id}-sprechen`)} mark={mark} marking={marking} />

        <h3 className="mt-7 text-lg font-black">تدرّب على نفس المحور في البنك</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {pack.exerciseIds.map((id) => {
            const ex = EXERCISES.find((e) => e.id === id);
            if (!ex) return null;
            return (
              <button key={id} onClick={() => openExercise(ex)}
                className="rounded-full bg-[var(--accent)] px-4 py-2 font-bold text-[var(--on-accent)]">
                {ex.titleAr}
              </button>
            );
          })}
          <button onClick={() => go("schreiben")} className="rounded-full border border-[var(--border)] px-4 py-2 font-bold">مهام Schreiben</button>
          <button onClick={() => go("sprechen")} className="rounded-full border border-[var(--border)] px-4 py-2 font-bold">بطاقات Sprechen</button>
        </div>
      </section>
    </div>
  );
}

function RedemittelView({ level }: { level: Level }) {
  const [query, setQuery] = useState("");
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const toggle = (k: string) => setFlipped((prev) => {
    const next = new Set(prev);
    if (next.has(k)) next.delete(k); else next.add(k);
    return next;
  });
  const q = query.trim().toLowerCase();
  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="welcome" size={84} />
        <div>
          <h1 className="text-2xl font-black"><span dir="ltr">Redemittel</span> والمفردات</h1>
          <p className="text-[var(--dim)]">عبارات جاهزة يحبّها المصحّحون، وبطاقات مفردات: اضغط على البطاقة لترى المعنى، واضغط زر الصوت لتسمع النطق.</p>
        </div>
      </div>
      <label className="sr-only" htmlFor="vocab-search">ابحث في المفردات</label>
      <input id="vocab-search" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث بكلمة ألمانية أو عربية…"
        className="mt-4 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-bold outline-none focus:border-[var(--accent)]" />

      {REDEMITTEL.map((g) => (
        <section key={g.groupDe} className="mt-6">
          <h2 className="text-xl font-black">{g.groupAr} <span className="text-[var(--terra)]" dir="ltr" lang="de">· {g.groupDe}</span></h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {g.phrases.filter((p) => !q || p.de.toLowerCase().includes(q) || p.ar.includes(q)).map((p, i) => (
              <button key={i} onClick={() => speakGerman([p.de.replace(/…/g, "")], () => {})}
                aria-label={`استمع: ${p.de}`}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start">
                <b dir="ltr" lang="de" className="block text-[17px]">{p.de} <Volume2 size={16} className="inline text-[var(--terra)]" /></b>
                <span className="text-[var(--dim)]">{p.ar}</span>
              </button>
            ))}
          </div>
        </section>
      ))}

      <h2 className="mt-8 text-xl font-black">مفردات الامتحان حسب الموضوع</h2>
      {VOCAB.filter((v) => v.level === level || level === "B2").map((theme) => (
        <section key={theme.themeDe} className="mt-5">
          <h3 className="font-black">{theme.themeAr} <span className="text-[var(--terra)]" dir="ltr" lang="de">· {theme.themeDe} ({theme.level})</span></h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {theme.words.filter((w) => !q || w.de.toLowerCase().includes(q) || w.ar.includes(q)).map((w) => {
              const k = `${theme.themeDe}-${w.de}`;
              const open = flipped.has(k);
              return (
                <div key={k} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <button onClick={() => toggle(k)} aria-expanded={open} className="w-full text-start">
                    <b dir="ltr" lang="de" className="block text-[17px]">{w.de}</b>
                    {open
                      ? <span className="mt-1 block"><b>{w.ar}</b><span dir="ltr" lang="de" className="block text-sm text-[var(--dim)]">{w.example}</span></span>
                      : <span className="mt-1 block text-sm font-bold text-[var(--terra)]">اضغط لترى المعنى والمثال</span>}
                  </button>
                  <button onClick={() => speakGerman([w.de.split(",")[0] ?? w.de], () => {})}
                    aria-label={`استمع إلى نطق ${w.de}`} className="mt-2 rounded-full bg-[var(--surface2)] px-3 py-1 text-sm font-bold">
                    <Volume2 size={15} className="inline" /> اسمع النطق
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function DiagnosticView({ level, setMood, onSaved, go }: {
  level: Level; setMood: (m: LionMood) => void; onSaved: () => void; go: (v: View) => void;
}) {
  // سؤالان من كل قسم كتابي قابل للقياس الفوري
  const picks = useMemo(() => {
    const out: { exercise: Exercise; qi: number }[] = [];
    for (const section of ["Lesen", "Sprachbausteine", "Hören"] as Section[]) {
      const exs = EXERCISES.filter((e) => e.level === level && e.section === section);
      exs.slice(0, 2).forEach((ex) => out.push({ exercise: ex, qi: 0 }, { exercise: ex, qi: 1 }));
    }
    return out.slice(0, 12);
  }, [level]);
  const [answers, setAnswers] = useState<(number | null)[]>(picks.map(() => null));
  const [done, setDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const saveAttempt = useMutation({ mutationFn: api.saveAttempt, onSuccess: onSaved, onError: () => {} });

  const bySection = (["Lesen", "Sprachbausteine", "Hören"] as Section[]).map((section) => {
    const idx = picks.map((p, i) => ({ p, i })).filter(({ p }) => p.exercise.section === section);
    const correct = idx.filter(({ p, i }) => answers[i] === p.exercise.questions[p.qi]?.answer).length;
    return { section, correct, total: idx.length };
  });
  const totalCorrect = bySection.reduce((s, r) => s + r.correct, 0);

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={done ? (totalCorrect / picks.length >= 0.6 ? "celebrate" : "encourage") : "thinking"} size={84} />
        <div>
          <h1 className="text-2xl font-black">تشخيص سريع — {level}</h1>
          <p className="text-[var(--dim)]">12 سؤالًا من Lesen وSprachbausteine وHören باش نعرفو منين تبدا. لأسئلة الاستماع اضغط زر «استمع».</p>
        </div>
      </div>
      {done && (
        <section className="mt-4 rounded-3xl bg-[var(--panel)] p-5 text-[var(--panel-text)]">
          <h2 className="text-xl font-black">نتيجتك: {totalCorrect} / {picks.length}</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {bySection.map((r) => (
              <div key={r.section} className="rounded-2xl bg-white/10 p-3 text-center">
                <b dir="ltr">{r.section}</b>
                <span className="block text-2xl font-black">{r.correct}/{r.total}</span>
                <span className="text-sm opacity-85">{r.total && r.correct / r.total >= 0.6 ? "فوق خط 60٪" : "يحتاج تدريبًا مركّزًا"}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-bold leading-relaxed">
            {totalCorrect / picks.length >= 0.75
              ? `مستواك قريب من ${level} فعلًا. الخطوة الجاية: امتحان تجريبي كامل باش تتحقق من الوقت والنقاط.`
              : totalCorrect / picks.length >= 0.5
                ? "الأساس موجود. ركّز على أضعف قسم في المسار اليومي، وعاود التشخيص بعد أسبوع."
                : `ابدأ بالتدريب قسمًا قسمًا من Teil 1، وخدم على المفردات والعبارات كل نهار. أطلس معاك.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => go("train")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22]">ابدأ التدريب</button>
            <button onClick={() => go("mock")} className="rounded-full border border-white/40 px-6 py-3 font-bold">امتحان تجريبي كامل</button>
          </div>
        </section>
      )}
      <div className="mt-5 space-y-4">
        {picks.map(({ exercise, qi }, i) => {
          const q = exercise.questions[qi];
          if (!q) return null;
          const chosen = answers[i];
          return (
            <fieldset key={i} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
              <legend className="sr-only">سؤال تشخيص {i + 1}</legend>
              <p className="text-sm font-black text-[var(--terra)]">
                <span dir="ltr">{exercise.section} Teil {exercise.teil}</span>
                {exercise.audio && (
                  <button disabled={playing} onClick={() => { setPlaying(true); speakGerman(exercise.audio ?? [], () => setPlaying(false)); }}
                    className="ms-3 rounded-full bg-[var(--accent)] px-3 py-1 text-[var(--on-accent)]">
                    <Volume2 size={15} className="inline" /> استمع
                  </button>
                )}
              </p>
              {exercise.passage && !exercise.audio && (
                <details className="mt-2">
                  <summary className="cursor-pointer font-bold text-[var(--dim)]">شوف النص</summary>
                  <div dir="ltr" lang="de" className="mt-2 space-y-2 rounded-2xl bg-[var(--surface2)] p-4 leading-7">
                    {exercise.passage.map((b, j) => <p key={j} className="whitespace-pre-line">{b.heading ? `${b.heading}\n` : ""}{b.text}</p>)}
                  </div>
                </details>
              )}
              <p dir="ltr" lang="de" className="mt-2 text-[17px] font-bold">{q.prompt}</p>
              <div dir="ltr" className="mt-3 flex flex-wrap gap-2">
                {q.options.map((opt, oi) => {
                  let cls = "border-[var(--border)] bg-[var(--surface2)]";
                  if (done && oi === q.answer) cls = "border-[var(--good)] bg-[var(--good-btn)] text-white";
                  else if (done && chosen === oi) cls = "border-[var(--bad)] bg-[var(--bad-btn)] text-white";
                  else if (chosen === oi) cls = "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]";
                  return (
                    <button key={oi} disabled={done} aria-pressed={chosen === oi}
                      onClick={() => setAnswers((prev) => prev.map((a, j) => (j === i ? oi : a)))}
                      className={`rounded-2xl border-2 px-4 py-2.5 font-bold ${cls}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {done && <p className="mt-2 font-bold text-[var(--dim)]">{q.explainAr}</p>}
            </fieldset>
          );
        })}
      </div>
      {!done && (
        <button disabled={answers.some((a) => a === null)}
          onClick={() => {
            setDone(true);
            setMood(totalCorrect / picks.length >= 0.6 ? "celebrate" : "encourage");
            saveAttempt.mutate({
              level, section: "Diagnose", exerciseId: `diagnostic-${level}`,
              exerciseTitle: `تشخيص سريع ${level}`, mode: "practice",
              correct: totalCorrect, total: picks.length,
              points: Math.round((totalCorrect / picks.length) * 100), maxPoints: 100,
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mt-6 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow disabled:opacity-40">
          {answers.some((a) => a === null) ? `جاوب على الكل (${answers.filter((a) => a !== null).length}/${picks.length})` : "شوف نتيجتي وتوصية أطلس"}
        </button>
      )}
    </div>
  );
}

function ErrorsView({ data, level, onSaved }: { data: State; level: Level; onSaved: () => void }) {
  const [filter, setFilter] = useState<"open" | "mastered" | "all">("open");
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const toggle = useMutation({ mutationFn: api.toggleErrorMastered, onSuccess: onSaved, onError: () => {} });
  const remove = useMutation({ mutationFn: api.deleteError, onSuccess: onSaved, onError: () => {} });
  const rows = data.errors.filter((e) => e.level === level)
    .filter((e) => filter === "all" || (filter === "mastered") === e.mastered);

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="encourage" size={84} />
        <div>
          <h1 className="text-2xl font-black">دفتر الأخطاء — {level}</h1>
          <p className="text-[var(--dim)]">كل خطأ في التدريب والمحاكاة كيتحفظ هنا، ومعاه الأسئلة اللي احتاجت تلميح أطلس بعلامة «بتلميح». حاول تذكّر الجواب قبل ما تكشفه، وعلّم «أتقنتها» ملي تثبت.</p>
        </div>
      </div>
      {!data.personal && (
        <p className="mt-4 rounded-3xl bg-[var(--surface2)] p-4 font-bold">راك كتتصفّح كزائر: التدريب والتصحيح خدامين، لكن التقدّم ودفتر الأخطاء كيتسجّلو غير ملي تكون مسجّل الدخول بحسابك.</p>
      )}
      <div className="mt-4 flex gap-2" role="group" aria-label="تصفية الأخطاء">
        {([["open", "ما زال كنغلط فيها"], ["mastered", "أتقنتها"], ["all", "الكل"]] as const).map(([f, label]) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 font-bold ${filter === f ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
            {label}
          </button>
        ))}
      </div>
      {rows.length === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <Award className="mx-auto text-[var(--gold)]" size={40} />
          <p className="mt-2 font-black">{filter === "mastered" ? "ما زال ما علّمتي حتى خطأ كمتقَن." : "ما كاين حتى خطأ هنا. إما راك ممتاز، إما ما بديتيش التدريب بعد!"}</p>
        </div>
      )}
      <div className="mt-4 space-y-3">
        {rows.map((e) => {
          const open = revealed.has(e.id);
          return (
            <article key={e.id} className={`rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 ${e.mastered ? "opacity-70" : ""}`}>
              <p className="flex flex-wrap items-center gap-2 text-sm font-black text-[var(--terra)]">
                {e.exerciseTitle}
                {e.question.includes("بتلميح") && (
                  <span className="rounded-full bg-[var(--gold)] px-2 py-0.5 text-xs font-black text-[#1e2a22]">بتلميح أطلس</span>
                )}
              </p>
              <p dir="ltr" lang="de" className="mt-1 text-start font-bold leading-relaxed">{e.question}</p>
              <p className="mt-1 text-sm">جوابك: <b dir="ltr" lang="de" className="text-[var(--bad)]">{e.yourAnswer}</b></p>
              {open ? (
                <div className="mt-2 rounded-2xl bg-[var(--surface2)] p-3 leading-relaxed">
                  <p>الصحيح: <b dir="ltr" lang="de" className="text-[var(--good)]">{e.correctAnswer}</b></p>
                  <p className="mt-1">{e.explainAr}</p>
                </div>
              ) : (
                <button onClick={() => setRevealed((prev) => new Set(prev).add(e.id))}
                  className="mt-2 flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--on-accent)]">
                  <Eye size={16} /> اكشف الجواب الصحيح
                </button>
              )}
              <div className="mt-3 flex gap-2">
                <button onClick={() => toggle.mutate({ id: e.id, mastered: !e.mastered })}
                  className="flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-1.5 text-sm font-bold">
                  <Check size={16} /> {e.mastered ? "رجّعها للمراجعة" : "أتقنتها"}
                </button>
                <button onClick={() => remove.mutate({ id: e.id })} aria-label="حذف هذا الخطأ من الدفتر"
                  className="flex items-center gap-1 rounded-full border border-[var(--border)] px-4 py-1.5 text-sm font-bold text-[var(--bad)]">
                  <Trash2 size={16} /> حذف
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PdfsView({ data, onSaved }: { data: State; onSaved: () => void }) {
  const [title, setTitle] = useState("");
  const [pdfLevel, setPdfLevel] = useState<"B1" | "B2" | "عام">("B1");
  const [section, setSection] = useState("امتحان كامل");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const upload = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error("اختر ملف PDF أولًا");
      const { dataBase64, mimeType } = await fileToBase64(file);
      return api.uploadPdf({ title: title.trim() || file.name.replace(/\.pdf$/i, ""), level: pdfLevel, section, dataBase64, mimeType });
    },
    onSuccess: () => { onSaved(); setFile(null); setTitle(""); setError(""); if (fileRef.current) fileRef.current.value = ""; },
    onError: (e) => setError(e instanceof Error ? e.message : "تعذّر رفع الملف"),
  });
  const remove = useMutation({ mutationFn: api.deletePdf, onSuccess: onSaved, onError: () => {} });
  const open = data.pdfs.find((p) => p.id === openId);

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood="welcome" size={84} />
        <div>
          <h1 className="text-2xl font-black">مكتبة ملفات PDF</h1>
          <p className="text-[var(--dim)]">عندك امتحانات telc بصيغة PDF؟ ارفعها هنا واقرأها داخل المنصة، مصنّفة حسب المستوى والقسم ومحفوظة في حسابك.</p>
        </div>
      </div>

      {!data.isOwner && (
        <p className="mt-5 rounded-3xl bg-[var(--surface2)] p-4 font-bold">سجّل الدخول باش ترفع ملفات PDF ديالك وتبقى محفوظة في حسابك وحدك، ما كيشوفها حتى طالب آخر.</p>
      )}
      {data.isOwner && (
      <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="flex items-center gap-2 font-black"><Upload size={20} className="text-[var(--terra)]" /> رفع ملف جديد</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="pdf-title" className="font-bold">عنوان الملف</label>
            <input id="pdf-title" maxLength={160} required value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: Übungstest 1 — B1"
              className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface2)] px-4 py-2.5 font-bold outline-none focus:border-[var(--accent)]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="pdf-level" className="font-bold">المستوى</label>
              <select id="pdf-level" value={pdfLevel} onChange={(e) => setPdfLevel(e.target.value as "B1" | "B2" | "عام")}
                className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface2)] px-3 py-2.5 font-bold">
                <option value="B1">B1</option><option value="B2">B2</option><option value="عام">عام</option>
              </select>
            </div>
            <div>
              <label htmlFor="pdf-section" className="font-bold">القسم</label>
              <select id="pdf-section" value={section} onChange={(e) => setSection(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface2)] px-3 py-2.5 font-bold">
                {["امتحان كامل", "Lesen", "Sprachbausteine", "Hören", "Schreiben", "Sprechen", "حلول / Lösung"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <label htmlFor="pdf-file" className="mt-3 block font-bold">ملف PDF (حتى حوالي 20MB)</label>
        <input ref={fileRef} id="pdf-file" type="file" accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="mt-1 w-full rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface2)] px-4 py-3 font-bold" />
        {error && <p role="alert" className="mt-2 font-bold text-[var(--bad)]">{error}</p>}
        <button disabled={!file || upload.isPending} onClick={() => upload.mutate()}
          className="mt-3 w-full rounded-full bg-[var(--terra-btn)] py-3.5 font-black text-white disabled:opacity-40">
          {upload.isPending ? "كيترفع الملف…" : "ارفع إلى مكتبتي"}
        </button>
      </section>
      )}

      {data.pdfs.length === 0 && (
        <p className="mt-6 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center font-bold">
          مكتبتك خاوية دابا. ارفع أول PDF وغادي يبقى محفوظًا هنا لترجع ليه في أي وقت.
        </p>
      )}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {data.pdfs.map((p) => (
          <article key={p.id} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--terra-btn)] text-white"><FileText size={22} /></span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-black">{p.title}</h3>
                <p className="text-sm font-bold text-[var(--dim)]">
                  {p.level} · {p.section} · {(p.sizeBytes / 1024 / 1024).toFixed(1)} MB
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setOpenId(openId === p.id ? null : p.id)}
                className="flex-1 rounded-full bg-[var(--accent)] py-2 font-bold text-[var(--on-accent)]">
                {openId === p.id ? "سكّر" : "افتح واقرأ"}
              </button>
              {data.isOwner && (
                <button onClick={() => remove.mutate({ id: p.id })} aria-label={`حذف ${p.title}`}
                  className="rounded-full border border-[var(--border)] px-4 py-2 font-bold text-[var(--bad)]">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      {open && (
        <section className="mt-5 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
          <h3 className="p-4 font-black">{open.title}</h3>
          <div className="h-[70vh]">
            <iframe src={open.url} title={`عارض PDF: ${open.title}`} className="h-full w-full border-0" />
          </div>
        </section>
      )}
    </div>
  );
}

function ProgressView({ data, level, go }: { data: State; level: Level; go: (v: View) => void }) {
  const writtenParts: { section: Section; max: number }[] = [
    { section: "Lesen", max: 75 }, { section: "Sprachbausteine", max: 30 },
    { section: "Hören", max: 75 }, { section: "Schreiben", max: 45 },
  ];
  const writtenEst = writtenParts.reduce((s, p) => s + (sectionEstimate(data, level, p.section, p.max) ?? 0), 0);
  const oralEst = oralEstimate(data, level) ?? 0;
  const history = data.attempts.filter((a) => a.level === level).slice(0, 20);
  const openErrors = data.errors.filter((e) => e.level === level && !e.mastered).length;

  const bar = (got: number, max: number, pass: number) => (
    <div className="relative mt-2 h-4 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr">
      <div className={`h-full rounded-full ${got >= pass ? "bg-[var(--good-btn)]" : "bg-[var(--gold)]"}`}
        style={{ width: `${Math.min(100, (got / max) * 100)}%` }} />
      <div className="absolute top-0 h-full w-0.5 bg-[var(--bad-btn)]" style={{ left: `${(pass / max) * 100}%` }} />
    </div>
  );

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={writtenEst >= 135 && oralEst >= 45 ? "celebrate" : "encourage"} size={84} />
        <div>
          <h1 className="text-2xl font-black">تقدّمي — {level}</h1>
          <p className="text-[var(--dim)]">الكتابي والشفهي منفصلان، وكل واحد خاصو 60٪. الخط الأحمر هو خط النجاح.</p>
        </div>
      </div>

      {!data.personal && (
        <p className="mt-4 rounded-3xl bg-[var(--surface2)] p-4 font-bold">راك كتتصفّح كزائر: التدريب والتصحيح خدامين، لكن التقدّم ودفتر الأخطاء كيتسجّلو غير ملي تكون مسجّل الدخول بحسابك.</p>
      )}
      {level === "B1" && (
        <button onClick={() => go("memo")} className="mt-4 flex w-full items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm">
          <Brain className="shrink-0 text-[var(--terra)]" size={26} />
          <span className="font-bold">
            حزم حفظ B1 بالمحاور: حفظت {memoStats(data).known} من 40 عنصرًا
            {memoStats(data).due > 0
              ? ` · عندك ${memoStats(data).due} مراجعة مستحقة اليوم`
              : " · لا مراجعة مستحقة اليوم"}
            <span className="block text-sm text-[var(--dim)]">اضغط لفتح الحزم ومراجعة اليوم</span>
          </span>
        </button>
      )}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="font-black">الكتابي</h2>
            <span className="font-black" dir="ltr">{Math.round(writtenEst * 10) / 10} / 225</span>
          </div>
          {bar(writtenEst, 225, 135)}
          <p className="mt-2 text-sm font-bold text-[var(--dim)]">
            {writtenEst >= 135 ? "فوق خط النجاح 135 — حافظ على المستوى بالمحاكاة." : `خاصك ${Math.ceil(135 - writtenEst)} نقطة أخرى لتصل إلى 135.`}
          </p>
          <ul className="mt-3 space-y-2">
            {writtenParts.map((p) => {
              const est = sectionEstimate(data, level, p.section, p.max);
              return (
                <li key={p.section} className="flex items-center justify-between rounded-2xl bg-[var(--surface2)] px-3 py-2 font-bold">
                  <span dir="ltr">{p.section}</span>
                  <span dir="ltr">{est === null ? "—" : `${est} / ${p.max}`}</span>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="font-black">الشفهي <span dir="ltr">Sprechen</span></h2>
            <span className="font-black" dir="ltr">{oralEst} / 75</span>
          </div>
          {bar(oralEst, 75, 45)}
          <p className="mt-2 text-sm font-bold text-[var(--dim)]">
            {oralEst >= 45 ? "فوق خط النجاح 45 — واصل التدريب بصوت عالٍ." : "درّب بطاقات Sprechen واطلب تقييم إجاباتك لترفع هذا التقدير."}
          </p>
          <button onClick={() => go("sprechen")} className="mt-3 w-full rounded-full bg-[var(--accent)] py-3 font-black text-[var(--on-accent)]">
            درّب المحادثة دابا
          </button>
          <button onClick={() => go("errors")} className="mt-2 w-full rounded-full border border-[var(--border)] py-3 font-bold">
            أخطاء تنتظر المراجعة: {openErrors}
          </button>
        </section>
      </div>

      <h2 className="mt-8 flex items-center gap-2 text-xl font-black"><Target className="text-[var(--terra)]" /> آخر النتائج</h2>
      {history.length === 0
        ? <p className="mt-3 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-center font-bold">ما كاينة حتى نتيجة بعد. ابدأ أول تمرين وغادي تظهر هنا.</p>
        : (
          <ul className="mt-3 space-y-2">
            {history.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center gap-2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <span className={`rounded-full px-3 py-1 text-xs font-black ${a.mode === "mock" ? "bg-[var(--terra-btn)] text-white" : "bg-[var(--surface2)]"}`}>
                  {a.mode === "mock" ? "محاكاة" : "تدريب"}
                </span>
                <span className="flex-1 font-bold">{a.exerciseTitle}</span>
                <span className="font-black" dir="ltr">{a.correct}/{a.total} · {Math.round(a.points * 10) / 10}/{a.maxPoints} P.</span>
                <span className="text-sm text-[var(--dim)]">{new Date(a.createdAt).toLocaleDateString("ar-MA")}</span>
              </li>
            ))}
          </ul>
        )}
      {data.writings.length > 0 && (
        <>
          <h2 className="mt-8 text-xl font-black">إيميلات مصحّحة</h2>
          <ul className="mt-3 space-y-2">
            {data.writings.filter((w) => w.level === level).map((w) => (
              <li key={w.id} className="flex items-center gap-2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <PenLine size={18} className="text-[var(--terra)]" />
                <span className="flex-1 font-bold">{w.taskTitle} — {w.wordCount} كلمة</span>
                <span className="font-black" dir="ltr">{w.score} / 45</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
