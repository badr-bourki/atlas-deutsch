// واجهة Atlas Deutsch التسويقية: بطل بانورامي مغربي-ألماني، فيلم ترويجي متحرك،
// وأزرار مجموعة واتساب. الهوية أصلية بالكامل (أطلس الأسد)، والأرقام من بنك المنصة الحقيقي.
import { heroPanorama } from "./assets-data";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  BookOpen, Headphones, PenLine, MessagesSquare, Puzzle, Play, Pause,
  RotateCcw, ChevronLeft, ChevronRight, MessageCircle, Users, Timer,
  Sparkles, HeartHandshake, CircleHelp, Mic,
  Volume2, Route, X,
} from "lucide-react";
import { Lion } from "./Lion";
import { AtlasPeakMark, BrandLockup } from "./Brand";
import { EXERCISES, type Level } from "./content";

const bankCount = (level: Level) => EXERCISES.filter((e) => e.level === level).length;
const bankQuestions = (level: Level) => EXERCISES.filter((e) => e.level === level).reduce((s, e) => s + e.questions.length, 0);

// رابط مجموعة واتساب الرسمي للموقع؛ كل الأزرار في الموقع تستعمله من هنا.
export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/EWQ4T23c4txGeXQvBXPJSn";

export function WhatsAppButton({ dark = false, label }: {
  onOpenCommunity?: () => void; dark?: boolean; label?: string;
}) {
  const text = label ?? "مجموعة Atlas Deutsch على واتساب — تعاون واستفسارات";
  return (
    <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#147a3f] px-5 py-3 font-black text-white shadow-lg transition hover:bg-[#0f6534]">
      <MessageCircle size={20} /> {text}
    </a>
  );
}

export function FloatingWhatsApp({}: { onOpenCommunity?: () => void }) {
  return (
    <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer"
      aria-label="مجموعة Atlas Deutsch على واتساب — تعاون واستفسارات"
      className="fixed bottom-24 start-3 z-30 flex items-center gap-2 rounded-full bg-[#147a3f] py-2.5 pe-4 ps-3 font-black text-white shadow-2xl ring-2 ring-white/60 md:bottom-6 md:start-6">
      <MessageCircle size={22} /> <span className="hidden sm:inline">مجموعة واتساب</span>
    </a>
  );
}

// جمل أصلي مرسوم بـSVG، يمشي نحو أفق برلين وعلى ظهره سرج بزخرفة زليج
function Camel() {
  return (
    <svg viewBox="0 0 360 240" className="h-auto w-full drop-shadow-[0_18px_18px_rgba(60,30,5,0.35)]"
      role="img" aria-label="جمل يعبر من المغرب نحو ألمانيا وعلى ظهره أطلس الأسد">
      {/* الذيل */}
      <path d="M52 96 q-22 26 -12 58" fill="none" stroke="#8a5a33" strokeWidth="7" strokeLinecap="round" />
      <circle cx="40" cy="158" r="8" fill="#6f4525" />
      {/* الأرجل الخلفية */}
      <g className="camel-leg-b" style={{ transformOrigin: "92px 140px" }}>
        <path d="M92 138 L84 196 L92 226" fill="none" stroke="#9c6a3d" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="camel-leg-a" style={{ transformOrigin: "118px 140px" }}>
        <path d="M118 140 L128 194 L120 226" fill="none" stroke="#b07a45" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* الأرجل الأمامية */}
      <g className="camel-leg-a" style={{ transformOrigin: "238px 140px" }}>
        <path d="M238 140 L230 196 L238 226" fill="none" stroke="#9c6a3d" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="camel-leg-b" style={{ transformOrigin: "262px 140px" }}>
        <path d="M262 140 L272 194 L264 226" fill="none" stroke="#b07a45" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* الجسم والسنام */}
      <path d="M48 108 q4 -34 44 -40 q18 -26 52 -24 q30 2 44 22 q52 -4 76 16 q16 14 10 38 q-6 26 -40 30 l-140 4 q-40 -2 -46 -46 Z" fill="#c08a52" />
      <path d="M48 108 q4 -34 44 -40 q18 -26 52 -24 q30 2 44 22 q-44 10 -84 8 q-34 -2 -56 34 Z" fill="#d09a5f" />
      {/* الرقبة والرأس */}
      <path d="M252 92 q26 -44 58 -62 l14 12 q-30 26 -40 62 q-6 22 -26 20 q-16 -2 -14 -20 q2 -8 8 -12 Z" fill="#c08a52" />
      <ellipse cx="326" cy="34" rx="26" ry="17" fill="#cb9257" transform="rotate(18 326 34)" />
      <path d="M300 16 q-4 -12 6 -16 q8 6 6 16 Z" fill="#a87340" />
      <circle cx="322" cy="30" r="4.5" fill="#2b1a0d" />
      <circle cx="323.5" cy="28.5" r="1.5" fill="#fff7e8" />
      <path d="M340 46 q6 4 2 9" fill="none" stroke="#7c522c" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="344" cy="36" rx="4" ry="3" fill="#8a5a33" />
      {/* لجام ذهبي */}
      <path d="M306 22 q22 16 42 18" fill="none" stroke="#d9a441" strokeWidth="5" strokeLinecap="round" />
      <circle cx="328" cy="42" r="5" fill="#d9a441" stroke="#9a6d1f" strokeWidth="2" />
      <path d="M318 44 q-16 30 -8 58" fill="none" stroke="#14532d" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 7" />
      {/* سرج زليج: أخضر وتراكوتا وذهبي */}
      <g>
        <path d="M118 62 h96 l10 44 q-58 14 -116 0 Z" fill="#14532d" />
        <path d="M118 62 h96 l3 14 h-102 Z" fill="#c0562f" />
        <path d="M124 84 h84" stroke="#d9a441" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" />
        <g fill="none" stroke="#fdf6e3" strokeWidth="2.4">
          <path d="M166 78 l7 12 l-7 12 l-7 -12 Z" />
          <path d="M140 82 l5 9 l-5 9 l-5 -9 Z" />
          <path d="M192 82 l5 9 l-5 9 l-5 -9 Z" />
        </g>
        <path d="M110 104 q58 14 114 0 l-4 12 q-53 12 -106 0 Z" fill="#d9a441" />
      </g>
      {/* حقيبة جانبية بألوان ألمانيا */}
      <g>
        <rect x="86" y="104" width="40" height="34" rx="7" fill="#1e2a22" />
        <rect x="86" y="115" width="40" height="11" fill="#c0392b" />
        <rect x="86" y="126" width="40" height="12" rx="6" fill="#d9a441" />
      </g>
    </svg>
  );
}

const HERO_STATS = [
  { value: String(bankCount("B1")), label: `تمرينًا تفاعليًا B1 · ${bankQuestions("B1")} سؤالًا` },
  { value: String(bankCount("B2")), label: `تمرينًا تفاعليًا B2 · ${bankQuestions("B2")} سؤالًا` },
  { value: "300", label: "نقطة في الامتحان الكامل" },
  { value: "60٪ + 60٪", label: "كتابي وشفهي، كلٌّ على حدة" },
];

export function PanoramicHero({ level, started, onStart, onWatchFilm }: {
  level: Level; started: boolean;
  onStart: (l: Level) => void; onWatchFilm: () => void;
}) {
  const [par, setPar] = useState({ x: 0, y: 0 });
  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  return (
    <section
      className="peak-hero relative mt-3 overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/20 lg:mt-5 lg:rounded-[2.5rem]"
      aria-label="منظر بانورامي من جبال الأطلس والكثبان والنخيل والقصبات المغربية نحو أفق برلين"
      onPointerMove={(e) => {
        if (reduced.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPar({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onPointerLeave={() => setPar({ x: 0, y: 0 })}
    >
      <div className="absolute inset-x-0 top-0 z-20 h-1.5" aria-hidden="true"
        style={{ background: "linear-gradient(to left,#1e2a22 0 33%,#c0392b 33% 66%,#d9a441 66% 100%)" }} />
      {/* المنظر البانورامي وحده: طبقة صورة ببارالاكس هادئ وتدرّج لقراءة النص */}
      <div className="peak-hero-media absolute inset-0 overflow-hidden" aria-hidden="true">
        <img src={heroPanorama} alt=""
          className="hero-pan h-full w-full object-cover object-[68%_center] sm:object-[60%_center] lg:object-center"
          style={{ transform: `translate(${par.x * -16}px, ${par.y * -9}px) scale(1.07)` }} />
        <div className="peak-hero-overlay absolute inset-0 bg-gradient-to-l from-[#0B2D4E]/88 via-[#0B2D4E]/38 to-transparent" />
        <div className="peak-hero-fade absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B2D4E]/75 to-transparent" />
      </div>

      {/* علامتا الطريق فوق المنظر، في الحاسوب فقط حتى يبقى المشهد نظيفًا في الهاتف */}
      <span className="absolute left-6 top-10 z-10 hidden items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-xs font-black text-[#fdf6e3] backdrop-blur lg:inline-flex"
        style={{ transform: `translate(${par.x * 12}px, ${par.y * 7}px)` }}>
        <Route size={14} className="text-[var(--gold)]" /> من المغرب حتى ألمانيا
      </span>

      <div className="peak-hero-content relative z-10 flex min-h-[430px] flex-col justify-end gap-5 p-5 pb-5 text-[#fdf6e3] sm:min-h-[500px] sm:p-8 lg:min-h-[620px] lg:p-12 lg:pb-10">
        <div className="max-w-2xl">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-black/35 px-3 py-1 text-sm font-black text-[var(--gold)] backdrop-blur" dir="ltr">
            <AtlasPeakMark size={20} /> Atlas Deutsch · telc B1 · B2
          </p>
          <h1 className="font-display mt-3 text-[2rem] font-black leading-[1.12] drop-shadow-lg sm:text-5xl lg:text-6xl">
            قرب الامتحان؟
            <span className="block text-[var(--gold)]">طريقك من المغرب حتى برلين</span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] font-bold leading-relaxed text-white/95 drop-shadow sm:text-lg">
            من جبال الأطلس والكثبان حتى أفق برلين: تدرّب على أقسام telc الخمسة بنظام الامتحان نفسه،
            بشرح بالدارجة، ومساعد أطلس داخل التمرين، وياسمين شريكتك في المحادثة.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button onClick={() => onStart("B1")}
              className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow-xl transition hover:brightness-105 lg:px-8 lg:py-3.5 lg:text-lg">
              ابدأ B1
            </button>
            <button onClick={() => onStart("B2")}
              className="rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white shadow-xl transition hover:brightness-110 lg:px-8 lg:py-3.5 lg:text-lg">
              ابدأ B2
            </button>
            <button onClick={onWatchFilm}
              className="flex items-center gap-2 rounded-full border border-white/60 bg-black/30 px-5 py-3 font-black backdrop-blur transition hover:bg-black/45 lg:py-3.5">
              <Play size={18} /> فيديو توضيحي
            </button>
          </div>
          <p className="mt-3 text-sm font-bold text-white/85">
            {started
              ? `مرحبًا من جديد! مستواك ${level} كيتقدّم — كمّل من لوحة الطالب.`
              : "بلا تسجيل للبدء: افتح تمرينًا وجرّب بنفسك."}
          </p>
        </div>
        <dl className="peak-hero-stats grid grid-cols-2 gap-2 sm:grid-cols-4 lg:max-w-3xl">
          {HERO_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-black/35 px-3 py-2.5 text-center backdrop-blur lg:py-3.5">
              <dd className="font-display text-xl font-black text-[var(--gold)] lg:text-2xl" dir="ltr">{s.value}</dd>
              <dt className="mt-0.5 block text-[11px] font-bold leading-tight text-white/85 lg:text-xs">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ================= الفيلم الترويجي المتحرك 9:16 ================= */

interface FilmScene { seconds: number; caption: string }
// تعليق صوتي مولّد بالدارجة المكتوبة (صوت عربي عام، لا يوجد صوت دارجة مغربية مخصص)
// مسجل مسبقًا لكل مشهد، ومدته تحدد مدة المشهد حتى تبقى الترجمة متزامنة.
const FILM_SCENES: FilmScene[] = [
  { seconds: 6.8, caption: "قرب الامتحان ومعرفتيش منين تبدا؟ الوقت كيجري، لكن الخطة واضحة هنا." },
  { seconds: 6.1, caption: "أطلس معاك خطوة بخطوة، من جبال الأطلس حتى أفق برلين." },
  { seconds: 8.6, caption: "تدرّب على أقسام الامتحان كلها: القراءة، القواعد، الاستماع، الكتابة، والمحادثة." },
  { seconds: 7.5, caption: "تدرّب بحال الامتحان الحقيقي: أربعين سؤالًا، خمسة أجزاء، في تسعين دقيقة." },
  { seconds: 7.3, caption: "وجد الفكرة والرأي والتجربة ديالك، وياسمين تتكلم معاك حتى تثق بنفسك." },
  { seconds: 6.5, caption: "ونتدرّبو معاك في مجموعة واتساب للتعاون والاستفسارات، انضم لينا." },
  { seconds: 9.8, caption: "بنك أصلي بشرح الدارجة: مئة واثنان وثلاثون تمرينًا في المستوى الأول، وثمانية وستون في المستوى الثاني." },
  { seconds: 5.1, caption: "بدا التدريب دابا، وخلّي أطلس يرافقك حتى النجاح." },
];
const FILM_TOTAL = FILM_SCENES.reduce((s, x) => s + x.seconds, 0);

function filmSceneAt(elapsed: number): { index: number; local: number } {
  let acc = 0;
  for (let i = 0; i < FILM_SCENES.length; i++) {
    const d = FILM_SCENES[i]?.seconds ?? 0;
    if (elapsed < acc + d) return { index: i, local: elapsed - acc };
    acc += d;
  }
  return { index: FILM_SCENES.length - 1, local: FILM_SCENES[FILM_SCENES.length - 1]?.seconds ?? 0 };
}

export function PromoFilm({ onStart, onOpenCommunity, autoStart = false, hideWhatsApp = false }: {
  onStart: (l: Level) => void; onOpenCommunity: () => void; autoStart?: boolean; hideWhatsApp?: boolean;
}) {
  const [elapsed, setElapsed] = useState(0);
  // عند الفتح من زر «فيديو توضيحي» يشتغل الفيديو بصوته مباشرة، بلا أي خطوة أو خيار
  const [playing, setPlaying] = useState(autoStart);
  const [startedOnce, setStartedOnce] = useState(autoStart);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [filmAudios, setFilmAudios] = useState<string[]>([]);
  const [audioBlocked, setAudioBlocked] = useState(false);
  useEffect(() => {
    let alive = true;
    let urls: string[] = [];
    import("./film-audio").then((m) => {
      if (!alive) return;
      // الصوت مضمّن data: وترويسة CSP (media-src 'self' blob:) ترفض data:،
      // فنحوّله إلى blob: المسموح بدل إضعاف الترويسة الأمنية.
      urls = [m.film1, m.film2, m.film3, m.film4, m.film5, m.film6, m.film7, m.film8].map((uri) => {
        const [head, b64] = uri.split(",");
        const mime = /data:([^;]+)/.exec(head ?? "")?.[1] ?? "audio/mpeg";
        const bin = atob(b64 ?? "");
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: mime }));
      });
      setFilmAudios(urls);
    }).catch(() => undefined);
    return () => { alive = false; urls.forEach((u) => URL.revokeObjectURL(u)); };
  }, []);
  const { index, local } = filmSceneAt(elapsed);
  const ended = elapsed >= FILM_TOTAL - 0.01;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setElapsed((e) => {
        const next = e + 0.1;
        if (next >= FILM_TOTAL) { setPlaying(false); return FILM_TOTAL; }
        return next;
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing]);

  // الصوت لا يبدأ إلا بضغطة المستخدم على التشغيل، ويتبع المشهد الحالي
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (!playing) { a.pause(); return; }
    const src = filmAudios[index];
    if (!src) return;
    if (!a.src.endsWith(src)) { a.src = src; a.currentTime = 0; }
    void a.play().then(() => setAudioBlocked(false)).catch((e: unknown) => {
      // إن منع المتصفح التشغيل التلقائي بالصوت لا نعرض فيديو صامتًا كأنه يعمل:
      // نوقف التقدم ونعرض زر تشغيل صريحًا يبدأ الصوت بضغطة المستخدم.
      if (e instanceof DOMException && e.name === "NotAllowedError") {
        setAudioBlocked(true);
        setPlaying(false);
      }
    });
  }, [playing, index, filmAudios]);

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const toggle = () => {
    if (ended) {
      const a = audioRef.current;
      if (a) { a.pause(); a.removeAttribute("src"); a.load(); }
      setElapsed(0); setPlaying(true); setStartedOnce(true);
      return;
    }
    setPlaying((p) => !p);
    setStartedOnce(true);
  };
  const seekScene = (i: number) => {
    const start = FILM_SCENES.slice(0, i).reduce((s, x) => s + x.seconds, 0);
    const a = audioRef.current;
    if (a) { a.pause(); a.removeAttribute("src"); a.load(); }
    setElapsed(start + 0.01);
    setStartedOnce(true);
  };
  // عدّاد 90:00 يتناقص بسرعة في المشهد الأول
  const countdown = Math.max(0, 90 * 60 - Math.floor((local / (FILM_SCENES[0]?.seconds ?? 4)) * 90 * 60 * 0.92));
  const cd = `${String(Math.floor(countdown / 60)).padStart(2, "0")}:${String(countdown % 60).padStart(2, "0")}`;

  const sections = [
    { icon: BookOpen, de: "Lesen", ar: "القراءة", pts: 75, color: "#0B2D4E" },
    { icon: Puzzle, de: "Sprachbausteine", ar: "القواعد والمفردات", pts: 30, color: "#B44A2E" },
    { icon: Headphones, de: "Hören", ar: "الاستماع", pts: 75, color: "#146B7A" },
    { icon: PenLine, de: "Schreiben", ar: "الكتابة", pts: 45, color: "#96690F" },
    { icon: MessagesSquare, de: "Sprechen", ar: "المحادثة", pts: 75, color: "#0E7A5E" },
  ];

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-[#0B2D4E] text-[#fdf6e3] shadow-2xl ring-1 ring-black/30">
        <audio ref={audioRef} preload="none" aria-label="التعليق الصوتي بالدارجة للفيديو الترويجي" />
        {/* أشرطة تقدم المشاهد */}
        <div className="absolute inset-x-3 top-3 z-30 flex gap-1" dir="ltr" role="tablist" aria-label="مشاهد الفيديو">
          {FILM_SCENES.map((s, i) => {
            const start = FILM_SCENES.slice(0, i).reduce((a, x) => a + x.seconds, 0);
            const fill = Math.min(1, Math.max(0, (elapsed - start) / s.seconds));
            return (
              <button key={i} role="tab" aria-selected={index === i} aria-label={`المشهد ${i + 1}: ${s.caption}`}
                onClick={() => seekScene(i)} className="h-5 flex-1">
                <span className="block h-1 overflow-hidden rounded-full bg-white/30">
                  <span className="block h-full rounded-full bg-[var(--gold)]" style={{ width: `${fill * 100}%` }} />
                </span>
              </button>
            );
          })}
        </div>

        <div key={index} className="film-scene absolute inset-0 flex flex-col items-center justify-center px-6 pb-20 pt-12 text-center">
          {index === 0 && (
            <>
              <p className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-black" dir="ltr">
                <Timer size={14} /> Simulation · telc
              </p>
              <p className="font-display mt-5 text-7xl font-black tabular-nums text-[var(--gold)]" dir="ltr" aria-label={`عدّاد ${cd}`}>{cd}</p>
              <h3 className="font-display mt-5 text-3xl font-black leading-snug">قرب الامتحان<br />ومعرفتيش منين تبدا؟</h3>
              <p className="mt-3 font-bold text-white/85">الوقت كيجري… لكن الخطة واضحة هنا.</p>
            </>
          )}
          {index === 1 && (
            <>
              <img src={heroPanorama} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
              <div className="relative">
                <div className="camel-bob relative mx-auto w-56">
                  <div className="absolute -top-16 left-1/2 z-10 -translate-x-[58%] scale-[0.72]">
                    <Lion mood="welcome" size={120} />
                  </div>
                  <Camel />
                </div>
                <h3 className="font-display mt-8 text-3xl font-black drop-shadow">أطلس معاك<br /><span className="text-[var(--gold)]">خطوة بخطوة</span></h3>
                <p className="mt-2 font-bold text-white/90 drop-shadow">من جبال الأطلس حتى أفق برلين</p>
              </div>
            </>
          )}
          {index === 2 && (
            <>
              <h3 className="font-display text-2xl font-black">تدرّب على أقسام الامتحان كلها</h3>
              <div className="mt-5 w-full space-y-2">
                {sections.map((s, i) => (
                  <div key={s.de} className="film-row flex items-center gap-3 rounded-2xl bg-white/95 p-3 text-start text-[#1e2a22] shadow"
                    style={{ animationDelay: `${i * 0.35}s` }}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: s.color }}>
                      <s.icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block truncate" dir="ltr">{s.de}</b>
                      <span className="text-sm font-bold text-[#6b7a6e]">{s.ar}</span>
                    </span>
                    <b className="text-[#c0562f]" dir="ltr">{s.pts} P.</b>
                  </div>
                ))}
              </div>
            </>
          )}
          {index === 3 && (
            <>
              <p className="rounded-full bg-white/10 px-3 py-1 text-xs font-black" dir="ltr">Simulation · telc</p>
              <h3 className="font-display mt-3 text-3xl font-black leading-snug">تدرّب بحال<br />الامتحان الحقيقي</h3>
              <div className="mt-6 w-52 rounded-[1.8rem] border-4 border-white/25 bg-[#fdf6e3] p-4 text-[#1e2a22] shadow-2xl">
                <p className="font-black" dir="ltr">Lesen + Sprachbausteine</p>
                <p className="font-display mt-2 text-4xl font-black tabular-nums" dir="ltr">90:00</p>
                <div className="mt-3 space-y-1.5" aria-hidden="true">
                  {[82, 64, 92, 48].map((w, i) => (
                    <div key={i} className="h-2.5 rounded-full bg-[#e3d5ba]" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                {["40 سؤالًا", "5 أجزاء", "90 دقيقة"].map((chip) => (
                  <span key={chip} className="rounded-full bg-[var(--gold)] px-3 py-1.5 font-black text-[#1e2a22] shadow">{chip}</span>
                ))}
              </div>
              <p className="mt-3 font-bold text-white/85">ثم امتحان كامل من 300 نقطة بمؤقّتات حقيقية</p>
            </>
          )}
          {index === 4 && (
            <>
              <p className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-black" dir="ltr">
                <Mic size={14} /> Sprechen · 75 Punkte
              </p>
              <h3 className="font-display mt-4 text-3xl font-black leading-snug">وجد الفكرة، الرأي<br />والتجربة ديالك</h3>
              <div className="mt-6 w-full space-y-2.5">
                {[
                  { n: "1", de: "Inhalt", ar: "الفكرة" },
                  { n: "2", de: "Meinung", ar: "الرأي" },
                  { n: "3", de: "Erfahrung", ar: "التجربة" },
                ].map((step, i) => (
                  <div key={step.de} className="film-row flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 text-start text-[#1e2a22] shadow"
                    style={{ animationDelay: `${i * 0.5}s` }}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--terra-btn)] font-black text-white">{step.n}</span>
                    <b dir="ltr">{step.de}</b>
                    <span className="font-bold text-[#6b7a6e]">{step.ar}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-bold text-white/85">وياسمين تتكلم معاك بصوتك حتى تثق بنفسك</p>
            </>
          )}
          {index === 5 && (
            <>
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#147a3f] shadow-2xl">
                <MessageCircle size={42} />
              </span>
              <h3 className="font-display mt-5 text-3xl font-black leading-snug">ونتدرّبو معاك في<br />مجموعة واتساب</h3>
              <div className="mt-5 w-full rounded-3xl bg-white/95 p-4 text-start text-[#1e2a22] shadow">
                <p className="flex items-center gap-2 font-black text-[#14532d]">
                  <Users size={18} /> Atlas Deutsch · المجموعة
                </p>
                <p className="mt-2 rounded-2xl bg-[#e7f6ec] p-3 font-bold" dir="ltr">
                  Thema: Fernsehen bildet — Wer hat ein Beispiel?
                </p>
                <p className="mt-2 text-sm font-bold text-[#6b7a6e]">تعاون، استفسارات وشركاء محادثة</p>
              </div>
              <span className="mt-4 rounded-full bg-[var(--gold)] px-4 py-1.5 font-black text-[#1e2a22]">انضم للمجموعة</span>
            </>
          )}
          {index === 6 && (
            <>
              <Sparkles className="text-[var(--gold)]" size={34} />
              <h3 className="font-display mt-3 text-3xl font-black leading-snug">بنك أصلي بشرح الدارجة</h3>
              <div className="mt-6 grid w-full grid-cols-2 gap-3">
                <div className="rounded-3xl bg-white/95 p-4 text-[#1e2a22] shadow">
                  <p className="font-display text-4xl font-black text-[#14532d]" dir="ltr">{bankCount("B1")}</p>
                  <p className="mt-1 font-black">تمرينًا تفاعليًا B1</p>
                  <p className="text-sm font-bold text-[#6b7a6e]">{bankQuestions("B1")} سؤالًا</p>
                </div>
                <div className="rounded-3xl bg-white/95 p-4 text-[#1e2a22] shadow">
                  <p className="font-display text-4xl font-black text-[#c0562f]" dir="ltr">{bankCount("B2")}</p>
                  <p className="mt-1 font-black">تمرينًا تفاعليًا B2</p>
                  <p className="text-sm font-bold text-[#6b7a6e]">{bankQuestions("B2")} سؤالًا</p>
                </div>
              </div>
              <p className="mt-4 font-bold text-white/85">قراءة وقواعد واستماع، وتضاف مهام كتابة وبطاقات محادثة ونماذج للحفظ</p>
            </>
          )}
          {index === 7 && (
            <>
              <Lion mood="celebrate" size={150} />
              <div className="mt-2 flex justify-center"><BrandLockup size={54} tone="dark" /></div>
              <p className="mt-2 font-bold text-white/90">تحضير telc B1 · B2 بالدارجة</p>
              <button onClick={() => onStart("B1")}
                className="mt-6 rounded-full bg-[#147a3f] px-8 py-3.5 text-lg font-black text-white shadow-2xl transition hover:bg-[#0f6534]">
                بدا التدريب
              </button>
              <p className="mt-4 text-sm font-bold text-white/80" dir="ltr">Lesen · Hören · Schreiben · Sprechen</p>
            </>
          )}
        </div>

        {/* الترجمة النصية */}
        <p className="absolute inset-x-4 bottom-16 z-20 rounded-2xl bg-black/55 px-3 py-2 text-center text-sm font-black leading-relaxed backdrop-blur"
          aria-live="polite">
          {FILM_SCENES[index]?.caption}
        </p>

        {!startedOnce && (
          <button onClick={toggle} aria-label="تشغيل الفيديو الترويجي"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-black/35 backdrop-blur-[1px]">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--gold)] text-[#1e2a22] shadow-2xl">
              <Play size={38} className="ms-1" />
            </span>
            <span className="font-display text-xl font-black drop-shadow">شاهد فيلم Atlas Deutsch</span>
            <span className="flex items-center gap-1.5 text-sm font-bold text-white/90"><Volume2 size={16} /> بتعليق صوتي بالدارجة · حوالي دقيقة</span>
          </button>
        )}

        {audioBlocked && (
          <button
            onClick={() => {
              setAudioBlocked(false);
              setStartedOnce(true);
              setPlaying(true);
              // تشغيل مباشر داخل ضغطة المستخدم نفسها حتى يقبله المتصفح
              const a = audioRef.current;
              const src = filmAudios[index];
              if (a && src) {
                if (!a.src.endsWith(src)) { a.src = src; a.currentTime = 0; }
                void a.play().catch(() => undefined);
              }
            }}
            aria-label="تشغيل الفيديو بصوته"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-black/35 backdrop-blur-[1px]">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--gold)] text-[#1e2a22] shadow-2xl">
              <Play size={38} className="ms-1" />
            </span>
            <span className="font-display text-xl font-black drop-shadow">اضغط لتشغيل الفيديو بصوته</span>
            <span className="flex items-center gap-1.5 text-sm font-bold text-white/90"><Volume2 size={16} /> بتعليق صوتي بالدارجة</span>
          </button>
        )}

        {/* أدوات التحكم */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-1 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8">
          <button onClick={() => seekScene(Math.max(0, index - 1))} aria-label="المشهد السابق"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur">
            <ChevronRight size={20} />
          </button>
          <button onClick={toggle} aria-label={playing ? "إيقاف الفيديو مؤقتًا" : ended ? "إعادة تشغيل الفيديو" : "تشغيل الفيديو"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)] font-black text-[#1e2a22] shadow">
            {playing ? <Pause size={20} /> : ended ? <RotateCcw size={20} /> : <Play size={20} className="ms-0.5" />}
          </button>
          <button onClick={() => seekScene(Math.min(FILM_SCENES.length - 1, index + 1))} aria-label="المشهد التالي"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur">
            <ChevronLeft size={20} />
          </button>
          <span className="ms-auto text-xs font-black tabular-nums" dir="ltr">
            {Math.floor(elapsed)}s / {Math.round(FILM_TOTAL)}s
          </span>
        </div>
      </div>
      {!hideWhatsApp && (
        <div className="mt-3 flex justify-center">
          <WhatsAppButton onOpenCommunity={onOpenCommunity} label="مجموعة واتساب" />
        </div>
      )}
    </div>
  );
}


/* نافذة الفيديو التوضيحي: لا قسم فيديو في الصفحة الرئيسية، فقط زر يفتح هذه النافذة
   فيشتغل الفيديو بصوته مباشرة دون أي خيار إضافي. إغلاقها يوقف الصوت فورًا. */
export function PromoFilmModal({ open, onClose, onStart, onOpenCommunity }: {
  open: boolean; onClose: () => void;
  onStart: (l: Level) => void; onOpenCommunity: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);
  if (!open) return null;
  // بوابة إلى body: جدّ متحرك (pop-in) كان يجعل fixed يتموضع أسفل الصفحة
  return createPortal(
    <div className="backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog" aria-modal="true" aria-label="فيديو توضيحي — Atlas Deutsch"
      onClick={onClose}>
      <div className="modal-in relative max-h-full w-[min(92vw,calc((100dvh-7rem)*9/16),380px)] overflow-x-hidden overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="إغلاق الفيديو"
          className="absolute top-2 end-2 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--terra-btn)] font-black text-white shadow-2xl ring-2 ring-white/70 transition hover:brightness-110">
          <X size={22} />
        </button>
        <PromoFilm autoStart hideWhatsApp onStart={(l) => { onClose(); onStart(l); }} onOpenCommunity={() => { onClose(); onOpenCommunity(); }} />
      </div>
    </div>,
    document.body,
  );
}

/* ================= صفحة المجتمع ================= */

export function CommunityView({ onStart, onPartner }: {
  onStart: (l: Level) => void; onPartner: () => void;
}) {
  const benefits = [
    { icon: HeartHandshake, title: "تعاون بين الطلبة", text: "شارك خطتك اليومية، شجّع غيرك، وخلّي الالتزام جماعيًا حتى يوم الامتحان." },
    { icon: CircleHelp, title: "استفسارات سريعة", text: "سؤال في قاعدة، كلمة ما فهمتيهاش، أو نقطة في بنية الامتحان؟ اطرحها على المجموعة." },
    { icon: Mic, title: "شركاء Sprechen", text: "وجد شريكًا في مستواك B1 أو B2 وتدرّبا على أجزاء المحادثة الثلاثة بصوتكما." },
    { icon: Timer, title: "تحديات أسبوعية", text: "محاكاة في موعد واحد، وحزم حفظ بالمحاور، ومراجعة أخطاء مشتركة كل أسبوع." },
  ];
  return (
    <div className="pop-in pt-4">
      <section className="zellige relative overflow-hidden rounded-[2rem] bg-[var(--panel)] p-6 text-center text-[var(--panel-text)] shadow-xl sm:p-10">
        <div className="absolute inset-x-0 top-0 h-1.5" aria-hidden="true"
          style={{ background: "linear-gradient(to left,#1e2a22 0 33%,#c0392b 33% 66%,#d9a441 66% 100%)" }} />
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#147a3f] text-white shadow-2xl">
          <MessageCircle size={42} />
        </span>
        <h1 className="font-display mt-4 text-3xl font-black sm:text-4xl">مجتمع Atlas Deutsch</h1>
        <p className="mx-auto mt-3 max-w-xl font-bold leading-relaxed opacity-95">
          مجموعة واتساب لطلبة telc B1 وB2: تعاون واستفسارات وشركاء محادثة،
          لأن التحضير مع الجماعة أسهل من التحضير بوحدك.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <WhatsAppButton dark />
        </div>
      </section>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map((b) => (
          <section key={b.title} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#147a3f] text-white">
              <b.icon size={24} />
            </span>
            <h2 className="mt-3 text-lg font-black">{b.title}</h2>
            <p className="mt-1 leading-relaxed text-[var(--dim)]">{b.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-6 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-2xl font-black">
          <Users className="text-[#147a3f]" /> قواعد بسيطة للمجموعة
        </h2>
        <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed">
          <li>الاحترام أولًا: كلنا طلبة كنتعلمو، والسؤال البسيط مرحّب به.</li>
          <li>شارك تجربتك وخطتك، ولا تنشر مواد امتحان مسرّبة أو مدفوعة.</li>
          <li>تدرّب بالألمانية قدر الإمكان، والدارجة للشرح والمساعدة.</li>
          <li>لا إعلانات ولا روابط خارج موضوع التحضير لامتحان telc.</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <button onClick={() => onStart("B1")} className="rounded-full bg-[var(--gold)] px-6 py-3 font-black text-[#1e2a22] shadow">
            ابدأ تدريب B1
          </button>
          <button onClick={() => onStart("B2")} className="rounded-full bg-[var(--terra-btn)] px-6 py-3 font-black text-white shadow">
            ابدأ تدريب B2
          </button>
          <button onClick={onPartner} className="flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 font-black">
            <MessagesSquare size={18} /> تكلّم مع ياسمين
          </button>
        </div>
      </section>
    </div>
  );
}
