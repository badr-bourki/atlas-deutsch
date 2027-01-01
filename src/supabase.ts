// عميل Supabase: تسجيل الدخول (Google + بريد) وحفظ تقدم كل طالب.
// إلا ما تضبطوش متغيرات البيئة، الموقع كيخدم بوضع زائر: التدريب خدام والحفظ لا.
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && anonKey);
export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(url as string, anonKey as string, { auth: { flowType: "pkce" } })
  : null;

export async function currentUser(): Promise<User | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user ?? null;
}
