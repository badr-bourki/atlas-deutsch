// طبقة البيانات في النسخة السحابية:
// - الحفظ (تقدم/أخطاء/مراجعة/PDF) في Supabase لكل طالب مسجّل، محمي بـ RLS.
// - الزائر كيتدرب وكيشوف نتائجه، لكن ما كيتحفظ ليه والو في السحابة.
// - الذكاء (تصحيح/تقييم/ياسمين/أطلس) عبر مسار خادم Vercel ‏/api/ai بمفتاح Gemini خادمي فقط.
import { supabase, supabaseConfigured, currentUser, fetchDisplayName } from "./supabase";

export type Level = "B1" | "B2";

export interface Attempt {
  id: number; level: Level; section: string; exerciseId: string; exerciseTitle: string;
  mode: "practice" | "mock"; correct: number; total: number; points: number;
  maxPoints: number; createdAt: string;
}
export interface State {
  isOwner: boolean; // في النسخة السحابية: طالب مسجّل يقدر يرفع PDF ديالو
  personal: boolean;
  authConfigured: boolean;
  userEmail: string | null;
  userName: string | null;
  attempts: Attempt[];
  writings: { id: number; level: Level; taskTitle: string; wordCount: number; score: number; createdAt: string }[];
  errors: {
    id: number; level: Level; section: string; exerciseTitle: string; question: string;
    yourAnswer: string; correctAnswer: string; explainAr: string; mastered: boolean; createdAt: string;
  }[];
  pdfs: { id: number; title: string; level: string; section: string; sizeBytes: number; url: string; createdAt: string }[];
  memo: { itemId: string; status: "known" | "again"; intervalDays: number; dueAt: string }[];
}
export interface WritingFeedback {
  score45: number; verdictAr: string;
  criteria: { nameDe: string; nameAr: string; commentAr: string }[];
  leitpunkte: { point: string; covered: boolean; commentAr: string }[];
  corrections: { original: string; corrected: string; explainAr: string }[];
  improvedVersion: string; tipsAr: string[];
}
export interface SpeakingFeedback {
  score25: number; verdictAr: string; strengthsAr: string[];
  corrections: { original: string; corrected: string; explainAr: string }[];
  betterPhrases: { phraseDe: string; meaningAr: string }[]; tipsAr: string[];
}
export interface PartnerTurn {
  replyDe: string; replyGlossAr: string;
  corrections: { original: string; corrected: string; explainAr: string }[];
  redemittel: { de: string; ar: string }; encouragementAr: string;
}
export interface ConversationFeedback {
  score75: number; verdictAr: string;
  criteria: { nameDe: string; nameAr: string; score15: number; commentAr: string }[];
  strengthsAr: string[];
  corrections: { original: string; corrected: string; explainAr: string }[];
  nextStepAr: string;
}

interface ApiMap {
  getState: State;
  correctWriting: { feedback: WritingFeedback; wordCount: number };
  evaluateSpeaking: { feedback: SpeakingFeedback };
  askAtlas: { answerAr: string; refusedReveal: boolean };
  partnerTurn: PartnerTurn;
  evaluateConversation: { saved: boolean; feedback: ConversationFeedback };
}
export type ApiResponse<_T, K extends keyof ApiMap> = ApiMap[K];

const emptyState = (userEmail: string | null = null): State => ({
  isOwner: false, personal: false, authConfigured: supabaseConfigured, userEmail, userName: null,
  attempts: [], writings: [], errors: [], pdfs: [], memo: [],
});

// لغة الواجهة الحالية: تُقرأ من localStorage ‏(atlas-lang) عند كل استدعاء،
// وتُرسل lang داخل payload كل callAi باش يجاوب الذكاء بنفس لغة الواجهة.
export type UiLang = "ar" | "de";
export function uiLang(): UiLang {
  try {
    return localStorage.getItem("atlas-lang") === "de" ? "de" : "ar";
  } catch {
    return "ar";
  }
}
const msg = (lang: UiLang, ar: string, de: string): string => (lang === "de" ? de : ar);

async function callAi<T>(kind: string, payload: unknown): Promise<T> {
  const lang = uiLang();
  // نموذج الموقع: التدرب مجاني للزائر، والذكاء للمسجلين فقط.
  if (!supabaseConfigured || !supabase) {
    throw new Error(msg(lang,
      "ميزات الذكاء ما مفعّلاش بعد في هاد النسخة: خاص صاحب الموقع يكمل ربط الحسابات والذكاء. التدرب العادي والمحاكاة خدامين كزائر.",
      "Die KI-Funktionen sind in dieser Version noch nicht aktiviert: Der Website-Betreiber muss die Anbindung von Konten und KI noch abschließen. Normales Üben und Simulationen funktionieren als Gast."));
  }
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData.session?.access_token;
  if (!token) {
    throw new Error(msg(lang,
      "سجّل الدخول أو أنشئ حسابًا باش تستعمل الذكاء: تصحيح Schreiben وتقييم Sprechen ومساعد أطلس وياسمين. التدرب العادي باقي مجانيًا كزائر.",
      "Melde dich an oder erstelle ein Konto, um die KI zu nutzen: Schreiben-Korrektur, Sprechen-Bewertung, Atlas-Assistent und Yasmin. Normales Üben bleibt als Gast kostenlos."));
  }
  const payloadWithLang = payload && typeof payload === "object" && !Array.isArray(payload)
    ? { ...(payload as Record<string, unknown>), lang }
    : { value: payload, lang };
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ kind, payload: payloadWithLang }),
    });
  } catch {
    throw new Error(msg(lang,
      "تعذّر الاتصال بخادم الذكاء. تأكد من الإنترنت وعاود المحاولة.",
      "Die Verbindung zum KI-Server ist fehlgeschlagen. Prüfe deine Internetverbindung und versuche es erneut."));
  }
  const data = (await res.json().catch(() => null)) as { result?: T; error?: string } | null;
  if (!res.ok || !data?.result) {
    throw new Error(data?.error ?? msg(lang,
      "وقع مشكل في خادم الذكاء. عاود المحاولة بعد شوية.",
      "Auf dem KI-Server ist ein Problem aufgetreten. Versuche es in Kürze erneut."));
  }
  return data.result;
}

async function saveAttemptRow(args: Omit<Attempt, "id" | "createdAt">): Promise<number> {
  const user = await currentUser();
  if (!supabase || !user) return 0; // زائر: النتيجة تبان ليه، بلا حفظ سحابي
  const { data, error } = await supabase.from("attempts").insert({
    user_id: user.id, level: args.level, section: args.section,
    exercise_id: args.exerciseId, exercise_title: args.exerciseTitle, mode: args.mode,
    correct: args.correct, total: args.total, points: args.points, max_points: args.maxPoints,
  }).select("id").single();
  if (error) return 0;
  // ملخص تقدم سريع لكل قسم (آخر نتيجة + عدد المحاولات)
  await supabase.from("progress").upsert({
    user_id: user.id, level: args.level, section: args.section,
    last_points: args.points, last_max_points: args.maxPoints,
    updated_at: new Date().toISOString(),
  }, { onConflict: "user_id,level,section" });
  return Number(data?.id ?? 0);
}

async function saveErrorRows(
  level: Level, section: string, exerciseTitle: string,
  items: { question: string; yourAnswer: string; correctAnswer: string; explainAr: string }[],
): Promise<number> {
  const user = await currentUser();
  if (!supabase || !user || items.length === 0) return 0;
  const { data: existing } = await supabase.from("mistakes")
    .select("question").eq("user_id", user.id).eq("level", level);
  const seen = new Set((existing ?? []).map((e: { question: string }) => e.question));
  const fresh = items.filter((i) => !seen.has(i.question)).map((i) => ({
    user_id: user.id, level, section, exercise_title: exerciseTitle,
    question: i.question, your_answer: i.yourAnswer,
    correct_answer: i.correctAnswer, explain_ar: i.explainAr,
  }));
  if (fresh.length === 0) return 0;
  const { error } = await supabase.from("mistakes").insert(fresh);
  return error ? 0 : fresh.length;
}

export const api = {
  async getState(_args: Record<string, never>): Promise<State> {
    const user = await currentUser();
    if (!supabase || !user) return emptyState(user?.email ?? null);
    const [attempts, writings, mistakes, reviews, pdfFiles, userName] = await Promise.all([
      supabase.from("attempts").select("*").eq("user_id", user.id).order("id", { ascending: false }).limit(200),
      supabase.from("writings").select("id,level,task_title,word_count,score,created_at").eq("user_id", user.id).order("id", { ascending: false }).limit(50),
      supabase.from("mistakes").select("*").eq("user_id", user.id).order("id", { ascending: false }).limit(300),
      supabase.from("review_items").select("*").eq("user_id", user.id).limit(200),
      supabase.from("pdf_files").select("*").eq("user_id", user.id).order("id", { ascending: false }).limit(100),
      fetchDisplayName(user),
    ]);
    const pdfs = await Promise.all((pdfFiles.data ?? []).map(async (p: Record<string, unknown>) => {
      const { data } = await supabase!.storage.from("pdfs").createSignedUrl(String(p.storage_path), 3600);
      return {
        id: Number(p.id), title: String(p.title), level: String(p.level), section: String(p.section),
        sizeBytes: Number(p.size_bytes), url: data?.signedUrl ?? "",
        createdAt: String(p.created_at),
      };
    }));
    return {
      isOwner: true, personal: true, authConfigured: true, userEmail: user.email ?? null, userName,
      attempts: (attempts.data ?? []).map((a: Record<string, unknown>) => ({
        id: Number(a.id), level: a.level as Level, section: String(a.section),
        exerciseId: String(a.exercise_id), exerciseTitle: String(a.exercise_title),
        mode: a.mode as "practice" | "mock", correct: Number(a.correct), total: Number(a.total),
        points: Number(a.points), maxPoints: Number(a.max_points), createdAt: String(a.created_at),
      })),
      writings: (writings.data ?? []).map((w: Record<string, unknown>) => ({
        id: Number(w.id), level: w.level as Level, taskTitle: String(w.task_title),
        wordCount: Number(w.word_count), score: Number(w.score), createdAt: String(w.created_at),
      })),
      errors: (mistakes.data ?? []).map((e: Record<string, unknown>) => ({
        id: Number(e.id), level: e.level as Level, section: String(e.section),
        exerciseTitle: String(e.exercise_title), question: String(e.question),
        yourAnswer: String(e.your_answer), correctAnswer: String(e.correct_answer),
        explainAr: String(e.explain_ar), mastered: Boolean(e.mastered), createdAt: String(e.created_at),
      })),
      pdfs,
      memo: (reviews.data ?? []).map((m: Record<string, unknown>) => ({
        itemId: String(m.item_id), status: m.status as "known" | "again",
        intervalDays: Number(m.interval_days), dueAt: String(m.due_at),
      })),
    };
  },

  async saveAttempt(args: Omit<Attempt, "id" | "createdAt">): Promise<{ id: number }> {
    return { id: await saveAttemptRow(args) };
  },

  async correctWriting(args: {
    level: Level; taskId: string; taskTitle: string; situationDe: string;
    leitpunkte: string[]; minWords: number; mode?: "practice" | "mock"; text: string;
  }): Promise<{ feedback: WritingFeedback; wordCount: number }> {
    const wordCount = args.text.trim().split(/\s+/).filter(Boolean).length;
    const feedback = await callAi<WritingFeedback>("correctWriting", args);
    const user = await currentUser();
    if (supabase && user) {
      await supabase.from("writings").insert({
        user_id: user.id, level: args.level, task_id: args.taskId, task_title: args.taskTitle,
        text: args.text, word_count: wordCount, score: feedback.score45,
        feedback: feedback as unknown as Record<string, unknown>,
      });
      await saveAttemptRow({
        level: args.level, section: "Schreiben", exerciseId: args.taskId,
        exerciseTitle: `Schreiben — ${args.taskTitle}`, mode: args.mode ?? "practice",
        correct: Math.round(feedback.score45), total: 45, points: feedback.score45, maxPoints: 45,
      });
    }
    return { feedback, wordCount };
  },

  async evaluateSpeaking(args: {
    level: Level; teilTitle: string; taskDe: string; text: string;
  }): Promise<{ feedback: SpeakingFeedback }> {
    return { feedback: await callAi<SpeakingFeedback>("evaluateSpeaking", args) };
  },

  async askAtlas(args: {
    level: Level; section: string; titleAr: string; contextDe: string;
    answered: boolean; question: string;
  }): Promise<{ answerAr: string; refusedReveal: boolean }> {
    return callAi("askAtlas", args);
  },

  async partnerTurn(args: {
    level: Level; mode: "free" | "exam"; contextDe: string; teil: number;
    correctionMode: boolean;
    history: { role: "partner" | "student"; text: string }[]; studentText: string;
  }): Promise<PartnerTurn> {
    return callAi("partnerTurn", args);
  },

  async evaluateConversation(args: {
    level: Level; mode: "free" | "exam"; contextAr: string; sessionId: string;
    transcript: { role: "partner" | "student"; text: string }[];
  }): Promise<{ saved: boolean; feedback: ConversationFeedback }> {
    const feedback = await callAi<ConversationFeedback>("evaluateConversation", args);
    const user = await currentUser();
    let saved = false;
    if (supabase && user) {
      await saveAttemptRow({
        level: args.level, section: "Sprechen", exerciseId: args.sessionId,
        exerciseTitle: `شريك المحادثة — ${args.contextAr}`.slice(0, 160),
        mode: args.mode === "exam" ? "mock" : "practice",
        correct: Math.round(feedback.score75), total: 75, points: feedback.score75, maxPoints: 75,
      });
      await saveErrorRows(args.level, "Sprechen", `شريك المحادثة — ${args.contextAr}`.slice(0, 160),
        feedback.corrections.map((c) => ({
          question: `شريك المحادثة: ${c.original}`.slice(0, 600),
          yourAnswer: c.original.slice(0, 600), correctAnswer: c.corrected.slice(0, 600),
          explainAr: c.explainAr.slice(0, 600),
        })));
      saved = true;
    }
    return { saved, feedback };
  },

  async uploadPdf(args: {
    title: string; level: "B1" | "B2" | "عام"; section: string; dataBase64: string; mimeType: string;
  }): Promise<{ id: number }> {
    const lang = uiLang();
    const user = await currentUser();
    if (!supabase || !user) throw new Error(msg(lang,
      "سجّل الدخول أولًا باش ترفع ملفاتك وتحفظها في حسابك.",
      "Melde dich zuerst an, um deine Dateien hochzuladen und in deinem Konto zu speichern."));
    if (args.mimeType !== "application/pdf") throw new Error(msg(lang,
      "الملف يجب أن يكون PDF",
      "Die Datei muss eine PDF-Datei sein"));
    const binary = atob(args.dataBase64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    if (bytes.length < 5 || String.fromCharCode(...bytes.subarray(0, 4)) !== "%PDF") {
      throw new Error(msg(lang,
        "هذا الملف ليس PDF صالحًا",
        "Diese Datei ist keine gültige PDF-Datei"));
    }
    const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.pdf`;
    const { error: upErr } = await supabase.storage.from("pdfs")
      .upload(path, new Blob([bytes], { type: "application/pdf" }), { contentType: "application/pdf" });
    if (upErr) throw new Error(msg(lang,
      "تعذّر رفع الملف. تأكد أن Bucket باسم pdfs موجود في Supabase (انظر supabase/schema.sql).",
      "Die Datei konnte nicht hochgeladen werden. Stelle sicher, dass in Supabase ein Bucket namens pdfs existiert (siehe supabase/schema.sql)."));
    const { data, error } = await supabase.from("pdf_files").insert({
      user_id: user.id, title: args.title, level: args.level, section: args.section,
      storage_path: path, size_bytes: bytes.length,
    }).select("id").single();
    if (error) throw new Error(msg(lang,
      "ترفع الملف لكن تعذّر تسجيله. عاود المحاولة.",
      "Die Datei wurde hochgeladen, konnte aber nicht registriert werden. Versuche es erneut."));
    return { id: Number(data?.id ?? 0) };
  },

  async deletePdf(args: { id: number }): Promise<{ ok: boolean }> {
    const user = await currentUser();
    if (!supabase || !user) return { ok: false };
    const { data } = await supabase.from("pdf_files").select("storage_path")
      .eq("id", args.id).eq("user_id", user.id).single();
    if (data?.storage_path) await supabase.storage.from("pdfs").remove([data.storage_path]);
    await supabase.from("pdf_files").delete().eq("id", args.id).eq("user_id", user.id);
    return { ok: true };
  },

  async saveErrors(args: {
    level: Level; section: string; exerciseTitle: string;
    items: { question: string; yourAnswer: string; correctAnswer: string; explainAr: string }[];
  }): Promise<{ added: number }> {
    return { added: await saveErrorRows(args.level, args.section, args.exerciseTitle, args.items) };
  },

  async toggleErrorMastered(args: { id: number; mastered: boolean }): Promise<{ ok: boolean }> {
    const user = await currentUser();
    if (!supabase || !user) return { ok: false };
    await supabase.from("mistakes").update({ mastered: args.mastered })
      .eq("id", args.id).eq("user_id", user.id);
    return { ok: true };
  },

  async deleteError(args: { id: number }): Promise<{ ok: boolean }> {
    const user = await currentUser();
    if (!supabase || !user) return { ok: false };
    await supabase.from("mistakes").delete().eq("id", args.id).eq("user_id", user.id);
    return { ok: true };
  },

  async markMemo(args: { itemId: string; result: "known" | "again" }): Promise<{
    ok: boolean; status: "known" | "again"; intervalDays: number; dueAt: string;
  }> {
    const now = new Date();
    const user = await currentUser();
    if (!supabase || !user) {
      // زائر: الواجهة تحفظ علاماته في متصفحه فقط
      return { ok: false, status: args.result, intervalDays: 1, dueAt: new Date(now.getTime() + 86400000).toISOString() };
    }
    const { data: existing } = await supabase.from("review_items").select("*")
      .eq("user_id", user.id).eq("item_id", args.itemId).maybeSingle();
    const steps = [1, 3, 7, 14, 30];
    let intervalDays = 1;
    if (args.result === "known") {
      const prev = existing?.status === "known" ? Number(existing.interval_days) : 0;
      intervalDays = steps.find((d) => d > prev) ?? 30;
    }
    const dueAt = new Date(now.getTime() + intervalDays * 86400000);
    await supabase.from("review_items").upsert({
      user_id: user.id, item_id: args.itemId, status: args.result,
      interval_days: intervalDays, due_at: dueAt.toISOString(), updated_at: now.toISOString(),
    }, { onConflict: "user_id,item_id" });
    return { ok: true, status: args.result, intervalDays, dueAt: dueAt.toISOString() };
  },
};
