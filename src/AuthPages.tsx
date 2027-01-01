// صفحات الحساب: إنشاء حساب، دخول، Google، نسيت كلمة المرور، تأكيد البريد،
// الملف الشخصي والإعدادات. الزائر يتدرب مجانًا؛ الحساب للحفظ والمزامنة والذكاء.
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2, Clock3, Eye, EyeOff, KeyRound, Languages, LogIn, LogOut, Mail,
  Moon, Palette, Settings2, ShieldCheck, Sparkles, Sun, Target, UserRound,
  UserRoundPlus, Volume2,
} from "lucide-react";
import { supabase, supabaseConfigured } from "./supabase";

export type AuthMode = "login" | "signup" | "forgot" | "reset" | "profile";

const inputCls =
  "w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-bold outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25";
const primaryCls =
  "flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 font-black text-[var(--on-accent)] shadow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40";
const ghostCls =
  "flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black transition hover:shadow disabled:opacity-40";

function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "البريد أو كلمة المرور غير صحيحة. عاود المحاولة أو استعمل «نسيت كلمة المرور».";
  if (m.includes("email not confirmed")) return "بريدك ما تأكدش بعد. افتح رابط التأكيد في بريدك، أو اطلب رابطًا جديدًا من تحت.";
  // رسالة عامة: لا نكشف هل البريد مسجل أصلًا أم لا
  if (m.includes("already registered") || m.includes("already exists")) return "إلا كان هاد البريد صالحًا، غادي يوصلك رابط تأكيد. وإلا عندك حساب، سجّل الدخول أو استعمل نسيت كلمة المرور.";
  if (m.includes("password should be")) return "كلمة المرور قصيرة بزاف. اختر 8 أحرف على الأقل.";
  if (m.includes("rate limit") || m.includes("too many")) return "محاولات كثيرة في وقت قصير. انتظر شوية وعاود.";
  if (m.includes("provider is not enabled") || m.includes("oauth")) return "تسجيل Google ما مفعّلش بعد في إعدادات الموقع. استعمل البريد وكلمة المرور.";
  return "وقع مشكل. تأكد من البريد والاتصال وعاود المحاولة.";
}

function NotConfigured({ onTrain }: { onTrain: () => void }) {
  return (
    <section className="mx-auto mt-6 max-w-2xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--panel)] text-[var(--gold)]">
        <UserRound size={28} />
      </span>
      <h1 className="font-display mt-4 text-3xl font-black">الحسابات قيد التفعيل</h1>
      <p className="mt-2 leading-relaxed text-[var(--dim)]">
        تقدر تتدرب الآن كزائر في كل التمارين والمحاكاة بلا تسجيل. إنشاء الحساب وحفظ
        التقدم ودفتر الأخطاء والمزامنة وميزات الذكاء غادي يتفتحو ملي يكمل صاحب الموقع
        ربط قاعدة البيانات — بلا ما نطلبو منك أي معلومة دابا.
      </p>
      <button onClick={onTrain} className={`${primaryCls} mt-5 sm:w-auto`}>
        ابدأ التدرب كزائر
      </button>
    </section>
  );
}

export function AuthPage({ initialMode, onTrain, onProfile }: {
  initialMode: AuthMode;
  onTrain: () => void;
  onProfile: () => void;
}) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<AuthMode>(initialMode === "profile" ? "login" : initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);
  const [needsConfirm, setNeedsConfirm] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("confirmed") === "1") {
      setOk(true);
      setMsg("تأكد بريدك بنجاح. سجّل الدخول دابا باش يتحفظ تقدمك.");
    }
    if (window.location.hash.includes("type=recovery")) setMode("reset");
  }, []);

  if (!supabaseConfigured || !supabase) return <NotConfigured onTrain={onTrain} />;
  const sb = supabase;
  const origin = window.location.origin;

  const finish = (message: string) => {
    setOk(true); setMsg(message); setBusy(false);
    queryClient.invalidateQueries({ queryKey: ["state"] });
  };
  const fail = (error: { message: string }) => {
    setOk(false); setMsg(friendlyError(error.message)); setBusy(false);
    if (error.message.toLowerCase().includes("email not confirmed")) setNeedsConfirm(true);
  };

  const google = async () => {
    setBusy(true); setMsg("");
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${origin}/?view=profile` },
    });
    if (error) fail(error);
  };

  const submit = async () => {
    setMsg(""); setOk(false);
    if (mode !== "reset" && !email.trim()) { setMsg("اكتب بريدك الإلكتروني أولًا."); return; }
    if ((mode === "login" || mode === "signup" || mode === "reset") && password.length < 8) {
      setMsg("كلمة المرور خاصها تكون 8 أحرف على الأقل."); return;
    }
    setBusy(true);
    if (mode === "signup") {
      const { data, error } = await sb.auth.signUp({
        email: email.trim(), password,
        options: {
          emailRedirectTo: `${origin}/?view=auth&confirmed=1`,
          data: { full_name: name.trim() || undefined },
        },
      });
      if (error) return fail(error);
      if (data.session) { finish("مرحبًا بيك في Atlas Deutsch! حسابك جاهز وتقدمك غادي يتحفظ."); onProfile(); }
      else { setNeedsConfirm(true); finish("إلا كان هاد البريد صالحًا، صيفطنا ليك رابط تأكيد. افتحه وارجع سجّل الدخول. وإلا عندك حساب أصلًا، سجّل الدخول مباشرة."); }
    } else if (mode === "login") {
      const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error) return fail(error);
      finish("مرحبًا بعودتك! تقدمك ودفتر أخطائك محفوظين في حسابك.");
      onProfile();
    } else if (mode === "forgot") {
      const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${origin}/?view=reset`,
      });
      if (error) return fail(error);
      finish("إلا كان هاد البريد مسجلًا، غادي يوصلك رابط لتعيين كلمة مرور جديدة.");
    } else if (mode === "reset") {
      const { error } = await sb.auth.updateUser({ password });
      if (error) return fail(error);
      finish("تبدلت كلمة المرور بنجاح. راك مسجل الدخول دابا.");
      onProfile();
    }
  };

  const magic = async () => {
    if (!email.trim()) { setMsg("اكتب بريدك الإلكتروني أولًا."); return; }
    setBusy(true); setMsg("");
    const { error } = await sb.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${origin}/?view=profile` },
    });
    if (error) return fail(error);
    finish("صيفطنا ليك رابط دخول في بريدك — افتحه وغادي ترجع مسجلًا هنا.");
  };

  const resend = async () => {
    if (!email.trim()) { setMsg("اكتب بريدك الإلكتروني أولًا."); return; }
    setBusy(true); setMsg("");
    const { error } = await sb.auth.resend({
      type: "signup", email: email.trim(),
      options: { emailRedirectTo: `${origin}/?view=auth&confirmed=1` },
    });
    if (error) return fail(error);
    finish("إلا كان هاد البريد مسجلًا وكيحتاج تأكيد، عاودنا صيفطنا الرابط. شوف حتى مجلد الرسائل غير المرغوبة.");
  };

  const titles: Record<AuthMode, [string, string]> = {
    login: ["تسجيل الدخول", "ارجع لتقدمك ودفتر أخطائك وميزات الذكاء."],
    signup: ["إنشاء حساب", "التدرب مجاني للزائر. الحساب لحفظ التقدم والمزامنة والذكاء."],
    forgot: ["نسيت كلمة المرور؟", "اكتب بريدك ونصيفطو ليك رابط تعيين كلمة مرور جديدة."],
    reset: ["كلمة مرور جديدة", "اختر كلمة مرور جديدة لحسابك."],
    profile: ["تسجيل الدخول", "ارجع لتقدمك ودفتر أخطائك وميزات الذكاء."],
  };
  const [title, subtitle] = titles[mode] ?? titles.login;

  return (
    <section className="mx-auto mt-6 max-w-2xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="zellige bg-[var(--panel)] p-6 text-[var(--panel-text)] sm:p-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[var(--gold)]">
          {mode === "signup" ? <UserRoundPlus size={28} /> : mode === "forgot" || mode === "reset" ? <KeyRound size={28} /> : <LogIn size={28} />}
        </span>
        <h1 className="font-display mt-4 text-3xl font-black">{title}</h1>
        <p className="mt-1 font-bold opacity-90">{subtitle}</p>
      </div>

      <div className="p-6 sm:p-8">
        {(mode === "login" || mode === "signup") && (
          <>
            <button disabled={busy} onClick={google} className={`${ghostCls} w-full`}>
              <span className="font-brand text-lg font-black" dir="ltr">G</span> المتابعة بـ Google بضغطة زر
            </button>
            <div className="my-5 flex items-center gap-3 text-sm font-black text-[var(--dim)]">
              <span className="h-px flex-1 bg-[var(--border)]" /> أو بالبريد <span className="h-px flex-1 bg-[var(--border)]" />
            </div>
          </>
        )}

        <div className="space-y-3">
          {mode === "signup" && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block font-black">الاسم (اختياري)</label>
              <input id="auth-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="اسمك" className={inputCls} />
            </div>
          )}
          {mode !== "reset" && (
            <div>
              <label htmlFor="auth-email-page" className="mb-1 block font-black">البريد الإلكتروني</label>
              <input id="auth-email-page" type="email" dir="ltr" autoComplete="email" value={email}
                onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" className={`${inputCls} text-left`} />
            </div>
          )}
          {mode !== "forgot" && (
            <div>
              <label htmlFor="auth-password" className="mb-1 block font-black">
                {mode === "reset" ? "كلمة المرور الجديدة" : "كلمة المرور"}
              </label>
              <div className="relative">
                <input id="auth-password" type={showPassword ? "text" : "password"} dir="ltr"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") void submit(); }}
                  placeholder="••••••••" className={`${inputCls} pe-12 text-left`} />
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  className="absolute inset-y-0 end-2 flex w-10 items-center justify-center text-[var(--dim)]">
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <p className="mt-1 text-sm font-bold text-[var(--dim)]">8 أحرف على الأقل. ما تشاركها مع حتى واحد.</p>
            </div>
          )}
        </div>

        {msg && (
          <p role="status" className={`mt-4 flex items-start gap-2 rounded-2xl p-3 font-bold leading-relaxed ${ok ? "bg-[var(--accent)]/12 text-[var(--accent)]" : "bg-[var(--terra-btn)]/12 text-[var(--terra)]"}`}>
            {ok && <CheckCircle2 size={20} className="mt-0.5 shrink-0" />} {msg}
          </p>
        )}

        <button disabled={busy} onClick={submit} className={`${primaryCls} mt-5`}>
          {busy ? "كنجهّزو…" : mode === "signup" ? "إنشاء الحساب" : mode === "forgot" ? "صيفط رابط الاستعادة" : mode === "reset" ? "حفظ كلمة المرور الجديدة" : "تسجيل الدخول"}
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-black">
          {mode === "login" && <>
            <button onClick={() => { setMode("signup"); setMsg(""); }} className="text-[var(--accent)] hover:underline">ما عندكش حساب؟ أنشئ واحدًا</button>
            <button onClick={() => { setMode("forgot"); setMsg(""); }} className="text-[var(--terra)] hover:underline">نسيت كلمة المرور؟</button>
            <button disabled={busy} onClick={magic} className="flex items-center gap-1 hover:underline"><Mail size={15} /> رابط دخول بالبريد</button>
          </>}
          {mode === "signup" && <button onClick={() => { setMode("login"); setMsg(""); }} className="text-[var(--accent)] hover:underline">عندك حساب؟ سجّل الدخول</button>}
          {(mode === "forgot" || mode === "reset") && <button onClick={() => { setMode("login"); setMsg(""); }} className="text-[var(--accent)] hover:underline">الرجوع لتسجيل الدخول</button>}
          {needsConfirm && <button disabled={busy} onClick={resend} className="text-[var(--terra)] hover:underline">عاود إرسال تأكيد البريد</button>}
        </div>

        <div className="mt-6 grid gap-2 rounded-3xl bg-[var(--surface2)] p-4 text-sm font-bold leading-relaxed sm:grid-cols-3">
          <p className="flex gap-2"><ShieldCheck size={18} className="shrink-0 text-[var(--accent)]" /> بياناتك خاصة بيك وحدك.</p>
          <p className="flex gap-2"><Sparkles size={18} className="shrink-0 text-[var(--terra)]" /> الذكاء للمسجلين: تصحيح وتقييم ومساعدة.</p>
          <button onClick={onTrain} className="text-start text-[var(--accent)] hover:underline">أو واصل كزائر بلا تسجيل ←</button>
        </div>
      </div>
    </section>
  );
}

function SectionCard({ icon: Icon, title, children, className = "" }: {
  icon: typeof UserRound; title: string; children: React.ReactNode; className?: string;
}) {
  return (
    <section className={`rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 ${className}`}>
      <h2 className="flex items-center gap-2.5 text-lg font-black">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface2)] text-[var(--accent)]">
          <Icon size={20} />
        </span>
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Segmented<T extends string>({ value, onChange, options, label }: {
  value: T; onChange: (v: T) => void; label: string;
  options: { value: T; label: React.ReactNode }[];
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-full bg-[var(--surface2)] p-1">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-sm font-black transition ${
            value === o.value ? "bg-[var(--accent)] text-[var(--on-accent)] shadow" : "text-[var(--dim)] hover:text-[var(--text)]"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ProfilePage({ onTrain, onAuth, lang, setLang, theme, setTheme, design, setDesign }: {
  onTrain: () => void; onAuth: () => void;
  lang: "ar" | "de"; setLang: (l: "ar" | "de") => void;
  theme: "light" | "dark"; setTheme: (t: "light" | "dark") => void;
  design: "classic" | "peak"; setDesign: (d: "classic" | "peak") => void;
}) {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [targetLevel, setTargetLevel] = useState<"B1" | "B2">("B1");
  const [dailyMinutes, setDailyMinutes] = useState(30);
  const [speechRate, setSpeechRate] = useState(() => {
    try { return Number(localStorage.getItem("atlas-speech-rate") ?? "0.92") || 0.92; } catch { return 0.92; }
  });
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!supabase) { setLoaded(true); return; }
    const sb = supabase;
    sb.auth.getSession().then(async ({ data }) => {
      const user = data.session?.user;
      setEmail(user?.email ?? null);
      setUserId(user?.id ?? null);
      if (user) {
        const { data: profile } = await sb.from("profiles")
          .select("display_name,target_level,daily_minutes").eq("id", user.id).maybeSingle();
        setDisplayName(String(profile?.display_name ?? user.user_metadata?.full_name ?? ""));
        if (profile?.target_level === "B2") setTargetLevel("B2");
        if (profile?.daily_minutes) setDailyMinutes(Number(profile.daily_minutes));
      }
      setLoaded(true);
    });
  }, []);

  if (!supabaseConfigured || !supabase) return <NotConfigured onTrain={onTrain} />;
  if (!loaded) return <p className="py-16 text-center font-bold">كنجهّزو ملفك…</p>;
  if (!email || !userId) {
    return (
      <section className="mx-auto mt-6 max-w-2xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-sm sm:p-8">
        <UserRound size={42} className="mx-auto text-[var(--terra)]" />
        <h1 className="font-display mt-3 text-3xl font-black">سجّل الدخول أولًا</h1>
        <p className="mt-2 font-bold text-[var(--dim)]">الملف الشخصي والإعدادات خاصين بالمسجلين. التدرب كزائر باقي مجانيًا.</p>
        <button onClick={onAuth} className={`${primaryCls} mx-auto mt-5 sm:w-auto`}>تسجيل الدخول أو إنشاء حساب</button>
      </section>
    );
  }
  const sb = supabase;

  const save = async () => {
    setBusy(true); setMsg("");
    try { localStorage.setItem("atlas-speech-rate", String(speechRate)); } catch { /* ignore */ }
    const { error } = await sb.from("profiles").upsert({
      id: userId, email, display_name: displayName.trim() || null,
      target_level: targetLevel, daily_minutes: dailyMinutes,
      updated_at: new Date().toISOString(),
    });
    setBusy(false);
    setMsg(error ? "تعذّر حفظ الإعدادات في السحابة. تأكد أن مخطط قاعدة البيانات محدّث." : "تحفظات إعداداتك. بالتوفيق في التدرب!");
    queryClient.invalidateQueries({ queryKey: ["state"] });
  };

  const changePassword = async () => {
    if (newPassword.length < 8) { setMsg("كلمة المرور الجديدة خاصها تكون 8 أحرف على الأقل."); return; }
    setBusy(true); setMsg("");
    const { error } = await sb.auth.updateUser({ password: newPassword });
    setBusy(false); setNewPassword("");
    setMsg(error ? friendlyError(error.message) : "تبدلت كلمة المرور بنجاح.");
  };

  const initial = (displayName.trim() || email).charAt(0).toUpperCase();

  return (
    <div className="mx-auto mt-6 max-w-5xl">
      <header className="zellige overflow-hidden rounded-[2rem] bg-[var(--panel)] p-6 text-[var(--panel-text)] shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/10 font-display text-3xl font-black text-[var(--gold)] ring-1 ring-white/20">
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-display flex items-center gap-2 text-2xl font-black sm:text-3xl">
              <Settings2 size={26} className="shrink-0 text-[var(--gold)]" /> ملفي وإعداداتي
            </h1>
            <p className="mt-1 truncate font-bold opacity-90">مسجل بـ <span dir="ltr">{email}</span> — تقدمك وأخطاؤك محفوظين في حسابك.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-black ring-1 ring-white/20">
              <Target size={15} /> telc {targetLevel}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-black ring-1 ring-white/20">
              <Clock3 size={15} /> {dailyMinutes} دقيقة في اليوم
            </span>
          </div>
        </div>
      </header>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        <SectionCard icon={UserRound} title="الحساب">
          <div>
            <label htmlFor="profile-name" className="mb-1 block font-black">الاسم المعروض</label>
            <input id="profile-name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className={inputCls} placeholder="اسمك" />
          </div>
          <div>
            <span className="mb-1 block font-black">البريد الإلكتروني</span>
            <p dir="ltr" className="flex items-center gap-2 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold text-[var(--dim)]">
              <Mail size={17} className="shrink-0" /> <span className="truncate">{email}</span>
            </p>
          </div>
        </SectionCard>

        <SectionCard icon={Target} title="هدف telc والتدرب">
          <div>
            <span className="mb-1 block font-black">المستوى الهدف</span>
            <Segmented label="المستوى الهدف" value={targetLevel} onChange={setTargetLevel}
              options={[{ value: "B1", label: "telc B1" }, { value: "B2", label: "telc B2" }]} />
          </div>
          <div>
            <label htmlFor="profile-minutes" className="mb-1 block font-black">هدف التدرب اليومي (دقائق)</label>
            <input id="profile-minutes" type="number" min={5} max={600} step={5} value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Math.min(600, Math.max(5, Number(e.target.value) || 30)))} className={inputCls} />
          </div>
          <div>
            <label htmlFor="profile-rate" className="mb-1 flex items-center gap-1.5 font-black">
              <Volume2 size={17} className="text-[var(--accent)]" /> سرعة صوت Hören: <span dir="ltr">{speechRate.toFixed(2)}×</span>
            </label>
            <input id="profile-rate" type="range" min={0.7} max={1.1} step={0.01} value={speechRate}
              onChange={(e) => setSpeechRate(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
            <p className="text-sm font-bold text-[var(--dim)]">هذه السرعة تتحفظ في هاد الجهاز وتستعمل في تمارين الاستماع.</p>
          </div>
        </SectionCard>

        <SectionCard icon={Palette} title="المظهر واللغة">
          <div>
            <span className="mb-1 block font-black">التصميم</span>
            <Segmented label="التصميم" value={design} onChange={setDesign} options={[
              { value: "classic", label: <><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full bg-[#0B2D4E] ring-1 ring-black/10" /> التصميم الحالي</> },
              { value: "peak", label: <><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full bg-[#8E1224] ring-1 ring-black/10" /> عنابي الأطلس</> },
            ]} />
          </div>
          <div>
            <span className="mb-1 block font-black">الوضع</span>
            <Segmented label="الوضع" value={theme} onChange={setTheme} options={[
              { value: "light", label: <><Sun size={16} /> الوضع الأبيض</> },
              { value: "dark", label: <><Moon size={16} /> الوضع الداكن</> },
            ]} />
          </div>
          <div>
            <span className="mb-1 flex items-center gap-1.5 font-black"><Languages size={17} className="text-[var(--accent)]" /> لغة الواجهة</span>
            <Segmented label="لغة الواجهة" value={lang} onChange={setLang} options={[
              { value: "ar", label: "العربية" },
              { value: "de", label: <span data-no-translate>Deutsch</span> },
            ]} />
          </div>
        </SectionCard>

        <SectionCard icon={ShieldCheck} title="الأمان وكلمة المرور">
          <div>
            <label htmlFor="profile-password" className="mb-1 block font-black">تغيير كلمة المرور</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input id="profile-password" type="password" dir="ltr" autoComplete="new-password" value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)} placeholder="كلمة مرور جديدة"
                aria-label="كلمة المرور الجديدة" className={`${inputCls} text-left`} />
              <button disabled={busy} onClick={changePassword} className={`${ghostCls} shrink-0`}>تغيير</button>
            </div>
            <p className="mt-2 text-sm font-bold leading-relaxed text-[var(--dim)]">
              إلا دخلتي بـ Google فقط، تقدر تعيّن كلمة مرور هنا وتستعملها مع بريدك أيضًا.
            </p>
          </div>
          <p className="flex items-start gap-2 rounded-2xl bg-[var(--surface2)] p-3 text-sm font-bold leading-relaxed text-[var(--dim)]">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--accent)]" />
            بياناتك خاصة بيك وحدك، وكل طالب كيشوف تقدمه هو فقط.
          </p>
        </SectionCard>
      </div>

      {msg && <p role="status" className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 font-bold leading-relaxed shadow-sm">{msg}</p>}

      <div className="mt-4 flex flex-col gap-3 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <button disabled={busy} onClick={save} className={`${primaryCls} sm:w-auto sm:px-8`}>{busy ? "كنحفظو…" : "حفظ الإعدادات"}</button>
        <button onClick={onTrain} className={ghostCls}>واصل التدرب</button>
        <button onClick={async () => { await sb.auth.signOut(); queryClient.invalidateQueries({ queryKey: ["state"] }); onAuth(); }}
          className="flex items-center justify-center gap-2 rounded-full border border-[var(--terra)] px-5 py-3 font-black text-[var(--terra)] transition hover:bg-[var(--terra-btn)]/10 sm:ms-auto">
          <LogOut size={17} /> تسجيل الخروج
        </button>
      </div>
      <p className="mt-3 px-2 text-center text-sm font-bold text-[var(--dim)]">
        لحذف حسابك أو طلب نسخة من بياناتك، تواصل معنا من صفحة «اتصل بنا».
      </p>
    </div>
  );
}
