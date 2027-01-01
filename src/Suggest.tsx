// ميزة «اقترح تحسينًا»: زر يفتح نموذجًا بسيطًا للزائر والمسجل.
// يُحفظ الاقتراح في جدول Supabase `suggestions` (إدخال فقط، لا قراءة عامة).
// إن لم يُفعّل الجدول بعد تظهر رسالة خطأ صادقة ولا ندّعي الحفظ.
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Lightbulb, Send, X } from "lucide-react";
import { useLang } from "./i18n";
import { currentUser, fetchDisplayName, supabase, supabaseConfigured } from "./supabase";

type Kind = "improvement" | "problem" | "content" | "other";
const KINDS: Kind[] = ["improvement", "problem", "content", "other"];
const MAX_MESSAGE = 1000;
const MIN_MESSAGE = 3;
const MAX_NAME = 60;
const RATE_KEY = "atlas-suggest-sent-at";
const RATE_MAX = 3; // 3 اقتراحات في الساعة من نفس الجهاز
const RATE_WINDOW_MS = 60 * 60 * 1000;
const COOLDOWN_MS = 60 * 1000;

const T = {
  ar: {
    open: "اقترح تحسينًا",
    title: "اقترح تعديلًا أو تحسينًا",
    subtitle: "رأيك يساعدنا نطوّر Atlas Deutsch. الاقتراح يصلنا مباشرة ولا يظهر للعموم.",
    kind: "نوع الاقتراح",
    kinds: { improvement: "تحسين", problem: "مشكلة", content: "محتوى", other: "أخرى" } as Record<Kind, string>,
    message: "اقتراحك",
    messagePlaceholder: "اكتب اقتراحك أو المشكلة التي لاحظتها…",
    name: "اسمك (اختياري)",
    namePlaceholder: "الاسم",
    send: "أرسل الاقتراح",
    sending: "جارٍ الإرسال…",
    close: "إغلاق",
    tooShort: "اكتب اقتراحك أولًا (3 أحرف على الأقل).",
    tooMany: "أرسلت عدة اقتراحات قبل قليل. انتظر قليلًا ثم عاود المحاولة.",
    successTitle: "شكرًا! وصلنا اقتراحك",
    successText: "سنقرأه ونأخذه بعين الاعتبار في تطوير المنصة.",
    notReady: "استقبال الاقتراحات لم يُفعّل بعد على الخادم، فلم يُحفظ اقتراحك. عاود المحاولة لاحقًا أو اكتب لنا في مجموعة واتساب.",
    failed: "تعذّر إرسال الاقتراح الآن، فلم يُحفظ. تحقق من اتصالك وعاود المحاولة.",
    chars: "حرف",
  },
  de: {
    open: "Verbesserung vorschlagen",
    title: "Änderung oder Verbesserung vorschlagen",
    subtitle: "Deine Meinung hilft uns, Atlas Deutsch zu verbessern. Dein Vorschlag geht direkt an uns und ist nicht öffentlich.",
    kind: "Art des Vorschlags",
    kinds: { improvement: "Verbesserung", problem: "Problem", content: "Inhalt", other: "Sonstiges" } as Record<Kind, string>,
    message: "Dein Vorschlag",
    messagePlaceholder: "Beschreibe deinen Vorschlag oder das Problem …",
    name: "Dein Name (optional)",
    namePlaceholder: "Name",
    send: "Vorschlag senden",
    sending: "Wird gesendet …",
    close: "Schließen",
    tooShort: "Schreibe zuerst deinen Vorschlag (mindestens 3 Zeichen).",
    tooMany: "Du hast gerade mehrere Vorschläge gesendet. Warte kurz und versuche es dann erneut.",
    successTitle: "Danke! Dein Vorschlag ist da",
    successText: "Wir lesen ihn und berücksichtigen ihn bei der Weiterentwicklung.",
    notReady: "Der Empfang von Vorschlägen ist auf dem Server noch nicht aktiviert, dein Vorschlag wurde nicht gespeichert. Versuche es später erneut oder schreib uns in der WhatsApp-Gruppe.",
    failed: "Der Vorschlag konnte nicht gesendet werden und wurde nicht gespeichert. Prüfe deine Verbindung und versuche es erneut.",
    chars: "Zeichen",
  },
} as const;

function recentSends(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RATE_KEY) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.filter((n): n is number => typeof n === "number" && Date.now() - n < RATE_WINDOW_MS);
  } catch {
    return [];
  }
}

function rateLimited(): boolean {
  const sends = recentSends();
  if (sends.length >= RATE_MAX) return true;
  const last = sends[sends.length - 1];
  return last !== undefined && Date.now() - last < COOLDOWN_MS;
}

function recordSend() {
  try {
    localStorage.setItem(RATE_KEY, JSON.stringify([...recentSends(), Date.now()]));
  } catch { /* ignore */ }
}

export function SuggestButton({ variant = "footer" }: { variant?: "footer" | "card" }) {
  const [lang] = useLang();
  const t = T[lang];
  const [open, setOpen] = useState(false);

  // رابط مباشر ?suggest=1 يفتح النموذج (مفيد للمشاركة والاختبار)
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get("suggest") === "1") setOpen(true);
    } catch { /* ignore */ }
  }, []);

  return (
    <>
      {variant === "footer" ? (
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 hover:underline">
          <Lightbulb size={16} aria-hidden="true" /> {t.open}
        </button>
      ) : (
        <button onClick={() => setOpen(true)}
          className="flex w-full items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-start shadow-sm transition hover:shadow">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)]">
            <Lightbulb size={22} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <b className="block leading-snug">{t.open}</b>
            <span className="block text-sm font-bold leading-snug text-[var(--dim)]">{t.subtitle}</span>
          </span>
        </button>
      )}
      {open && <SuggestModal onClose={() => setOpen(false)} />}
    </>
  );
}

function SuggestModal({ onClose }: { onClose: () => void }) {
  const [lang] = useLang();
  const t = T[lang];
  const [kind, setKind] = useState<Kind>("improvement");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    // تعبئة الاسم تلقائيًا للمسجل إن وجد
    void (async () => {
      const user = await currentUser().catch(() => null);
      const display = await fetchDisplayName(user).catch(() => null);
      if (display) setName((prev) => prev || display.slice(0, MAX_NAME));
    })();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = async () => {
    const text = message.trim();
    if (text.length < MIN_MESSAGE) { setStatus("error"); setError(t.tooShort); return; }
    if (honeypot) { setStatus("done"); return; } // روبوت: نجاح صامت دون حفظ
    if (rateLimited()) { setStatus("error"); setError(t.tooMany); return; }
    if (!supabaseConfigured || !supabase) { setStatus("error"); setError(t.notReady); return; }
    setStatus("sending"); setError("");
    try {
      const user = await currentUser().catch(() => null);
      const { error: insertError } = await supabase.from("suggestions").insert({
        kind,
        message: text.slice(0, MAX_MESSAGE),
        name: name.trim().slice(0, MAX_NAME) || null,
        user_id: user?.id ?? null,
        lang,
        page: `${window.location.pathname}${window.location.search}`.slice(0, 200),
      });
      if (insertError) {
        const missing = insertError.code === "42P01" || insertError.code === "PGRST205"
          || /suggestions/i.test(insertError.message ?? "");
        setStatus("error");
        setError(missing ? t.notReady : t.failed);
        return;
      }
      recordSend();
      setStatus("done");
    } catch {
      setStatus("error");
      setError(t.failed);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 sm:items-center"
      role="dialog" aria-modal="true" aria-label={t.title} onClick={onClose}>
      <div className="pop-in max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)]">
            <Lightbulb size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-black leading-snug">{t.title}</h2>
            <p className="text-sm font-bold leading-relaxed text-[var(--dim)]">{t.subtitle}</p>
          </div>
          <button onClick={onClose} aria-label={t.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface2)] transition hover:shadow">
            <X size={18} />
          </button>
        </div>

        {status === "done" ? (
          <div className="py-8 text-center">
            <CheckCircle2 size={52} className="mx-auto text-[var(--accent)]" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-black">{t.successTitle}</p>
            <p className="mt-1 font-bold text-[var(--dim)]">{t.successText}</p>
            <button onClick={onClose}
              className="mt-5 rounded-full bg-[var(--accent)] px-6 py-2.5 font-black text-[var(--on-accent)] shadow transition hover:brightness-105">
              {t.close}
            </button>
          </div>
        ) : (
          <form className="mt-4 space-y-4" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
            <fieldset>
              <legend className="mb-2 text-sm font-black">{t.kind}</legend>
              <div className="flex flex-wrap gap-2">
                {KINDS.map((k) => (
                  <button key={k} type="button" onClick={() => setKind(k)} aria-pressed={kind === k}
                    className={`rounded-full px-4 py-2 text-sm font-black transition ${
                      kind === k
                        ? "bg-[var(--accent)] text-[var(--on-accent)] shadow"
                        : "border border-[var(--border)] bg-[var(--surface2)] hover:shadow"}`}>
                    {t.kinds[k]}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="suggest-message" className="mb-1.5 block text-sm font-black">{t.message}</label>
              <textarea id="suggest-message" ref={textareaRef} value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE))}
                placeholder={t.messagePlaceholder} rows={5} maxLength={MAX_MESSAGE} required
                className="w-full resize-y rounded-2xl border border-[var(--border)] bg-[var(--surface2)] p-3 font-bold leading-relaxed outline-none focus:ring-2 focus:ring-[var(--accent)]" />
              <p className="mt-1 text-end text-xs font-bold text-[var(--dim)]" dir="ltr">
                {message.length}/{MAX_MESSAGE} {t.chars}
              </p>
            </div>

            <div>
              <label htmlFor="suggest-name" className="mb-1.5 block text-sm font-black">{t.name}</label>
              <input id="suggest-name" value={name} maxLength={MAX_NAME}
                onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))}
                placeholder={t.namePlaceholder} autoComplete="name"
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface2)] p-3 font-bold outline-none focus:ring-2 focus:ring-[var(--accent)]" />
            </div>

            {/* حقل فخ للروبوتات: مخفي عن البشر */}
            <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1} autoComplete="off" aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0" />

            {status === "error" && error && (
              <p role="alert" className="rounded-2xl bg-red-500/10 p-3 text-sm font-black leading-relaxed text-red-700 dark:text-red-300">
                {error}
              </p>
            )}

            <button type="submit" disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-black text-[var(--on-accent)] shadow transition hover:brightness-105 disabled:opacity-60">
              <Send size={17} aria-hidden="true" />
              {status === "sending" ? t.sending : t.send}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
