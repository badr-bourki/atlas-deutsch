// «مساحة» Sprechen: مكالمة صوتية (وفيديو اختياري) بين طالبين مسجّلين،
// مع نفس بطاقة Sprechen ومؤقّت وتبادل أدوار متزامنة.
//
// التصميم: Supabase Realtime فقط (broadcast + presence) على قناة مشتقة من
// رمز دعوة عشوائي طويل (16 رمزًا من أبجدية 32 = 80 بت). لا جداول مطلوبة:
// جداول space_rooms / space_reports في supabase/schema.sql اختيارية للتدقيق،
// والإبلاغ يحاول الكتابة فيها best-effort ولا يعتمد عليها.
// لا تسجيل للمكالمة إطلاقًا: الصوت يمرّ مباشرة بين الجهازين (WebRTC P2P)،
// والشريك قد يرى عنوان IP العام للطرف الآخر (طبيعة WebRTC المباشر) — نحذّر
// الطالب من ذلك صراحة في الواجهة.
// القناة الخاصة (private) مشروطة بمتغير VITE_SPACE_PRIVATE_CHANNEL=true ولا
// تُفعَّل إلا بعد لصق سياسات realtime.messages من supabase/schema.sql، وإلا
// رُفض الاشتراك وانكسرت المساحة. الترتيب: لصق SQL ← ضبط المتغير وإعادة
// النشر ← إطفاء «Allow public access» في إعدادات Realtime.
// ICE: خوادم STUN عامة فقط، بلا TURN — بعض الشبكات الصارمة (NAT متماثل /
// جدران شركات) قد تمنع الاتصال المباشر، وعندها تظهر رسالة واضحة.
//
// الدمج (المنسّق): <SpaceView lang={lang} onAuth={...} /> داخل view باسم
// "space"؛ رابط الدعوة ?view=space&room=CODE ويقرأ المكوّن room من URL بنفسه.

import { useEffect, useRef, useState } from "react";
import {
  ArrowRightLeft, Ban, Check, Copy, Flag, Link2, LogIn, Mic, MicOff,
  Pause, PhoneOff, Play, RotateCcw, Shuffle, Timer, Users, Video, VideoOff,
} from "lucide-react";
import type { RealtimeChannel, User } from "@supabase/supabase-js";
import { currentUser, supabase, supabaseConfigured } from "./supabase";
import { SPEAKING_CARDS, type Level, type SpeakingCard } from "./content";

export type SpaceLang = "ar" | "de";

export interface SpaceProps {
  /** لغة الواجهة. في وضع de لا تظهر أي عربية في نصوص الواجهة. */
  lang?: SpaceLang;
  /** يُستدعى عندما يحتاج الزائر إلى تسجيل الدخول. */
  onAuth?: () => void;
  /** رمز دعوة اختياري من المنسّق؛ وإلا يُقرأ من ?room= في URL. */
  initialRoomCode?: string;
}

// ---------- رمز الدعوة (دوال نقية قابلة للاختبار) ----------
// أبجدية Crockford Base32 بلا أحرف ملتبسة (I/L/O/U): 16 رمزًا = 80 بت عشوائية.
const CODE_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const ROOM_CODE_LENGTH = 16;

export function generateRoomCode(): string {
  const bytes = new Uint8Array(ROOM_CODE_LENGTH);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const b of bytes) code += CODE_ALPHABET[b % 32];
  return code;
}

/** يقبل الرمز مع شرطات/مسافات أو بأحرف صغيرة، ويعيد الصيغة القانونية أو "". */
export function normalizeRoomCode(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^0-9A-Z]/g, "");
  return isValidRoomCode(cleaned) ? cleaned : "";
}

export function isValidRoomCode(code: string): boolean {
  return code.length === ROOM_CODE_LENGTH && [...code].every((c) => CODE_ALPHABET.includes(c));
}

export function formatRoomCode(code: string): string {
  return code.replace(/(.{4})(?=.)/g, "$1-");
}

/** اسم قناة Realtime مشتق من الرمز: معرفة الرمز = معرفة القناة، لذا هو سرّ. */
export function roomChannelName(code: string): string {
  return `atlas-space:${code}`;
}

export function inviteLink(code: string): string {
  if (typeof window === "undefined") return `?view=space&room=${code}`;
  return `${window.location.origin}${window.location.pathname}?view=space&room=${code}`;
}

export function cardsFor(level: Level, teil: number): SpeakingCard[] {
  return SPEAKING_CARDS.filter((c) => c.level === level && c.teil === teil);
}

export function pickRandomCard(level: Level, teil: number, excludeId?: string): SpeakingCard | null {
  const pool = cardsFor(level, teil);
  if (pool.length === 0) return null;
  const choices = pool.length > 1 ? pool.filter((c) => c.id !== excludeId) : pool;
  return choices[Math.floor(Math.random() * choices.length)] ?? choices[0] ?? null;
}

// ---------- النصوص ----------
const STR = {
  ar: {
    title: "مساحة Sprechen",
    subtitle: "تدرّب على المحادثة مع صديق: نفس البطاقة، مؤقّت واحد، وتبادل أدوار.",
    noRecording: "لا تُسجَّل المكالمة أبدًا",
    loading: "جارٍ التحقق من تسجيل الدخول…",
    guestTitle: "المساحة للطلاب المسجّلين فقط",
    guestBody: "سجّل الدخول أولًا، ثم أنشئ مساحة وادعُ صديقك برمز، أو ادخل برمز وصلك من صديق.",
    guestInvite: "وصلك رابط دعوة إلى مساحة. سجّل الدخول ثم اضغط «ادخل المساحة».",
    login: "تسجيل الدخول / إنشاء حساب",
    notConfigured: "خدمة الحسابات غير مضبوطة في هذه النسخة، لذا المساحة غير متاحة الآن.",
    createTitle: "أنشئ مساحة جديدة",
    level: "المستوى",
    teil: "الجزء (Teil)",
    create: "أنشئ المساحة",
    joinTitle: "ادخل برمز دعوة",
    joinPlaceholder: "XXXX-XXXX-XXXX-XXXX",
    join: "ادخل المساحة",
    inviteReady: "عندك دعوة جاهزة بالرمز أدناه — اضغط «ادخل المساحة» عندما تكون جاهزًا (سيُطلب إذن الميكروفون).",
    badCode: "الرمز غير صحيح: يجب أن يكون 16 حرفًا/رقمًا كما وصلك بالضبط.",
    privacyNote: "شارك الرمز فقط مع شخص تثق به: من يعرف الرمز يستطيع دخول المساحة. الصوت يمرّ مباشرة بين الجهازين ولا يُسجَّل ولا يُحفظ عندنا.",
    stunNote: "الاتصال مباشر بين الجهازين (STUN فقط، بلا خادم TURN): في بعض الشبكات الصارمة قد لا ينجح الاتصال — جرّب شبكة أخرى عندها.",
    micTitle: "لم نستطع استعمال الميكروفون",
    micDenied: "رُفض إذن الميكروفون أو لا يوجد ميكروفون. فعّل الإذن من إعدادات المتصفح (أيقونة القفل بجانب العنوان) ثم أعد المحاولة، أو ادخل للاستماع فقط.",
    micRetry: "أعد طلب الميكروفون",
    listenOnly: "ادخل للاستماع فقط",
    cancel: "إلغاء",
    listenOnlyNote: "أنت في وضع الاستماع فقط: تسمع شريكك ولا يسمعك.",
    roomCode: "رمز المساحة",
    copyLink: "انسخ رابط الدعوة",
    copyCode: "انسخ الرمز",
    copied: "نُسخ ✓",
    waiting: "في انتظار شريكك… أرسل له الرابط أو الرمز. إذا طال الانتظار، تأكد أن الرمز صحيح وأن صديقك سجّل الدخول وفتح الرابط.",
    connecting: "وصل شريكك، جارٍ إنشاء الاتصال الصوتي…",
    connected: "متصل — تكلّما!",
    reconnecting: "انقطع الاتصال مؤقتًا، نحاول إعادة الوصل…",
    connFailed: "تعذّر الاتصال المباشر بين الجهازين. هذا يحدث في بعض الشبكات الصارمة لأننا نستعمل STUN فقط بلا TURN. جرّبا شبكة أخرى (مثلًا بيانات الهاتف بدل Wi-Fi العمل) ثم أعيدا الدخول.",
    peerLeft: "غادر شريكك أو انقطع اتصاله. المساحة ما تزال مفتوحة: يمكنه العودة بنفس الرابط، أو أنهِ الجلسة.",
    youAreHostNow: "أصبحت أنت المضيف الآن: تستطيع تغيير الموضوع والمؤقّت.",
    roomFull: "هذه المساحة ممتلئة (طالبان كحد أقصى). اطلب رمز مساحة جديدة.",
    realtimeError: "تعذّر الاتصال بخدمة المزامنة (Realtime). تحقق من الإنترنت ثم أعد المحاولة.",
    you: "أنت",
    partner: "الشريك",
    host: "المضيف",
    yourTurn: "دورك في الكلام",
    partnerTurn: "دور شريكك في الكلام",
    passTurn: "مرّر الدور لشريكي",
    takeTurn: "خذ الدور",
    mute: "اكتم الميكروفون",
    unmute: "ألغِ الكتم",
    muted: "مكتوم",
    videoOn: "شغّل الكاميرا",
    videoOff: "أطفئ الكاميرا",
    cameraDenied: "رُفض إذن الكاميرا أو لا توجد كاميرا. الصوت يستمر عاديًا.",
    end: "أنهِ الجلسة",
    ended: "انتهت الجلسة. شكرًا لكما!",
    backToLobby: "عودة إلى المساحة",
    tapToHear: "اضغط لسماع شريكك",
    cardTitle: "بطاقة Sprechen",
    noCardYet: "في انتظار أن يختار المضيف الموضوع…",
    newTopic: "موضوع جديد",
    chooseCard: "اختر بطاقة",
    hostChooses: "المضيف يختار الموضوع، وستراه هنا فورًا.",
    prep: "تحضير",
    speak: "كلام",
    minutes: "دقائق",
    points: "نقطة",
    helpPoints: "نقاط تساعدك",
    redemittel: "عبارات مفيدة (Redemittel)",
    timer: "المؤقّت",
    timerStart: "ابدأ",
    timerPause: "إيقاف مؤقت",
    timerReset: "تصفير",
    timerHostOnly: "المضيف يتحكم في المؤقّت.",
    timeUp: "انتهى الوقت!",
    report: "إبلاغ",
    block: "حظر",
    reportTitle: "الإبلاغ عن الشريك",
    reportReason: "السبب",
    reasons: ["إساءة أو ألفاظ غير لائقة", "سلوك مزعج متكرر", "محتوى غير مناسب", "سبب آخر"],
    reportDetails: "تفاصيل إضافية (اختياري)",
    reportSend: "أرسل الإبلاغ",
    reportDone: "شكرًا، وصل إبلاغك إلى الخادم. يمكنك أيضًا حظر هذا الطالب وإنهاء الجلسة.",
    reportLocalOnly: "شكرًا. تعذّر إرسال الإبلاغ إلى الخادم الآن، فحُفظ على جهازك فقط. يمكنك حظر هذا الطالب وإنهاء الجلسة.",
    ipNote: "تنبيه خصوصية: الاتصال مباشر بين الجهازين، لذا قد يرى شريكك عنوان IP العام لاتصالك (كما في أي مكالمة مباشرة). ادخل فقط مع شخص تثق به.",
    micEnded: "انقطع الميكروفون (ربما فُصلت السماعة). شريكك لا يسمعك الآن — أعد الدخول لاستعمال ميكروفون آخر.",
    confirmBlock: "حظر هذا الطالب على جهازك وإنهاء الجلسة الآن؟ لن تستطيعا الدخول معًا في مساحة من هذا الجهاز بعدها.",
    blockedDone: "حُظر هذا الطالب على جهازك وأُنهيت الجلسة.",
    blockedPeer: "هذا الطالب محظور على جهازك، لذا أُغلقت المساحة.",
    peerMuted: "شريكك كاتم الميكروفون",
    peerVideoOff: "كاميرا الشريك مطفأة",
    micLevel: "مستوى صوت ميكروفونك",
    headphoneTip: "نصيحة لصوت واضح بلا صدى: استعمل سماعات الأذن وابتعد قليلًا عن مكبر الصوت.",
  },
  de: {
    title: "Sprechen-Space",
    subtitle: "Übe das Sprechen mit einem Partner: dieselbe Karte, ein Timer, abwechselnd sprechen.",
    noRecording: "Das Gespräch wird nie aufgezeichnet",
    loading: "Anmeldung wird geprüft …",
    guestTitle: "Der Space ist nur für angemeldete Schüler",
    guestBody: "Melde dich zuerst an. Dann kannst du einen Space erstellen und einen Freund mit einem Code einladen oder mit einem Code beitreten.",
    guestInvite: "Du hast einen Einladungslink erhalten. Melde dich an und tippe dann auf „Space betreten“.",
    login: "Anmelden / Konto erstellen",
    notConfigured: "Der Kontodienst ist in dieser Version nicht eingerichtet, der Space ist daher nicht verfügbar.",
    createTitle: "Neuen Space erstellen",
    level: "Niveau",
    teil: "Teil",
    create: "Space erstellen",
    joinTitle: "Mit Einladungscode beitreten",
    joinPlaceholder: "XXXX-XXXX-XXXX-XXXX",
    join: "Space betreten",
    inviteReady: "Deine Einladung ist bereit (Code unten). Tippe auf „Space betreten“, wenn du bereit bist (das Mikrofon wird abgefragt).",
    badCode: "Der Code ist ungültig: Er muss genau 16 Zeichen haben, so wie du ihn erhalten hast.",
    privacyNote: "Teile den Code nur mit einer Person, der du vertraust: Wer den Code kennt, kann den Space betreten. Der Ton geht direkt zwischen den Geräten und wird nicht aufgezeichnet oder gespeichert.",
    stunNote: "Die Verbindung ist direkt zwischen den Geräten (nur STUN, kein TURN-Server): In manchen strengen Netzwerken kann sie scheitern – versuche dann ein anderes Netzwerk.",
    micTitle: "Das Mikrofon konnte nicht verwendet werden",
    micDenied: "Die Mikrofon-Erlaubnis wurde abgelehnt oder es gibt kein Mikrofon. Erlaube es in den Browser-Einstellungen (Schloss-Symbol neben der Adresse) und versuche es erneut, oder tritt nur zum Zuhören bei.",
    micRetry: "Mikrofon erneut anfragen",
    listenOnly: "Nur zum Zuhören beitreten",
    cancel: "Abbrechen",
    listenOnlyNote: "Du bist im Zuhör-Modus: Du hörst deinen Partner, er hört dich nicht.",
    roomCode: "Space-Code",
    copyLink: "Einladungslink kopieren",
    copyCode: "Code kopieren",
    copied: "Kopiert ✓",
    waiting: "Warten auf deinen Partner … Sende ihm den Link oder den Code. Wenn es lange dauert, prüfe, ob der Code stimmt und dein Freund angemeldet ist und den Link geöffnet hat.",
    connecting: "Dein Partner ist da, die Tonverbindung wird aufgebaut …",
    connected: "Verbunden – sprecht los!",
    reconnecting: "Die Verbindung ist kurz unterbrochen, wir versuchen es erneut …",
    connFailed: "Die direkte Verbindung zwischen den Geräten ist gescheitert. Das passiert in manchen strengen Netzwerken, weil wir nur STUN ohne TURN nutzen. Versucht ein anderes Netzwerk (z. B. mobile Daten statt Firmen-WLAN) und tretet erneut bei.",
    peerLeft: "Dein Partner hat den Space verlassen oder die Verbindung verloren. Der Space bleibt offen: Er kann mit demselben Link zurückkommen, oder du beendest die Sitzung.",
    youAreHostNow: "Du bist jetzt der Host: Du kannst Thema und Timer ändern.",
    roomFull: "Dieser Space ist voll (maximal zwei Schüler). Bitte um einen neuen Space-Code.",
    realtimeError: "Die Verbindung zum Synchronisationsdienst (Realtime) ist gescheitert. Prüfe dein Internet und versuche es erneut.",
    you: "Du",
    partner: "Partner",
    host: "Host",
    yourTurn: "Du bist dran mit Sprechen",
    partnerTurn: "Dein Partner ist dran",
    passTurn: "Zug an Partner geben",
    takeTurn: "Zug übernehmen",
    mute: "Mikrofon stummschalten",
    unmute: "Stummschaltung aufheben",
    muted: "Stumm",
    videoOn: "Kamera einschalten",
    videoOff: "Kamera ausschalten",
    cameraDenied: "Die Kamera-Erlaubnis wurde abgelehnt oder es gibt keine Kamera. Der Ton läuft normal weiter.",
    end: "Sitzung beenden",
    ended: "Die Sitzung ist beendet. Danke euch beiden!",
    backToLobby: "Zurück zum Space",
    tapToHear: "Tippen, um den Partner zu hören",
    cardTitle: "Sprechen-Karte",
    noCardYet: "Warten, bis der Host ein Thema wählt …",
    newTopic: "Neues Thema",
    chooseCard: "Karte wählen",
    hostChooses: "Der Host wählt das Thema, du siehst es hier sofort.",
    prep: "Vorbereitung",
    speak: "Sprechen",
    minutes: "Minuten",
    points: "Punkte",
    helpPoints: "Hilfspunkte",
    redemittel: "Redemittel",
    timer: "Timer",
    timerStart: "Start",
    timerPause: "Pause",
    timerReset: "Zurücksetzen",
    timerHostOnly: "Der Host steuert den Timer.",
    timeUp: "Die Zeit ist um!",
    report: "Melden",
    block: "Blockieren",
    reportTitle: "Partner melden",
    reportReason: "Grund",
    reasons: ["Beleidigungen oder unangemessene Sprache", "Wiederholt störendes Verhalten", "Unangemessener Inhalt", "Anderer Grund"],
    reportDetails: "Weitere Details (optional)",
    reportSend: "Meldung senden",
    reportDone: "Danke, deine Meldung ist auf dem Server angekommen. Du kannst diesen Schüler auch blockieren und die Sitzung beenden.",
    reportLocalOnly: "Danke. Die Meldung konnte gerade nicht an den Server gesendet werden und wurde nur auf deinem Gerät gespeichert. Du kannst diesen Schüler blockieren und die Sitzung beenden.",
    ipNote: "Datenschutz-Hinweis: Die Verbindung ist direkt zwischen den Geräten, daher kann dein Partner die öffentliche IP-Adresse deines Anschlusses sehen (wie bei jedem direkten Anruf). Tritt nur mit einer Person bei, der du vertraust.",
    micEnded: "Das Mikrofon wurde getrennt (vielleicht wurde das Headset abgezogen). Dein Partner hört dich jetzt nicht – tritt erneut bei, um ein anderes Mikrofon zu nutzen.",
    confirmBlock: "Diesen Schüler auf deinem Gerät blockieren und die Sitzung jetzt beenden? Ihr könnt danach von diesem Gerät aus keinen gemeinsamen Space mehr betreten.",
    blockedDone: "Dieser Schüler wurde auf deinem Gerät blockiert und die Sitzung beendet.",
    blockedPeer: "Dieser Schüler ist auf deinem Gerät blockiert, der Space wurde daher geschlossen.",
    peerMuted: "Dein Partner ist stummgeschaltet",
    peerVideoOff: "Kamera des Partners ist aus",
    micLevel: "Pegel deines Mikrofons",
    headphoneTip: "Tipp für klaren Ton ohne Echo: Nutze Kopfhörer und bleib etwas vom Lautsprecher entfernt.",
  },
} as const;

type Phase = "idle" | "joining" | "waiting" | "connecting" | "connected" | "ended";
const inRoomPhase = (p: Phase): boolean => p === "joining" || p === "waiting" || p === "connecting" || p === "connected";
interface PeerInfo { peerId: string; userId: string; name: string; role: "host" | "guest"; joinedAt: number }
interface TimerState { durationSec: number; startedAt: number | null; accumulatedSec: number; running: boolean }
interface SyncPayload {
  from: string; level: Level; teil: number; cardId: string | null;
  timer: TimerState; turnPeerId: string | null; sentAt: number;
}
interface PendingJoin { mode: "create" | "join"; code: string; level: Level; teil: number }

const ICE_SERVERS: RTCIceServer[] = [
  { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
  { urls: "stun:stun.cloudflare.com:3478" },
];
const BLOCKED_KEY = "atlas-space-blocked";
const REPORTS_KEY = "atlas-space-reports";

function loadBlocked(): string[] {
  try {
    const raw = localStorage.getItem(BLOCKED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch { return []; }
}
function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(Math.abs(sec)));
  return `${sec < 0 ? "+" : ""}${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
/** تنقية اسم عرض قادم من الشبكة: بلا رموز تحكم أو تجاوز اتجاه نص. */
export function sanitizeName(raw: unknown, fallback: string): string {
  if (typeof raw !== "string") return fallback;
  const clean = raw.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40);
  return clean || fallback;
}
function displayName(user: User, lang: SpaceLang = "ar"): string {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  // لا نشتق اسم العرض من البريد أبدًا: الشريك يرى الاسم فقط.
  return sanitizeName(meta?.full_name ?? meta?.name, lang === "de" ? "Schüler" : "طالب");
}
// ----- تحقق حمولات الشبكة (لا نثق بأي رسالة قادمة) -----
const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isBoundedStr = (v: unknown, max: number): v is string => typeof v === "string" && v.length <= max;
const isFinNum = (v: unknown, min: number, max: number): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
const MAX_ICE_CANDIDATES = 100;
const PRIVATE_CHANNEL = (import.meta.env.VITE_SPACE_PRIVATE_CHANNEL as string | undefined) === "true";

// صوت كلام واضح: إلغاء صدى وضجيج وكسب تلقائي، قناة واحدة ومعدل عينة Opus.
// voiceIsolation مدعوم في Chrome/Android؛ المتصفحات الأخرى تتجاهله بهدوء.
const MIC_CONSTRAINTS: MediaTrackConstraints = {
  echoCancellation: { ideal: true },
  noiseSuppression: { ideal: true },
  autoGainControl: { ideal: true },
  channelCount: { ideal: 1 },
  sampleRate: { ideal: 48000 },
  ...({ voiceIsolation: { ideal: true } } as MediaTrackConstraints),
};
async function getMicStream(): Promise<MediaStream> {
  try {
    return await navigator.mediaDevices.getUserMedia({ audio: MIC_CONSTRAINTS, video: false });
  } catch (e) {
    // جهاز لا يقبل بعض القيود: أعد المحاولة بالأساسيات فقط قبل إعلان الفشل
    if (e instanceof DOMException && (e.name === "OverconstrainedError" || e.name === "NotReadableError")) {
      return navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
    }
    throw e;
  }
}
/** ضبط Opus للكلام في SDP المُرسل: تصحيح أخطاء داخل النطاق، DTX عند الصمت،
 *  قناة واحدة ومعدل بت كافٍ للوضوح. يعدّل سطر fmtp فقط ويترك الباقي كما هو. */
function tuneOpusSdp(sdp: string): string {
  const m = sdp.match(/a=rtpmap:(\d+) opus\/48000/i);
  if (!m) return sdp;
  const pt = m[1];
  const wanted: Record<string, string> = {
    minptime: "10", useinbandfec: "1", usedtx: "1",
    maxaveragebitrate: "40000", maxplaybackrate: "48000", stereo: "0", "sprop-stereo": "0",
  };
  const lines = sdp.split(/\r\n|\n/);
  const idx = lines.findIndex((l) => l.startsWith(`a=fmtp:${pt} `));
  if (idx === -1) {
    const rtpIdx = lines.findIndex((l) => l.startsWith(`a=rtpmap:${pt} `));
    const params = Object.entries(wanted).map(([k, v]) => `${k}=${v}`).join(";");
    lines.splice(rtpIdx + 1, 0, `a=fmtp:${pt} ${params}`);
  } else {
    const params = new Map<string, string>();
    for (const part of (lines[idx] ?? "").slice(`a=fmtp:${pt} `.length).split(";")) {
      const [k, v] = part.split("=");
      if (k) params.set(k.trim(), (v ?? "").trim());
    }
    for (const [k, v] of Object.entries(wanted)) params.set(k, v);
    lines[idx] = `a=fmtp:${pt} ${[...params.entries()].map(([k, v]) => `${k}=${v}`).join(";")}`;
  }
  return lines.join("\r\n");
}
function tunedDescription(pc: RTCPeerConnection): RTCSessionDescriptionInit | undefined {
  const desc = pc.localDescription?.toJSON();
  if (!desc?.sdp) return desc;
  return { type: desc.type, sdp: tuneOpusSdp(desc.sdp) };
}
/** أولوية وحد معدل لمسار الصوت الصادر حتى لا يزاحمه الفيديو. */
function tuneAudioSender(pc: RTCPeerConnection) {
  for (const sender of pc.getSenders()) {
    if (sender.track?.kind !== "audio") continue;
    try {
      const params = sender.getParameters();
      params.encodings = (params.encodings?.length ? params.encodings : [{}]).map((enc) => ({
        ...enc, maxBitrate: 40000, priority: "high" as RTCPriorityType, networkPriority: "high" as RTCPriorityType,
      }));
      void sender.setParameters(params).catch(() => undefined);
    } catch { /* متصفح لا يدعمها: الصوت يستمر بالإعدادات الافتراضية */ }
  }
}

export function SpaceView({ lang = "ar", onAuth, initialRoomCode }: SpaceProps) {
  const t = STR[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [level, setLevel] = useState<Level>("B1");
  const [teil, setTeil] = useState(1);
  const [joinInput, setJoinInput] = useState("");
  const [hasInvite, setHasInvite] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [roomCode, setRoomCode] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [peer, setPeer] = useState<PeerInfo | null>(null);
  const [cardId, setCardId] = useState<string | null>(null);
  const [timer, setTimer] = useState<TimerState>({ durationSec: 300, startedAt: null, accumulatedSec: 0, running: false });
  const [turnPeerId, setTurnPeerId] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [videoOn, setVideoOn] = useState(false);
  const [listenOnly, setListenOnly] = useState(false);
  const [remoteMuted, setRemoteMuted] = useState(false);
  const [remoteVideoOn, setRemoteVideoOn] = useState(false);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [micError, setMicError] = useState(false);
  const [copied, setCopied] = useState<"link" | "code" | null>(null);
  const [needAudioTap, setNeedAudioTap] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState(0);
  const [reportDetails, setReportDetails] = useState("");
  const [reportMsg, setReportMsg] = useState("");
  const [, setTick] = useState(0);

  // مراجع للحالة داخل معالجات القناة/WebRTC حتى لا تلتقط قيمًا قديمة
  const peerIdRef = useRef(
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : generateRoomCode() + generateRoomCode(),
  );
  const userRef = useRef<User | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const isHostRef = useRef(false);
  const peerRef = useRef<PeerInfo | null>(null);
  const channelRef = useRef<RealtimeChannel | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const pendingRef = useRef<PendingJoin | null>(null);
  const joinedAtRef = useRef(0);
  const politeRef = useRef(true);
  const makingOfferRef = useRef(false);
  const ignoreOfferRef = useRef(false);
  const candidateQueueRef = useRef<RTCIceCandidateInit[]>([]);
  const iceCountRef = useRef(0);
  const startingRef = useRef(false);
  const msgTimesRef = useRef<number[]>([]);
  const clockOffsetRef = useRef(0); // فرق ساعة المضيف عن ساعتنا (للمؤقّت)
  const syncRef = useRef({ level: "B1" as Level, teil: 1, cardId: null as string | null, timer, turnPeerId: null as string | null });
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);

  const card = cardId ? SPEAKING_CARDS.find((c) => c.id === cardId) ?? null : null;
  const inRoom = phase === "joining" || phase === "waiting" || phase === "connecting" || phase === "connected";

  function setPhaseBoth(p: Phase) { phaseRef.current = p; setPhase(p); }
  function setHostBoth(h: boolean) { isHostRef.current = h; setIsHost(h); }
  function setPeerBoth(p: PeerInfo | null) { peerRef.current = p; setPeer(p); }

  // ----- المصادقة + رمز الدعوة من URL -----
  useEffect(() => {
    let alive = true;
    void currentUser().then((u) => {
      if (!alive) return;
      userRef.current = u; setUser(u); setAuthChecked(true);
    });
    const sub = supabase?.auth.onAuthStateChange((_e, session) => {
      userRef.current = session?.user ?? null;
      setUser(session?.user ?? null); setAuthChecked(true);
    });
    const fromUrl = initialRoomCode
      ?? (typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("room") ?? "" : "");
    const code = normalizeRoomCode(fromUrl);
    if (code) { setJoinInput(formatRoomCode(code)); setHasInvite(true); }
    return () => { alive = false; sub?.data.subscription.unsubscribe(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // نبضة المؤقّت
  useEffect(() => {
    if (!timer.running) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 250);
    return () => window.clearInterval(id);
  }, [timer.running]);

  // ربط البث بالعناصر
  useEffect(() => {
    if (remoteAudioRef.current && remoteStream) {
      remoteAudioRef.current.srcObject = remoteStream;
      remoteAudioRef.current.play().then(() => setNeedAudioTap(false)).catch(() => setNeedAudioTap(true));
    }
    if (remoteVideoRef.current && remoteStream) remoteVideoRef.current.srcObject = remoteStream;
  }, [remoteStream, remoteVideoOn]);
  useEffect(() => {
    if (localVideoRef.current && localStream) localVideoRef.current.srcObject = localStream;
  }, [localStream, videoOn]);

  // تنظيف عند مغادرة الصفحة/المكوّن
  useEffect(() => () => { teardown(true); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ----- بثّ ومزامنة -----
  function broadcast(event: string, payload: Record<string, unknown>) {
    void channelRef.current?.send({ type: "broadcast", event, payload: { from: peerIdRef.current, ...payload } });
  }
  /** حد معدل الرسائل الواردة: 150 رسالة/10 ثوانٍ كحد أقصى، وما زاد يُتجاهل. */
  function rateOk(): boolean {
    const now = Date.now();
    msgTimesRef.current = msgTimesRef.current.filter((ts) => now - ts < 10_000);
    if (msgTimesRef.current.length >= 150) return false;
    msgTimesRef.current.push(now);
    return true;
  }
  /** الرسالة مقبولة فقط إن جاءت من الشريك الحالي المعروف في الحضور. */
  function fromPeer(payload: unknown): payload is Record<string, unknown> {
    return isObj(payload) && peerRef.current !== null && payload.from === peerRef.current.peerId;
  }
  function validSync(payload: unknown): SyncPayload | null {
    if (!fromPeer(payload)) return null;
    const peer = peerRef.current as PeerInfo;
    if (isHostRef.current || peer.role !== "host") return null; // المزامنة من المضيف فقط
    const { level: lv, teil: tl, cardId: cid, timer: tm, turnPeerId: turn, sentAt } = payload;
    if (lv !== "B1" && lv !== "B2") return null;
    if (tl !== 1 && tl !== 2 && tl !== 3) return null;
    if (cid !== null && !(isBoundedStr(cid, 80) && SPEAKING_CARDS.some((c) => c.id === cid && c.level === lv && c.teil === tl))) return null;
    if (!isObj(tm)) return null;
    if (!isFinNum(tm.durationSec, 30, 3600) || !isFinNum(tm.accumulatedSec, 0, 7200)) return null;
    if (typeof tm.running !== "boolean") return null;
    if (!isFinNum(sentAt, Date.now() - 3600_000, Date.now() + 3600_000)) return null;
    if (tm.startedAt !== null && !isFinNum(tm.startedAt, sentAt - 7200_000, sentAt + 60_000)) return null;
    if (turn !== null && turn !== peerIdRef.current && turn !== peer.peerId) return null;
    return {
      from: peer.peerId, level: lv, teil: tl, cardId: cid as string | null,
      timer: { durationSec: tm.durationSec, startedAt: tm.startedAt as number | null, accumulatedSec: tm.accumulatedSec, running: tm.running },
      turnPeerId: turn as string | null, sentAt,
    };
  }
  function broadcastSync() {
    if (!isHostRef.current) return;
    const s = syncRef.current;
    broadcast("sync", { level: s.level, teil: s.teil, cardId: s.cardId, timer: s.timer, turnPeerId: s.turnPeerId, sentAt: Date.now() } satisfies Omit<SyncPayload, "from">);
  }
  function applySync(p: SyncPayload) {
    clockOffsetRef.current = p.sentAt - Date.now();
    syncRef.current = { level: p.level, teil: p.teil, cardId: p.cardId, timer: p.timer, turnPeerId: p.turnPeerId };
    setLevel(p.level); setTeil(p.teil); setCardId(p.cardId); setTimer(p.timer); setTurnPeerId(p.turnPeerId);
  }
  /** تحديث حالة المضيف (بطاقة/مؤقّت/دور) وبثّها. */
  function hostUpdate(partial: Partial<typeof syncRef.current>) {
    syncRef.current = { ...syncRef.current, ...partial };
    const s = syncRef.current;
    setLevel(s.level); setTeil(s.teil); setCardId(s.cardId); setTimer(s.timer); setTurnPeerId(s.turnPeerId);
    broadcastSync();
  }
  function setCardAndResetTimer(c: SpeakingCard | null) {
    hostUpdate({
      cardId: c?.id ?? null,
      timer: { durationSec: (c?.speakMinutes ?? 5) * 60, startedAt: null, accumulatedSec: 0, running: false },
    });
  }

  // ----- WebRTC (perfect negotiation) -----
  function closePeerConnection() {
    if (pcRef.current) {
      pcRef.current.onicecandidate = null;
      pcRef.current.ontrack = null;
      pcRef.current.onnegotiationneeded = null;
      pcRef.current.onconnectionstatechange = null;
      pcRef.current.close();
      pcRef.current = null;
    }
    candidateQueueRef.current = [];
    iceCountRef.current = 0;
    setRemoteStream(null); setRemoteMuted(false); setRemoteVideoOn(false);
  }

  function setupPeerConnection() {
    closePeerConnection();
    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    pcRef.current = pc;
    const remote = new MediaStream();
    setRemoteStream(remote);

    localStreamRef.current?.getTracks().forEach((track) => pc.addTrack(track, localStreamRef.current as MediaStream));
    tuneAudioSender(pc);

    pc.ontrack = (e) => {
      e.streams[0]?.getTracks().forEach((track) => {
        if (!remote.getTracks().includes(track)) remote.addTrack(track);
      });
      if (!remote.getTracks().includes(e.track)) remote.addTrack(e.track);
      setRemoteStream(new MediaStream(remote.getTracks()));
      if (e.track.kind === "video") {
        setRemoteVideoOn(!e.track.muted);
        e.track.onmute = () => setRemoteVideoOn(false);
        e.track.onunmute = () => setRemoteVideoOn(true);
        e.track.onended = () => setRemoteVideoOn(false);
      } else if (e.track.kind === "audio") {
        e.track.onended = () => setRemoteMuted(true);
      }
    };
    pc.onicecandidate = ({ candidate }) => {
      if (candidate) broadcast("signal", { to: peerRef.current?.peerId, candidate: candidate.toJSON() });
    };
    pc.onnegotiationneeded = async () => {
      try {
        makingOfferRef.current = true;
        await pc.setLocalDescription();
        broadcast("signal", { to: peerRef.current?.peerId, description: tunedDescription(pc) });
      } catch { /* إعادة التفاوض التالية ستصلح */ } finally { makingOfferRef.current = false; }
    };
    pc.onconnectionstatechange = () => {
      if (pcRef.current !== pc) return;
      if (pc.connectionState === "connected") { setPhaseBoth("connected"); setNotice(""); setError(""); }
      else if (pc.connectionState === "disconnected") {
        setNotice(t.reconnecting);
        if (isHostRef.current) { try { pc.restartIce(); } catch { /* ignore */ } }
      } else if (pc.connectionState === "failed") {
        setError(t.connFailed);
        if (isHostRef.current) { try { pc.restartIce(); } catch { /* ignore */ } }
      }
    };
  }

  async function handleSignal(payload: unknown) {
    if (!fromPeer(payload)) return; // إشارات من غير الشريك الحالي تُتجاهل
    if (payload.to !== peerIdRef.current) return;
    const pc = pcRef.current;
    if (!pc) return;
    try {
      if (payload.description !== undefined) {
        const desc = payload.description;
        if (!isObj(desc) || (desc.type !== "offer" && desc.type !== "answer") || !isBoundedStr(desc.sdp, 30_000)) return;
        const collision = desc.type === "offer"
          && (makingOfferRef.current || pc.signalingState !== "stable");
        ignoreOfferRef.current = !politeRef.current && collision;
        if (ignoreOfferRef.current) return;
        await pc.setRemoteDescription({ type: desc.type, sdp: desc.sdp });
        for (const c of candidateQueueRef.current.splice(0)) {
          await pc.addIceCandidate(c).catch(() => undefined);
        }
        if (desc.type === "offer") {
          await pc.setLocalDescription();
          broadcast("signal", { to: peerRef.current?.peerId, description: tunedDescription(pc) });
        }
      } else if (payload.candidate !== undefined) {
        const c = payload.candidate;
        if (!isObj(c) || !isBoundedStr(c.candidate, 1000)) return;
        if (c.sdpMid !== null && c.sdpMid !== undefined && !isBoundedStr(c.sdpMid, 64)) return;
        if (c.sdpMLineIndex !== null && c.sdpMLineIndex !== undefined
          && !(typeof c.sdpMLineIndex === "number" && Number.isInteger(c.sdpMLineIndex) && c.sdpMLineIndex >= 0 && c.sdpMLineIndex <= 32)) return;
        if (c.usernameFragment !== null && c.usernameFragment !== undefined && !isBoundedStr(c.usernameFragment, 256)) return;
        if (iceCountRef.current >= MAX_ICE_CANDIDATES) return; // سقف مرشحات ICE
        iceCountRef.current += 1;
        const cand: RTCIceCandidateInit = {
          candidate: c.candidate,
          sdpMid: (c.sdpMid as string | null | undefined) ?? null,
          sdpMLineIndex: (c.sdpMLineIndex as number | null | undefined) ?? null,
          usernameFragment: (c.usernameFragment as string | null | undefined) ?? null,
        };
        if (pc.remoteDescription) await pc.addIceCandidate(cand);
        else if (candidateQueueRef.current.length < MAX_ICE_CANDIDATES) candidateQueueRef.current.push(cand);
      }
    } catch {
      if (!ignoreOfferRef.current) setNotice(t.reconnecting);
    }
  }

  // ----- الحضور: من في المساحة؟ -----
  function handlePresenceSync() {
    const channel = channelRef.current;
    const me = userRef.current;
    if (!channel || !me) return;
    const state = channel.presenceState() as Record<string, unknown[]>;
    const seen = new Set<string>();
    const all: PeerInfo[] = [];
    for (const raw of Object.values(state).flat()) {
      if (!isObj(raw)) continue;
      const { peerId, userId, name, role, joinedAt } = raw;
      if (!isBoundedStr(peerId, 64) || !/^[A-Za-z0-9-]+$/.test(peerId) || seen.has(peerId)) continue;
      if (!isBoundedStr(userId, 64) || !/^[A-Za-z0-9-]+$/.test(userId)) continue;
      if (role !== "host" && role !== "guest") continue;
      if (!isFinNum(joinedAt, 0, Date.now() + 3600_000)) continue;
      seen.add(peerId);
      all.push({ peerId, userId, name: sanitizeName(name, t.partner), role, joinedAt });
    }
    all.sort((a, b) => a.joinedAt - b.joinedAt);
    const myIndex = all.findIndex((p) => p.peerId === peerIdRef.current);
    if (myIndex >= 2) { leaveRoom(t.roomFull, true); return; }
    const other = all.find((p) => p.peerId !== peerIdRef.current) ?? null;

    if (!other) {
      if (peerRef.current) {
        // غادر الشريك: نبقي المساحة مفتوحة لعودته ونصبح المضيف
        setPeerBoth(null);
        closePeerConnection();
        setPhaseBoth("waiting");
        setNotice(t.peerLeft);
        if (!isHostRef.current) {
          setHostBoth(true);
          void channel.track({ peerId: peerIdRef.current, userId: me.id, name: displayName(me, lang), role: "host", joinedAt: joinedAtRef.current });
          syncRef.current = { ...syncRef.current, turnPeerId: peerIdRef.current };
          setTurnPeerId(peerIdRef.current);
          setNotice(`${t.peerLeft} ${t.youAreHostNow}`);
        }
      }
      return;
    }

    if (loadBlocked().includes(other.userId)) { leaveRoom(t.blockedPeer, true); return; }

    // مضيفان؟ صاحب peerId الأصغر يبقى مضيفًا (حالة فتح الرابط مرتين)
    if (other.role === "host" && isHostRef.current && other.peerId < peerIdRef.current) {
      setHostBoth(false);
      void channel.track({ peerId: peerIdRef.current, userId: me.id, name: displayName(me, lang), role: "guest", joinedAt: joinedAtRef.current });
    }
    politeRef.current = isHostRef.current === (other.role === "host")
      ? peerIdRef.current > other.peerId
      : !isHostRef.current;

    const isNewPeer = peerRef.current?.peerId !== other.peerId;
    setPeerBoth(other);
    if (isNewPeer) {
      setNotice("");
      setPhaseBoth("connecting");
      setupPeerConnection();
      if (isHostRef.current) broadcastSync();
      else broadcast("request-sync", {});
      broadcast("state", { muted: !(localStreamRef.current?.getAudioTracks()[0]?.enabled ?? false), videoOn: (localStreamRef.current?.getVideoTracks().length ?? 0) > 0 });
    }
  }

  // ----- الدخول / الخروج -----
  async function startRoom(pending: PendingJoin, listenOnlyMode: boolean) {
    const me = userRef.current;
    if (!me) { onAuth?.(); return; }
    if (!supabase) { setError(t.notConfigured); return; }
    if (startingRef.current || inRoomPhase(phaseRef.current)) return; // حارس بدء مزدوج
    startingRef.current = true;
    pendingRef.current = pending;
    setError(""); setNotice(""); setMicError(false); setReportMsg("");
    setPhaseBoth("joining");
    // احذف رمز الغرفة من URL فور الدخول حتى لا يبقى في السجل/لقطات الشاشة
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("room")) {
        url.searchParams.delete("room");
        url.searchParams.set("view", "space");
        window.history.replaceState(null, "", url);
      }
    } catch { /* ignore */ }

    let stream: MediaStream | null = null;
    if (!listenOnlyMode) {
      try {
        stream = await getMicStream();
        stream.getAudioTracks().forEach((track) => { track.contentHint = "speech"; });
      } catch {
        startingRef.current = false;
        setPhaseBoth("idle");
        setMicError(true);
        return;
      }
    }
    localStreamRef.current = stream;
    stream?.getAudioTracks().forEach((track) => {
      track.onended = () => { setMuted(true); setNotice(t.micEnded); broadcast("state", { muted: true, videoOn: false }); };
    });
    setLocalStream(stream);
    setListenOnly(listenOnlyMode);
    setMuted(listenOnlyMode);
    setVideoOn(false);

    const host = pending.mode === "create";
    setHostBoth(host);
    setRoomCode(pending.code);
    joinedAtRef.current = Date.now();
    syncRef.current = {
      level: pending.level, teil: pending.teil,
      cardId: host ? pickRandomCard(pending.level, pending.teil)?.id ?? null : null,
      timer: { durationSec: 300, startedAt: null, accumulatedSec: 0, running: false },
      turnPeerId: host ? peerIdRef.current : null,
    };
    if (host) {
      const c = SPEAKING_CARDS.find((x) => x.id === syncRef.current.cardId);
      syncRef.current.timer = { durationSec: (c?.speakMinutes ?? 5) * 60, startedAt: null, accumulatedSec: 0, running: false };
    }
    setLevel(pending.level); setTeil(pending.teil);
    setCardId(syncRef.current.cardId); setTimer(syncRef.current.timer); setTurnPeerId(syncRef.current.turnPeerId);
    setPeerBoth(null);

    const channel = supabase.channel(roomChannelName(pending.code), {
      config: {
        broadcast: { self: false },
        presence: { key: peerIdRef.current },
        // خاص فقط بعد لصق سياسات realtime.messages وضبط المتغير (انظر رأس الملف)
        ...(PRIVATE_CHANNEL ? { private: true } : {}),
      },
    });
    channelRef.current = channel;
    channel
      .on("presence", { event: "sync" }, handlePresenceSync)
      .on("broadcast", { event: "signal" }, ({ payload }) => { if (rateOk()) void handleSignal(payload); })
      .on("broadcast", { event: "sync" }, ({ payload }) => {
        if (!rateOk()) return;
        const valid = validSync(payload); // من المضيف الشريك فقط وبحدود صارمة
        if (valid) applySync(valid);
      })
      .on("broadcast", { event: "request-sync" }, ({ payload }) => {
        if (rateOk() && fromPeer(payload)) broadcastSync();
      })
      .on("broadcast", { event: "turn" }, ({ payload }) => {
        if (!rateOk() || !fromPeer(payload)) return;
        const turn = payload.turnPeerId;
        if (turn !== peerIdRef.current && turn !== peerRef.current?.peerId) return;
        syncRef.current = { ...syncRef.current, turnPeerId: turn as string };
        setTurnPeerId(turn as string);
      })
      .on("broadcast", { event: "state" }, ({ payload }) => {
        if (!rateOk() || !fromPeer(payload)) return;
        if (typeof payload.muted === "boolean") setRemoteMuted(payload.muted);
        if (payload.videoOn === false) setRemoteVideoOn(false);
      })
      .on("broadcast", { event: "bye" }, ({ payload }) => {
        if (rateOk() && fromPeer(payload)) handlePresenceSync();
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          void channel.track({
            peerId: peerIdRef.current, userId: me.id, name: displayName(me, lang),
            role: host ? "host" : "guest", joinedAt: joinedAtRef.current,
          } satisfies PeerInfo);
          startingRef.current = false;
          setPhaseBoth(peerRef.current ? "connecting" : "waiting");
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          startingRef.current = false;
          setError(t.realtimeError);
          teardown(true);
          setPhaseBoth("idle");
        }
      });
  }

  function teardown(stopMedia: boolean) {
    startingRef.current = false;
    closePeerConnection();
    if (channelRef.current && supabase) void supabase.removeChannel(channelRef.current);
    channelRef.current = null;
    if (stopMedia) {
      localStreamRef.current?.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
      setLocalStream(null);
    }
    setPeerBoth(null);
  }

  function leaveRoom(message: string, isError = false) {
    broadcast("bye", {});
    teardown(true);
    setPhaseBoth("ended");
    setVideoOn(false); setMuted(false); setListenOnly(false);
    if (isError) { setError(message); setNotice(""); } else { setNotice(message); setError(""); }
  }

  // ----- أدوات التحكم -----
  function createRoom() {
    void startRoom({ mode: "create", code: generateRoomCode(), level, teil }, false);
  }
  function joinRoom() {
    const code = normalizeRoomCode(joinInput);
    if (!code) { setError(t.badCode); return; }
    void startRoom({ mode: "join", code, level, teil }, false);
  }
  async function copyText(kind: "link" | "code") {
    const text = kind === "link" ? inviteLink(roomCode) : formatRoomCode(roomCode);
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 2000);
  }
  function toggleMute() {
    const track = localStreamRef.current?.getAudioTracks()[0];
    if (!track) { setNotice(t.listenOnlyNote); return; }
    track.enabled = !track.enabled;
    setMuted(!track.enabled);
    broadcast("state", { muted: !track.enabled, videoOn });
  }
  async function toggleVideo() {
    const stream = localStreamRef.current;
    if (videoOn) {
      stream?.getVideoTracks().forEach((track) => {
        pcRef.current?.getSenders().filter((s) => s.track === track).forEach((s) => pcRef.current?.removeTrack(s));
        track.stop(); stream.removeTrack(track);
      });
      setVideoOn(false);
      setLocalStream(stream ? new MediaStream(stream.getTracks()) : null);
      broadcast("state", { muted, videoOn: false });
      return;
    }
    try {
      const cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      const track = cam.getVideoTracks()[0];
      if (!track) throw new Error("no camera");
      track.onended = () => { setVideoOn(false); broadcast("state", { muted, videoOn: false }); };
      const base = stream ?? new MediaStream();
      base.addTrack(track);
      localStreamRef.current = base;
      setLocalStream(new MediaStream(base.getTracks()));
      pcRef.current?.addTrack(track, base); // يعيد التفاوض تلقائيًا دون كسر الصوت
      setVideoOn(true);
      broadcast("state", { muted, videoOn: true });
    } catch {
      setNotice(t.cameraDenied);
    }
  }
  function toggleTurn() {
    if (!peer) return;
    const next = turnPeerId === peerIdRef.current ? peer.peerId : peerIdRef.current;
    syncRef.current = { ...syncRef.current, turnPeerId: next };
    setTurnPeerId(next);
    broadcast("turn", { turnPeerId: next });
  }
  function timerElapsedSec(): number {
    const tm = timer;
    if (!tm.running || tm.startedAt === null) return tm.accumulatedSec;
    const hostNow = Date.now() + (isHost ? 0 : clockOffsetRef.current);
    return tm.accumulatedSec + Math.max(0, (hostNow - tm.startedAt) / 1000);
  }
  function timerControl(action: "start" | "pause" | "reset") {
    if (!isHost) return;
    const tm = syncRef.current.timer;
    const elapsed = tm.running && tm.startedAt !== null
      ? tm.accumulatedSec + Math.max(0, (Date.now() - tm.startedAt) / 1000)
      : tm.accumulatedSec;
    const next: TimerState = action === "start"
      ? { ...tm, startedAt: Date.now(), accumulatedSec: elapsed, running: true }
      : action === "pause"
        ? { ...tm, startedAt: null, accumulatedSec: elapsed, running: false }
        : { ...tm, startedAt: null, accumulatedSec: 0, running: false };
    hostUpdate({ timer: next });
  }
  function hostChangeLevelTeil(nextLevel: Level, nextTeil: number) {
    if (!isHost) return;
    const c = pickRandomCard(nextLevel, nextTeil);
    syncRef.current = { ...syncRef.current, level: nextLevel, teil: nextTeil };
    setCardAndResetTimer(c);
  }
  async function submitReport() {
    // لا نحفظ رمز الغرفة في الإبلاغ المحلي أبدًا (سرّ دخول)
    const record = {
      at: new Date().toISOString(), reason: t.reasons[reportReason],
      details: reportDetails.slice(0, 1000), reportedUserId: peer?.userId ?? null,
    };
    let serverOk = false;
    if (supabase && user) {
      const { error } = await supabase.from("space_reports").insert({
        reporter_id: user.id,
        reported_user_id: peer?.userId ?? null,
        reason: record.reason,
        details: record.details,
      });
      serverOk = !error;
    }
    if (!serverOk) {
      try {
        const raw = localStorage.getItem(REPORTS_KEY);
        const list: unknown = raw ? JSON.parse(raw) : [];
        localStorage.setItem(REPORTS_KEY, JSON.stringify([...(Array.isArray(list) ? list : []), record]));
      } catch { /* ignore */ }
    }
    setReportMsg(serverOk ? t.reportDone : t.reportLocalOnly);
    setReportOpen(false); setReportDetails("");
  }
  function blockPeer() {
    if (!peer) return;
    if (!window.confirm(t.confirmBlock)) return;
    try {
      const list = loadBlocked();
      if (!list.includes(peer.userId)) localStorage.setItem(BLOCKED_KEY, JSON.stringify([...list, peer.userId]));
    } catch { /* ignore */ }
    leaveRoom(t.blockedDone);
  }

  // ----- أنماط تعتمد متغيرات الثيم (تعمل بالمظهرين والوضعين) -----
  const cardBox = "rounded-3xl border p-5";
  const cardStyle = { background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" } as const;
  const btn = "rounded-full px-5 py-2.5 font-bold disabled:opacity-50";
  const primaryStyle = { background: "var(--accent)", color: "var(--on-accent)" } as const;
  const ghostStyle = { background: "var(--surface2)", color: "var(--text)", border: "1px solid var(--border)" } as const;
  const dangerStyle = { background: "var(--bad-btn)", color: "#fff" } as const;
  const dimStyle = { color: "var(--dim)" } as const;
  const chip = (active: boolean) => ({
    background: active ? "var(--accent)" : "var(--surface2)",
    color: active ? "var(--on-accent)" : "var(--text)",
    border: "1px solid var(--border)",
  } as const);

  // مؤشر مستوى الميكروفون المحلي (لا يُشغَّل صوت الطالب نفسه أبدًا: قياس فقط)
  useEffect(() => {
    const track = localStream?.getAudioTracks()[0];
    if (!track || listenOnly) { setMicLevel(0); return; }
    let ctx: AudioContext | null = null;
    let raf = 0;
    try {
      ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(new MediaStream([track])).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let last = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (now - last < 120) return;
        last = now;
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) { const d = (v - 128) / 128; sum += d * d; }
        const rms = Math.sqrt(sum / data.length);
        setMicLevel(track.enabled ? Math.min(1, rms * 3.2) : 0);
      };
      raf = requestAnimationFrame(loop);
    } catch { /* المؤشر تحسين اختياري */ }
    return () => { cancelAnimationFrame(raf); void ctx?.close().catch(() => undefined); setMicLevel(0); };
  }, [localStream, listenOnly, muted]);

  const remaining = timer.durationSec - timerElapsedSec();
  const statusText = phase === "waiting" ? t.waiting
    : phase === "connecting" || phase === "joining" ? t.connecting
    : phase === "connected" ? t.connected : "";

  return (
    <div dir={dir} className="mx-auto w-full max-w-4xl px-4 py-6" style={{ color: "var(--text)" }}>
      <header className="mb-5 text-center">
        <h1 className="text-3xl font-extrabold">{t.title}</h1>
        <p className="mt-1" style={dimStyle}>{t.subtitle}</p>
        <p className="mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold" style={ghostStyle}>{t.noRecording}</p>
      </header>

      <div aria-live="polite">
        {error && <p className={`${cardBox} mb-4 font-bold`} style={{ ...cardStyle, color: "var(--bad)" }}>{error}</p>}
        {notice && <p className={`${cardBox} mb-4`} style={cardStyle}>{notice}</p>}
        {reportMsg && <p className={`${cardBox} mb-4`} style={cardStyle}>{reportMsg}</p>}
      </div>

      {!authChecked ? (
        <p className="text-center" style={dimStyle}>{t.loading}</p>
      ) : !user ? (
        <section className={`${cardBox} text-center`} style={cardStyle}>
          <Users className="mx-auto mb-3" size={36} aria-hidden />
          <h2 className="text-xl font-extrabold">{t.guestTitle}</h2>
          <p className="mx-auto mt-2 max-w-md" style={dimStyle}>{hasInvite ? t.guestInvite : t.guestBody}</p>
          {!supabaseConfigured && <p className="mt-2 font-bold" style={{ color: "var(--bad)" }}>{t.notConfigured}</p>}
          {onAuth && (
            <button type="button" className={`${btn} mt-4`} style={primaryStyle} onClick={onAuth}>
              <LogIn size={18} aria-hidden /> {t.login}
            </button>
          )}
        </section>
      ) : !inRoom ? (
        <div className="grid gap-4 md:grid-cols-2">
          {micError && (
            <section className={`${cardBox} md:col-span-2`} style={cardStyle} role="alert">
              <h2 className="text-lg font-extrabold">{t.micTitle}</h2>
              <p className="mt-1" style={dimStyle}>{t.micDenied}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={btn} style={primaryStyle}
                  onClick={() => pendingRef.current && void startRoom(pendingRef.current, false)}>
                  <Mic size={18} aria-hidden /> {t.micRetry}
                </button>
                <button type="button" className={btn} style={ghostStyle}
                  onClick={() => pendingRef.current && void startRoom(pendingRef.current, true)}>
                  {t.listenOnly}
                </button>
                <button type="button" className={btn} style={ghostStyle} onClick={() => setMicError(false)}>{t.cancel}</button>
              </div>
            </section>
          )}

          <section className={cardBox} style={cardStyle}>
            <h2 className="text-lg font-extrabold">{t.createTitle}</h2>
            <p className="mt-3 mb-1 text-sm font-bold" style={dimStyle}>{t.level}</p>
            <div className="flex gap-2" role="group" aria-label={t.level}>
              {(["B1", "B2"] as Level[]).map((lv) => (
                <button key={lv} type="button" className={btn} style={chip(level === lv)} onClick={() => setLevel(lv)}>{lv}</button>
              ))}
            </div>
            <p className="mt-3 mb-1 text-sm font-bold" style={dimStyle}>{t.teil}</p>
            <div className="flex gap-2" role="group" aria-label={t.teil}>
              {[1, 2, 3].map((n) => (
                <button key={n} type="button" className={btn} style={chip(teil === n)} onClick={() => setTeil(n)}>Teil {n}</button>
              ))}
            </div>
            <button type="button" className={`${btn} mt-5 w-full`} style={primaryStyle} onClick={createRoom}>
              <Users size={18} aria-hidden /> {t.create}
            </button>
          </section>

          <section className={cardBox} style={cardStyle}>
            <h2 className="text-lg font-extrabold">{t.joinTitle}</h2>
            {hasInvite && <p className="mt-1 text-sm" style={dimStyle}>{t.inviteReady}</p>}
            <label className="mt-3 block text-sm font-bold" style={dimStyle} htmlFor="space-join-code">{t.roomCode}</label>
            <input id="space-join-code" dir="ltr" value={joinInput}
              onChange={(e) => setJoinInput(e.target.value.toUpperCase())}
              placeholder={t.joinPlaceholder} autoComplete="off" spellCheck={false}
              className="mt-1 w-full rounded-2xl border px-4 py-3 text-center font-mono tracking-widest"
              style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }} />
            <button type="button" className={`${btn} mt-4 w-full`} style={primaryStyle} onClick={joinRoom}>
              <Link2 size={18} aria-hidden /> {t.join}
            </button>
          </section>

          <p className="text-sm md:col-span-2" style={dimStyle}>{t.privacyNote}</p>
          <p className="text-sm font-bold md:col-span-2">{t.ipNote}</p>
          <p className="text-sm md:col-span-2" style={dimStyle}>{t.stunNote}</p>
          {phase === "ended" && <p className="font-bold md:col-span-2">{t.ended}</p>}
        </div>
      ) : (
        <div className="grid gap-4">
          {/* رأس المساحة: الرمز والدعوة والحالة */}
          <section className={cardBox} style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold" style={dimStyle}>{t.roomCode} · {level} · Teil {teil}{isHost ? ` · ${t.host}` : ""}</p>
                <p dir="ltr" className="font-mono text-xl font-extrabold tracking-widest">{formatRoomCode(roomCode)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btn} style={ghostStyle} onClick={() => void copyText("link")}>
                  {copied === "link" ? <Check size={18} aria-hidden /> : <Link2 size={18} aria-hidden />}
                  {copied === "link" ? t.copied : t.copyLink}
                </button>
                <button type="button" className={btn} style={ghostStyle} onClick={() => void copyText("code")}>
                  {copied === "code" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
                  {copied === "code" ? t.copied : t.copyCode}
                </button>
              </div>
            </div>
            <p className="mt-3 font-bold" aria-live="polite">{statusText}</p>
            {listenOnly && <p className="mt-1" style={dimStyle}>{t.listenOnlyNote}</p>}
            {needAudioTap && (
              <button type="button" className={`${btn} mt-3`} style={primaryStyle}
                onClick={() => { void remoteAudioRef.current?.play().then(() => setNeedAudioTap(false)).catch(() => undefined); }}>
                {t.tapToHear}
              </button>
            )}
          </section>

          {/* الشريكان والدور */}
          <section className={cardBox} style={cardStyle}>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl border p-3" style={{
                borderColor: turnPeerId === peerIdRef.current ? "var(--accent)" : "var(--border)",
                background: "var(--surface2)",
              }}>
                {videoOn
                  ? <video ref={localVideoRef} autoPlay muted playsInline className="mx-auto aspect-video w-full rounded-xl object-cover" />
                  : <Mic className="mx-auto" size={32} aria-hidden />}
                <p className="mt-2 font-extrabold">{displayName(user, lang)} ({t.you}){isHost ? ` · ${t.host}` : ""}</p>
                {muted && <p className="text-sm" style={{ color: "var(--bad)" }}>{t.muted}</p>}
                {!listenOnly && (
                  <div className="mx-auto mt-2 max-w-[160px]" role="meter" aria-label={t.micLevel}
                    aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(micLevel * 100)}>
                    <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--surface)" }}>
                      <div className="h-full rounded-full transition-[width] duration-150"
                        style={{ width: `${Math.round(micLevel * 100)}%`, background: micLevel > 0.85 ? "var(--bad)" : "var(--accent)" }} />
                    </div>
                    <p className="mt-1 text-xs font-bold" style={dimStyle}>{t.micLevel}</p>
                  </div>
                )}
                {turnPeerId === peerIdRef.current && <p className="text-sm font-bold" style={{ color: "var(--accent)" }}>{t.yourTurn}</p>}
              </div>
              <div className="rounded-2xl border p-3" style={{
                borderColor: peer && turnPeerId === peer.peerId ? "var(--accent)" : "var(--border)",
                background: "var(--surface2)",
              }}>
                {remoteVideoOn
                  ? <video ref={remoteVideoRef} autoPlay muted playsInline className="mx-auto aspect-video w-full rounded-xl object-cover" />
                  : <Users className="mx-auto" size={32} aria-hidden />}
                <p className="mt-2 font-extrabold">{peer ? `${peer.name} (${t.partner})` : t.partner}</p>
                {peer && remoteMuted && <p className="text-sm" style={{ color: "var(--bad)" }}>{t.peerMuted}</p>}
                {peer && !remoteVideoOn && <p className="text-sm" style={dimStyle}>{t.peerVideoOff}</p>}
                {peer && turnPeerId === peer.peerId && <p className="text-sm font-bold" style={{ color: "var(--accent)" }}>{t.partnerTurn}</p>}
              </div>
            </div>
            <audio ref={remoteAudioRef} autoPlay playsInline />
            <p className="mt-3 text-center text-sm font-bold" style={dimStyle}>{t.headphoneTip}</p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button type="button" className={btn} style={muted ? dangerStyle : ghostStyle} onClick={toggleMute} aria-pressed={muted}>
                {muted ? <MicOff size={18} aria-hidden /> : <Mic size={18} aria-hidden />} {muted ? t.unmute : t.mute}
              </button>
              <button type="button" className={btn} style={ghostStyle} onClick={() => void toggleVideo()} aria-pressed={videoOn}>
                {videoOn ? <VideoOff size={18} aria-hidden /> : <Video size={18} aria-hidden />} {videoOn ? t.videoOff : t.videoOn}
              </button>
              <button type="button" className={btn} style={primaryStyle} onClick={toggleTurn} disabled={!peer}>
                <ArrowRightLeft size={18} aria-hidden /> {turnPeerId === peerIdRef.current ? t.passTurn : t.takeTurn}
              </button>
              <button type="button" className={btn} style={dangerStyle} onClick={() => leaveRoom(t.ended)}>
                <PhoneOff size={18} aria-hidden /> {t.end}
              </button>
            </div>
            {peer && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button type="button" className={btn} style={ghostStyle} onClick={() => { setReportOpen((v) => !v); setReportMsg(""); }}>
                  <Flag size={16} aria-hidden /> {t.report}
                </button>
                <button type="button" className={btn} style={ghostStyle} onClick={blockPeer}>
                  <Ban size={16} aria-hidden /> {t.block}
                </button>
              </div>
            )}
            {reportOpen && peer && (
              <div className="mt-4 rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--surface2)" }}>
                <h3 className="font-extrabold">{t.reportTitle}</h3>
                <label className="mt-2 block text-sm font-bold" style={dimStyle} htmlFor="space-report-reason">{t.reportReason}</label>
                <select id="space-report-reason" value={reportReason} onChange={(e) => setReportReason(Number(e.target.value))}
                  className="mt-1 w-full rounded-2xl border px-3 py-2"
                  style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>
                  {t.reasons.map((r, i) => <option key={r} value={i}>{r}</option>)}
                </select>
                <label className="mt-3 block text-sm font-bold" style={dimStyle} htmlFor="space-report-details">{t.reportDetails}</label>
                <textarea id="space-report-details" value={reportDetails} onChange={(e) => setReportDetails(e.target.value)}
                  rows={3} maxLength={1000} className="mt-1 w-full rounded-2xl border px-3 py-2"
                  style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }} />
                <button type="button" className={`${btn} mt-3`} style={dangerStyle} onClick={() => void submitReport()}>
                  <Flag size={16} aria-hidden /> {t.reportSend}
                </button>
              </div>
            )}
          </section>

          {/* المؤقّت المتزامن */}
          <section className={`${cardBox} text-center`} style={cardStyle}>
            <p className="flex items-center justify-center gap-2 font-extrabold">
              <Timer size={20} aria-hidden /> {t.timer}
            </p>
            <p dir="ltr" className="my-1 font-mono text-5xl font-extrabold"
              style={{ color: remaining < 0 ? "var(--bad)" : "var(--text)" }}>
              {fmtTime(remaining)}
            </p>
            {remaining < 0 && <p className="font-bold" style={{ color: "var(--bad)" }}>{t.timeUp}</p>}
            <div className="mx-auto mt-2 h-2 w-full max-w-sm overflow-hidden rounded-full" style={{ background: "var(--surface2)" }}>
              <div className="h-full rounded-full" style={{
                background: "var(--accent)",
                width: `${Math.min(100, Math.max(0, (timerElapsedSec() / Math.max(1, timer.durationSec)) * 100))}%`,
              }} />
            </div>
            {isHost ? (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {timer.running ? (
                  <button type="button" className={btn} style={ghostStyle} onClick={() => timerControl("pause")}>
                    <Pause size={18} aria-hidden /> {t.timerPause}
                  </button>
                ) : (
                  <button type="button" className={btn} style={primaryStyle} onClick={() => timerControl("start")}>
                    <Play size={18} aria-hidden /> {t.timerStart}
                  </button>
                )}
                <button type="button" className={btn} style={ghostStyle} onClick={() => timerControl("reset")}>
                  <RotateCcw size={18} aria-hidden /> {t.timerReset}
                </button>
              </div>
            ) : <p className="mt-2 text-sm" style={dimStyle}>{t.timerHostOnly}</p>}
          </section>

          {/* البطاقة + Redemittel */}
          <section className={cardBox} style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold">{t.cardTitle} · {level} · Teil {teil}</h2>
              {isHost && (
                <button type="button" className={btn} style={primaryStyle}
                  onClick={() => setCardAndResetTimer(pickRandomCard(level, teil, cardId ?? undefined))}>
                  <Shuffle size={18} aria-hidden /> {t.newTopic}
                </button>
              )}
            </div>
            {isHost ? (
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <div className="flex gap-2" role="group" aria-label={t.level}>
                  {(["B1", "B2"] as Level[]).map((lv) => (
                    <button key={lv} type="button" className={btn} style={chip(level === lv)} onClick={() => hostChangeLevelTeil(lv, teil)}>{lv}</button>
                  ))}
                </div>
                <div className="flex gap-2" role="group" aria-label={t.teil}>
                  {[1, 2, 3].map((n) => (
                    <button key={n} type="button" className={btn} style={chip(teil === n)} onClick={() => hostChangeLevelTeil(level, n)}>Teil {n}</button>
                  ))}
                </div>
                <label className="sr-only" htmlFor="space-card-select">{t.chooseCard}</label>
                <select id="space-card-select" value={cardId ?? ""} aria-label={t.chooseCard}
                  onChange={(e) => setCardAndResetTimer(SPEAKING_CARDS.find((c) => c.id === e.target.value) ?? null)}
                  className="w-full rounded-full border px-3 py-2"
                  style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>
                  {cardsFor(level, teil).map((c) => (
                    <option key={c.id} value={c.id}>{lang === "ar" ? `${c.titleAr} — ${c.titleDe}` : c.titleDe}</option>
                  ))}
                </select>
              </div>
            ) : <p className="mt-1 text-sm" style={dimStyle}>{t.hostChooses}</p>}

            {card ? (
              <div className="mt-4">
                <h3 dir="ltr" className="text-xl font-extrabold" style={{ textAlign: lang === "ar" ? "right" : "left" }}>{card.titleDe}</h3>
                {lang === "ar" && <p className="font-bold" style={dimStyle}>{card.titleAr}</p>}
                <p dir="ltr" className="mt-2 leading-relaxed" style={{ textAlign: lang === "ar" ? "right" : "left" }}>{card.taskDe}</p>
                {lang === "ar" && <p className="mt-2 leading-relaxed" style={dimStyle}>{card.taskAr}</p>}
                <p className="mt-3 text-sm font-bold" style={dimStyle}>
                  {t.prep}: {card.prepMinutes} {t.minutes} · {t.speak}: {card.speakMinutes} {t.minutes} · {card.points} {t.points}
                </p>
                {card.helpPoints && card.helpPoints.length > 0 && (
                  <div className="mt-3">
                    <p className="font-extrabold">{t.helpPoints}</p>
                    <ul dir="ltr" className="mt-1 list-disc ps-5" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
                      {card.helpPoints.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </div>
                )}
                <div className="mt-4 rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--surface2)" }}>
                  <p className="font-extrabold">{t.redemittel}</p>
                  <ul className="mt-2 grid gap-2">
                    {card.redemittel.map((r) => (
                      <li key={r.de}>
                        <span dir="ltr" className="font-bold">{r.de}</span>
                        {lang === "ar" && <span style={dimStyle}> — {r.ar}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : <p className="mt-3" style={dimStyle}>{t.noCardYet}</p>}
          </section>

          <p className="text-center text-sm" style={dimStyle}>{t.noRecording} · {t.stunNote}</p>
        </div>
      )}
    </div>
  );
}

export default SpaceView;
