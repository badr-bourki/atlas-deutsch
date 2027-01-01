// مساعد أطلس داخل التمرين: تلميحات متدرجة من بيانات التمرين نفسه (تخدم حتى بلا ذكاء)
// + سؤال حر لأطلس عبر مسار الذكاء الموجود. يظهر في التدريب فقط — الامتحانات بلا مساعد.
import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useMutation } from "@tanstack/react-query";
import { X, Send, Lightbulb, Eye, Sparkles, Check } from "lucide-react";
import { api } from "./api";
import { Lion, type LionMood } from "./Lion";
import type { Exercise, Level, SpeakingCard, WritingTask } from "./content";


interface Hint {
  titleAr: string;
  bodyAr: string;
  quoteDe?: string;
  quoteLabelAr?: string;
  highlight?: string; // جملة تُظلَّل في نص التمرين نفسه
}

/* ================= أدوات استخراج من بيانات التمرين ================= */

const STOP = new Set([
  "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer",
  "und", "oder", "aber", "ist", "sind", "war", "waren", "hat", "haben", "wird", "werden",
  "ich", "du", "er", "sie", "es", "wir", "ihr", "man", "sich", "nicht", "auch", "noch",
  "mit", "von", "für", "auf", "bei", "nach", "vor", "über", "unter", "zwischen", "durch",
  "als", "wie", "was", "wer", "wo", "wann", "warum", "welche", "welcher", "welches",
  "dass", "weil", "wenn", "ob", "zu", "zum", "zur", "im", "am", "an", "in", "aus",
  "sehr", "mehr", "viel", "viele", "nur", "schon", "dann", "da", "so", "ja", "nein",
  "kann", "können", "muss", "müssen", "soll", "sollen", "will", "wollen", "darf",
  "dieser", "diese", "dieses", "jeder", "jede", "alle", "kein", "keine", "keinen",
  "mein", "meine", "sein", "seine", "ihre", "ihrem", "ihren", "uns", "euch", "ihm",
  "text", "lücke", "aufgabe", "richtig", "falsch",
]);

function wordsOf(text: string): string[] {
  return text.match(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]*/g) ?? [];
}

function keywords(text: string, n = 6): string[] {
  const score = new Map<string, { form: string; s: number }>();
  for (const w of wordsOf(text)) {
    const low = w.toLowerCase();
    if (w.length < 4 || STOP.has(low)) continue;
    const cur = score.get(low) ?? { form: w, s: 0 };
    cur.s += 1 + (/^[A-ZÄÖÜ]/.test(w) ? 2 : 0) + (w.length >= 8 ? 1 : 0);
    if (/^[A-ZÄÖÜ]/.test(w)) cur.form = w;
    score.set(low, cur);
  }
  return [...score.values()].sort((a, b) => b.s - a.s).slice(0, n).map((v) => v.form);
}

function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 15);
}

function overlap(a: string, b: string): number {
  const setB = new Set(wordsOf(b).map((w) => w.toLowerCase()));
  return wordsOf(a).filter((w) => w.length >= 4 && setB.has(w.toLowerCase())).length;
}

const SKIP_HEADINGS = ["Überschriften", "Anzeigen", "Wörter"];

function keySentence(ex: Exercise, qi: number): string | null {
  const blocks = ex.passage ?? [];
  if (!blocks.length) return null;
  if (ex.section === "Lesen" && ex.teil === 1) {
    const block = blocks[qi + 1] ?? blocks[1];
    if (!block) return null;
    const sents = sentencesOf(block.text);
    if (!sents.length) return null;
    return sents.reduce((best, s) =>
      keywords(s, 20).length > keywords(best, 20).length ? s : best, sents[0] ?? "");
  }
  if (ex.section === "Sprachbausteine") {
    const marker = `(${qi + 1})`;
    for (const b of blocks) {
      if (SKIP_HEADINGS.includes(b.heading ?? "")) continue;
      const hit = sentencesOf(b.text).find((s) => s.includes(marker));
      if (hit) return hit;
      const line = b.text.split("\n").find((l) => l.includes(marker));
      if (line) return line.trim();
    }
    return null;
  }
  const q = ex.questions[qi];
  if (!q) return null;
  let best: string | null = null;
  let bestScore = 0;
  for (const b of blocks) {
    if (SKIP_HEADINGS.includes(b.heading ?? "")) continue;
    for (const s of sentencesOf(b.text)) {
      const sc = overlap(q.prompt, s) * 2 + overlap(q.options.join(" "), s);
      if (sc > bestScore) { bestScore = sc; best = s; }
    }
  }
  return best;
}

function letterLines(ex: Exercise): Map<string, string> {
  const map = new Map<string, string>();
  for (const b of ex.passage ?? []) {
    for (const line of b.text.split("\n")) {
      const m = line.match(/^([a-z])\)\s*(.+)$/);
      if (m?.[1] && m[2]) map.set(m[1], m[2]);
    }
  }
  return map;
}

function gapContext(ex: Exercise, qi: number): { before: string; after: string } | null {
  const marker = `(${qi + 1})`;
  for (const b of ex.passage ?? []) {
    const idx = b.text.indexOf(marker);
    if (idx < 0) continue;
    const rest = b.text.slice(idx + marker.length).replace(/^\s*___/, "");
    return {
      before: b.text.slice(Math.max(0, idx - 70), idx).replace(/\n/g, " ").trim(),
      after: rest.slice(0, 70).replace(/\n/g, " ").trim(),
    };
  }
  return null;
}

const CONNECTORS = new Set(["weil", "denn", "obwohl", "dass", "ob", "wenn", "als", "damit", "trotzdem", "außerdem", "deshalb", "jedoch", "sondern", "aber", "bevor", "nachdem", "während", "seitdem", "falls", "sonst", "dennoch", "deswegen", "trotz", "wegen", "um", "zu", "sodass", "sobald", "bis", "seit"]);
const PREPS = new Set(["an", "auf", "für", "über", "mit", "bei", "von", "in", "im", "am", "ans", "ins", "vom", "zum", "zur", "durch", "gegen", "ohne", "nach", "vor", "zwischen", "unter", "neben", "hinter", "aus", "seit", "bis", "entlang", "gegenüber"]);
const ARTICLES = new Set(["der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines", "kein", "keine", "keinen", "keinem", "dieser", "diese", "dieses", "jeder", "jede"]);
const AUX = new Set(["ist", "sind", "war", "waren", "hat", "haben", "habe", "hast", "bin", "bist", "seid", "wird", "werden", "wurde", "wurden", "kann", "können", "muss", "müssen", "darf", "dürfen", "soll", "sollen", "will", "wollen", "möchte", "möchten", "würde", "würden", "wäre", "wären", "hätte", "hätten", "sei", "seien"]);

function gapRule(ex: Exercise, qi: number): { kindAr: string; ruleAr: string } {
  const q = ex.questions[qi];
  const opts = (q?.options ?? []).map((o) => o.toLowerCase());
  const ctx = gapContext(ex, qi);
  const beforeWord = (wordsOf(ctx?.before ?? "").pop() ?? "").toLowerCase();
  const afterWord = (wordsOf(ctx?.after ?? "")[0] ?? "").toLowerCase();
  if (opts.length >= 10) {
    // بنك كلمات: نوع الكلمة الناقصة من موقع الفراغ
    if (["der", "die", "das", "den", "dem", "ein", "eine", "einen", "einem", "einer", "keine", "keinen", "meine", "meinen", "ihre", "seine"].includes(beforeWord))
      return { kindAr: "اسم (Nomen)", ruleAr: "قبل الفراغ أداة تعريف، إذن الناقص اسم. شوف جنس الأداة (der/die/das) وحالة الإعراب، واستبعد من البنك كل ما ليس اسمًا، ثم جرّب الأسماء الباقية مع الفعل اللي قبلها: التركيبة الثابتة (Kollokation) هي اللي كتحسم." };
    if (["zu", "kann", "können", "muss", "müssen", "darf", "soll", "will", "möchte", "werden", "wird"].includes(beforeWord))
      return { kindAr: "فعل في المصدر (Infinitiv)", ruleAr: "قبل الفراغ فعل مساعد أو zu، إذن الناقص فعل في المصدر كيمشي لآخر الجملة. استبعد الأسماء والصفات من البنك، وجرّب الأفعال الباقية: شوف واش المعنى كيتناسب مع باقي الجملة." };
    if (["ist", "sind", "war", "waren", "bleibt", "bleiben", "wird", "werden", "sehr", "so", "zu", "nicht"].includes(beforeWord))
      return { kindAr: "صفة أو حال (Adjektiv/Adverb)", ruleAr: "الفراغ بعد فعل كينونة (sein/bleiben) أو ظرف، إذن الناقص صفة أو حال يصف الحال. استبعد الأسماء والأفعال من البنك، وجرّب الصفات الباقية مع معنى الجملة كاملة." };
    return { kindAr: "كلمة من بنك الكلمات", ruleAr: "حدّد أولًا نوع الكلمة الناقصة من موقع الفراغ: بعد أداة تعريف اسم، بعد فعل مساعد مصدر، بعد sein صفة. ثم استبعد من البنك كل كلمة من نوع آخر، وجرّب الباقي في الجملة بصوت عالٍ: التركيبة الثابتة مع الكلمة اللي قبل الفراغ أو بعده هي الحاسمة. وتذكّر: كل كلمة تُستعمل مرة واحدة فقط." };
  }
  if (opts.some((o) => CONNECTORS.has(o)))
    return { kindAr: "رابط جمل (Konnektor)", ruleAr: "هنا الفراغ رابط. القاعدة الحاسمة هي بلاصة الفعل: weil وdass وobwohl وob وwenn وals كيرسلو الفعل المصرّف لآخر الجملة الفرعية، أما denn وaber وtrotzdem وdeshalb فالفعل كيبقى في البلاصة الثانية. شوف فين كاين الفعل في الجملة، واش المعنى سبب ولا تناقض ولا شرط، وغادي يبقى غير رابط واحد مناسب." };
  if (opts.some((o) => PREPS.has(o)))
    return { kindAr: "حرف جر (Präposition)", ruleAr: "هنا الفراغ حرف جر. بزاف ديال الأفعال والصفات عندهم حرف جر ثابت خاص بهم (sich freuen auf/über، sich interessieren für، warten auf…) — شوف الفعل اللي قبل الفراغ. وإلا كان تعبير وقت أو مكان، تذكّر الثوابت: am Wochenende، im Sommer، in der Stadt. وزيد تأكد من حالة الإعراب بعد حرف الجر." };
  if (opts.some((o) => ARTICLES.has(o)))
    return { kindAr: "أداة تعريف أو ضمير", ruleAr: "هنا الفراغ أداة أو ضمير. حدّد جنس الاسم اللي بعد الفراغ (der/die/das) وحالته: فاعل Nominativ، مفعول مباشر Akkusativ، أو بعد حرف جر Dativ. النهاية الصحيحة كتتحدد بهاد جوج: الجنس + الحالة." };
  if (opts.some((o) => AUX.has(o)))
    return { kindAr: "فعل مساعد أو فعل مصرّف", ruleAr: "هنا الفراغ فعل. شوف إشارة الزمن في الجملة (gestern، letzte Woche = ماضٍ؛ morgen، nächste Woche = مستقبل)، والفاعل شكون (ich/du/er/wir) باش تطابق النهاية، وواش كاين اسم مفعول (Partizip) في آخر الجملة كيطلب haben أو sein في Perfekt، أو مصدر كيطلب فعلًا مساعدًا (Modalverb)." };
  void afterWord;
  return { kindAr: "كلمة ناقصة في الجملة", ruleAr: "قرا الجملة كاملة وحدّد شنو ناقصها: فعل؟ اسم؟ صفة؟ شوف الكلمة اللي قبل الفراغ واللي بعده، وجرّب كل خيار بصوت عالٍ في الجملة — الخيار اللي كيكسر القاعدة أو المعنى استبعدو." };
}

function questionTypeAr(prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.startsWith("warum") || p.includes(" warum ")) return "السؤال كيسول على السبب (Warum): دور في النص على weil أو denn أو deshalb.";
  if (p.startsWith("wer")) return "السؤال كيسول على الشخص (Wer): دور على الأسماء والضمائر.";
  if (p.startsWith("wann") || p.includes("wie lange") || p.includes("wie oft")) return "السؤال كيسول على الوقت أو المدة: دور على الأرقام والأيام والساعات.";
  if (p.startsWith("wo")) return "السؤال كيسول على المكان (Wo/Wohin): دور على أسماء الأماكن وحروف الجر.";
  if (p.startsWith("wie viel") || p.includes("kosten") || p.includes("preis")) return "السؤال كيسول على الثمن أو العدد: دور على الأرقام واليورو.";
  if (p.startsWith("welche")) return "السؤال كيسول «أيّ» (Welche): قارن الخيارات واحدًا واحدًا مع النص.";
  if (p.startsWith("was")) return "السؤال كيسول على الشيء أو الحدث (Was): دور على الفعل الرئيسي في الجملة المفتاحية.";
  return "حدّد أولًا شنو كيسول السؤال بالضبط، ثم دور على كلماته المفتاحية في النص.";
}

/* ================= بناء التلميحات لكل قسم ================= */

function exerciseHints(ex: Exercise, qi: number, checked: boolean, answers: (number | null)[]): Hint[] {
  const q = ex.questions[qi];
  if (!q) return [];
  const key = keySentence(ex, qi);
  const kw = keywords(q.prompt, 6);
  const kwText = kw.length ? kw.join(" · ") : keywords(ex.passage?.map((b) => b.text).join(" ") ?? q.prompt, 6).join(" · ");

  if (checked) {
    return [
      { titleAr: "الشرح بالدارجة", bodyAr: q.explainAr },
      {
        titleAr: "الجملة المفتاحية",
        bodyAr: key ? "هادي هي الجملة اللي فيها الدليل في النص — ظلّلتها ليك. في الامتحان، دور دائمًا على جملة بحالها قبل ما تختار." : "راجع النص أو نص الاستماع الكامل وقارن كل خيار بالدليل.",
        quoteDe: key ?? undefined, quoteLabelAr: "الدليل من النص", highlight: key ?? undefined,
      },
      { titleAr: "ثبّتها", bodyAr: "غطّي الجواب وحاول تعاود تجاوب من ذاكرتك، ثم علّم على هاد السؤال في دفتر الأخطاء ملي تثبت عندك. التكرار المتباعد هو اللي كيحوّل الخطأ لنقطة في الامتحان." },
    ];
  }

  if (ex.section === "Hören") {
    const traps: string[] = [];
    const statement = q.prompt.replace(/^\d+\.\s*/, "");
    if (/\b(nicht|kein|keine|nie|niemals)\b/i.test(statement)) traps.push("كاين نفي في العبارة (nicht/kein) — انتبه واش الصوت كيأكدو ولا كينفيه");
    if (/\d|uhr|euro|prozent/i.test(statement)) traps.push("كاين رقم أو وقت أو ثمن — هاد التفصيل بالضبط هو اللي كيتبدّل غالبًا");
    if (/\b(nur|auch|schon|noch|immer|alle)\b/i.test(statement)) traps.push("كلمات بحال nur/auch/immer كتغيّر المعنى كامل — سمعها مزيان");
    return [
      {
        titleAr: "اشرح لي العبارة والكلمات المفتاحية",
        bodyAr: `قبل ما تسمع، قرا العبارة وحدّد شنو خاصك تأكد منو. الكلمات المفتاحية اللي غادي تنتبه ليها في الصوت: ${kwText}.${traps.length ? " انتبه: " + traps.join("؛ ") + "." : ""} عبارات Hören كتبدّل تفصيلًا واحدًا صغيرًا (رقم، وقت، نفي، شخص) باش تولي خاطئة.`,
        quoteDe: q.prompt, quoteLabelAr: "العبارة",
      },
      {
        titleAr: "شنو تسمع بالضبط",
        bodyAr: `وانتا كتسمع، دور غير على هاد الكلمات وما يرادفها: ${kwText}. ما تحاولش تفهم كل كلمة — غير واش التفصيل اللي في العبارة تأكّد كما هو، ولا تبدّل. إلا سمعتي الكلمة المفتاحية مع نفي أو رقم مختلف، هادي هي الإشارة.`,
      },
      {
        titleAr: "بداية الطريق",
        bodyAr: "توقّع قبل الاستماع: شنو غادي تسمع إلا كانت العبارة صحيحة؟ وشنو غادي تسمع إلا كانت خاطئة؟ من بعد، قارن اللي سمعتيه فعلًا بالتوقّعين. وفي وضع التدريب عاود الاستماع مرة أخرى وركّز غير على هاد العبارة.",
      },
    ];
  }

  if (ex.section === "Sprachbausteine") {
    const rule = gapRule(ex, qi);
    const ctx = gapContext(ex, qi);
    const usedWords = ex.questions
      .map((qq, i) => (i !== qi && answers[i] !== null && answers[i] !== undefined ? qq.options[answers[i] ?? -1] : null))
      .filter((w): w is string => !!w);
    return [
      {
        titleAr: "قاعدة هاد الفراغ بالدارجة",
        bodyAr: `الفراغ (${qi + 1}) ناقصو ${rule.kindAr}. ${rule.ruleAr}`,
        quoteDe: ctx ? `${ctx.before} ___ ${ctx.after}` : undefined, quoteLabelAr: "الجملة حول الفراغ",
      },
      {
        titleAr: "ظلّل الجملة وطبّق القاعدة",
        bodyAr: key
          ? "ظلّلت ليك الجملة اللي فيها الفراغ في النص. طبّق القاعدة عليها: شوف الكلمة قبل الفراغ واللي بعده وبلاصة الفعل، وجرّب كل خيار في الجملة بصوت عالٍ — اللي كيكسر القاعدة استبعدو."
          : "قرا الجملة حول الفراغ وجرّب كل خيار فيها بصوت عالٍ — اللي كيكسر القاعدة أو المعنى استبعدو.",
        quoteDe: key ?? undefined, quoteLabelAr: "جملة الفراغ", highlight: key ?? undefined,
      },
      {
        titleAr: "بداية الطريق خطوة بخطوة",
        bodyAr: `1) حدّد نوع الكلمة الناقصة: ${rule.kindAr}. 2) استبعد الخيارات اللي من نوع آخر أو كتكسر القاعدة. 3) جرّب الباقي في الجملة كاملة وقارن المعنى.${usedWords.length && q.options.length >= 10 ? ` وتذكّر الكلمات اللي استعملتيها في فراغات أخرى ما كتعاودش: ${usedWords.join(" · ")}.` : ""} ما غاديش نقول ليك الكلمة — القاعدة هي اللي غادي توصّلك ليها.`,
      },
    ];
  }

  if (ex.section === "Lesen" && ex.teil === 1) {
    const block = ex.passage?.[qi + 1];
    const textKw = keywords(block?.text ?? "", 6).join(" · ");
    const letters = letterLines(ex);
    const wrong = q.options
      .map((opt, oi) => ({ opt, oi, line: letters.get(opt) ?? "" }))
      .filter((o) => o.oi !== q.answer && o.line)
      .sort((a, b) => overlap(a.line, block?.text ?? "") - overlap(b.line, block?.text ?? ""))[0];
    return [
      {
        titleAr: "موضوع النص والكلمات المفتاحية",
        bodyAr: `هاد النص كيهضر على موضوع واحد رئيسي. الكلمات المفتاحية ديالو: ${textKw}. العنوان الصحيح هو اللي كيلخّص الموضوع كامل، ماشي اللي فيه غير كلمة وحدة من النص.`,
      },
      {
        titleAr: "الجملة المفتاحية في النص",
        bodyAr: "ظلّلت ليك أهم جملة في النص. قراها وقارن موضوعها مع العناوين: العنوان اللي كيقول نفس الشيء بكلمات أخرى هو المرشّح الأقوى.",
        quoteDe: key ?? undefined, quoteLabelAr: "الجملة المفتاحية", highlight: key ?? undefined,
      },
      {
        titleAr: "استبعد عنوانًا خاطئًا",
        bodyAr: wrong
          ? `استبعد العنوان (${wrong.opt}) «${wrong.line}»: موضوعو ما كيطابقش موضوع هاد النص. بنفس الطريقة استبعد العناوين اللي كتهضر على مواضيع أخرى، وغادي يبقى غير المناسب.`
          : "استبعد العناوين اللي كتهضر على مواضيع ما كايناش في النص، وغادي يبقى غير المناسب.",
      },
    ];
  }

  if (ex.section === "Lesen" && ex.teil === 3) {
    const letters = letterLines(ex);
    const conditions: string[] = [];
    if (/\d+\s*(jahre|jahr)/i.test(q.prompt)) conditions.push("العمر");
    if (/uhr|wochenende|samstag|sonntag|montag|dienstag|mittwoch|donnerstag|freitag|abend|morgen/i.test(q.prompt)) conditions.push("الوقت أو اليوم");
    if (/€|euro|kostenlos|günstig|preis/i.test(q.prompt)) conditions.push("الثمن");
    if (/kinder|kind|familie|hund/i.test(q.prompt)) conditions.push("مع من / للأطفال");
    const wrong = q.options
      .map((opt, oi) => ({ opt, oi, line: letters.get(opt) ?? "" }))
      .filter((o) => o.oi !== q.answer && o.line)
      .sort((a, b) => overlap(a.line, q.prompt) - overlap(b.line, q.prompt))[0];
    return [
      {
        titleAr: "اشرح لي الموقف وشروطه",
        bodyAr: `قرا الموقف وخرّج منو الشروط كلها قبل ما تشوف الإعلانات. الكلمات المفتاحية: ${kwText}.${conditions.length ? ` الشروط اللي خاص الإعلان يحققها هنا: ${conditions.join("، ")}.` : ""} الإعلان الصحيح خاصو يحقق الشروط كاملة، ماشي غير الموضوع العام.`,
        quoteDe: q.prompt, quoteLabelAr: "الموقف",
      },
      {
        titleAr: "قارن شرطًا بشرط",
        bodyAr: `خد كل إعلان مرشّح وقارنو مع الموقف شرطًا بشرط${conditions.length ? ` (${conditions.join("، ")})` : ""}. الفخ الشائع في Teil 3: إعلانين متشابهين كيختلفو غير في العمر أو الوقت أو شرط واحد — اللي كيخالف شرطًا واحدًا استبعدو. وإلا حتى إعلان ما حقق الشروط كلها، الجواب هو x.`,
        quoteDe: q.prompt, quoteLabelAr: "الموقف — الشروط هنا",
      },
      {
        titleAr: "استبعد إعلانًا خاطئًا",
        bodyAr: wrong
          ? `استبعد الإعلان (${wrong.opt}) «${wrong.line}»: ما كيحققش شروط هاد الموقف. كمّل بنفس المقارنة مع باقي الإعلانات، وما تنساش احتمال x إلا حتى واحد ما ناسب.`
          : "استبعد الإعلانات اللي كتخالف شرطًا من شروط الموقف، وما تنساش احتمال x.",
      },
    ];
  }

  // Lesen Teil 2 وباقي أسئلة الاختيار
  const wrongOpt = q.options
    .map((opt, oi) => ({ opt, oi, sc: overlap(opt, key ?? "") + overlap(opt, ex.passage?.map((b) => b.text).join(" ") ?? "") }))
    .filter((o) => o.oi !== q.answer)
    .sort((a, b) => a.sc - b.sc)[0];
  return [
    {
      titleAr: "اشرح لي السؤال والكلمات المفتاحية",
      bodyAr: `${questionTypeAr(q.prompt)} الكلمات المفتاحية اللي غادي تدور عليها في النص: ${kwText}. دور على نفس الكلمات أو مرادفاتها في النص، ماشي على جواب كامل.`,
      quoteDe: q.prompt, quoteLabelAr: "السؤال",
    },
    {
      titleAr: "الجملة المفتاحية في النص",
      bodyAr: key
        ? "ظلّلت ليك الجملة اللي فيها الدليل في النص. قراها مزيان وقارنها مع كل خيار: الخيار الصحيح كيقول نفس المعلومة بكلمات أخرى، والخاطئ كيبدّل تفصيلًا أو كيقول عكسها."
        : "دور في النص على الكلمات المفتاحية وقارن الجملة اللي تلقاها مع كل خيار.",
      quoteDe: key ?? undefined, quoteLabelAr: "الدليل من النص", highlight: key ?? undefined,
    },
    {
      titleAr: "استبعد خيارًا خاطئًا",
      bodyAr: wrongOpt
        ? `استبعد هاد الخيار: «${wrongOpt.opt}» — الكلمات المفتاحية ديالو ما كايناش في الجملة المفتاحية، أو كيبدّل التفصيل اللي فيها. قارن الخيارات الباقية مع الدليل واحدًا واحدًا، وغادي يبان الصحيح.`
        : "قارن كل خيار مع الجملة المفتاحية واستبعد اللي كيخالفها.",
    },
  ];
}

function writingHints(task: WritingTask, level: Level): Hint[] {
  const kw = keywords(task.situationDe, 6).join(" · ");
  const groups = task.phraseGroups?.map((g) => ({
    label: `${g.groupAr} (${g.groupDe})`,
    phrase: g.phrases[0],
  })).filter((g) => g.phrase);
  const phrases = groups?.length
    ? groups.map((g) => `${g.label}: «${g.phrase?.de}» — ${g.phrase?.ar}`).join("\n")
    : task.phrases.slice(0, 4).map((p) => `«${p.de}» — ${p.ar}`).join("\n");
  const registerAr = task.register === "freundlich"
    ? "إيميل ودي لصديق: بداية Liebe/Lieber + الاسم، أسلوب خفيف، وخاتمة Liebe Grüße"
    : task.kind === "Beschwerde"
      ? "شكوى شبه رسمية: بداية Sehr geehrte/r …، وصف المشكل بهدوء ووضوح، طلب حل محدد، وخاتمة Mit freundlichen Grüßen"
      : task.kind === "Anfrage"
        ? "طلب معلومات شبه رسمي: بداية Sehr geehrte/r …، أسئلة محددة ومهذبة، وخاتمة Mit freundlichen Grüßen"
        : "إيميل شبه رسمي: بداية Sehr geehrte/r … وخاتمة Mit freundlichen Grüßen";
  return [
    {
      titleAr: "اشرح لي المهمة بالدارجة",
      bodyAr: `المهمة: ${task.titleAr}. النوع: ${registerAr}. الكلمات المفتاحية في الموقف: ${kw}. ${level === "B2" ? "في B2 خاصك تغطي 3 من 4 نقاط بعمق و150 كلمة على الأقل." : "في B1 خاصك تغطي النقاط الأربع كلها وحوالي 100 كلمة."} ما تبداش الكتابة قبل ما تفهم كل نقطة شنو كتطلب.`,
      quoteDe: task.situationDe, quoteLabelAr: "الموقف (Aufgabe)",
    },
    {
      titleAr: "خطة الفقرات",
      bodyAr: `بنِ الإيميل هكذا:\n1) تحية + جملة سبب الكتابة.\n${task.leitpunkte.map((p, i) => `${i + 2}) فقرة للنقطة ${i + 1}: جملة رئيسية + تفصيل أو مثال.`).join("\n")}\n${task.leitpunkte.length + 2}) خاتمة قصيرة + تحية الختام.\nكل نقطة فقرة وحدها — هاد التنظيم كيتحسب في معيار التواصل.`,
      quoteDe: task.leitpunkte.map((p, i) => `${i + 1}. ${p}`).join("\n"), quoteLabelAr: "النقاط المطلوبة (Leitpunkte)",
    },
    {
      titleAr: "عبارات Redemittel مناسبة — بلا ما نكتب عنك",
      bodyAr: `استعمل عبارة من كل مجموعة وكيّفها على موضوعك:\n${phrases}\nهادو بدايات وهياكل، والنص خاصو يكون بكلماتك أنت — هكذا كتتعلم وكتستعد للامتحان الحقيقي.`,
    },
  ];
}

function speakingHints(card: SpeakingCard): Hint[] {
  const kw = keywords(`${card.titleDe} ${card.taskDe}`, 6).join(" · ");
  const starters = card.redemittel.slice(0, 4).map((p) => `«${p.de}» — ${p.ar}`).join("\n");
  return [
    {
      titleAr: "اشرح لي البطاقة بالدارجة",
      bodyAr: `${card.taskAr} الكلمات المفتاحية: ${kw}. وقت الكلام حوالي ${card.speakMinutes} دقائق — حضّر فكرة لكل نقطة مساعدة قبل ما تبدا.`,
      quoteDe: card.taskDe, quoteLabelAr: "المهمة (Aufgabe)",
    },
    {
      titleAr: "هيكل كلامك",
      bodyAr: card.helpPoints?.length
        ? "رتّب كلامك على نقاط المساعدة: ابدأ بجملة افتتاحية، ثم نقطة نقطة مع سبب أو مثال لكل واحدة (weil / zum Beispiel)، واختم بجملة تلخّص رأيك أو اتفاقك. الشريك غادي يسولك — حضّر سؤالًا واحدًا تسولو أنت أيضًا."
        : "ابدأ بجملة افتتاحية، ثم فكرة رئيسية مع سبب (weil) ومثال (zum Beispiel)، واختم بجملة تلخّص. وحضّر سؤالًا واحدًا لشريكك — التفاعل كيتحسب في النقاط.",
      quoteDe: card.helpPoints?.join("\n"), quoteLabelAr: card.helpPoints?.length ? "نقاط المساعدة" : undefined,
    },
    {
      titleAr: "بدايات جمل وعبارات — بلا نموذج كامل",
      bodyAr: `ابدأ بهاد العبارات وكمّل بكلماتك:\n${starters}\nما غاديش نعطيك نموذجًا كاملًا قبل محاولتك — جرّب بصوت عالٍ أولًا، والنموذج كيبان بعد التقييم للمقارنة.`,
    },
  ];
}

/* ================= لوحة المساعد ================= */

interface ChatMsg { role: "student" | "atlas"; text: string }

function AtlasPanel({ level, sectionDe, titleAr, hints, hintKey, answered, contextDe,
  sessionHints, setMood, onHintUsed, onHighlight, revealAr, extraTop }: {
  level: Level;
  sectionDe: string;
  titleAr: string;
  hints: Hint[];
  hintKey: string;
  answered: boolean;
  contextDe: string;
  sessionHints: number;
  setMood: (m: LionMood) => void;
  onHintUsed: (hintLevel: number) => void;
  onHighlight?: (sentence: string | null) => void;
  revealAr?: string;
  extraTop?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [revealedByKey, setRevealedByKey] = useState<Record<string, number>>({});
  const [answerRevealedByKey, setAnswerRevealedByKey] = useState<Record<string, boolean>>({});
  const [chat, setChat] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [draftError, setDraftError] = useState("");
  const revealed = revealedByKey[hintKey] ?? 0;
  const answerRevealed = answerRevealedByKey[hintKey] ?? false;

  const ask = useMutation({
    mutationFn: api.askAtlas,
    onSuccess: (r) => {
      setChat((c) => [...c, { role: "atlas", text: r.answerAr }]);
      setMood("encourage");
    },
    onError: (e) => {
      setChat((c) => [...c, {
        role: "atlas",
        text: e instanceof Error
          ? `${e.message} التلميحات المتدرجة لتحت خدامة من بيانات التمرين نفسه بلا ذكاء.`
          : "تعذّر الاتصال بذكاء أطلس دابا — التلميحات المتدرجة لتحت خدامة من بيانات التمرين نفسه.",
      }]);
    },
  });

  const revealNext = () => {
    const next = Math.min(revealed + 1, hints.length);
    if (next === revealed) return;
    setRevealedByKey((m) => ({ ...m, [hintKey]: next }));
    const hint = hints[next - 1];
    if (hint?.highlight) onHighlight?.(hint.highlight);
    setMood("thinking");
    onHintUsed(next);
  };

  const revealAnswer = () => {
    setAnswerRevealedByKey((m) => ({ ...m, [hintKey]: true }));
    setMood("encourage");
    onHintUsed(hints.length + 1);
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q) { setDraftError("اكتب سؤالك لأطلس أولًا."); return; }
    if (ask.isPending) return;
    setDraftError("");
    setDraft("");
    setChat((c) => [...c, { role: "student", text: q }]);
    setMood("thinking");
    ask.mutate({
      level, section: sectionDe, titleAr: titleAr.slice(0, 160),
      contextDe: contextDe.slice(0, 6000), answered, question: q,
    });
  };

  if (!open) {
    // حاوية لا زر: أطلس نفسه عنصر تفاعلي، وزر داخل زر يكسر التموضع العائم.
    // Portal لجسم الصفحة: حركة pop-in على حاوية التمرين تحبس fixed داخلها.
    return createPortal(
      <div dir="rtl" lang="ar" onClick={() => { setOpen(true); setMood("thinking"); }}
        className="fixed bottom-24 end-3 z-40 flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--panel)] py-1.5 pe-4 ps-1.5 font-black text-[var(--panel-text)] shadow-2xl ring-2 ring-[var(--gold)] md:bottom-6 md:end-6">
        <span className="-my-2"><Lion mood="thinking" size={46} /></span>
        <button aria-label="افتح مساعد أطلس داخل التمرين" className="font-black">
          اسأل أطلس
        </button>
        {sessionHints > 0 && (
          <span className="rounded-full bg-[var(--gold)] px-2 py-0.5 text-xs font-black text-[#1e2a22]" aria-label={`استعملت ${sessionHints} تلميحات في هاد الجلسة`}>
            {sessionHints}
          </span>
        )}
      </div>,
      document.body,
    );
  }

  return createPortal(
    <div dir="rtl" lang="ar" className="fixed inset-0 z-40 text-[var(--text)]" role="dialog" aria-modal="true" aria-label="مساعد أطلس داخل التمرين">
      <button aria-label="سدّ اللوحة بالضغط خارجها" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/45" />
      <section className="pop-in absolute inset-x-0 bottom-0 max-h-[86dvh] overflow-y-auto rounded-t-[2rem] bg-[var(--bg)] shadow-2xl md:inset-x-auto md:bottom-4 md:end-4 md:w-[440px] md:rounded-[2rem]">
        <div className="pb-safe">
          <header className="zellige sticky top-0 z-10 flex items-center gap-2 bg-[var(--panel)] px-4 py-3 text-[var(--panel-text)]">
            <span className="pointer-events-none -my-3"><Lion mood={ask.isPending ? "thinking" : "encourage"} size={58} /></span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[15px] font-black leading-tight">مساعد أطلس — <span dir="ltr">{level} · {sectionDe}</span></h2>
              <p className="truncate text-sm font-bold opacity-90">{titleAr}</p>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-black">
              تلميحات الجلسة: {sessionHints}
            </span>
            <button onClick={() => setOpen(false)} aria-label="سدّ مساعد أطلس"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
              <X size={20} />
            </button>
          </header>

          <div className="space-y-4 px-4 py-4">
            <p className="rounded-2xl bg-[var(--surface2)] px-3 py-2.5 text-sm font-bold leading-relaxed">
              أنا أطلس، غادي نعلّمك كيف توصل للجواب بلا ما نعطيه ليك مباشرة.
              استعمال التلميحات كيتسجّل: السؤال اللي احتاج تلميحًا كيدخل دفتر الأخطاء بعلامة «بتلميح» للمراجعة عند المسجّل، بلا نقصان نقاط خفي.
              والمساعد موجود غير في التدريب — في الامتحان التجريبي ومحاكاة Sprechen ووضع امتحان Hören كيختفي تمامًا.
            </p>

            {extraTop}

            <section aria-label="تلميحات متدرجة">
              <h3 className="flex items-center gap-1.5 font-black">
                <Lightbulb size={18} className="text-[var(--terra)]" /> تلميحات متدرجة — درجة بدرجة
              </h3>
              <div className="mt-2 space-y-2">
                {hints.slice(0, revealed).map((h, i) => (
                  <article key={i} className="pop-in rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <h4 className="font-black text-[var(--terra)]">
                      الدرجة {i + 1}: {h.titleAr}
                    </h4>
                    <p className="mt-1 whitespace-pre-line font-bold leading-relaxed">{h.bodyAr}</p>
                    {h.quoteDe && (
                      <div className="mt-2 rounded-2xl bg-[var(--surface2)] p-3">
                        {h.quoteLabelAr && <p className="mb-1 text-xs font-black text-[var(--dim)]">{h.quoteLabelAr}</p>}
                        <p dir="ltr" lang="de" className="whitespace-pre-line text-start font-bold leading-relaxed">{h.quoteDe}</p>
                      </div>
                    )}
                  </article>
                ))}
                {revealed < hints.length ? (
                  <button onClick={revealNext}
                    className="w-full rounded-full bg-[var(--accent)] py-3 font-black text-[var(--on-accent)] shadow">
                    {revealed === 0
                      ? "الدرجة 1: اشرح لي السؤال والكلمات المفتاحية"
                      : revealed === 1
                        ? "الدرجة 2: ظلّل الجملة المفتاحية واشرح علاش مهمة"
                        : "الدرجة 3: ساعدني نستبعد خيارًا أو نبدأ الطريق"}
                  </button>
                ) : (
                  <p className="rounded-2xl bg-[var(--surface2)] px-3 py-2 text-center text-sm font-black">
                    وصلتي لآخر درجة — دابا جرّب تجاوب بنفسك، راك قريب.
                  </p>
                )}
                {revealAr && revealed >= hints.length && !answered && (
                  answerRevealed ? (
                    <article className="pop-in rounded-3xl border-2 border-[var(--gold)] bg-[var(--surface)] p-4">
                      <h4 className="flex items-center gap-1.5 font-black text-[var(--terra)]"><Eye size={17} /> الجواب — بطلب صريح منك</h4>
                      <p className="mt-1 whitespace-pre-line font-bold leading-relaxed">{revealAr}</p>
                      <p className="mt-1 text-sm font-bold text-[var(--dim)]">هاد السؤال غادي يدخل دفتر الأخطاء بعلامة «بتلميح» باش تعاودو حتى يثبت.</p>
                    </article>
                  ) : (
                    <button onClick={revealAnswer}
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-dashed border-[var(--terra)] py-2.5 font-black text-[var(--terra)]">
                      <Eye size={17} /> طلب صريح: اكشف لي الجواب (كيتسجّل بتلميح)
                    </button>
                  )
                )}
              </div>
            </section>

            <section aria-label="اسأل أطلس سؤالًا حرًا">
              <h3 className="flex items-center gap-1.5 font-black">
                <Sparkles size={18} className="text-[var(--terra)]" /> اسأل أطلس — بالدارجة أو الألمانية
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["اشرح لي هاد السؤال بالدارجة", "شنو الكلمات المفتاحية هنا؟", "علاش هاد الخيارات صعاب؟"].map((chip) => (
                  <button key={chip} onClick={() => send(chip)} disabled={ask.isPending}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-bold disabled:opacity-40">
                    {chip}
                  </button>
                ))}
              </div>
              {chat.length > 0 && (
                <div className="mt-3 space-y-2" aria-live="polite">
                  {chat.map((m, i) => (
                    <p key={i} className={`max-w-[92%] whitespace-pre-line rounded-3xl px-4 py-2.5 font-bold leading-relaxed ${
                      m.role === "student"
                        ? "ms-auto rounded-ee-md bg-[var(--accent)] text-[var(--on-accent)]"
                        : "me-auto rounded-es-md border border-[var(--border)] bg-[var(--surface)]"}`}>
                      {m.role === "atlas" && <span className="mb-0.5 block text-xs font-black text-[var(--terra)]">أطلس</span>}
                      {m.text}
                    </p>
                  ))}
                  {ask.isPending && <p className="font-bold text-[var(--dim)]">أطلس كيفكّر معاك…</p>}
                </div>
              )}
              <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
                <label className="sr-only" htmlFor="ask-atlas-input">سؤالك لأطلس عن هاد التمرين</label>
                <input id="ask-atlas-input" maxLength={500} value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="مثال: شنو معنى هاد الكلمة؟ علاش الفعل في الآخر؟"
                  className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-bold outline-none focus:border-[var(--accent)]" />
                <button type="submit" disabled={ask.isPending} aria-label="أرسل سؤالك لأطلس"
                  className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--terra-btn)] px-5 py-3 font-black text-white disabled:opacity-40">
                  <Send size={17} className="-scale-x-100" /> سول
                </button>
              </form>
              {draftError && <p role="alert" className="mt-1.5 font-bold text-[var(--bad)]">{draftError}</p>}
              <p className="mt-1.5 text-xs font-bold text-[var(--dim)]">
                أطلس كيجاوب باختصار وبالدارجة على هاد التمرين، وما كيكشفش جواب سؤال ما جاوبتيش عليه بعد — غير تلميحات.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}

/* ================= أغلفة حسب نوع التمرين ================= */

export function ExerciseAssistant({ exercise, answers, checked, hintedQuestions, sessionHints,
  setMood, onHintUsed, onHighlight }: {
  exercise: Exercise;
  answers: (number | null)[];
  checked: boolean;
  hintedQuestions: Set<number>;
  sessionHints: number;
  setMood: (m: LionMood) => void;
  onHintUsed: (questionIndex: number, hintLevel: number) => void;
  onHighlight: (sentence: string | null) => void;
}) {
  const [qi, setQi] = useState(() => {
    const first = answers.findIndex((a) => a === null);
    return first >= 0 ? first : 0;
  });
  const q = exercise.questions[qi] ?? exercise.questions[0];
  if (!q) return null;
  const chosen = answers[qi];
  const passageDe = exercise.section === "Hören"
    ? "(Hörtext wird nicht gezeigt — nur die Aussagen. Kein Transkript vor der Korrektur.)"
    : (exercise.passage ?? []).map((b) => `${b.heading ?? ""}\n${b.text}`).join("\n\n");
  const contextDe = [
    `Aufgabe: ${exercise.instructionDe}`,
    passageDe,
    `Frage ${qi + 1}: ${q.prompt}`,
    `Optionen: ${q.options.map((o, i) => `${String.fromCharCode(97 + i)}) ${o}`).join(" | ")}`,
    chosen !== null && chosen !== undefined
      ? `Aktuelle Auswahl des Schülers (noch nicht korrigiert): ${q.options[chosen] ?? ""}`
      : "Der Schüler hat noch keine Antwort gewählt.",
    checked ? `Korrekte Antwort: ${q.options[q.answer] ?? ""}. Erklärung: ${q.explainAr}` : "",
  ].filter(Boolean).join("\n\n");

  return (
    <AtlasPanel
      level={exercise.level}
      sectionDe={`${exercise.section} Teil ${exercise.teil}`}
      titleAr={exercise.titleAr}
      hints={exerciseHints(exercise, qi, checked, answers)}
      hintKey={`${exercise.id}-q${qi}-${checked ? "checked" : "open"}`}
      answered={checked}
      contextDe={contextDe}
      sessionHints={sessionHints}
      setMood={setMood}
      onHintUsed={(lvl) => onHintUsed(qi, lvl)}
      onHighlight={onHighlight}
      revealAr={checked ? undefined : `الجواب الصحيح: ${q.options[q.answer] ?? ""}\n${q.explainAr}`}
      extraTop={(
        <div>
          <p className="font-black">على أي سؤال بغيتي المساعدة؟</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label="اختيار السؤال للمساعدة">
            {exercise.questions.map((qq, i) => (
              <button key={i} onClick={() => { setQi(i); onHighlight(null); }} aria-pressed={i === qi}
                aria-label={`مساعدة في السؤال ${i + 1}${hintedQuestions.has(i) ? " (استعملت فيه تلميحًا)" : ""}`}
                className={`flex h-10 min-w-10 items-center justify-center gap-0.5 rounded-full px-2 font-black ${
                  i === qi ? "bg-[var(--terra-btn)] text-white" : "border border-[var(--border)] bg-[var(--surface)]"}`}>
                {i + 1}
                {answers[i] !== null && answers[i] !== undefined && <Check size={13} />}
                {hintedQuestions.has(i) && <Lightbulb size={13} className={i === qi ? "text-[var(--gold)]" : "text-[var(--terra)]"} />}
              </button>
            ))}
          </div>
          <p dir="ltr" lang="de" className="mt-2 rounded-2xl bg-[var(--surface2)] px-3 py-2 text-start font-bold leading-relaxed">
            {qi + 1}. {q.prompt}
          </p>
        </div>
      )}
    />
  );
}

export function WritingAssistant({ level, task, text, attempted, sessionHints, setMood, onHintUsed }: {
  level: Level;
  task: WritingTask;
  text: string;
  attempted: boolean;
  sessionHints: number;
  setMood: (m: LionMood) => void;
  onHintUsed: (hintLevel: number) => void;
}) {
  const contextDe = [
    `Schreibaufgabe: ${task.situationDe}`,
    `Leitpunkte:\n${task.leitpunkte.map((p, i) => `${i + 1}. ${p}`).join("\n")}`,
    text.trim() ? `Entwurf des Schülers:\n${text.slice(0, 1500)}` : "Der Schüler hat noch nichts geschrieben.",
  ].join("\n\n");
  return (
    <AtlasPanel
      level={level}
      sectionDe="Schreiben"
      titleAr={task.titleAr}
      hints={writingHints(task, level)}
      hintKey={`${task.id}-${attempted ? "done" : "open"}`}
      answered={attempted}
      contextDe={contextDe}
      sessionHints={sessionHints}
      setMood={setMood}
      onHintUsed={onHintUsed}
    />
  );
}

export function SpeakingAssistant({ level, card, text, attempted, sessionHints, setMood, onHintUsed }: {
  level: Level;
  card: SpeakingCard;
  text: string;
  attempted: boolean;
  sessionHints: number;
  setMood: (m: LionMood) => void;
  onHintUsed: (hintLevel: number) => void;
}) {
  const contextDe = [
    `Sprechkarte Teil ${card.teil}: ${card.titleDe}`,
    `Aufgabe: ${card.taskDe}`,
    card.helpPoints?.length ? `Hilfspunkte: ${card.helpPoints.join(" | ")}` : "",
    `Redemittel: ${card.redemittel.map((p) => p.de).join(" | ")}`,
    text.trim() ? `Entwurf des Schülers:\n${text.slice(0, 1500)}` : "Der Schüler hat noch nichts vorbereitet.",
  ].filter(Boolean).join("\n\n");
  return (
    <AtlasPanel
      level={level}
      sectionDe={`Sprechen Teil ${card.teil}`}
      titleAr={card.titleAr}
      hints={speakingHints(card)}
      hintKey={`${card.id}-${attempted ? "done" : "open"}`}
      answered={attempted}
      contextDe={contextDe}
      sessionHints={sessionHints}
      setMood={setMood}
      onHintUsed={onHintUsed}
    />
  );
}
