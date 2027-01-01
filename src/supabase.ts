// عميل Supabase: تسجيل الدخول (Google + بريد) وحفظ تقدم كل طالب.
// إلا ما تضبطوش متغيرات البيئة، الموقع كيخدم بوضع زائر: التدريب خدام والحفظ لا.
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && anonKey);
export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(url as string, anonKey as string, { auth: { flowType: "pkce" } })
  : null;

// اسم المستخدم للترحيب: من ملف الطالب أولًا، ثم بيانات Google/التسجيل.
// البريد لا يُستعمل بديلًا عن الاسم أبدًا في الترحيب.
export function nameFromMetadata(user: User | null): string | null {
  const m = user?.user_metadata ?? {};
  for (const k of ["full_name", "name", "display_name"]) {
    const v = typeof m[k] === "string" ? m[k].trim() : "";
    if (v) return v;
  }
  return null;
}

export async function fetchDisplayName(user: User | null): Promise<string | null> {
  if (!supabase || !user) return null;
  try {
    const { data } = await supabase.from("profiles")
      .select("display_name").eq("id", user.id).maybeSingle();
    const v = typeof data?.display_name === "string" ? data.display_name.trim() : "";
    if (v) return v;
  } catch { /* نكمل ببيانات الحساب */ }
  return nameFromMetadata(user);
}

export async function currentUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user ?? null;
}
