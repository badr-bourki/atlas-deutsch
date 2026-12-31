// شريط الحساب: Google أو رابط بريدي، وحالة الزائر بصراحة.
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LogIn, LogOut, Mail, UserRound } from "lucide-react";
import { supabase, supabaseConfigured } from "./supabase";

export function AuthBar() {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setEmail(session?.user.email ?? null);
      queryClient.invalidateQueries({ queryKey: ["state"] });
    });
    return () => sub.subscription.unsubscribe();
  }, [queryClient]);

  const sb = supabase;
  if (!supabaseConfigured || !sb) {
    return (
      <p className="mt-3 rounded-3xl bg-[var(--surface2)] px-4 py-3 text-sm font-bold leading-relaxed">
        راك كتتدرب كزائر: كل التمارين والمحاكاة خدامين، لكن تسجيل الدخول وحفظ التقدم
        يحتاجان إعداد Supabase أولًا (الخطوات في README). حتى يتضبط، نتائجك ما كتتحفظش في السحابة.
      </p>
    );
  }

  if (email) {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-3xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold">
        <UserRound size={17} className="text-[var(--terra)]" />
        <span>مسجّل بـ <span dir="ltr">{email}</span> — تقدمك وأخطاؤك محفوظين في حسابك.</span>
        <button
          onClick={async () => { await sb.auth.signOut(); }}
          className="ms-auto flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-black">
          <LogOut size={15} /> خروج
        </button>
      </div>
    );
  }

  const google = async () => {
    setBusy(true); setMsg("");
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) { setMsg("تعذّر فتح تسجيل Google. تأكد أن Google مفعّل في Supabase Auth."); setBusy(false); }
  };
  const magic = async () => {
    if (!input.trim()) { setMsg("اكتب بريدك الإلكتروني أولًا."); return; }
    setBusy(true); setMsg("");
    const { error } = await sb.auth.signInWithOtp({
      email: input.trim(),
      options: { emailRedirectTo: window.location.origin },
    });
    setBusy(false);
    setMsg(error ? "تعذّر إرسال رابط الدخول. تأكد من البريد وعاود." : "صيفطنا ليك رابط دخول في بريدك — افتحه وغادي ترجع مسجّلًا هنا.");
  };

  return (
    <section aria-label="تسجيل الدخول" className="mt-3 rounded-3xl bg-[var(--surface2)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <p className="flex items-center gap-1.5 text-sm font-black">
          <LogIn size={17} className="text-[var(--terra)]" />
          سجّل الدخول باش يتحفظ تقدمك ودفتر أخطائك — أو واصل كزائر بلا حفظ.
        </p>
        <button disabled={busy} onClick={google}
          className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-black text-[var(--on-accent)] disabled:opacity-40">
          الدخول بـ Google
        </button>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 sm:max-w-xs">
          <label className="sr-only" htmlFor="auth-email">بريدك الإلكتروني</label>
          <input id="auth-email" type="email" dir="ltr" value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="name@email.com"
            className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-bold outline-none focus:border-[var(--accent)]" />
          <button disabled={busy} onClick={magic}
            className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-black disabled:opacity-40">
            <Mail size={15} /> رابط بريدي
          </button>
        </span>
      </div>
      {msg && <p role="status" className="mt-2 text-sm font-bold">{msg}</p>}
    </section>
  );
}
