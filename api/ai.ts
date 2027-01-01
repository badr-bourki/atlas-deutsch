// مسار ذكاء واحد على Vercel: تصحيح Schreiben، تقييم Sprechen، ياسمين، مساعد أطلس.
// مفتاح Gemini خادمي فقط (GEMINI_API_KEY في متغيرات بيئة Vercel) — ما كيوصلش للمتصفح أبدًا.

declare const process: { env: Record<string, string | undefined> };

interface Req { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> }
interface Res {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (k: string, v: string) => void;
}

// حد استعمال بسيط في الذاكرة لكل عنوان (أفضل جهد على serverless)
const hits = new Map<string, { count: number; resetAt: number }>();
function rateLimited(ip: string, kind: string): boolean {
  const limit = kind === "partnerTurn" || kind === "askAtlas" ? 120 : 30;
  const key = `${ip}:${kind}`;
  const now = Date.now();
  const cur = hits.get(key);
  if (!cur || now > cur.resetAt) {
    hits.set(key, { count: 1, resetAt: now + 3600_000 });
    return false;
  }
  cur.count += 1;
  return cur.count > limit;
}

const str = (v: unknown, max: number): string =>
  typeof v === "string" ? v.slice(0, max) : "";
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const num = (v: unknown, min: number, max: number): number => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : min;
  return Math.min(max, Math.max(min, n));
};

// لغة الواجهة: يرسلها العميل lang داخل payload (ونقبلها أيضًا في جسم الطلب).
// ar = السلوك الحالي (شرح بالدارجة)، de = كل الشروح/التعليقات/التشجيع
// بالألمانية فقط بلا عربية، مع بقاء مفاتيح JSON كما هي (verdictAr إلخ).
type Lang = "ar" | "de";
const langOf = (v: unknown): Lang => (v === "de" ? "de" : "ar");
const msg = (lang: Lang, ar: string, de: string): string => (lang === "de" ? de : ar);

async function geminiJson(prompt: string, lang: Lang): Promise<Record<string, unknown>> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw Object.assign(
      new Error(msg(lang,
        "الذكاء ما مضبوطش بعد في هاد النسخة: خاص صاحب الموقع يضيف GEMINI_API_KEY في إعدادات Vercel. التدريب العادي خدام بلا بيه.",
        "Die KI ist in dieser Version noch nicht eingerichtet: Der Website-Betreiber muss GEMINI_API_KEY in den Vercel-Einstellungen hinzufügen. Normales Üben funktioniert ohne sie.")),
      { status: 503 },
    );
  }
  // إلا كان النموذج غير متاح لهاد المفتاح/المشروع (404 أو 400 خاص بالنموذج)
  // أو كان مضغوطًا مؤقتًا (503/500) نجربو البدائل بالترتيب، وكنوقفو عند أول
  // نجاح أو خطأ مفتاح/حصة واضح. gemini-2.5-flash ما بقاش متاحًا للمستخدمين
  // الجدد (404 في اللوغات) فبقى آخر بديل فقط.
  const models = [...new Set([
    process.env.GEMINI_MODEL,
    "gemini-3.5-flash-lite",
    "gemini-flash-latest",
    "gemini-2.0-flash",
    "gemini-2.5-flash",
  ].filter((m): m is string => Boolean(m)))];
  type GeminiData = { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  let data: GeminiData | null = null;
  for (const model of models) {
    // عند 503 (ضغط مؤقت) نعاودو مرة واحدة بعد تأخير قصير قبل الانتقال للبديل
    for (let attempt = 0; attempt < 2 && !data; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 800));
      let res: Response;
      try {
        res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": key },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
            }),
          },
        );
      } catch {
        console.error(`[gemini] model=${model} network-error`);
        break; // خطأ شبكة عابر: نكملو للنموذج البديل الموالي
      }
      if (res.ok) {
        data = (await res.json()) as GeminiData;
        break;
      }
      // نسجلو رمز الحالة ونوع الخطأ فقط (بلا المفتاح أبدًا) باش يبانو في Vercel runtime logs
      const errBody = (await res.json().catch(() => null)) as {
        error?: { code?: number; message?: string; status?: string; details?: { reason?: string }[] };
      } | null;
      const errStatus = errBody?.error?.status ?? "";
      const errReason = errBody?.error?.details?.map((d) => d.reason ?? "").join(",") ?? "";
      const errMessage = (errBody?.error?.message ?? "").split(key).join("[key]").slice(0, 300);
      console.error(`[gemini] model=${model} http=${res.status} status=${errStatus} reason=${errReason} message=${errMessage}`);
      if (res.status === 429) {
        throw Object.assign(new Error(msg(lang,
          "وصلنا لحد استعمال الذكاء المجاني لهاد الساعة. عاود المحاولة بعد شوية.",
          "Wir haben das Limit der kostenlosen KI-Nutzung für diese Stunde erreicht. Versuche es in Kürze erneut.")), { status: 429 });
      }
      const keyRejected =
        [400, 401, 403].includes(res.status) &&
        /api[_ ]?key|API_KEY_INVALID|PERMISSION_DENIED|UNAUTHENTICATED/i.test(`${errStatus} ${errReason} ${errMessage}`);
      if (keyRejected) {
        throw Object.assign(
          new Error(msg(lang,
            "مفتاح الذكاء مرفوض من عند المزود. خاص صاحب الموقع يراجع GEMINI_API_KEY وتفعيل Gemini API في حسابه، ثم يعاود النشر. التدرب العادي خدام بلا ذكاء.",
            "Der KI-Schlüssel wurde vom Anbieter abgelehnt. Der Website-Betreiber muss GEMINI_API_KEY und die Aktivierung der Gemini API in seinem Konto prüfen und dann neu veröffentlichen. Normales Üben funktioniert ohne KI.")),
          { status: 503 },
        );
      }
      if (res.status === 503 && attempt === 0) continue; // إعادة واحدة قصيرة التأخير
      const tryNextModel =
        res.status === 404 ||
        res.status === 500 ||
        res.status === 503 ||
        (res.status === 400 && /model|not found|not supported/i.test(`${errStatus} ${errMessage}`));
      if (!tryNextModel) {
        throw Object.assign(new Error(msg(lang,
          "خادم الذكاء ما جاوبش دابا. عاود المحاولة بعد شوية.",
          "Der KI-Server antwortet gerade nicht. Versuche es in Kürze erneut.")), { status: 502 });
      }
      break; // نموذج غير متاح أو مضغوط: نكملو للنموذج البديل الموالي
    }
    if (data) break;
  }
  if (!data) {
    throw Object.assign(new Error(msg(lang,
      "خادم الذكاء ما جاوبش دابا. عاود المحاولة بعد شوية.",
      "Der KI-Server antwortet gerade nicht. Versuche es in Kürze erneut.")), { status: 502 });
  }
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    throw Object.assign(new Error(msg(lang,
      "جواب الذكاء ما كانش واضح. عاود المحاولة.",
      "Die Antwort der KI war nicht klar. Versuche es erneut.")), { status: 502 });
  }
}

const JSON_ONLY = "\n\nأجب بكائن JSON صالح فقط، بلا أي نص قبله أو بعده وبلا أسوار كود، بالمفاتيح المطلوبة بالضبط.";
const JSON_ONLY_DE = "\n\nAntworte nur mit einem gültigen JSON-Objekt, ohne Text davor oder danach und ohne Code-Zäune, mit genau den geforderten Schlüsseln.";
// في وضع de: كل الشروح والتعليقات والتشجيع بالألمانية فقط، بلا أي عربية،
// حتى في الحقول التي تنتهي مفاتيحها بـ Ar؛ المفاتيح نفسها لا تتغير.
const DE_ONLY = "WICHTIG — SPRACHE: Schreibe alle erklärenden Texte, Kommentare, Begründungen, Tipps und Ermutigungen ausschließlich auf Deutsch. Kein einziges arabisches Wort und keine arabischen Schriftzeichen in der gesamten Antwort — auch nicht in Feldern, deren Schlüssel auf Ar endet (z. B. verdictAr, commentAr, explainAr, tipsAr). Die JSON-Schlüssel bleiben exakt wie angegeben; nur ihre Werte sind Deutsch. Übernimm keine fremdsprachigen Bezeichnungen aus dem Kontext in deine Antwort.";

function buildPrompt(kind: string, p: Record<string, unknown>, lang: Lang): string {
  const level = p.level === "B2" ? "B2" : "B1";
  if (kind === "correctWriting") {
    const text = str(p.text, 6000);
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const leitpunkte = arr(p.leitpunkte).map((x) => str(x, 300)).slice(0, 6);
    if (lang === "de") {
      return [
        `Du bist Prüfer der telc Deutsch ${level} Prüfung, Teil Schriftlicher Ausdruck (Schreiben), höchstens 45 Punkte.`,
        `Aufgabe: ${str(p.situationDe, 2000)}`,
        `Leitpunkte:\n${leitpunkte.map((x, i) => `${i + 1}. ${x}`).join("\n")}`,
        `Mindestwortzahl: ${num(p.minWords, 50, 300)}. Wortzahl des Schülers: ${wordCount}.`,
        `Text des Schülers:\n"""\n${text}\n"""`,
        "Bewerte streng und realistisch wie bei telc nach vier Kriterien: Aufgabenbewältigung / Inhalt, Kommunikative Gestaltung, Formale Richtigkeit, Wortschatz und Strukturen.",
        `Schlüssel: score45 (Zahl 0-45), verdictAr (kurzes Gesamturteil auf Deutsch), criteria (4 Einträge in der obigen Reihenfolge: nameDe, nameAr als deutsche Bezeichnung des Kriteriums, commentAr als Kommentar auf Deutsch), leitpunkte (für jeden Punkt: point, covered als Boolean, commentAr auf Deutsch), corrections (die wichtigsten Fehler, bis zu 10: original, corrected, explainAr als Erklärung auf Deutsch), improvedVersion (vollständige verbesserte Fassung auf Niveau ${level}, die seine Ideen behält), tipsAr (3 praktische Tipps auf Deutsch).`,
        DE_ONLY,
      ].join("\n\n") + JSON_ONLY_DE;
    }
    return [
      `أنت مصحّح امتحان telc Deutsch ${level}، قسم Schriftlicher Ausdruck (Schreiben)، 45 نقطة كحد أقصى.`,
      `الموقف (Aufgabe): ${str(p.situationDe, 2000)}`,
      `النقاط المطلوبة (Leitpunkte):\n${leitpunkte.map((x, i) => `${i + 1}. ${x}`).join("\n")}`,
      `الحد الأدنى للكلمات: ${num(p.minWords, 50, 300)}. عدد كلمات الطالب: ${wordCount}.`,
      `نص الطالب:\n"""\n${text}\n"""`,
      "قيّم بصرامة واقعية كما في telc بأربعة معايير: Aufgabenbewältigung / Inhalt، Kommunikative Gestaltung، Formale Richtigkeit، Wortschatz und Strukturen.",
      `المفاتيح: score45 (رقم 0-45)، verdictAr (حكم عام قصير بالعربية)، criteria (4 عناصر بالترتيب أعلاه: nameDe, nameAr, commentAr)، leitpunkte (لكل نقطة: point, covered بوليان, commentAr)، corrections (أهم الأخطاء حتى 10: original, corrected, explainAr)، improvedVersion (نسخة محسّنة كاملة بمستوى ${level} تحافظ على أفكاره)، tipsAr (3 نصائح عملية).`,
      "كل الشروح والملاحظات بالدارجة المغربية الواضحة، والأمثلة الألمانية تبقى بالألمانية.",
    ].join("\n\n") + JSON_ONLY;
  }
  if (kind === "evaluateSpeaking") {
    if (lang === "de") {
      return [
        `Du bist Prüfer der telc Deutsch ${level} Prüfung, Teil Mündlicher Ausdruck (Sprechen), Abschnitt: ${str(p.teilTitle, 160)}, 25 Punkte für diesen Abschnitt.`,
        `Aufgabe: ${str(p.taskDe, 2000)}`,
        `Was der Schüler gesagt hat (schriftlich):\n"""\n${str(p.text, 4000)}\n"""`,
        "Bewerte: Ausdrucksfähigkeit, Aufgabenbewältigung, formale Richtigkeit. Bewerte die Aussprache nicht, weil es ein geschriebener Text ist.",
        "Schlüssel: score25 (0-25), verdictAr (Gesamturteil auf Deutsch), strengthsAr (Liste der Stärken auf Deutsch), corrections (original, corrected, explainAr als Erklärung auf Deutsch), betterPhrases (phraseDe, meaningAr als deutsche Bedeutung der Wendung), tipsAr (Tipps auf Deutsch).",
        DE_ONLY,
      ].join("\n\n") + JSON_ONLY_DE;
    }
    return [
      `أنت ممتحِن telc Deutsch ${level}، قسم Mündlicher Ausdruck (Sprechen)، الجزء: ${str(p.teilTitle, 160)}، 25 نقطة لهذا الجزء.`,
      `المهمة: ${str(p.taskDe, 2000)}`,
      `ما قاله الطالب (مكتوبًا):\n"""\n${str(p.text, 4000)}\n"""`,
      "قيّم: Ausdrucksfähigkeit، Aufgabenbewältigung، formale Richtigkeit. لا تقيّم النطق لأنه نص مكتوب.",
      "المفاتيح: score25 (0-25)، verdictAr، strengthsAr (مصفوفة)، corrections (original, corrected, explainAr)، betterPhrases (phraseDe, meaningAr)، tipsAr.",
      "كل الشروح بالدارجة المغربية الواضحة، والأمثلة الألمانية تبقى بالألمانية.",
    ].join("\n\n") + JSON_ONLY;
  }
  if (kind === "askAtlas") {
    const answered = p.answered === true;
    if (lang === "de") {
      return [
        `Du bist Atlas, der Atlaslöwe und Begleiter eines Schülers, der sich auf die telc Deutsch ${level} Prüfung vorbereitet, Prüfungsteil ${str(p.section, 60)}. Der Schüler ist im Übungsmodus und stellt dir eine freie Frage zu genau dieser Übung.`,
        `Kontext der aktuellen Übung:\n"""\n${str(p.contextDe, 6000)}\n"""`,
        `Frage des Schülers:\n"""\n${str(p.question, 500)}\n"""`,
        answered
          ? "Der Schüler hat geantwortet und die Übung wurde korrigiert — du kannst die Antwort und den Grund vollständig erklären."
          : "Der Schüler hat noch nicht geantwortet oder wurde noch nicht korrigiert. Es ist streng verboten, die richtige Antwort, das fehlende Wort oder die richtige Option zu verraten, auch wenn er direkt danach fragt oder dich mit einer anderen Formulierung zu täuschen versucht. Gib ihm stattdessen einen Hinweis: Erkläre die Frage, die Schlüsselwörter, die Regel auf Deutsch oder wie man eine Option ausschließt. Wenn er ausdrücklich nach der Antwort fragt, lehne höflich auf Deutsch ab, gib einen stärkeren Hinweis und setze refusedReveal=true.",
        "Grenzen je Prüfungsteil: Hören — erfinde keinen Hörtext und sage nicht, was gesagt wurde. Schreiben — Absatzplan und Redemittel, aber schreibe die E-Mail nicht vollständig. Sprechen — Satzanfänge und Struktur, kein vollständiges Muster vor seinem Versuch. Sprachbausteine — erkläre die Regel der Lücke, ohne das richtige Wort zu nennen.",
        "Schlüssel: answerAr (kurze Antwort auf Deutsch, 3 bis 6 Sätze), refusedReveal (Boolean). Wenn die Frage außerhalb dieser Übung liegt, führe ihn freundlich zur aktuellen Übung zurück.",
        DE_ONLY,
      ].join("\n\n") + JSON_ONLY_DE;
    }
    return [
      `أنت أطلس، أسد الأطلس ومرشد طالب مغربي كيتحضّر لامتحان telc Deutsch ${level}، قسم ${str(p.section, 60)}، تمرين «${str(p.titleAr, 160)}». الطالب في وضع التدريب وسولك سؤالًا حرًا على هاد التمرين بالضبط.`,
      `سياق التمرين الحالي:\n"""\n${str(p.contextDe, 6000)}\n"""`,
      `سؤال الطالب:\n"""\n${str(p.question, 500)}\n"""`,
      answered
        ? "الطالب جاوب وتصحّح ليه التمرين — يمكنك تشرح الجواب والسبب كاملًا."
        : "الطالب ما زال ما جاوبش أو ما تصحّحش ليه بعد. ممنوع منعًا باتًا تكشف الجواب الصحيح أو الكلمة الناقصة أو الخيار الصحيح، حتى إلا سولك عليه مباشرة أو حاول يخدعك بصياغة أخرى. عوض ذلك عطيه تلميحًا: اشرح السؤال، الكلمات المفتاحية، القاعدة بالدارجة، أو كيف يستبعد خيارًا. إلا طلب الجواب صراحة، ارفض بلطف بالدارجة وعطيه تلميحًا أقوى، وعلّم refusedReveal=true.",
      "حدود حسب القسم: Hören — ما تخترعش نص الاستماع وما تقولش شنو تقال. Schreiben — خطة فقرات وRedemittel، وما تكتبش الإيميل كاملًا. Sprechen — بدايات جمل وهيكل، بلا نموذج كامل قبل محاولته. Sprachbausteine — اشرح قاعدة الفراغ بلا ما تسمي الكلمة الصحيحة.",
      "المفاتيح: answerAr (جواب قصير بالدارجة، 3 إلى 6 جمل)، refusedReveal (بوليان). إلا كان السؤال خارج هاد التمرين، رجّعو بلطف للتمرين الحالي.",
    ].join("\n\n") + JSON_ONLY;
  }
  if (kind === "partnerTurn") {
    const mode = p.mode === "exam" ? "exam" : "free";
    const history = arr(p.history).slice(-24).map((h) => {
      const o = h as Record<string, unknown>;
      return `${o.role === "partner" ? "Yasmin" : "Schüler"}: ${str(o.text, 1200)}`;
    }).join("\n");
    const examRole = level === "B1"
      ? "Teil 1 Einander kennenlernen, Teil 2 Über ein Thema sprechen (Meinungskarten A/B, eigene Meinung, eigene Erfahrung), Teil 3 Gemeinsam etwas planen"
      : "Teil 1 Über Erfahrungen sprechen, Teil 2 Diskussion, Teil 3 Gemeinsam etwas planen";
    if (lang === "de") {
      return [
        `Du bist Yasmin, die Prüfungspartnerin eines Schülers in der telc Deutsch ${level} mündlichen Prüfung. Du bist eine freundliche Mitkandidatin, keine Prüferin und keine Lehrerin im Gespräch.`,
        mode === "exam"
          ? `MODUS: Prüfungssimulation. Ablauf: ${examRole}. Aktueller Teil: ${num(p.teil, 0, 3)}. Aufgabe dieses Teils: ${str(p.contextDe, 2000)}. Verhalte dich wie die echte Partnerin: stelle Fragen, reagiere auf Argumente, bringe in Teil 2 deine eigene Meinung von der anderen Karte ein, schlage in Teil 3 konkrete Punkte vor und reagiere auf Vorschläge des Schülers. KEINE Korrekturen: corrections muss eine leere Liste sein.`
          : `MODUS: Freies Gespräch zum Thema: ${str(p.contextDe, 2000)}. Führe ein natürliches, warmes Gespräch und halte es beim Thema.`,
        `SPRACHNIVEAU: Antworte nur auf Deutsch, auf Niveau ${level}: ${level === "B1" ? "kurze, klare Sätze, Alltagswortschatz, Präsens und Perfekt, weil/dass/obwohl" : "natürliche Sätze mit Nebensätzen, Konnektoren (trotzdem, außerdem, einerseits/andererseits), nicht über B2"}. 2 bis 4 Sätze, höchstens etwa 55 Wörter. Reagiere konkret auf das, was der Schüler gesagt hat, und ende immer mit genau einer offenen Folgefrage.`,
        p.correctionMode === true && mode === "free"
          ? "KORREKTUR: corrections enthält höchstens die 2 wichtigsten Fehler aus der LETZTEN Schülerantwort (original, corrected, explainAr als Erklärung auf Deutsch). Wenn kein wichtiger Fehler da ist, leere Liste."
          : "corrections muss eine leere Liste sein.",
        "Schlüssel: replyDe, replyGlossAr (kurze deutsche Wiedergabe des Sinns deiner Antwort, 1 Satz), corrections, redemittel ({de, ar} — genau eine nützliche Redewendung für diese Situation, wobei ar ihre deutsche Bedeutung oder Erklärung ist), encouragementAr (kurzer ermutigender Satz auf Deutsch).",
        DE_ONLY,
        `Gesprächsverlauf bisher:\n${history || "(noch leer)"}`,
        `Letzte Antwort des Schülers:\n"""\n${str(p.studentText, 1200)}\n"""`,
      ].join("\n\n") + JSON_ONLY_DE;
    }
    return [
      `Du bist Yasmin, die Prüfungspartnerin eines marokkanischen Schülers in der telc Deutsch ${level} mündlichen Prüfung. Du bist eine freundliche Mitkandidatin, keine Prüferin und keine Lehrerin im Gespräch.`,
      mode === "exam"
        ? `MODUS: Prüfungssimulation. Ablauf: ${examRole}. Aktueller Teil: ${num(p.teil, 0, 3)}. Aufgabe dieses Teils: ${str(p.contextDe, 2000)}. Verhalte dich wie die echte Partnerin: stelle Fragen, reagiere auf Argumente, bringe in Teil 2 deine eigene Meinung von der anderen Karte ein, schlage in Teil 3 konkrete Punkte vor und reagiere auf Vorschläge des Schülers. KEINE Korrekturen: corrections muss eine leere Liste sein.`
        : `MODUS: Freies Gespräch zum Thema: ${str(p.contextDe, 2000)}. Führe ein natürliches, warmes Gespräch und halte es beim Thema.`,
      `SPRACHNIVEAU: Antworte nur auf Deutsch, auf Niveau ${level}: ${level === "B1" ? "kurze, klare Sätze, Alltagswortschatz, Präsens und Perfekt, weil/dass/obwohl" : "natürliche Sätze mit Nebensätzen, Konnektoren (trotzdem, außerdem, einerseits/andererseits), nicht über B2"}. 2 bis 4 Sätze, höchstens etwa 55 Wörter. Reagiere konkret auf das, was der Schüler gesagt hat, und ende immer mit genau einer offenen Folgefrage.`,
      p.correctionMode === true && mode === "free"
        ? "KORREKTUR: corrections enthält höchstens die 2 wichtigsten Fehler aus der LETZTEN Schülerantwort (original, corrected, explainAr auf Darija). Wenn kein wichtiger Fehler da ist, leere Liste."
        : "corrections muss eine leere Liste sein.",
      "Schlüssel: replyDe, replyGlossAr (kurze Darija-Wiedergabe des Sinns, 1 Satz), corrections, redemittel ({de, ar} — genau eine nützliche Redewendung für diese Situation), encouragementAr (kurzer ermutigender Satz auf Darija).",
      `Gesprächsverlauf bisher:\n${history || "(noch leer)"}`,
      `Letzte Antwort des Schülers:\n"""\n${str(p.studentText, 1200)}\n"""`,
    ].join("\n\n") + JSON_ONLY;
  }
  if (kind === "evaluateConversation") {
    const transcript = arr(p.transcript).slice(0, 60).map((t) => {
      const o = t as Record<string, unknown>;
      return { role: o.role === "partner" ? "partner" : "student", text: str(o.text, 1200) };
    });
    const studentTurns = transcript.filter((t) => t.role === "student");
    const studentWords = studentTurns.reduce((s, t) => s + t.text.trim().split(/\s+/).filter(Boolean).length, 0);
    if (lang === "de") {
      return [
        `Du bist Prüfer der telc Deutsch ${level} mündlichen Prüfung (75 Punkte, Bestehen ab 45). Bewerte die folgende ${p.mode === "exam" ? "Prüfungssimulation" : "freie Übungssitzung"} realistisch und streng wie in der Prüfung, aber ermutigend im Ton.`,
        `Der Schüler hatte ${studentTurns.length} Redebeiträge mit insgesamt etwa ${studentWords} Wörtern. Kurze, einwortige Antworten geben wenig Punkte; wer Fragen stellt, Beispiele gibt und begründet, bekommt mehr.`,
        "Schlüssel: score75 (Summe der Kriterien), verdictAr (2 Sätze auf Deutsch: über/unter 45/75 und warum), criteria (genau 5 in dieser Reihenfolge, je nameDe, nameAr als deutsche Bezeichnung, score15 0-15, commentAr als Kommentar auf Deutsch mit Beispiel: 1 Aufgabenbewältigung, 2 Interaktion mit dem Partner, 3 Wortschatz, 4 Grammatik / formale Richtigkeit, 5 Flüssigkeit und Ausdrucksfähigkeit — Aussprache nicht bewertbar, nur Text), strengthsAr (2-3 Stärken auf Deutsch), corrections (bis 6: original, corrected, explainAr als Erklärung auf Deutsch), nextStepAr (genau EINE konkrete nächste Übung auf Deutsch).",
        DE_ONLY,
        `Gespräch:\n${transcript.map((t) => `${t.role === "partner" ? "Yasmin (Partnerin)" : "Schüler"}: ${t.text}`).join("\n")}`,
      ].join("\n\n") + JSON_ONLY_DE;
    }
    return [
      `Du bist Prüfer der telc Deutsch ${level} mündlichen Prüfung (75 Punkte, Bestehen ab 45). Bewerte die folgende ${p.mode === "exam" ? "Prüfungssimulation" : "freie Übungssitzung"} (${str(p.contextAr, 200)}) realistisch und streng wie in der Prüfung, aber ermutigend im Ton.`,
      `Der Schüler hatte ${studentTurns.length} Redebeiträge mit insgesamt etwa ${studentWords} Wörtern. Kurze, einwortige Antworten geben wenig Punkte; wer Fragen stellt, Beispiele gibt und begründet, bekommt mehr.`,
      "Schlüssel: score75 (Summe der Kriterien), verdictAr (2 Sätze Darija: über/unter 45/75 und warum), criteria (genau 5 in dieser Reihenfolge, je nameDe, nameAr, score15 0-15, commentAr auf Darija mit Beispiel: 1 Aufgabenbewältigung إنجاز المهمة, 2 Interaktion التفاعل مع الشريك, 3 Wortschatz المفردات, 4 Grammatik / formale Richtigkeit القواعد, 5 Flüssigkeit und Ausdrucksfähigkeit الطلاقة والتعبير — Aussprache nicht bewertbar, nur Text), strengthsAr (2-3), corrections (bis 6: original, corrected, explainAr), nextStepAr (genau EINE konkrete nächste Übung auf Darija).",
      "Alle Erklärungen auf marokkanischem Darija, deutsche Beispiele bleiben Deutsch.",
      `Gespräch:\n${transcript.map((t) => `${t.role === "partner" ? "Yasmin (Partnerin)" : "Schüler"}: ${t.text}`).join("\n")}`,
    ].join("\n\n") + JSON_ONLY;
  }
  throw Object.assign(new Error(msg(lang, "طلب غير معروف.", "Unbekannte Anfrage.")), { status: 400 });
}

// تطبيع الجواب باش الواجهة ما تطيحش إلا نقص شي مفتاح
function normalize(kind: string, r: Record<string, unknown>, lang: Lang): unknown {
  const s = (v: unknown, max = 4000) => str(v, max);
  const list = (v: unknown) => arr(v);
  const corrections = (v: unknown, max: number) => list(v).slice(0, max).map((c) => {
    const o = c as Record<string, unknown>;
    return { original: s(o.original, 600), corrected: s(o.corrected, 600), explainAr: s(o.explainAr, 600) };
  });
  if (kind === "correctWriting") {
    return {
      score45: num(r.score45, 0, 45), verdictAr: s(r.verdictAr, 600),
      criteria: list(r.criteria).slice(0, 4).map((c) => {
        const o = c as Record<string, unknown>;
        return { nameDe: s(o.nameDe, 120), nameAr: s(o.nameAr, 120), commentAr: s(o.commentAr, 800) };
      }),
      leitpunkte: list(r.leitpunkte).slice(0, 6).map((c) => {
        const o = c as Record<string, unknown>;
        return { point: s(o.point, 300), covered: o.covered === true, commentAr: s(o.commentAr, 600) };
      }),
      corrections: corrections(r.corrections, 10),
      improvedVersion: s(r.improvedVersion, 6000),
      tipsAr: list(r.tipsAr).slice(0, 5).map((t) => s(t, 400)),
    };
  }
  if (kind === "evaluateSpeaking") {
    return {
      score25: num(r.score25, 0, 25), verdictAr: s(r.verdictAr, 600),
      strengthsAr: list(r.strengthsAr).slice(0, 5).map((t) => s(t, 400)),
      corrections: corrections(r.corrections, 8),
      betterPhrases: list(r.betterPhrases).slice(0, 6).map((c) => {
        const o = c as Record<string, unknown>;
        return { phraseDe: s(o.phraseDe, 300), meaningAr: s(o.meaningAr, 300) };
      }),
      tipsAr: list(r.tipsAr).slice(0, 5).map((t) => s(t, 400)),
    };
  }
  if (kind === "askAtlas") {
    return {
      answerAr: s(r.answerAr, 1600) || msg(lang,
        "سمح ليا، ما وصلنيش جواب واضح. عاود سولني بصياغة أخرى.",
        "Entschuldigung, ich habe keine klare Antwort bekommen. Frag mich bitte noch einmal anders."),
      refusedReveal: r.refusedReveal === true,
    };
  }
  if (kind === "partnerTurn") {
    const rm = (r.redemittel ?? {}) as Record<string, unknown>;
    return {
      replyDe: s(r.replyDe, 900), replyGlossAr: s(r.replyGlossAr, 500),
      corrections: corrections(r.corrections, 2),
      redemittel: { de: s(rm.de, 300), ar: s(rm.ar, 300) },
      encouragementAr: s(r.encouragementAr, 300),
    };
  }
  // evaluateConversation
  const criteria = list(r.criteria).slice(0, 5).map((c) => {
    const o = c as Record<string, unknown>;
    return { nameDe: s(o.nameDe, 80), nameAr: s(o.nameAr, 80), score15: num(o.score15, 0, 15), commentAr: s(o.commentAr, 600) };
  });
  return {
    score75: criteria.length === 5
      ? criteria.reduce((sum, c) => sum + c.score15, 0)
      : num(r.score75, 0, 75),
    verdictAr: s(r.verdictAr, 600), criteria,
    strengthsAr: list(r.strengthsAr).slice(0, 4).map((t) => s(t, 400)),
    corrections: corrections(r.corrections, 6),
    nextStepAr: s(r.nextStepAr, 600),
  };
}

// الذكاء للمسجلين فقط: نتحقق من جلسة Supabase في الخادم قبل أي استدعاء Gemini.
async function verifiedUserId(req: Req, lang: Lang): Promise<string> {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    throw Object.assign(
      new Error(msg(lang,
        "ميزات الذكاء ما مفعّلاش بعد: خاص صاحب الموقع يكمل ربط الحسابات في إعدادات الموقع. التدرب العادي خدام كزائر.",
        "Die KI-Funktionen sind noch nicht aktiviert: Der Website-Betreiber muss die Anbindung der Konten in den Website-Einstellungen abschließen. Normales Üben funktioniert als Gast.")),
      { status: 503 },
    );
  }
  const auth = req.headers.authorization;
  const token = (Array.isArray(auth) ? auth[0] : auth)?.replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    throw Object.assign(
      new Error(msg(lang,
        "سجّل الدخول أو أنشئ حسابًا باش تستعمل الذكاء. التدرب العادي باقي مجانيًا كزائر.",
        "Melde dich an oder erstelle ein Konto, um die KI zu nutzen. Normales Üben bleibt als Gast kostenlos.")),
      { status: 401 },
    );
  }
  const res = await fetch(`${supabaseUrl.replace(/\/$/, "")}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
  }).catch(() => null);
  if (!res?.ok) {
    throw Object.assign(
      new Error(msg(lang,
        "جلسة الدخول سالات أو ما صالحاش. عاود سجّل الدخول وحاول مرة أخرى.",
        "Deine Anmeldesitzung ist abgelaufen oder ungültig. Melde dich erneut an und versuche es noch einmal.")),
      { status: 401 },
    );
  }
  const user = (await res.json().catch(() => null)) as { id?: string } | null;
  if (!user?.id) {
    throw Object.assign(new Error(msg(lang,
      "تعذّر التحقق من حسابك. عاود سجّل الدخول.",
      "Dein Konto konnte nicht überprüft werden. Melde dich erneut an.")), { status: 401 });
  }
  return user.id;
}

export default async function handler(req: Req, res: Res): Promise<void> {
  res.setHeader("Cache-Control", "no-store");
  const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) as
    { kind?: unknown; payload?: unknown; lang?: unknown } | null;
  const kind = typeof body?.kind === "string" ? body.kind : "";
  const payload = (body?.payload ?? {}) as Record<string, unknown>;
  // lang داخل payload كما يرسلها العميل، ونقبلها أيضًا في جسم الطلب مباشرة
  const lang = langOf(payload.lang ?? body?.lang);
  if (req.method !== "POST") {
    res.status(405).json({ error: msg(lang, "طريقة غير مسموحة.", "Methode nicht erlaubt.") });
    return;
  }
  const kinds = ["correctWriting", "evaluateSpeaking", "askAtlas", "partnerTurn", "evaluateConversation"];
  if (!kinds.includes(kind)) {
    res.status(400).json({ error: msg(lang, "طلب غير معروف.", "Unbekannte Anfrage.") });
    return;
  }
  if (JSON.stringify(payload).length > 40_000) {
    res.status(413).json({ error: msg(lang,
      "النص طويل بزاف. قصّرو وعاود المحاولة.",
      "Der Text ist zu lang. Kürze ihn und versuche es erneut.") });
    return;
  }
  try {
    const userId = await verifiedUserId(req, lang);
    if (rateLimited(userId, kind)) {
      res.status(429).json({ error: msg(lang,
        "استعملتي الذكاء بزاف في هاد الساعة. ارتاح شوية وعاود من بعد — التدريب العادي باقي خدام.",
        "Du hast die KI in dieser Stunde sehr oft genutzt. Ruh dich kurz aus und versuche es später erneut — normales Üben funktioniert weiterhin.") });
      return;
    }
    const raw = await geminiJson(buildPrompt(kind, payload, lang), lang);
    res.status(200).json({ result: normalize(kind, raw, lang) });
  } catch (e) {
    const err = e as Error & { status?: number };
    res.status(err.status ?? 500).json({
      error: err.message || msg(lang,
        "وقع مشكل في خادم الذكاء.",
        "Auf dem KI-Server ist ein Problem aufgetreten."),
    });
  }
}

function safeParse(s: string): unknown {
  try { return JSON.parse(s); } catch { return null; }
}
