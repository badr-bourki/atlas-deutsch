// شريط حساب مختصر: الزائر يتدرب مجانًا، والحساب للحفظ والمزامنة والذكاء.
import { useEffect, useState } from "react";
import { LogIn, Sparkles, UserRound, UserRoundPlus } from "lucide-react";
import { supabase, supabaseConfigured, fetchDisplayName } from "./supabase";

export function AuthBar({ onAuth, onProfile }: { onAuth: () => void; onProfile: () => void }) {
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    const apply = (user: { email?: string | null } | null | undefined) => {
      setEmail(user?.email ?? null);
      if (user) fetchDisplayName(user as never).then(setName).catch(() => setName(null));
      else setName(null);
    };
    supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => apply(session?.user));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) {
    return (
      <section aria-label="حالة الزائر" className="mt-3 flex flex-wrap items-center gap-2 rounded-3xl bg-[var(--surface2)] px-4 py-3 text-sm font-bold leading-relaxed">
        <Sparkles size={17} className="shrink-0 text-[var(--terra)]" />
        <span className="min-w-0 flex-1">
          راك كتتدرب كزائر مجانًا: كل التمارين والمحاكاة خدامين. الحسابات وحفظ التقدم والذكاء قيد التفعيل، ونتائج الزائر ما كتتحفظش في السحابة.
        </span>
        <button onClick={onAuth} className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-black">
          <UserRoundPlus size={15} /> الحسابات
        </button>
      </section>
    );
  }

  if (email) {
    return (
      <section aria-label="حسابك" className="mt-3 flex flex-wrap items-center gap-2 rounded-3xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold">
        <UserRound size={17} className="text-[var(--terra)]" />
        {name
          ? <span>مرحبًا، <span data-no-translate>{name.split(/\s+/)[0]}</span> — تقدمك وأخطاؤك محفوظين في حسابك.</span>
          : <span>مرحبًا بك! أضف اسمك في «ملفي» باش نرحّبو بيك باسمك — تقدمك وأخطاؤك محفوظين في حسابك.</span>}
        <button onClick={onProfile}
          className="ms-auto rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-black">
          ملفي وإعداداتي
        </button>
      </section>
    );
  }

  return (
    <section aria-label="تسجيل الدخول" className="mt-3 flex flex-wrap items-center gap-2 rounded-3xl bg-[var(--surface2)] px-4 py-3 text-sm font-bold">
      <LogIn size={17} className="shrink-0 text-[var(--terra)]" />
      <span className="min-w-0 flex-1">
        التدرب مجاني كزائر. أنشئ حسابًا غير باش يتحفظ تقدمك ودفتر أخطائك وتستعمل الذكاء.
      </span>
      <button onClick={onAuth}
        className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 font-black text-[var(--on-accent)]">
        دخول / إنشاء حساب
      </button>
    </section>
  );
}
