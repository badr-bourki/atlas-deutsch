/**
 * نظام لغة واجهة Atlas Deutsch: عربي (افتراضي، RTL) / ألماني (LTR).
 *
 * الدمج بأقل تعديل (المنسق يضيف الزر والاستدعاء في App.tsx):
 *   import { useLang } from "./i18n";
 *   const [lang, setLang] = useLang();
 *   <button onClick={() => setLang(lang === "de" ? "ar" : "de")}>
 *     {lang === "de" ? "العربية" : "Deutsch"}
 *   </button>
 * مجرد الاستيراد يهيّئ اللغة المحفوظة (localStorage: atlas-lang) تلقائيًا
 * ويبدأ مراقبة DOM. عند "de" تُترجم عقد النص والخصائص
 * (placeholder/title/aria-label/alt) من القاموس + أنماط regex،
 * وأي عربي متبقٍّ يُستبدل ببديل ألماني عام صادق حسب السياق فلا يظهر.
 * عند "ar" يُستعاد الأصل المحفوظ في WeakMap. استثنِ أي عنصر
 * (اسم مستخدم مثلًا) بعلامة data-no-translate على العنصر أو أحد أسلافه.
 */
import { useCallback, useEffect, useState } from "react";
import { AR_DE_DICT } from "./i18n-dict-core";
import { DICT_PAGES } from "./i18n-dict-pages";

const FULL_DICT: Readonly<Record<string, string>> = { ...AR_DE_DICT, ...DICT_PAGES };

export type Lang = "ar" | "de";
export type TranslateContext =
  | "text"
  | "button"
  | "heading"
  | "label"
  | "message"
  | "placeholder"
  | "title"
  | "aria-label"
  | "alt";

export const LANG_STORAGE_KEY = "atlas-lang";
export const LANG_CHANGE_EVENT = "atlas-lang-change";

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ARABIC_RUN_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g;
const ATTRS = ["placeholder", "title", "aria-label", "alt"] as const;

export function hasArabic(text: string): boolean {
  return ARABIC_RE.test(text);
}

/** تطبيع يطابق مفاتيح القاموس: حذف علامات الاتجاه الخفية وضغط المسافات. */
export function normalizeForLookup(text: string): string {
  return text.replace(/[\u200E\u200F\uFEFF]/g, "").replace(/\s+/g, " ").trim();
}

export function getLang(): Lang {
  try {
    return typeof localStorage !== "undefined" &&
      localStorage.getItem(LANG_STORAGE_KEY) === "de"
      ? "de"
      : "ar";
  } catch {
    return "ar";
  }
}

/* ---------------- ترجمة نص واحد ---------------- */

type Pattern = readonly [RegExp, string];
const NUM = "(\\d+(?:[.,]\\d+)?)";
const PATTERNS: Pattern[] = [
  // مستوى / مرحلة / دفعة / مجموعة مرقّمة
  [/المستوى\s+(A1|A2|B1|B2|C1|C2)/g, "Niveau $1"],
  [/مستوى\s+(A1|A2|B1|B2|C1|C2)/g, "Niveau $1"],
  [/(A1|A2|B1|B2|C1|C2)\s+مستوى/g, "Niveau $1"],
  [/المرحلة\s+(\d+)/g, "Phase $1"],
  [/الدفعة\s+(\d+)/g, "Charge $1"],
  [/المجموعة\s+(\d+)/g, "Set $1"],
  [/السؤال\s+(\d+)/g, "Frage $1"],
  [/المهمة\s+(\d+)/g, "Aufgabe $1"],
  [/البطاقة\s+(\d+)/g, "Karte $1"],
  [/القسم\s+(\d+)/g, "Teil $1"],
  [/الجزء\s+الأول/g, "Teil 1"],
  [/الجزء\s+الثاني/g, "Teil 2"],
  [/الجزء\s+الثالث/g, "Teil 3"],
  [/الجزء\s+(\d+)/g, "Teil $1"],
  [/المشهد\s+(\d+)/g, "Szene $1"],
  // إنجاز / حفظ / عندك / خاصك مع أعداد
  [new RegExp(`أنجزت(?:ها|ه)?\\s+${NUM}\\s+من\\s+${NUM}(?:\\s+(?:جزءًا|أجزاء|تمرينًا|تمارين|مهمة|مهام|بطاقة|بطاقات|عنصرًا|عناصر|مجموعة|مجموعات|سؤالًا|أسئلة))?`, "g"), "$1 von $2 abgeschlossen"],
  [new RegExp(`أنجزت(?:ها|ه)?\\s+${NUM}`, "g"), "$1 abgeschlossen"],
  [new RegExp(`حفظت(?:ها|ه)?\\s+${NUM}\\s+من\\s+${NUM}(?:\\s+(?:عنصرًا|عناصر|عنصر|بطاقة|بطاقات|كلمة|كلمات))?`, "g"), "$1 von $2 gelernt"],
  [new RegExp(`حفظت(?:ها|ه)?\\s+${NUM}`, "g"), "$1 gelernt"],
  [new RegExp(`عندك\\s+${NUM}`, "g"), "Du hast $1"],
  [new RegExp(`خاصك\\s+${NUM}`, "g"), "Du brauchst noch $1"],
  [new RegExp(`سمعتي\\s+${NUM}\\s+مرات`, "g"), "Du hast es $1 Mal gehört"],
  [new RegExp(`استعملت\\s+${NUM}`, "g"), "Du hast $1 verwendet"],
  // عدد + وحدة (المركّبات الموصوفة أولًا حتى لا يبقى صفة عربية)
  [new RegExp(`${NUM}\\s*(?:تمرينًا تفاعليًا|تمارين تفاعلية|تمرين تفاعلي)`, "g"), "$1 interaktive Übungen"],
  [new RegExp(`${NUM}\\s*(?:نقطة كتابي|نقاط كتابية)`, "g"), "$1 Punkte schriftlich"],
  [new RegExp(`${NUM}\\s*(?:نقطة شفهي|نقاط شفهية)`, "g"), "$1 Punkte mündlich"],
  [new RegExp(`${NUM}\\s*(?:تمرينًا|تمرين|تمارين)`, "g"), "$1 Übungen"],
  [new RegExp(`${NUM}\\s*(?:سؤالًا|سؤال|أسئلة)`, "g"), "$1 Fragen"],
  [new RegExp(`${NUM}\\s*(?:نقطة|نقاط)`, "g"), "$1 Punkte"],
  [new RegExp(`${NUM}\\s*(?:دقيقة|دقائق)`, "g"), "$1 Minuten"],
  [new RegExp(`${NUM}\\s*(?:ثانية|ثوانٍ|ثواني)`, "g"), "$1 Sekunden"],
  [new RegExp(`${NUM}\\s*(?:ساعة|ساعات)`, "g"), "$1 Stunden"],
  [new RegExp(`${NUM}\\s*(?:يومًا|يوم|أيام)`, "g"), "$1 Tage"],
  [new RegExp(`${NUM}\\s*(?:أسبوعًا|أسبوع|أسابيع)`, "g"), "$1 Wochen"],
  [new RegExp(`${NUM}\\s*(?:مهمة|مهام)`, "g"), "$1 Aufgaben"],
  [new RegExp(`${NUM}\\s*(?:بطاقة|بطاقات)`, "g"), "$1 Karten"],
  [new RegExp(`${NUM}\\s*(?:مجموعة|مجموعات)`, "g"), "$1 Sets"],
  [new RegExp(`${NUM}\\s*(?:جزءًا|جزء|أجزاء)`, "g"), "$1 Teile"],
  [new RegExp(`${NUM}\\s*(?:كلمة|كلمات)`, "g"), "$1 Wörter"],
  [new RegExp(`${NUM}\\s*(?:عنصرًا|عنصر|عناصر)`, "g"), "$1 Elemente"],
  [new RegExp(`${NUM}\\s*(?:نصًا|نص|نصوص)`, "g"), "$1 Texte"],
  [new RegExp(`${NUM}\\s*(?:موقفًا|موقف|مواقف)`, "g"), "$1 Situationen"],
  [new RegExp(`${NUM}\\s*(?:خطأ|أخطاء)`, "g"), "$1 Fehler"],
  [new RegExp(`${NUM}\\s*(?:عبارة|عبارات)`, "g"), "$1 Redemittel"],
  [new RegExp(`${NUM}\\s*(?:محورًا|محور|محاور)`, "g"), "$1 Themen"],
  [new RegExp(`${NUM}\\s*(?:موضوعًا|موضوع|مواضيع)`, "g"), "$1 Themen"],
  [new RegExp(`${NUM}\\s*(?:ملفًا|ملف|ملفات)`, "g"), "$1 Dateien"],
  [new RegExp(`${NUM}\\s*(?:مرة|مرات)`, "g"), "$1 Mal"],
  [new RegExp(`${NUM}\\s*(?:صحيحة|صحيح)`, "g"), "$1 richtig"],
  // علاقات عددية وشهور وخط النجاح
  [new RegExp(`${NUM}\\s+من\\s+${NUM}`, "g"), "$1 von $2"],
  [new RegExp(`من\\s+${NUM}`, "g"), "von $1"],
  [new RegExp(`إلى\\s+${NUM}`, "g"), "bis $1"],
  [new RegExp(`بعد\\s+${NUM}`, "g"), "in $1"],
  [/خط\s+(\d+(?:[.,]\d+)?\s*%)/g, "Linie $1"],
  [/يناير/g, "Januar"], [/فبراير/g, "Februar"], [/مارس/g, "März"],
  [/أبريل/g, "April"], [/مايو/g, "Mai"], [/يونيو/g, "Juni"],
  [/يوليو/g, "Juli"], [/أغسطس/g, "August"], [/سبتمبر/g, "September"],
  [/أكتوبر/g, "Oktober"], [/نوفمبر/g, "November"], [/ديسمبر/g, "Dezember"],
];

/** مفاتيح مرتبة من الأطول: العبارات الكاملة قبل الكلمات المفردة. */
const SORTED_ENTRIES: ReadonlyArray<readonly [string, string]> = Object.entries(FULL_DICT)
  .filter(([k]) => k.length >= 2)
  .sort((a, b) => b[0].length - a[0].length);

const translateCache = new Map<string, string>();
const shortKeyReCache = new Map<string, RegExp>();

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function convertDigitsAndPunct(s: string): string {
  return s
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/٪/g, "%")
    .replace(/؟/g, "?")
    .replace(/،/g, ",")
    .replace(/؛/g, ";");
}

function cleanup(s: string): string {
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/\[\s*\]/g, "")
    .replace(/«\s*»/g, "")
    .replace(/\s+([)\]])/g, "$1")
    .replace(/([([])\s+/g, "$1")
    .replace(/^[\s·•—–-]+/, "")
    .trim();
}

function preservedTokens(s: string): string {
  const tokens = s.match(/\b(?:A1|A2|B1|B2|C1|C2|telc|PDF|Teil\s*\d+|\d+(?:[.,]\d+)?\s*%?|\d+)\b/g);
  if (!tokens) return "";
  const uniq = [...new Set(tokens.map((t) => t.trim()))].slice(0, 4);
  return uniq.length ? ` (${uniq.join(" · ")})` : "";
}

/** بديل ألماني عام صادق عندما لا توجد ترجمة: لا يظهر أي عربي. */
function genericFallback(original: string, context: TranslateContext): string {
  switch (context) {
    case "placeholder":
      return "Bitte hier eingeben …";
    case "alt":
      return "Bild";
    case "title":
    case "aria-label":
    case "heading":
      return "Atlas Deutsch";
    case "button":
      return "Weiter";
    case "label":
      return "Angabe";
    case "message":
      return "Hinweis: Diese Nachricht liegt auf Deutsch noch nicht vor.";
    default:
      return original.length > 70
        ? "Hinweis: Diese Erklärung liegt auf Deutsch noch nicht vor. " +
            "Lies die Aufgabe aufmerksam und versuche es zuerst selbst." +
            preservedTokens(original)
        : "Hinweis" + preservedTokens(original);
  }
}

/**
 * ترجمة نص عربي/دارجة إلى ألماني: قاموس دقيق، ثم أنماط أعداد/مستوى/نقاط،
 * ثم استبدال العبارات المعروفة داخل النص، وأخيرًا بديل عام صادق —
 * الناتج لا يحتوي أي حرف عربي أبدًا. النص بلا عربي يعود كما هو.
 */
export function translateText(
  text: string,
  context: TranslateContext = "text",
): string {
  if (!hasArabic(text)) return text;
  const lead = text.match(/^\s*/)?.[0] ?? "";
  const trail = text.match(/\s*$/)?.[0] ?? "";
  const core = normalizeForLookup(text);
  const cacheKey = context + "\u0000" + core;
  const cached = translateCache.get(cacheKey);
  if (cached !== undefined) return lead + cached + trail;

  let result: string;
  const exact = FULL_DICT[core];
  if (exact !== undefined) {
    result = exact;
  } else {
    let s = convertDigitsAndPunct(core);
    for (const [re, replacement] of PATTERNS) s = s.replace(re, replacement);
    // استبدال العبارات/الكلمات المعروفة داخل نص مركّب (الأطول أولًا)،
    // مع صيغة العطف الملتصقة «و+كلمة» و«ف+كلمة».
    for (const [key, value] of SORTED_ENTRIES) {
      if (!hasArabic(s)) break;
      if (key.length >= 4) {
        // صيغة العطف الملتصقة أولًا حتى لا يبقى «و» وحيدًا بعد الاستبدال.
        if (s.includes("و" + key)) s = s.split("و" + key).join("und " + value);
        if (s.includes("ف" + key)) s = s.split("ف" + key).join("und " + value);
        if (s.includes(key)) s = s.split(key).join(value);
        // مفاتيح فيها ،/؟/٪: النص حُوّلت علاماته قبل هذه المرحلة.
        const variant = convertDigitsAndPunct(key);
        if (variant !== key && s.includes(variant))
          s = s.split(variant).join(value);
      } else {
        // الكلمات القصيرة بحدود كلمة عربية فقط حتى لا تُكسر كلمات أكبر.
        let re = shortKeyReCache.get(key);
        if (!re) {
          // بلا lookbehind لتوافق متصفحات الهاتف الأقدم.
          re = new RegExp(
            `(^|[^\\u0600-\\u06FF])${escapeRegExp(key)}(?![\\u0600-\\u06FF])`,
            "g",
          );
          shortKeyReCache.set(key, re);
        }
        re.lastIndex = 0;
        s = s.replace(re, (_m, prefix: string) => prefix + value);
      }
    }
    if (!hasArabic(s)) {
      result = cleanup(s) || genericFallback(core, context);
    } else {
      const arabicChars = (s.match(ARABIC_RUN_RE) ?? []).join("").length;
      const latinWords = s.match(/[A-Za-zÄÖÜäöüß]{2,}/g) ?? [];
      if (arabicChars / Math.max(1, s.length) < 0.35 && latinWords.length >= 2) {
        // أغلب النص صار ألمانيًا: احذف البقايا العربية فقط واحتفظ بالمعنى.
        result = cleanup(s.replace(ARABIC_RUN_RE, " ")) || genericFallback(core, context);
      } else {
        result = genericFallback(core, context);
      }
    }
  }
  if (translateCache.size > 5000) translateCache.clear();
  translateCache.set(cacheKey, result);
  return lead + result + trail;
}

/* ---------------- تطبيق على DOM ومراقبته ---------------- */

interface SavedText { original: string; translated: string }
const textSaved = new WeakMap<Text, SavedText>();
const attrSaved = new WeakMap<Element, Map<string, SavedText>>();
let titleSaved: SavedText | null = null;

let currentLang: Lang = "ar";
let observer: MutationObserver | null = null;
let initialized = false;

const SKIP_SELECTOR =
  '[data-no-translate]:not([data-no-translate="false"]), [translate="no"]';

function isSkippedText(el: Element | null): boolean {
  return !!el?.closest(
    `${SKIP_SELECTOR}, script, style, textarea, code, pre, [contenteditable="true"]`,
  );
}

function isSkippedAttr(el: Element): boolean {
  return !!el.closest(`${SKIP_SELECTOR}, script, style, code, pre`);
}

function classify(el: Element | null): TranslateContext {
  if (!el) return "text";
  if (el.closest('button, a, [role="button"], input[type="submit"], input[type="button"]'))
    return "button";
  if (el.closest("h1, h2, h3, h4, h5, h6")) return "heading";
  if (el.closest("label, th, legend")) return "label";
  if (el.closest('[role="alert"], [role="status"], [class*="toast"], [class*="message"]'))
    return "message";
  return "text";
}

function processTextNode(node: Text): void {
  const parent = node.parentElement;
  if (isSkippedText(parent)) return;
  const saved = textSaved.get(node);
  if (currentLang === "ar") {
    if (saved && node.data === saved.translated) node.data = saved.original;
    else if (saved) textSaved.delete(node); // React كتب نصًا عربيًا جديدًا
    return;
  }
  if (saved && node.data === saved.translated) return; // مترجم أصلًا
  if (!hasArabic(node.data)) {
    if (saved) textSaved.delete(node);
    return;
  }
  const original = node.data;
  const translated = translateText(original, classify(parent));
  textSaved.set(node, { original, translated });
  if (translated !== original) node.data = translated;
}

function processAttr(el: Element, attr: string): void {
  if (isSkippedAttr(el)) return;
  const value = el.getAttribute(attr);
  if (value === null) return;
  let map = attrSaved.get(el);
  const saved = map?.get(attr);
  if (currentLang === "ar") {
    if (saved && value === saved.translated) el.setAttribute(attr, saved.original);
    else if (saved) map?.delete(attr);
    return;
  }
  if (saved && value === saved.translated) return;
  if (!hasArabic(value)) {
    if (saved) map?.delete(attr);
    return;
  }
  const context: TranslateContext =
    attr === "placeholder" || attr === "title" || attr === "aria-label" || attr === "alt"
      ? attr
      : "button";
  const translated = translateText(value, context);
  if (!map) {
    map = new Map();
    attrSaved.set(el, map);
  }
  map.set(attr, { original: value, translated });
  if (translated !== value) el.setAttribute(attr, translated);
}

function processElementAttrs(el: Element): void {
  for (const attr of ATTRS) {
    if (el.hasAttribute(attr)) processAttr(el, attr);
  }
  // قيمة أزرار الإدخال فقط؛ لا نلمس قيم حقول المستخدم أبدًا.
  if (
    el instanceof HTMLInputElement &&
    (el.type === "button" || el.type === "submit" || el.type === "reset") &&
    el.hasAttribute("value")
  ) {
    processAttr(el, "value");
  }
}

/** ترجمة/استعادة شجرة كاملة (تُستعمل داخليًا، ومفيدة للاختبار). */
export function processSubtree(root: Node): void {
  if (root instanceof Text) {
    processTextNode(root);
    return;
  }
  if (!(root instanceof Element) && root !== document) return;
  const scope: ParentNode = root instanceof Element ? root : document;
  if (root instanceof Element) processElementAttrs(root);
  scope.querySelectorAll("*").forEach(processElementAttrs);
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) nodes.push(n as Text);
  nodes.forEach(processTextNode);
}

function processTitle(): void {
  if (typeof document === "undefined") return;
  if (currentLang === "ar") {
    if (titleSaved && document.title === titleSaved.translated)
      document.title = titleSaved.original;
    return;
  }
  if (titleSaved && document.title === titleSaved.translated) return;
  if (!hasArabic(document.title)) return;
  const original = document.title;
  const translated = translateText(original, "title");
  titleSaved = { original, translated };
  document.title = translated;
}

function ensureObserver(): void {
  if (observer || typeof document === "undefined") return;
  observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "characterData" && m.target instanceof Text) {
        processTextNode(m.target);
      } else if (m.type === "attributes" && m.target instanceof Element && m.attributeName) {
        processAttr(m.target, m.attributeName);
      } else if (m.type === "childList") {
        m.addedNodes.forEach((node) => processSubtree(node));
      }
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS, "value"],
  });
}

/**
 * تطبيق لغة على الصفحة الحالية: ضبط dir/lang على <html>، ترجمة DOM
 * الحالي عند de أو استعادة الأصل عند ar، وبدء/إبقاء مراقبة التغييرات.
 * لا تحفظ في localStorage (هذا عمل setLang) حتى تصلح للتهيئة أيضًا.
 */
export function applyLanguage(lang: Lang): Lang {
  currentLang = lang;
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang === "de" ? "de" : "ar";
    document.documentElement.dir = lang === "de" ? "ltr" : "rtl";
    document.documentElement.dataset.lang = lang;
    ensureObserver();
    processSubtree(document.body ?? document.documentElement);
    processTitle();
  }
  return lang;
}

/** حفظ اللغة وتطبيقها وإشعار المستمعين (useLang وغيره). */
export function setLang(lang: Lang): Lang {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* التخزين غير متاح: نطبّق على الجلسة الحالية فقط */
  }
  applyLanguage(lang);
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<{ lang: Lang }>(LANG_CHANGE_EVENT, { detail: { lang } }),
    );
  }
  return lang;
}

export function toggleLang(): Lang {
  return setLang(getLang() === "de" ? "ar" : "de");
}

/** تهيئة مرة واحدة: تطبيق اللغة المحفوظة ومزامنة تبويبات أخرى. */
export function initLanguage(): Lang {
  const lang = getLang();
  if (!initialized) {
    initialized = true;
    if (typeof window !== "undefined") {
      window.addEventListener("storage", (e) => {
        if (e.key === LANG_STORAGE_KEY) {
          const next: Lang = e.newValue === "de" ? "de" : "ar";
          if (next !== currentLang) {
            applyLanguage(next);
            window.dispatchEvent(
              new CustomEvent<{ lang: Lang }>(LANG_CHANGE_EVENT, {
                detail: { lang: next },
              }),
            );
          }
        }
      });
    }
  }
  return applyLanguage(lang);
}

/** Hook اختياري: const [lang, setLang] = useLang(); */
export function useLang(): readonly [Lang, (lang: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(() => getLang());
  useEffect(() => {
    initLanguage();
    setLangState(getLang());
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<{ lang: Lang }>).detail?.lang;
      if (next === "ar" || next === "de") setLangState(next);
    };
    window.addEventListener(LANG_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(LANG_CHANGE_EVENT, onChange);
  }, []);
  const set = useCallback((next: Lang) => {
    setLang(next);
  }, []);
  return [lang, set] as const;
}

// تهيئة تلقائية عند الاستيراد في المتصفح: أقل دمج ممكن.
if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initLanguage(), {
      once: true,
    });
  } else {
    queueMicrotask(() => initLanguage());
  }
}
