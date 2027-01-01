// اقتراح خفيف لتثبيت التطبيق (PWA): حبة مدمجة أسفل الشاشة،
// تظهر فقط إن لم يكن مثبّتًا (standalone) ولا تزعج من أغلقها (مهلة 14 يومًا).
import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { useLang } from "./i18n";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "atlas-install-dismissed-at";
const DISMISS_DAYS = 14;

const T = {
  ar: {
    text: "ثبّت التطبيق على هاتفك أو حاسوبك",
    install: "ثبّت",
    how: "كيف؟",
    close: "إغلاق اقتراح التثبيت",
    ios: "آيفون: زر المشاركة ← «إضافة إلى الشاشة الرئيسية».",
    android: "أندرويد: قائمة المتصفح ⋮ ← «تثبيت التطبيق».",
    desktop: "الحاسوب: أيقونة التثبيت في شريط العنوان أو قائمة المتصفح ← «تثبيت».",
  },
  de: {
    text: "Installiere die App auf Handy oder Computer",
    install: "Installieren",
    how: "Wie?",
    close: "Installationsvorschlag schließen",
    ios: "iPhone: „Teilen“ ← „Zum Home-Bildschirm“.",
    android: "Android: Browsermenü ⋮ ← „App installieren“.",
    desktop: "Computer: Installationssymbol in der Adressleiste oder Browsermenü ← „Installieren“.",
  },
} as const;

function isStandalone(): boolean {
  try {
    return window.matchMedia("(display-mode: standalone)").matches
      || (navigator as unknown as { standalone?: boolean }).standalone === true;
  } catch {
    return false;
  }
}

function recentlyDismissed(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) ?? "0");
    return at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export function InstallBanner() {
  const [lang] = useLang();
  const t = T[lang];
  const [visible, setVisible] = useState(false);
  const [canPrompt, setCanPrompt] = useState(false);
  const [showHow, setShowHow] = useState(false);
  const promptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const ua = navigator.userAgent;
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isMobile = /android|iphone|ipad|ipod/i.test(ua);

  useEffect(() => {
    if (isStandalone() || recentlyDismissed()) return;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      promptRef.current = e as BeforeInstallPromptEvent;
      setCanPrompt(true);
    };
    const onInstalled = () => setVisible(false);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    const timer = window.setTimeout(() => {
      if (!isStandalone() && !recentlyDismissed()) setVisible(true);
    }, 1500);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* ignore */ }
    setVisible(false);
  };

  const install = async () => {
    const p = promptRef.current;
    if (!p) { setShowHow((s) => !s); return; }
    await p.prompt();
    const choice = await p.userChoice.catch(() => null);
    promptRef.current = null;
    setCanPrompt(false);
    if (choice?.outcome === "accepted") setVisible(false);
    else dismiss();
  };

  return (
    <aside role="complementary" aria-label={t.text}
      className="pop-in fixed bottom-[5.5rem] end-3 z-40 w-fit max-w-[calc(100vw-4.5rem)] rounded-full border border-[var(--border)] bg-[var(--surface)]/95 py-1.5 pe-1.5 ps-3 text-[var(--text)] shadow-lg backdrop-blur md:bottom-5 md:end-5">
      <div className="flex items-center gap-2">
        <Download size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="whitespace-nowrap text-[13px] font-black leading-none">{t.text}</span>
        <button onClick={install}
          className="shrink-0 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[13px] font-black leading-none text-[var(--on-accent)] transition hover:brightness-105">
          {canPrompt ? t.install : t.how}
        </button>
        <button onClick={dismiss} aria-label={t.close}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--surface2)] transition hover:shadow">
          <X size={15} />
        </button>
      </div>
      {showHow && !canPrompt && (
        <p className="max-w-[19rem] px-1 pb-1 pt-2 text-[13px] font-bold leading-relaxed text-[var(--dim)]">
          {isIos ? t.ios : isMobile ? t.android : t.desktop}
        </p>
      )}
    </aside>
  );
}
