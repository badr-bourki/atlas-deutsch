import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Mic, Square, Send, Volume2, VolumeX, Lightbulb, Flag, RotateCcw,
  Shuffle, MessagesSquare, Timer, Sparkles, ChevronLeft, Keyboard, Ear,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { MEMO_PACKS_B1, SPEAKING_CARDS, type Level, type SpeakingCard } from "./content";
import { Lion, type LionMood } from "./Lion";

type State = ApiResponse<typeof api, "getState">;
type Turn = ApiResponse<typeof api, "partnerTurn">;
type EvalFeedback = ApiResponse<typeof api, "evaluateConversation">["feedback"];
interface Msg {
  role: "partner" | "student";
  text: string;
  teil?: number;
  glossAr?: string;
  corrections?: Turn["corrections"];
  redemittel?: Turn["redemittel"];
  encouragementAr?: string;
  fallback?: boolean;
}

// ---- التعرف الصوتي في المتصفح (إن توفر) ----
interface RecogResult { isFinal: boolean; 0: { transcript: string } }
interface RecogEvent { resultIndex: number; results: ArrayLike<RecogResult> }
interface RecogError { error: string }
interface Recognition {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  onresult: ((e: RecogEvent) => void) | null;
  onerror: ((e: RecogError) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void; abort: () => void;
}
function recognitionCtor(): (new () => Recognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const OPENINGS: Record<string, string> = {
  "b1-memo-wohnen": "Hallo! Ich bin Yasmin. Heute sprechen wir über das Wohnen. Wohnst du in einer Wohnung oder in einem Haus? Und gefällt dir deine Wohnung?",
  "b1-memo-arbeit": "Hallo! Ich bin Yasmin. Lass uns über die Arbeit sprechen. Was machst du beruflich, und gefällt dir deine Arbeit?",
  "b1-memo-bildung": "Hallo! Ich bin Yasmin. Heute geht es um Bildung und Kurse. Warum lernst du Deutsch, und wie lernst du am liebsten?",
  "b1-memo-gesundheit": "Hallo! Ich bin Yasmin. Lass uns über die Gesundheit sprechen. Was machst du, um gesund und fit zu bleiben?",
  "b1-memo-reise": "Hallo! Ich bin Yasmin. Heute sprechen wir über Reisen. Wohin bist du zuletzt gereist, und wie war die Reise?",
  "b1-memo-familie": "Hallo! Ich bin Yasmin. Lass uns über Familie und Freunde sprechen. Erzähl mir ein bisschen von deiner Familie: Mit wem wohnst du zusammen?",
  "b1-memo-umwelt": "Hallo! Ich bin Yasmin. Heute geht es um die Umwelt. Was machst du im Alltag für die Umwelt?",
  "b1-memo-medien": "Hallo! Ich bin Yasmin. Lass uns über Medien und Technik sprechen. Wie viel Zeit verbringst du jeden Tag am Handy?",
  "b1-memo-geld": "Hallo! Ich bin Yasmin. Heute sprechen wir über Geld und Einkaufen. Kaufst du lieber im Geschäft oder online ein? Warum?",
  "b1-memo-hobby": "Hallo! Ich bin Yasmin. Lass uns über Hobbys sprechen. Was machst du gern in deiner Freizeit?",
};

const FALLBACK_QUESTIONS = [
  "Interessant! Kannst du mir ein Beispiel geben?",
  "Und warum ist das für dich wichtig?",
  "Wie war das früher bei dir? Und wie ist es heute?",
  "Was denkst du: Ist das für alle Menschen so, oder nur für dich?",
  "Erzähl mir noch ein bisschen mehr davon. Was ist dann passiert?",
];

const STARTERS: Record<string, { de: string; ar: string }[]> = {
  free: [
    { de: "Ich finde, dass …", ar: "أرى أن…" },
    { de: "Zum Beispiel …", ar: "على سبيل المثال…" },
    { de: "Früher habe ich …, aber heute …", ar: "في الماضي كنت…، لكن اليوم…" },
  ],
  "exam-1-b1": [
    { de: "Ich heiße … und komme aus …", ar: "اسمي… وأنا من…" },
    { de: "Ich wohne seit … in …", ar: "أسكن منذ… في…" },
    { de: "Und du? Woher kommst du?", ar: "وأنت؟ من أين أنت؟" },
  ],
  "exam-2-b1": [
    { de: "Auf meiner Karte steht, dass …", ar: "في بطاقتي مكتوب أن…" },
    { de: "Ich bin der Meinung, dass …, weil …", ar: "رأيي أن… لأن…" },
    { de: "Aus eigener Erfahrung kann ich sagen, …", ar: "من تجربتي أستطيع القول…" },
  ],
  "exam-3": [
    { de: "Ich schlage vor, dass wir …", ar: "أقترح أن…" },
    { de: "Das ist eine gute Idee, aber …", ar: "فكرة جيدة، لكن…" },
    { de: "Wer kümmert sich um …?", ar: "من سيتكفل بـ…؟" },
  ],
  "exam-1-b2": [
    { de: "Ich möchte über … sprechen, weil …", ar: "أريد الحديث عن… لأن…" },
    { de: "Am Anfang war es schwierig, aber dann …", ar: "في البداية كان صعبًا، لكن بعد ذلك…" },
    { de: "Daraus habe ich gelernt, dass …", ar: "تعلّمت من ذلك أن…" },
  ],
  "exam-2-b2": [
    { de: "Meiner Ansicht nach spricht vieles dafür, dass …", ar: "في رأيي هناك ما يؤيد أن…" },
    { de: "Da muss ich dir widersprechen, denn …", ar: "يجب أن أخالفك هنا، لأن…" },
    { de: "Ein weiteres Argument ist …", ar: "حجة أخرى هي…" },
  ],
};

function pickCards(level: Level): SpeakingCard[] {
  return [1, 2, 3].map((teil) => {
    const pool = SPEAKING_CARDS.filter((c) => c.level === level && c.teil === teil);
    return pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
  }).filter((c): c is SpeakingCard => !!c);
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function PartnerView({ level, data, setMood, onSaved, goSprechen }: {
  level: Level; data: State; setMood: (m: LionMood) => void; onSaved: () => void; goSprechen: () => void;
}) {
  const [mode, setMode] = useState<"free" | "exam">("free");
  const [themeId, setThemeId] = useState(MEMO_PACKS_B1[1]?.id ?? MEMO_PACKS_B1[0]?.id ?? "");
  const theme = MEMO_PACKS_B1.find((p) => p.id === themeId) ?? MEMO_PACKS_B1[0];
  const [cards, setCards] = useState<SpeakingCard[]>(() => pickCards(level));
  const [phase, setPhase] = useState<"setup" | "chat" | "done">("setup");
  const [teil, setTeil] = useState(1);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [correctionOn, setCorrectionOn] = useState(true);
  const [autoVoice, setAutoVoice] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [micNote, setMicNote] = useState("");
  const [error, setError] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [teilLeft, setTeilLeft] = useState(0);
  const [evalFb, setEvalFb] = useState<EvalFeedback | null>(null);
  const [evalSaved, setEvalSaved] = useState(false);
  const recogRef = useRef<Recognition | null>(null);
  const draftBaseRef = useRef("");
  const errorCountsRef = useRef<Map<string, number>>(new Map());
  const fallbackIdxRef = useRef(0);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLElement | null>(null);

  const micSupported = useMemo(() => recognitionCtor() !== null, []);
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const card = cards[teil - 1];
  const studentTurns = messages.filter((m) => m.role === "student").length;
  const sessionId = mode === "exam"
    ? `partner-${level.toLowerCase()}-exam`
    : `partner-${level.toLowerCase()}-free-${(theme?.id ?? "thema").replace("b1-memo-", "")}`;
  const contextAr = mode === "exam"
    ? `محاكاة امتحان ${level} الشفهي`
    : `محادثة حرة — ${theme?.themeAr ?? ""}`;
  const contextDe = mode === "exam"
    ? (card ? `Teil ${card.teil} (${card.titleDe}): ${card.taskDe}` : "")
    : `${theme?.themeDe ?? ""} (${level === "B2" ? "freies Gespräch auf B2-Niveau, etwas abstraktere Fragen" : "freies Gespräch"})`;

  const saveErrors = useMutation({ mutationFn: api.saveErrors, onSuccess: onSaved, onError: () => {} });

  const speak = (text: string) => {
    if (!ttsSupported || !text.trim()) return;
    window.speechSynthesis.cancel();
    let rate = 0.92;
    try { rate = Math.min(1.1, Math.max(0.7, Number(localStorage.getItem("atlas-speech-rate") ?? "0.92") || 0.92)); } catch { /* ignore */ }
    const start = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      const voices = window.speechSynthesis.getVoices();
      const de = voices.find((v) => v.lang.toLowerCase().startsWith("de-de"))
        ?? voices.find((v) => v.lang.toLowerCase().startsWith("de"));
      if (de) u.voice = de;
      u.rate = rate;
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
      window.setTimeout(() => { if (window.speechSynthesis.paused) window.speechSynthesis.resume(); }, 250);
    };
    if (window.speechSynthesis.getVoices().length > 0) start();
    else {
      let started = false;
      const once = () => { if (!started) { started = true; start(); } };
      window.speechSynthesis.addEventListener("voiceschanged", once, { once: true });
      window.setTimeout(once, 700);
    }
  };
  const stopSpeak = () => { if (ttsSupported) window.speechSynthesis.cancel(); setSpeaking(false); };

  useEffect(() => () => {
    recogRef.current?.abort();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  useEffect(() => {
    if (phase !== "chat") return;
    const t = setInterval(() => {
      setElapsed((s) => s + 1);
      setTeilLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, phase]);
  useEffect(() => {
    if (showHint) hintRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [showHint]);

  const openingFor = (t: number, cs: SpeakingCard[]): string => {
    if (mode === "free") return OPENINGS[theme?.id ?? ""] ?? "Hallo! Ich bin Yasmin. Worüber möchtest du heute sprechen?";
    const c = cs[t - 1];
    if (level === "B1") {
      if (t === 1) return "Hallo! Ich bin Yasmin, deine Partnerin. Schön, dich kennenzulernen! Wie heißt du, und woher kommst du?";
      if (t === 2) return `Jetzt sprechen wir über ein Thema: „${c?.titleDe.replace(/^Über ein Thema sprechen:\s*/, "") ?? ""}“. Auf meiner Karte steht eine Meinung dazu. Welche Meinung steht auf deiner Karte, und was denkst du selbst darüber?`;
      return `Jetzt planen wir etwas zusammen: ${c?.titleDe.replace(/^Gemeinsam etwas planen:\s*/, "") ?? ""}. Hast du eine erste Idee? Wann wollen wir anfangen?`;
    }
    if (t === 1) return `Hallo! Ich bin Yasmin, deine Partnerin. Du sprichst zuerst über deine Erfahrungen: ${c?.titleDe ?? ""}. Erzähl mir bitte: Was hast du erlebt?`;
    if (t === 2) return `Jetzt diskutieren wir: ${c?.titleDe.replace(/^Diskussion:\s*/, "") ?? ""}. Was ist deine Meinung dazu?`;
    return `Zum Schluss planen wir etwas zusammen: ${c?.titleDe.replace(/^Gemeinsam etwas planen:\s*/, "") ?? ""}. Womit sollen wir anfangen?`;
  };

  const start = () => {
    stopSpeak();
    setMessages([{ role: "partner", text: openingFor(1, cards), teil: mode === "exam" ? 1 : undefined }]);
    setTeil(1);
    setElapsed(0);
    setTeilLeft(mode === "exam" ? (cards[0]?.speakMinutes ?? 5) * 60 : 0);
    setDraft(""); setError(""); setMicNote(""); setShowHint(false);
    setEvalFb(null);
    errorCountsRef.current = new Map();
    setPhase("chat");
    setMood("welcome");
    if (autoVoice) speak(openingFor(1, cards));
  };

  const nextTeil = () => {
    if (teil >= 3) return;
    const t = teil + 1;
    setTeil(t);
    setTeilLeft((cards[t - 1]?.speakMinutes ?? 5) * 60);
    const line = openingFor(t, cards);
    setMessages((m) => [...m, { role: "partner", text: line, teil: t }]);
    setShowHint(false);
    if (autoVoice) speak(line);
  };

  const turn = useMutation({
    mutationFn: api.partnerTurn,
    onSuccess: (r, vars) => {
      setMessages((m) => [...m, {
        role: "partner", text: r.replyDe, teil: mode === "exam" ? teil : undefined,
        glossAr: r.replyGlossAr, corrections: r.corrections,
        redemittel: r.redemittel, encouragementAr: r.encouragementAr,
      }]);
      setMood(r.corrections.length ? "encourage" : "welcome");
      if (autoVoice) speak(r.replyDe);
      // الأخطاء المتكررة فقط تدخل دفتر الأخطاء
      for (const c of r.corrections) {
        const k = c.corrected.toLowerCase();
        const n = (errorCountsRef.current.get(k) ?? 0) + 1;
        errorCountsRef.current.set(k, n);
        if (n === 2 && data.personal) {
          saveErrors.mutate({
            level, section: "Sprechen", exerciseTitle: `شريك المحادثة — ${contextAr}`,
            items: [{
              question: `شريك المحادثة: ${c.original}`.slice(0, 600),
              yourAnswer: c.original.slice(0, 600),
              correctAnswer: c.corrected.slice(0, 600),
              explainAr: c.explainAr.slice(0, 600),
            }],
          });
        }
      }
      void vars;
    },
    onError: (e) => {
      setError(e instanceof Error ? `${e.message} كلامك محفوظ في المحادثة — عاود الإرسال، أو كمّل بسؤال متابعة جاهز ماشي ذكي.` : "الشريك الذكي ما قدرش يرد دابا. كلامك محفوظ في المحادثة.");
      setMood("encourage");
    },
  });

  const send = () => {
    const text = draft.trim();
    if (!text || turn.isPending) return;
    stopListening();
    stopSpeak();
    setError("");
    setMicNote("");
    const history = messages.slice(-16).map((m) => ({ role: m.role, text: m.text }));
    setMessages((m) => [...m, { role: "student", text, teil: mode === "exam" ? teil : undefined }]);
    setDraft("");
    setShowHint(false);
    setMood("thinking");
    turn.mutate({
      level, mode, contextDe, teil: mode === "exam" ? teil : 0,
      correctionMode: mode === "free" && correctionOn, history, studentText: text,
    });
  };

  const fallbackQuestion = () => {
    const q = FALLBACK_QUESTIONS[fallbackIdxRef.current % FALLBACK_QUESTIONS.length] ?? FALLBACK_QUESTIONS[0] ?? "";
    fallbackIdxRef.current += 1;
    setMessages((m) => [...m, { role: "partner", text: q, teil: mode === "exam" ? teil : undefined, fallback: true }]);
    setError("");
    if (autoVoice) speak(q);
  };

  const evaluate = useMutation({
    mutationFn: api.evaluateConversation,
    onSuccess: (r) => {
      setEvalFb(r.feedback);
      setEvalSaved(r.saved);
      setPhase("done");
      setMood(r.feedback.score75 >= 45 ? "celebrate" : "encourage");
      stopSpeak();
      onSaved();
    },
    onError: (e) => setError(e instanceof Error ? `${e.message} محادثتك ما تزال هنا.` : "تعذّر تقييم الجلسة الآن. محادثتك ما تزال هنا."),
  });

  const finish = () => {
    if (studentTurns < 3 || evaluate.isPending) return;
    stopListening();
    setError("");
    setMood("thinking");
    evaluate.mutate({
      level, mode, contextAr, sessionId,
      transcript: messages.slice(-40).map((m) => ({ role: m.role, text: m.text })),
    });
  };

  // ---- الميكروفون ----
  const startListening = () => {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      setMicNote("متصفحك ما كيدعمش التعرف الصوتي. ما شي مشكل: اكتب جوابك بالألمانية في الخانة تحت، والمحادثة تكمل بنفس الطريقة.");
      return;
    }
    stopSpeak();
    const rec = new Ctor();
    rec.lang = "de-DE";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    draftBaseRef.current = draft.trim() ? `${draft.trim()} ` : "";
    rec.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r) text += r[0].transcript;
      }
      setDraft(draftBaseRef.current + text);
    };
    rec.onerror = (e) => {
      setListening(false);
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setMicNote("الميكروفون مرفوض أو محظور. اسمح به من إعدادات المتصفح إذا بغيتي تتكلم، أو اكتب جوابك — الكتابة دائمًا خدامة.");
      } else if (e.error === "no-speech") {
        setMicNote("ما سمعت حتى كلمة. قرّب من الميكروفون وعاود، أو اكتب جوابك.");
      } else if (e.error === "audio-capture") {
        setMicNote("ما لقينا ميكروفون خدام في جهازك. اكتب جوابك بالألمانية وكمل المحادثة.");
      } else if (e.error !== "aborted") {
        setMicNote("وقع مشكل في التعرف الصوتي. اكتب جوابك أو عاود المحاولة.");
      }
    };
    rec.onend = () => setListening(false);
    recogRef.current = rec;
    setMicNote("");
    try {
      rec.start();
      setListening(true);
      setMood("focus");
    } catch {
      setMicNote("ما قدرناش نبداو الميكروفون. اكتب جوابك أو عاود المحاولة.");
    }
  };
  const stopListening = () => {
    recogRef.current?.stop();
    setListening(false);
  };

  const hints = useMemo(() => {
    const key = mode === "free" ? "free" : teil === 3 ? "exam-3" : `exam-${teil}-${level.toLowerCase()}`;
    const starters = STARTERS[key] ?? STARTERS.free ?? [];
    const phrases = mode === "exam"
      ? (card?.redemittel.slice(0, 2) ?? [])
      : (theme?.redemittelSprechen.slice(0, 2) ?? []);
    return { starters, phrases };
  }, [mode, teil, level, card, theme]);

  const insertStarter = (de: string) => {
    setDraft((d) => (d.trim() ? `${d.trim()} ${de.replace(/…/g, "")}` : de.replace(/…/g, "")));
    setShowHint(false);
  };

  // محاكاة الامتحان بلا أي مساعدة أثناء الأداء: لا تلميحات ولا تصحيح ولا معنى ولا Redemittel.
  // المساعدات تظهر فقط في المحادثة الحرة، أو بعد إنهاء جلسة المحاكاة في مرحلة التقييم والمراجعة.
  const aidsVisible = mode === "free" || phase === "done";
  const mood: LionMood = listening ? "focus" : turn.isPending || evaluate.isPending ? "thinking" : speaking ? "welcome" : phase === "done" && evalFb ? (evalFb.score75 >= 45 ? "celebrate" : "encourage") : "welcome";
  const statusLine = phase === "done"
    ? "سالات الجلسة — شوف تقييم أطلس تحت، وخطوتك التالية."
    : listening
    ? "أطلس كيسمعك… تكلم بالألمانية، ومن بعد راجع النص قبل ما ترسل."
    : turn.isPending
      ? "ياسمين كتفكر في الرد…"
      : speaking
        ? "ياسمين كتتكلم بصوت مولّد — اسمعها، وإذا بغيتي وقّف الصوت."
        : "دورك: اضغط الميكروفون وتكلم، أو اكتب جوابك بالألمانية.";

  return (
    <div className="pop-in pt-4">
      <div className="flex items-center gap-3">
        <Lion mood={mood} size={84} />
        <div className="min-w-0">
          <h1 className="text-2xl font-black">شريك محادثة <span dir="ltr">Sprechen</span> ذكي · {level}</h1>
          <p className="font-bold leading-relaxed text-[var(--dim)]">
            ياسمين، شريكتك في الامتحان، كتتكلم معاك بالألمانية بمستوى {level} وكتسولك أسئلة متابعة بحال الشريك الحقيقي.
          </p>
        </div>
      </div>

      {phase === "setup" && (
        <>
          <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="اختيار وضع المحادثة">
            <button onClick={() => setMode("free")} aria-pressed={mode === "free"}
              className={`rounded-3xl p-4 text-start ${mode === "free" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              <MessagesSquare size={22} />
              <span className="mt-1 block font-black">محادثة حرة</span>
              <span className="block text-sm opacity-85">موضوع من محاور telc العشرة، مع تصحيح لطيف بالدارجة بعد كل دور.</span>
            </button>
            <button onClick={() => setMode("exam")} aria-pressed={mode === "exam"}
              className={`rounded-3xl p-4 text-start ${mode === "exam" ? "bg-[var(--terra-btn)] text-white" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
              <Timer size={22} />
              <span className="mt-1 block font-black">محاكاة امتحان {level}</span>
              <span className="block text-sm opacity-90">
                {level === "B1"
                  ? "تعارف Teil 1، محادثة موضوع ببطاقتي رأي A/B في Teil 2، تخطيط مشترك Teil 3."
                  : "Über Erfahrungen sprechen، ثم Diskussion، ثم Planung."}
                {" "}بلا أي مساعدة أثناء الأداء: لا تلميحات ولا ترجمة ولا عبارات جاهزة — غير البطاقة والمؤقّت وكلام ياسمين.
              </span>
            </button>
          </div>

          {mode === "free" ? (
            <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <h2 className="font-black">اختر محور المحادثة</h2>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="محاور telc العشرة">
                {MEMO_PACKS_B1.map((p) => (
                  <button key={p.id} onClick={() => setThemeId(p.id)} aria-pressed={themeId === p.id}
                    className={`rounded-full px-4 py-2 font-black ${themeId === p.id ? "bg-[var(--gold)] text-[#1e2a22]" : "border border-[var(--border)] bg-[var(--surface2)]"}`}>
                    {p.themeAr} <span dir="ltr" className="text-xs font-bold opacity-75">{p.themeDe}</span>
                  </button>
                ))}
              </div>
              <label className="mt-4 flex items-center gap-3 font-bold">
                <input type="checkbox" checked={correctionOn} onChange={(e) => setCorrectionOn(e.target.checked)}
                  className="h-6 w-6 accent-[#14532d]" />
                تصحيح لطيف بالدارجة بعد كل دور (أهم خطأ أو خطأين + عبارة Redemittel)
              </label>
            </section>
          ) : (
            <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-black">بطاقات محاكاتك — من بنك Sprechen {level}</h2>
                <button onClick={() => setCards(pickCards(level))}
                  className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-3 py-1.5 text-sm font-black">
                  <Shuffle size={15} /> بطاقات أخرى
                </button>
              </div>
              <ol className="mt-3 space-y-2">
                {cards.map((c) => (
                  <li key={c.id} className="rounded-2xl bg-[var(--surface2)] p-3">
                    <b dir="ltr">Teil {c.teil} · {c.points} Punkte · ~{c.speakMinutes} Min.</b>
                    <span className="block font-bold">{c.titleAr}</span>
                    <span dir="ltr" lang="de" className="block text-sm leading-relaxed text-[var(--dim)]">{c.taskDe}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 font-bold leading-relaxed text-[var(--dim)]">
                في الامتحان الحقيقي عندك 20 دقيقة تحضير قبل الشفهي. هنا كل Teil عندو مؤقّتو، وياسمين كتلعب دور الشريك الثاني:
                كتسول، كترد على حججك، وكتقترح في التخطيط. أثناء الأداء ما كاين لا زر «ساعدني» لا ترجمة لردودها لا عبارات مساعدة، بحال الامتحان الحقيقي؛ التصحيح والتلميحات كيبانو غير بعد ما تسالي، في التقييم ومراجعة الأخطاء.
              </p>
            </section>
          )}

          <section className="mt-4 rounded-3xl bg-[var(--surface2)] p-4 font-bold leading-relaxed">
            <p className="flex items-start gap-2">
              <Ear className="mt-1 shrink-0 text-[var(--terra)]" size={19} />
              <span>
                {micSupported
                  ? "الميكروفون: صوتك كيتحوّل إلى نص بخدمة التعرف الصوتي في متصفحك (de-DE) — المنصة ما كتحفظ حتى تسجيل صوتي، غير النص اللي كتراجعو وكترسلو. رد ياسمين صوت ألماني مولّد، ماشي صوت بشري."
                  : "متصفحك ما كيدعمش التعرف الصوتي، فغادي تكتب جوابك بالألمانية — المحادثة والتصحيح والتقييم خدامين بنفس الطريقة. رد ياسمين صوت ألماني مولّد، ماشي صوت بشري."}
              </span>
            </p>
            <label className="mt-3 flex items-center gap-3">
              <input type="checkbox" checked={autoVoice} onChange={(e) => setAutoVoice(e.target.checked)}
                className="h-6 w-6 accent-[#14532d]" />
              اقرأ رد ياسمين بصوت ألماني مولّد تلقائيًا
            </label>
            {!data.personal && (
              <p className="mt-2 text-[var(--terra)]">أنت زائر: تقدر تتدرب وتتقيّم، لكن جلستك وأخطاءك ما غاديش يتحفظو في تقدمك. سجّل الدخول باش يتحسبو.</p>
            )}
          </section>

          <button onClick={start}
            className="mt-4 w-full rounded-full bg-[var(--terra-btn)] py-4 text-lg font-black text-white shadow">
            {mode === "exam" ? `ابدأ محاكاة الشفهي ${level} مع ياسمين` : `ابدأ المحادثة — ${theme?.themeAr ?? ""}`}
          </button>
          <button onClick={goSprechen} className="mt-2 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-3 font-black">
            أو تدرّب على بطاقات Sprechen وحدك
          </button>
        </>
      )}

      {(phase === "chat" || phase === "done") && (
        <>
          <div className="sticky top-[64px] z-20 mt-4 rounded-3xl bg-[var(--panel)] px-4 py-3 text-[var(--panel-text)] shadow-lg md:top-[104px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-black">
              <span>{mode === "exam" ? `محاكاة ${level} · Teil ${teil}/3` : `محادثة حرة · ${theme?.themeAr ?? ""}`}</span>
              <span dir="ltr" className="flex items-center gap-1 text-sm opacity-90"><Timer size={15} /> {fmt(elapsed)}</span>
              {mode === "exam" && phase === "chat" && (
                <span dir="ltr" className={`text-sm ${teilLeft === 0 ? "text-[var(--gold)]" : "opacity-90"}`}>
                  Teil {teil}: {teilLeft > 0 ? fmt(teilLeft) : "الوقت سالا — كمّل جملتك وانتقل"}
                </span>
              )}
              <span className="text-sm opacity-90">أدوارك: {studentTurns}</span>
              <span className="ms-auto flex gap-1">
                <button onClick={() => setAutoVoice((v) => !v)} aria-label={autoVoice ? "إيقاف قراءة الردود تلقائيًا" : "تشغيل قراءة الردود تلقائيًا"}
                  className="rounded-full bg-white/10 p-2">
                  {autoVoice ? <Volume2 size={17} /> : <VolumeX size={17} />}
                </button>
                {speaking && (
                  <button onClick={stopSpeak} aria-label="إيقاف الصوت" className="rounded-full bg-white/10 p-2"><Square size={17} /></button>
                )}
              </span>
            </div>
            <p className="mt-1 text-sm font-bold text-[var(--gold)]" role="status">{statusLine}</p>
            {mode === "exam" && card && phase === "chat" && (
              <details className="mt-2 rounded-2xl bg-white/10 p-3">
                <summary className="cursor-pointer font-black">بطاقة Teil {card.teil} — افتح المهمة</summary>
                <p dir="ltr" lang="de" className="mt-2 font-black">{card.titleDe}</p>
                <p dir="ltr" lang="de" className="mt-1 leading-relaxed">{card.taskDe}</p>
                {card.helpPoints && card.helpPoints.length > 0 && (
                  <ul dir="ltr" lang="de" className="mt-2 list-disc space-y-1 ps-5 text-start text-sm">
                    {card.helpPoints.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
              </details>
            )}
          </div>

          <div className="mt-4 space-y-3" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "student" ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[88%] rounded-3xl p-4 shadow-sm sm:max-w-[75%] ${
                  m.role === "student"
                    ? "rounded-ss-md bg-[var(--accent)] text-[var(--on-accent)]"
                    : "rounded-se-md border border-[var(--border)] bg-[var(--surface)]"
                }`}>
                  <p className="text-xs font-black opacity-75">
                    {m.role === "student" ? "أنت" : m.fallback ? "ياسمين (سؤال جاهز، ماشي رد ذكي)" : "ياسمين — شريكتك"}
                    {m.teil ? ` · Teil ${m.teil}` : ""}
                  </p>
                  <p dir="ltr" lang="de" className="mt-1 text-start text-[17px] leading-8">{m.text}</p>
                  {m.role === "partner" && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button onClick={() => speak(m.text)} aria-label="استمع إلى رد ياسمين مرة أخرى"
                        className="flex items-center gap-1 rounded-full bg-[var(--surface2)] px-3 py-1.5 text-sm font-black">
                        <Volume2 size={15} /> اسمع الرد
                      </button>
                      {speaking && (
                        <button onClick={stopSpeak} aria-label="إيقاف قراءة الرد"
                          className="flex items-center gap-1 rounded-full bg-[var(--surface2)] px-3 py-1.5 text-sm font-black">
                          <Square size={14} /> وقّف
                        </button>
                      )}
                    </div>
                  )}
                  {aidsVisible && m.glossAr && <p className="mt-2 text-sm font-bold leading-relaxed text-[var(--dim)]">المعنى: {m.glossAr}</p>}
                  {aidsVisible && m.encouragementAr && <p className="mt-1 text-sm font-black text-[var(--terra)]">{m.encouragementAr}</p>}
                  {aidsVisible && m.corrections && m.corrections.length > 0 && (
                    <div className="mt-3 rounded-2xl bg-[var(--surface2)] p-3">
                      <p className="font-black">تصحيح لطيف من أطلس</p>
                      {m.corrections.map((c, j) => (
                        <div key={j} className="mt-2">
                          <p dir="ltr" lang="de" className="text-start leading-relaxed">
                            <span className="line-through opacity-70">{c.original}</span>{" → "}
                            <b className="text-[var(--good)]">{c.corrected}</b>
                          </p>
                          <p className="text-sm font-bold leading-relaxed text-[var(--dim)]">{c.explainAr}</p>
                        </div>
                      ))}
                      <p className="mt-2 text-xs font-bold text-[var(--dim)]">الخطأ اللي كيتعاود مرتين كيدخل دفتر أخطائك تلقائيًا.</p>
                    </div>
                  )}
                  {aidsVisible && m.redemittel && (
                    <button onClick={() => insertStarter(m.redemittel?.de ?? "")} disabled={phase !== "chat"}
                      aria-label={`استعمل العبارة: ${m.redemittel.de}`}
                      className="mt-3 block w-full rounded-2xl border border-dashed border-[var(--gold)] p-3 text-start disabled:cursor-default">
                      <span className="text-xs font-black text-[var(--terra)]">{phase === "chat" ? "عبارة ترفع نقاطك — اضغط باش تستعملها في جوابك" : "عبارة Redemittel للمراجعة والحفظ"}</span>
                      <b dir="ltr" lang="de" className="block text-start">{m.redemittel.de}</b>
                      <span className="text-sm font-bold text-[var(--dim)]">{m.redemittel.ar}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
            {turn.isPending && (
              <p className="text-center font-black text-[var(--dim)]" role="status">ياسمين كتفكر…</p>
            )}
            <div ref={bottomRef} />
          </div>

          {error && (
            <div role="alert" className="mt-4 rounded-3xl border border-[var(--bad)] bg-[var(--surface)] p-4 font-bold leading-relaxed">
              <p>{error}</p>
              {phase === "chat" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={fallbackQuestion} className="rounded-full bg-[var(--accent)] px-4 py-2 font-black text-[var(--on-accent)]">
                    كمّل بسؤال متابعة جاهز
                  </button>
                  <button onClick={() => setError("")} className="rounded-full border border-[var(--border)] px-4 py-2 font-black">
                    غادي نعاود الإرسال
                  </button>
                </div>
              )}
            </div>
          )}

          {phase === "chat" && (
            <>
              {mode === "free" && showHint && (
                <section ref={hintRef} className="pop-in mt-4 scroll-mt-40 rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-4">
                  <h2 className="flex items-center gap-2 font-black"><Lightbulb className="text-[var(--gold)]" /> أطلس كيعاونك — بداية جملة، ماشي الجواب كامل</h2>
                  <div className="mt-3 space-y-2">
                    {[...hints.starters, ...hints.phrases].map((p, i) => (
                      <button key={i} onClick={() => insertStarter(p.de)}
                        aria-label={`ابدأ جوابك بـ: ${p.de}`}
                        className="block w-full rounded-2xl bg-[var(--surface2)] p-3 text-start">
                        <b dir="ltr" lang="de" className="block text-start">{p.de}</b>
                        <span className="text-sm font-bold text-[var(--dim)]">{p.ar} — اضغط باش تبدا بها وكمل بكلماتك</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              <div className="sticky bottom-20 z-20 mt-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl md:bottom-4">
                {micNote && <p role="alert" className="mb-2 rounded-2xl bg-[var(--surface2)] p-3 font-bold leading-relaxed">{micNote}</p>}
                <div className="flex items-end gap-2">
                  <button
                    onClick={listening ? stopListening : startListening}
                    aria-label={listening ? "إيقاف الميكروفون" : micSupported ? "تكلّم بالألمانية بالميكروفون" : "الميكروفون غير مدعوم في هذا المتصفح"}
                    aria-pressed={listening}
                    className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full text-white shadow-lg transition ${
                      listening ? "animate-pulse bg-[var(--bad-btn)]" : micSupported ? "bg-[var(--terra-btn)]" : "bg-[var(--dim-btn)]"
                    }`}>
                    {listening ? <Square size={24} /> : <Mic size={26} />}
                    <span className="text-[10px] font-black">{listening ? "وقّف" : "تكلّم"}</span>
                  </button>
                  <div className="min-w-0 flex-1">
                    <label className="sr-only" htmlFor="partner-draft">جوابك بالألمانية</label>
                    <textarea id="partner-draft" dir="ltr" lang="de" value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                      rows={3} maxLength={1200}
                      placeholder={listening ? "Ich höre dich… sprich Deutsch" : "Sprich oder schreib auf Deutsch…"}
                      className="w-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-3 text-[16px] leading-7 outline-none focus:border-[var(--accent)]" />
                    <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[var(--dim)]">
                      <Keyboard size={13} />
                      {micSupported
                        ? "راجع النص اللي سمعو الميكروفون وصحّح أي كلمة قبل الإرسال — التعرف الصوتي كيغلط أحيانًا."
                        : "التعرف الصوتي غير متوفر في متصفحك، فالكتابة هي طريقك هنا."}
                    </p>
                  </div>
                  <button onClick={send} disabled={!draft.trim() || turn.isPending}
                    aria-label="أرسل جوابك إلى ياسمين"
                    className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow disabled:opacity-40">
                    <Send size={22} className="-scale-x-100" />
                    <span className="text-[10px] font-black">أرسل</span>
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mode === "free" && (
                    <button onClick={() => setShowHint((v) => !v)} aria-expanded={showHint}
                      className="flex items-center gap-1 rounded-full bg-[var(--gold)] px-4 py-2 font-black text-[#1e2a22]">
                      <Lightbulb size={16} /> ساعدني — تعثّرت
                    </button>
                  )}
                  {mode === "exam" && teil < 3 && (
                    <button onClick={nextTeil} disabled={turn.isPending}
                      className="flex items-center gap-1 rounded-full bg-[var(--terra-btn)] px-4 py-2 font-black text-white disabled:opacity-40">
                      انتقل إلى Teil {teil + 1} <ChevronLeft size={16} />
                    </button>
                  )}
                  <button onClick={finish} disabled={studentTurns < 3 || evaluate.isPending}
                    className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface2)] px-4 py-2 font-black disabled:opacity-40">
                    <Flag size={16} />
                    {evaluate.isPending ? "أطلس كيقيّم جلستك…" : studentTurns < 3 ? `أنهِ وقيّم (خاصك ${3 - studentTurns} أدوار أخرى)` : "أنهِ الجلسة وقيّمها"}
                  </button>
                </div>
              </div>
            </>
          )}

          {phase === "done" && evalFb && (
            <section className="pop-in mt-5 rounded-[2rem] border-2 border-[var(--gold)] bg-[var(--surface)] p-5">
              <div className="flex items-center gap-3">
                <Lion mood={evalFb.score75 >= 45 ? "celebrate" : "encourage"} size={80} />
                <div>
                  <h2 className="text-xl font-black">تقييم جلستك — {contextAr}</h2>
                  <p className="font-bold text-[var(--dim)]">
                    تقدير تدريبي من أطلس، ماشي نتيجة telc رسمية. النطق ما تقيّمش لأن التقييم من النص.
                  </p>
                </div>
                <div className="ms-auto shrink-0 text-center">
                  <span dir="ltr" className="block text-3xl font-black">{Math.round(evalFb.score75 * 10) / 10}<span className="text-base text-[var(--dim)]">/75</span></span>
                  <span className={`text-sm font-black ${evalFb.score75 >= 45 ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
                    {evalFb.score75 >= 45 ? "فوق خط النجاح 45" : "تحت خط النجاح 45"}
                  </span>
                </div>
              </div>
              <p className="mt-3 font-bold leading-relaxed">{evalFb.verdictAr}</p>

              <div className="mt-4 space-y-3">
                {evalFb.criteria.map((c) => (
                  <div key={c.nameDe}>
                    <div className="flex items-baseline justify-between gap-2 font-black">
                      <span>{c.nameAr} <span dir="ltr" className="text-sm text-[var(--dim)]">{c.nameDe}</span></span>
                      <span dir="ltr">{Math.round(c.score15 * 10) / 10}/15</span>
                    </div>
                    <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[var(--surface2)]" dir="ltr">
                      <div className="h-full rounded-full bg-[var(--terra-btn)]" style={{ width: `${(c.score15 / 15) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-sm font-bold leading-relaxed text-[var(--dim)]">{c.commentAr}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-5 flex items-center gap-2 font-black"><Sparkles size={18} className="text-[var(--gold)]" /> نقاط قوتك</h3>
              <ul className="mt-2 list-disc space-y-1 ps-5 font-bold leading-relaxed">
                {evalFb.strengthsAr.map((s, i) => <li key={i}>{s}</li>)}
              </ul>

              {evalFb.corrections.length > 0 && (
                <>
                  <h3 className="mt-5 font-black">أهم ما تصحّح — {evalSaved ? "دخل دفتر أخطائك" : "راجعه هنا"}</h3>
                  <div className="mt-2 space-y-2">
                    {evalFb.corrections.map((c, i) => (
                      <div key={i} className="rounded-2xl bg-[var(--surface2)] p-3">
                        <p dir="ltr" lang="de" className="text-start leading-relaxed">
                          <span className="line-through opacity-70">{c.original}</span>{" → "}
                          <b className="text-[var(--good)]">{c.corrected}</b>
                        </p>
                        <p className="text-sm font-bold leading-relaxed text-[var(--dim)]">{c.explainAr}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {mode === "exam" && (
                <>
                  <h3 className="mt-5 flex items-center gap-2 font-black">
                    <Lightbulb size={18} className="text-[var(--gold)]" />
                    مراجعة بعد الأداء — التلميحات اللي كانت مخفية أثناء المحاكاة
                  </h3>
                  <p className="mt-1 text-sm font-bold leading-relaxed text-[var(--dim)]">
                    معاني ردود ياسمين وعبارات Redemittel بانت دابا فوق في المحادثة. وهذه بدايات جمل لكل Teil تحفظها للمرة الجاية:
                  </p>
                  <div className="mt-3 space-y-3">
                    {[1, 2, 3].map((t) => {
                      const key = t === 3 ? "exam-3" : `exam-${t}-${level.toLowerCase()}`;
                      const starters = STARTERS[key] ?? [];
                      const phrases = cards[t - 1]?.redemittel.slice(0, 2) ?? [];
                      return (
                        <div key={t} className="rounded-2xl bg-[var(--surface2)] p-3">
                          <p className="font-black" dir="ltr">Teil {t}</p>
                          <ul className="mt-2 space-y-1.5">
                            {[...starters, ...phrases].map((p, i) => (
                              <li key={i}>
                                <b dir="ltr" lang="de" className="block text-start">{p.de}</b>
                                <span className="text-sm font-bold text-[var(--dim)]">{p.ar}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              <p className="mt-5 rounded-2xl bg-[var(--panel)] p-4 font-black leading-relaxed text-[var(--panel-text)]">
                خطوتك التالية: {evalFb.nextStepAr}
              </p>
              <p className="mt-3 font-bold text-[var(--dim)]">
                {evalSaved
                  ? "تسجّلت جلستك في تقدمك الشفهي (Sprechen) ودخلت في تقدير جاهزيتك."
                  : "أنت زائر، فهذه الجلسة ما تسجّلتش في تقدمك. سجّل الدخول باش تتحسب الجلسات الجاية."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => { setPhase("setup"); setMessages([]); setEvalFb(null); if (mode === "exam") setCards(pickCards(level)); }}
                  className="flex items-center gap-2 rounded-full bg-[var(--terra-btn)] px-5 py-3 font-black text-white">
                  <RotateCcw size={17} /> جلسة جديدة
                </button>
                <button onClick={goSprechen} className="rounded-full border border-[var(--border)] bg-[var(--surface2)] px-5 py-3 font-black">
                  بطاقات Sprechen للتدريب
                </button>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
