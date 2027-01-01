// اقتراح تثبيت التطبيق (PWA) للداخل الجديد: بطاقة أنيقة قابلة للإغلاق،
// لا تظهر إن كان مثبّتًا (standalone) ولا تزعج من أغلقها (مهلة 14 يومًا).
import { useEffect, useRef, useState } from "react";
import { Download, Share, SquarePlus, X } from "lucide-react";
import { useLang } from "./i18n";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "atlas-install-dismissed-at";
const DISMISS_DAYS = 14;

const T = {
  ar: {
    title: "ثبّت Atlas Deutsch على هاتفك",
    text: "ادخل بضغطة واحدة من الشاشة الرئيسية، وتدرّب حتى بلا إنترنت في الصفحات التي زرتها.",
    install: "ثبّت التطبيق",
    later: "ليس الآن",
    close: "إغلاق اقتراح التثبيت",
    ios: "في آيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».",
    android: "في أندرويد: افتح قائمة المتصفح ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
  },
  de: {
    title: "Installiere Atlas Deutsch auf deinem Handy",
    text: "Öffne die App mit einem Tipp vom Startbildschirm und übe auf besuchten Seiten sogar offline.",
    install: "App installieren",
    later: "Nicht jetzt",
    close: "Installationsvorschlag schließen",
    ios: "Auf dem iPhone: Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.",
    android: "Auf Android: Öffne das Browsermenü ⋮ und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.",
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
  const promptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);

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
    if (!p) return;
    await p.prompt();
    const choice = await p.userChoice.catch(() => null);
    promptRef.current = null;
    setCanPrompt(false);
    if (choice?.outcome === "accepted") setVisible(false);
    else dismiss();
  };

  return (
    <aside role="complementary" aria-label={t.title}
      className="pop-in fixed inset-x-3 bottom-24 z-40 mx-auto max-w-md rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl sm:inset-x-auto sm:bottom-6 sm:end-6 sm:mx-0 sm:w-[380px]">
      <div className="flex items-start gap-3">
        <img src="/icon-192.png" alt="" width={52} height={52}
          className="h-[52px] w-[52px] shrink-0 rounded-2xl shadow" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base font-black leading-snug">{t.title}</h2>
          <p className="mt-0.5 text-sm font-bold leading-relaxed text-[var(--dim)]">{t.text}</p>
          {!canPrompt && (
            <p className="mt-1.5 flex items-start gap-1.5 text-sm font-bold leading-relaxed text-[var(--dim)]">
              {isIos ? <Share size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                : <SquarePlus size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />}
              <span>{isIos ? t.ios : t.android}</span>
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {canPrompt && (
              <button onClick={install}
                className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2.5 font-black text-[var(--on-accent)] shadow transition hover:brightness-105">
                <Download size={17} /> {t.install}
              </button>
            )}
            <button onClick={dismiss}
              className="rounded-full border border-[var(--border)] bg-[var(--surface2)] px-4 py-2.5 font-black transition hover:shadow">
              {t.later}
            </button>
          </div>
        </div>
        <button onClick={dismiss} aria-label={t.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface2)] transition hover:shadow">
          <X size={18} />
        </button>
      </div>
    </aside>
  );
}
