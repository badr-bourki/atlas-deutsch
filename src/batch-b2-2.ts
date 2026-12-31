// الدفعة الثانية B2 — محتوى أصلي مكتوب لهذه المنصة بصيغة مهام telc
// 6 مجموعات Lesen Teil 3 بصيغته الحقيقية في telc B2: مطابقة 10 مواقف
// مع 12 إعلانًا/نصًا معلوماتيًا (a–l) أو x إذا لم يناسب أيٌّ منها.
// + 4 نصوص Lesen Teil 2 (مقال + 5 أسئلة اختيار من متعدد a/b/c)
// المواضيع من محاور مصادر B2 المتكررة: الأسرة، السكن، العمل، التعليم،
// الصحة، النقل، المال، الإعلام، البيئة. لا نص منقول من أي ملف.
// كل مفتاح إجابة رُوجع بحلّ مستقل قبل النشر.
import type { Exercise } from "./content";

const LETTERS_X = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "x"];

function teil3(
  id: string,
  titleAr: string,
  ads: string[],
  items: { s: string; answer: number; explainAr: string }[],
): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 3,
    titleAr,
    instructionAr: "لكل موقف اختر الإعلان المناسب (a–l). إذا لم يناسب أي إعلان، اختر x. انتبه للفخاخ: إعلانان متشابهان يختلفان في العمر أو الوقت أو الشرط — الكلمة المفتاحية في الموقف هي التي تحسم.",
    instructionDe: "Wählen Sie für jede Situation die passende Anzeige (a–l). Wenn keine Anzeige passt, wählen Sie x.",
    minutes: 20, points: 25,
    passage: [
      { heading: "Anzeigen", text: ads.map((a, i) => `${LETTERS_X[i]}) ${a}`).join("\n") },
    ],
    questions: items.map((it, i) => ({
      prompt: `${i + 1}. ${it.s}`,
      options: LETTERS_X,
      answer: it.answer,
      explainAr: it.explainAr,
    })),
  };
}

function teil2(
  id: string,
  titleAr: string,
  heading: string,
  text: string,
  questions: { prompt: string; options: [string, string, string]; answer: number; explainAr: string }[],
): Exercise {
  return {
    id, level: "B2", section: "Lesen", teil: 2,
    titleAr,
    instructionAr: "اقرأ المقال كاملًا أولًا لتفهم الفكرة العامة، ثم أجب عن الأسئلة الخمسة (a أو b أو c). البديل الخاطئ غالبًا يذكر كلمات من النص لكنه يغيّر العلاقة بينها — ابحث عن الجملة المفتاحية.",
    instructionDe: "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
    minutes: 20, points: 25,
    passage: [{ heading, text }],
    questions,
  };
}

export const BATCH2_B2: Exercise[] = [
  // ================= Lesen Teil 3 — 6 مجموعات =================
  teil3(
    "b2-batch2-lesen3-1",
    "الدفعة الثانية Teil 3 (1/6) — الأسرة والتعليم: مواقف وإعلانات",
    [
      "Stadtbibliothek: Vorlesestunde für Kinder von 3 bis 6 Jahren, jeden Samstag um 11 Uhr, Eintritt frei.",
      "Babysitter-Vermittlung: geprüfte Jugendliche und Studierende betreuen Ihr Kind abends bei Ihnen zu Hause.",
      "Schwimmkurs für Anfänger ab 5 Jahren im Hallenbad, kleine Gruppen, Anmeldung an der Kasse.",
      "Familienberatung: kostenlose Hilfe bei Erziehungsfragen und Konflikten, Termine auch anonym und online.",
      "Hausaufgabenbetreuung am Nachmittag für Grundschulkinder, mit Mittagessen, Montag bis Freitag bis 16 Uhr.",
      "Musikschule: Gitarren- und Klavierunterricht für Kinder ab 6 Jahren, Instrumente können gemietet werden.",
      "Kindertagesstätte Sonnenschein: Plätze für Kinder ab 1 Jahr, Öffnungszeiten 7–17 Uhr, Anmeldung über das städtische Portal.",
      "Deutschkurs für Eltern mit Kinderbetreuung: vormittags, während die Kinder in der Kita sind, Niveau A2–B1.",
      "Tagesmutter mit 10 Jahren Erfahrung betreut Kinder von 0 bis 3 Jahren in kleiner Gruppe mit Garten.",
      "Nachhilfe in Mathematik und Englisch für Schüler der Klassen 5–10, auch online, erste Probestunde kostenlos.",
      "Flohmarkt für Kinderkleidung und Spielzeug in der Turnhalle, Standgebühr 5 Euro, Anmeldung bis Freitag.",
      "Sportverein Blau-Weiß: Fußballtraining für Kinder von 7 bis 12 Jahren, zweimal pro Woche, Probetraining möglich.",
    ],
    [
      { s: "Ihr neunjähriger Sohn möchte in einer Mannschaft Fußball spielen.", answer: 11, explainAr: "المفتاح: 9 سنوات + كرة قدم في فريق. النادي l للأطفال 7–12. السباحة c رياضة فردية وليست كرة قدم." },
      { s: "Sie suchen eine kostenlose Aktivität am Samstag für Ihren vierjährigen Sohn.", answer: 0, explainAr: "المفتاح: السبت + مجانًا + 4 سنوات. ساعة القراءة a للأطفال 3–6 كل سبت والدخول مجاني. المشتت c سباحة من 5 سنوات وبالدفع." },
      { s: "Sie arbeiten im Schichtdienst und brauchen für Ihre zweijährige Tochter eine Betreuung ab 7 Uhr morgens.", answer: 6, explainAr: "المفتاح: طفلة عمرها سنتان + من 7 صباحًا. الحضانة g تقبل من سنة وتفتح 7–17. المشتت i مربية أطفال لكن بلا أوقات مذكورة، والموقف يحدد وقت البدء." },
      { s: "Sie suchen einen Hundetrainer für Ihren jungen Hund.", answer: 12, explainAr: "لا إعلان عن تدريب الكلاب أصلًا، إذن x. هذا هو موقف x المعتاد في telc: موضوع غائب تمامًا." },
      { s: "Sie möchten abends mit Ihrem Mann ins Theater und brauchen jemanden für die Kinder zu Hause.", answer: 1, explainAr: "المفتاح: مساءً + في البيت. خدمة جليسات الأطفال b تأتي إلى البيت مساءً. الحضانة g تغلق على 17:00." },
      { s: "Ihr Sohn ist in der 8. Klasse und hat schlechte Noten in Mathematik.", answer: 9, explainAr: "المفتاح: الصف الثامن + رياضيات. الدعم j للصفوف 5–10 في الرياضيات والإنجليزية. المشتت e مساعدة واجبات لأطفال الابتدائي فقط." },
      { s: "Sie möchten Kinderkleidung, die zu klein geworden ist, verkaufen.", answer: 10, explainAr: "المفتاح: بيع ملابس أطفال. سوق المستعمل k برسوم جناح 5 يورو. لا إعلان آخر للبيع." },
      { s: "Sie haben oft Streit mit Ihrem Teenager und suchen anonymen Rat.", answer: 3, explainAr: "المفتاح: خلافات تربوية + مجهول. الاستشارة الأسرية d مجانية ويمكن أن تكون anonym وعبر الإنترنت." },
      { s: "Sie möchten Ihr Deutsch verbessern, während Ihr Kind vormittags betreut wird.", answer: 7, explainAr: "المفتاح: دورة ألمانية صباحًا مع رعاية الطفل في نفس الوقت — هذا إعلان h حرفيًا." },
      { s: "Ihre Tochter möchte Gitarre lernen, aber Sie wollen noch kein Instrument kaufen.", answer: 5, explainAr: "المفتاح: غيتار + عدم الشراء. مدرسة الموسيقى f تؤجّر الآلات. لا إعلان آخر يذكر الغيتار." },
    ],
  ),
  teil3(
    "b2-batch2-lesen3-2",
    "الدفعة الثانية Teil 3 (2/6) — السكن: مواقف وإعلانات",
    [
      "Internetanschluss: Glasfaser in Ihrem Viertel verfügbar, Installation in zwei Wochen, Router inklusive.",
      "Gartenservice Grün: Rasen mähen, Hecken schneiden und Gartenpflege für Privatleute und Firmen.",
      "WG-Zimmer in 3er-Wohngemeinschaft frei, 18 m², Küche und Bad gemeinsam, ab sofort, 380 Euro warm.",
      "Handwerkerservice: kleine Reparaturen in der Wohnung, Termine innerhalb von 48 Stunden, Festpreise.",
      "Umzugsunternehmen Schnell & Sicher: Transport und Möbelmontage, kostenlose Besichtigung vor Ort.",
      "Wohnungstausch: Familie sucht größere Wohnung und bietet 2-Zimmer-Wohnung im Zentrum an.",
      "Schlüsseldienst Tag & Nacht: Türöffnung ohne Schaden, in 30 Minuten bei Ihnen, Preis vorher am Telefon.",
      "Energieberatung der Stadt: kostenlos prüfen, wie Sie Heizkosten sparen und Fördermittel bekommen.",
      "Reinigungsservice Glanz: Wohnungsreinigung wöchentlich oder einmalig, auch Fenster und Treppenhaus.",
      "Gebrauchte Möbel günstig abzugeben: Sofas, Tische und Schränke in gutem Zustand, Selbstabholung.",
      "Mieterverein: Beratung zu Mieterhöhung, Nebenkostenabrechnung und Kündigung, Mitgliedschaft erforderlich.",
      "Malerbetrieb Farbe & Form: Streichen und Tapezieren, kostenlose Beratung und Angebot.",
    ],
    [
      { s: "Sie haben sich ausgesperrt und stehen nachts vor Ihrer Wohnungstür.", answer: 6, explainAr: "المفتاح: ليلًا + باب مغلق. خدمة المفاتيح g ليلًا ونهارًا وتصل في 30 دقيقة." },
      { s: "Sie ziehen um und brauchen Hilfe beim Transport und Aufbau der Möbel.", answer: 4, explainAr: "المفتاح: نقل + تركيب أثاث. شركة النقل e تقوم بالاثنين. المشتت d إصلاحات صغيرة داخل الشقة فقط." },
      { s: "Ihre Heizkosten sind hoch und Sie möchten wissen, ob es Fördermittel gibt.", answer: 7, explainAr: "المفتاح: تكاليف تدفئة + دعم مالي Fördermittel. استشارة الطاقة h مجانية وتفحص الاثنين. المشتت k للكراء والتكاليف الإضافية قانونيًا، لا لبرامج الدعم." },
      { s: "In Ihrer Wohnung tropft ein Wasserhahn und eine Schranktür ist kaputt.", answer: 3, explainAr: "المفتاح: إصلاحات صغيرة. خدمة الحرفيين d بمواعيد خلال 48 ساعة وأسعار ثابتة." },
      { s: "Ihr Vermieter hat die Miete erhöht und Sie wissen nicht, ob das erlaubt ist.", answer: 10, explainAr: "المفتاح: زيادة كراء + شك في قانونيتها. جمعية المستأجرين k تستشير في Mieterhöhung. المشتت h استشارة طاقة لا علاقة لها بالكراء." },
      { s: "Sie möchten Ihre Wohnung neu streichen lassen und brauchen ein Angebot.", answer: 11, explainAr: "المفتاح: صباغة + عرض سعر. شركة الدهان l تقدم Beratung وAngebot مجانًا." },
      { s: "Sie suchen einen günstigen Flug für Ihren Urlaub.", answer: 12, explainAr: "لا إعلان عن رحلات جوية، إذن x." },
      { s: "Sie brauchen in Ihrer neuen Wohnung schnelles Internet.", answer: 0, explainAr: "المفتاح: إنترنت سريع. إعلان الألياف البصرية a مع تركيب خلال أسبوعين." },
      { s: "Sie arbeiten viel und suchen jemanden, der einmal pro Woche Ihre Wohnung putzt.", answer: 8, explainAr: "المفتاح: تنظيف أسبوعي. خدمة التنظيف i أسبوعيًا أو مرة واحدة. المشتت b للحديقة لا للشقة." },
      { s: "Sie sind Student und suchen ein günstiges Zimmer in einer Wohngemeinschaft.", answer: 2, explainAr: "المفتاح: غرفة في سكن مشترك. الإعلان c غرفة WG بـ380 يورو شاملًا. المشتت f تبادل شقق للعائلات لا غرفة لطالب." },
    ],
  ),
  teil3(
    "b2-batch2-lesen3-3",
    "الدفعة الثانية Teil 3 (3/6) — العمل والتكوين: مواقف وإعلانات",
    [
      "Sprachcafé für Berufstätige: Deutsch sprechen üben beim Frühstück, jeden Mittwoch um 7.30 Uhr.",
      "Praktikum im Büro einer Logistikfirma, drei Monate, für Studierende der Wirtschaftswissenschaften.",
      "Arbeitsrecht: Anwalt berät bei Kündigung, Abmahnung und Problemen mit dem Arbeitsvertrag.",
      "Führerschein für Lkw: Kurse am Wochenende, auch für Berufstätige, Ratenzahlung möglich.",
      "Jobmesse in der Stadthalle: 60 Firmen stellen sich vor, bringen Sie Ihren Lebenslauf mit, Eintritt frei.",
      "Anerkennung ausländischer Abschlüsse: Beratung für Akademiker, welche Unterlagen Sie brauchen.",
      "Berufsbezogener Deutschkurs B2 für Pflegekräfte: Fachwortschatz und Kommunikation mit Patienten.",
      "Homeoffice-Ausstattung: ergonomische Stühle und Schreibtische, Beratung und Lieferung nach Hause.",
      "Existenzgründung: kostenlose Beratung für alle, die ein eigenes Geschäft eröffnen möchten.",
      "Excel-Kurs für Anfänger: Tabellen, Formeln und Diagramme, abends online, Zertifikat inklusive.",
      "Bewerbungstraining: Lebenslauf prüfen, Vorstellungsgespräch üben, in kleinen Gruppen am Samstag.",
      "Weiterbildung zur Fachkraft in der Altenpflege, berufsbegleitend, Kostenübernahme durch die Agentur möglich.",
    ],
    [
      { s: "Sie studieren Wirtschaft und suchen ein dreimonatiges Praktikum.", answer: 1, explainAr: "المفتاح: طالب اقتصاد + تدريب 3 أشهر. الإعلان b حرفيًا في شركة لوجستيك." },
      { s: "Sie haben bald ein Vorstellungsgespräch und möchten es vorher üben.", answer: 10, explainAr: "المفتاح: مقابلة عمل + تمرين مسبق. تدريب الترشح k يمرّن على Vorstellungsgespräch. المشتت e معرض وظائف للقاء الشركات، لا للتمرين." },
      { s: "Sie suchen eine günstige Urlaubsreise ans Meer.", answer: 12, explainAr: "لا إعلان عن السفر أو العطل، إذن x." },
      { s: "Sie brauchen für Ihre neue Stelle bessere Excel-Kenntnisse und haben nur abends Zeit.", answer: 9, explainAr: "المفتاح: Excel + مساءً. الدورة j مسائية عبر الإنترنت مع شهادة." },
      { s: "Sie arbeiten als Krankenschwester und brauchen den Fachwortschatz auf Deutsch.", answer: 6, explainAr: "المفتاح: ممرضة + مفردات مهنية. الدورة g ألمانية مهنية B2 لطاقم الرعاية. المشتت a مقهى لغة عام للمحادثة، لا مفردات طبية." },
      { s: "Sie möchten an einem Tag viele Firmen kennenlernen, die Mitarbeiter suchen.", answer: 4, explainAr: "المفتاح: شركات كثيرة في مكان واحد. معرض الوظائف e فيه 60 شركة والدخول مجاني." },
      { s: "Ihr Arbeitgeber hat Ihnen gekündigt und Sie wollen wissen, ob das rechtens ist.", answer: 2, explainAr: "المفتاح: فصل من العمل + قانونية. محامي قانون الشغل c يستشير في Kündigung. المشتت k للترشح لوظيفة جديدة، لا للنزاع القانوني." },
      { s: "Sie möchten ein eigenes Café eröffnen und brauchen Rat zur Gründung.", answer: 8, explainAr: "المفتاح: مشروع خاص + تأسيس. استشارة إنشاء المقاولات i مجانية." },
      { s: "Ihr Diplom aus dem Ausland soll in Deutschland anerkannt werden.", answer: 5, explainAr: "المفتاح: اعتراف بشهادة أجنبية. الاستشارة f تخبرك بالوثائق اللازمة. المشتت l تكوين مهني جديد، لا اعتراف بشهادة موجودة." },
      { s: "Sie arbeiten in der Pflege und möchten sich neben dem Beruf weiterqualifizieren.", answer: 11, explainAr: "المفتاح: رعاية + تأهيل بجانب العمل berufsbegleitend. الإعلان l مع إمكانية تحمل الوكالة للتكاليف. المشتت g دورة لغة، لا تأهيل مهني." },
    ],
  ),
  teil3(
    "b2-batch2-lesen3-4",
    "الدفعة الثانية Teil 3 (4/6) — الصحة: مواقف وإعلانات",
    [
      "Rückenschule: Übungen gegen Rückenschmerzen durch langes Sitzen im Büro, Kurs dauert acht Wochen.",
      "Physiotherapie: Behandlung von Rücken- und Gelenkschmerzen, Termine ohne lange Wartezeit.",
      "Bonusprogramm Ihrer Krankenkasse: Punkte für Sport und Vorsorge sammeln und Prämie erhalten.",
      "Blutspende beim Roten Kreuz: jeden Freitag in der Stadthalle, Spender erhalten einen Gesundheitscheck.",
      "Zahnarztpraxis Dr. Sommer: Kontrolltermine auch abends, neue Patienten willkommen.",
      "Ernährungsberatung: gesünder essen im Alltag, individuell oder in der Gruppe, Zuschuss der Kasse möglich.",
      "Impfberatung im Gesundheitsamt: Welche Impfungen brauchen Sie für Ihre Reise? Termine online.",
      "Psychologische Beratung bei Stress und Erschöpfung, erste Sitzung unverbindlich, auch online.",
      "Gesundheits-Check-up ab 35: Blutdruck, Blutwerte und Beratung, Kosten übernimmt die Krankenkasse.",
      "Yoga für Anfänger und Fortgeschrittene, Kurse morgens und abends, erste Stunde kostenlos.",
      "Hörtest kostenlos: Prüfen Sie Ihr Gehör in 15 Minuten, ohne Anmeldung, in der Innenstadt.",
      "Apotheke am Markt: Medikamente nach Hause liefern lassen, Bestellung bis 16 Uhr, Lieferung am selben Abend.",
    ],
    [
      { s: "Sie sitzen den ganzen Tag im Büro und Ihr Rücken tut weh.", answer: 0, explainAr: "المفتاح: جلوس طويل + ظهر. مدرسة الظهر a تمارين ضد آلام الجلوس المكتبي. المشتت b علاج طبيعي عام، لكن الموقف يحدد سبب الجلوس في المكتب." },
      { s: "Sie brauchen einen Zahnarzttermin, können aber nur abends.", answer: 4, explainAr: "المفتاح: طبيب أسنان + مساءً. عيادة e مواعيدها مسائية أيضًا وتقبل مرضى جدد." },
      { s: "Sie sind 40 und möchten Ihre Blutwerte und Ihren Blutdruck kontrollieren lassen.", answer: 8, explainAr: "المفتاح: 40 سنة + فحص دم وضغط. الفحص الوقائي i من سن 35 وتدفعه الصندوق. المشتت d تبرع بالدم مع فحص، لكنه تبرع لا فحص وقائي مقصود." },
      { s: "Sie treiben regelmäßig Sport und möchten dafür eine Prämie von Ihrer Kasse.", answer: 2, explainAr: "المفتاح: رياضة + مكافأة من الصندوق. برنامج النقاط c حرفيًا." },
      { s: "Sie haben seit Wochen Schmerzen im Knie und brauchen Behandlung.", answer: 1, explainAr: "المفتاح: ألم مفصل + علاج. العلاج الطبيعي b لآلام الظهر والمفاصل. المشتت a دورة تمارين لآلام الظهر من الجلوس، لا علاج لركبة." },
      { s: "Sie planen eine Reise nach Asien und wissen nicht, welche Impfungen nötig sind.", answer: 6, explainAr: "المفتاح: سفر + تلقيح. استشارة التلقيح g في مكتب الصحة. لا إعلان آخر يذكر السفر." },
      { s: "Sie hören in letzter Zeit schlechter und möchten das schnell prüfen lassen.", answer: 10, explainAr: "المفتاح: سمع + فحص سريع. اختبار السمع k مجاني في 15 دقيقة وبلا موعد." },
      { s: "Sie suchen eine Werkstatt, die Ihr Auto repariert.", answer: 12, explainAr: "لا إعلان عن إصلاح السيارات، إذن x." },
      { s: "Sie möchten Ihre Ernährung umstellen und suchen persönliche Beratung.", answer: 5, explainAr: "المفتاح: تغيير الأكل + استشارة شخصية. الإعلان f فردي أو جماعي مع دعم الصندوق." },
      { s: "Sie sind krank zu Hause und können Ihre Medikamente nicht selbst abholen.", answer: 11, explainAr: "المفتاح: توصيل إلى البيت. الصيدلية l توصل في نفس المساء إذا طلبت قبل 16:00." },
    ],
  ),
  teil3(
    "b2-batch2-lesen3-5",
    "الدفعة الثانية Teil 3 (5/6) — النقل والبيئة: مواقف وإعلانات",
    [
      "Umweltverein: Baumpflanzaktion am Samstag, Handschuhe und Werkzeug werden gestellt, Familien willkommen.",
      "Energiesparen im Haushalt: Vortrag der Verbraucherzentrale mit Tipps zu Heizung und Strom.",
      "Fahrgemeinschaften zur Arbeit: Plattform vermittelt Mitfahrer auf Ihrer Strecke, Kosten teilen.",
      "Fahrradwerkstatt: Reparaturen in 24 Stunden, Ersatzteile vor Ort, auch ohne Termin.",
      "Beratung zum Monatsticket: Welches Ticket lohnt sich für Pendler? Kostenlose Sprechstunde im Kundenzentrum.",
      "E-Bike-Fahrsicherheitstraining für Senioren: sicher bremsen und abbiegen, kleine Gruppen.",
      "Fahrradverleih am Bahnhof: Cityräder und E-Bikes ab 12 Euro pro Tag, Helm inklusive.",
      "Reparaturcafé: Ehrenamtliche helfen, defekte Geräte und Fahrräder selbst zu reparieren, jeden ersten Samstag.",
      "Mülltrennung leicht gemacht: kostenlose Broschüre und Beratung, welche Tonne für welchen Abfall.",
      "Carsharing: Auto stundenweise mieten, 40 Stationen in der Stadt, Anmeldung per App.",
      "Schließfächer am Hauptbahnhof: Gepäck sicher aufbewahren, ab 3 Euro für 24 Stunden.",
      "Secondhand-Laden: gut erhaltene Kleidung kaufen und eigene Kleidung abgeben, Erlös für soziale Projekte.",
    ],
    [
      { s: "Sie brauchen nur für zwei Stunden ein Auto für einen großen Einkauf.", answer: 9, explainAr: "المفتاح: سيارة لساعات قليلة. Carsharing في j بالساعة. المشتت c ركوب مع سائق آخر في طريق عمله، لا قيادة بنفسك." },
      { s: "Sie sind nur einen Tag in der Stadt und möchten ein Fahrrad mieten.", answer: 6, explainAr: "المفتاح: يوم واحد + كراء دراجة. الإعلان g من 12 يورو في اليوم. المشتت d ورشة إصلاح، لا كراء." },
      { s: "Sie fahren jeden Tag allein zur Arbeit und möchten die Kosten mit Mitfahrern teilen.", answer: 2, explainAr: "المفتاح: مشاركة الطريق والتكاليف. المنصة c تجمع الركاب على نفس المسار. المشتت j كراء سيارة بالساعة." },
      { s: "Sie möchten Ihre Strom- und Heizkosten senken und suchen Tipps.", answer: 1, explainAr: "المفتاح: توفير طاقة في البيت. محاضرة b من مركز المستهلك عن التدفئة والكهرباء." },
      { s: "Sie suchen ein Hotelzimmer für das Wochenende.", answer: 12, explainAr: "لا إعلان عن فنادق، إذن x." },
      { s: "Sie müssen Ihr Gepäck für einen Tag sicher am Bahnhof lassen.", answer: 10, explainAr: "المفتاح: أمتعة + محطة + يوم. الخزائن k من 3 يورو لـ24 ساعة." },
      { s: "Sie pendeln täglich zur Arbeit und wissen nicht, welches Ticket am günstigsten ist.", answer: 4, explainAr: "المفتاح: تنقل يومي + اختيار التذكرة. استشارة التذكرة الشهرية e مجانية. المشتت c مشاركة سيارة مع آخرين، لا تذاكر نقل عمومي." },
      { s: "Sie möchten mit Ihren Kindern am Samstag etwas für die Umwelt tun.", answer: 0, explainAr: "المفتاح: السبت + أطفال + بيئة. غرس الأشجار a والعائلات مرحب بها والأدوات متوفرة." },
      { s: "Sie möchten gut erhaltene Kleidung günstig kaufen statt neue.", answer: 11, explainAr: "المفتاح: ملابس مستعملة بحالة جيدة. متجر l والعائد لمشاريع اجتماعية." },
      { s: "Ihr Toaster ist kaputt und Sie möchten ihn mit Hilfe selbst reparieren.", answer: 7, explainAr: "المفتاح: إصلاح بنفسك بمساعدة. مقهى الإصلاح h متطوعون يساعدونك. المشتت d ورشة دراجات فقط وبأيدي محترفين." },
    ],
  ),
  teil3(
    "b2-batch2-lesen3-6",
    "الدفعة الثانية Teil 3 (6/6) — الإعلام والمال: مواقف وإعلانات",
    [
      "Verkaufen im Internet: Kurs, wie Sie gebrauchte Sachen sicher online anbieten und versenden.",
      "Zeitungsabo zum Kennenlernen: vier Wochen Zeitung für 5 Euro, danach monatlich kündbar.",
      "Fotokurs für Anfänger: bessere Bilder mit dem Handy, Praxis draußen, keine Vorkenntnisse nötig.",
      "Computerhilfe zu Hause: Probleme mit Internet, Drucker und Programmen, Termine auch am Wochenende.",
      "Online-Banking-Kurs für Senioren: Überweisungen sicher am Computer, kleine Gruppen, eigenes Tempo.",
      "Mitmach-Radio: eigene Beiträge produzieren lernen, Studio und Technik stehen bereit.",
      "Sparberatung der Bank: Geld für später anlegen, Zinsen und Risiken verständlich erklärt.",
      "Vortrag Datenschutz: Wie schützen Sie Ihre Daten im Internet? Eintritt frei, Anmeldung erbeten.",
      "Handy-Reparatur: Displaywechsel in einer Stunde, Ersatzteile mit Garantie.",
      "Stadtbibliothek: E-Books und Hörbücher kostenlos ausleihen, Einführung in die App jeden Montag.",
      "Verbraucherzentrale: Beratung zu Handyverträgen und falschen Rechnungen, jeden Donnerstag ohne Anmeldung.",
      "Workshop Faktencheck: falsche Nachrichten in sozialen Netzwerken erkennen, für Jugendliche und Erwachsene.",
    ],
    [
      { s: "Sie möchten mit Ihrem Handy bessere Fotos machen.", answer: 2, explainAr: "المفتاح: صور أفضل بالهاتف. دورة التصوير c تطبيقية في الخارج وبلا خبرة سابقة." },
      { s: "Sie möchten vier Wochen lang eine Zeitung testen, ohne sich lange zu binden.", answer: 1, explainAr: "المفتاح: تجربة قصيرة بلا التزام طويل. الاشتراك b أربعة أسابيع بـ5 يورو ثم إلغاء شهري." },
      { s: "Ihre Handyrechnung ist viel zu hoch und der Anbieter reagiert nicht.", answer: 10, explainAr: "المفتاح: فاتورة خاطئة + مشغّل لا يرد. مركز حماية المستهلك k يستشير في عقود الهاتف والفواتير. المشتت i إصلاح شاشة، لا مشكلة عقد." },
      { s: "Ihr Drucker funktioniert nicht und Sie brauchen Hilfe bei sich zu Hause.", answer: 3, explainAr: "المفتاح: طابعة + في البيت. مساعدة الحاسوب d تأتي إلى البيت وحتى في عطلة نهاية الأسبوع." },
      { s: "Ihre Großmutter möchte lernen, Überweisungen am Computer zu machen.", answer: 4, explainAr: "المفتاح: جدّة + تحويلات بنكية. دورة البنك الإلكتروني e لكبار السن وبإيقاعهم الخاص. المشتت d مساعدة حاسوب عامة في البيت، لا تعليم بنكي." },
      { s: "Sie suchen einen Kindergartenplatz für Ihr Kind.", answer: 12, explainAr: "لا إعلان عن حضانات في هذه المجموعة، إذن x." },
      { s: "Sie möchten lernen, falsche Nachrichten im Internet zu erkennen.", answer: 11, explainAr: "المفتاح: أخبار كاذبة + تعلّم كشفها. ورشة التحقق l حرفيًا للشباب والبالغين." },
      { s: "Ihr Handy-Display ist gesprungen und muss schnell ersetzt werden.", answer: 8, explainAr: "المفتاح: شاشة مكسورة + سرعة. الإصلاح i يبدّل الشاشة في ساعة مع ضمان. المشتت k مشاكل عقود وفواتير، لا كسر مادي." },
      { s: "Sie möchten Geld für später sparen und die Risiken verstehen.", answer: 6, explainAr: "المفتاح: ادخار للمستقبل + فهم المخاطر. استشارة الادخار g تشرح الفوائد والمخاطر ببساطة." },
      { s: "Sie lesen gern, möchten aber keine Bücher kaufen, sondern digital ausleihen.", answer: 9, explainAr: "المفتاح: استعارة رقمية مجانية. المكتبة j كتب إلكترونية وصوتية مع شرح التطبيق. المشتت b اشتراك جريدة بالدفع." },
    ],
  ),
];

BATCH2_B2.push(
  // ================= Lesen Teil 2 — 4 نصوص =================
  teil2(
    "b2-batch2-lesen2-1",
    "الدفعة الثانية Teil 2 (1/4) — المجتمع: العمل التطوعي",
    "Zeit schenken: Warum Ehrenamt beiden Seiten hilft",
    "Ob im Sportverein, bei der Freiwilligen Feuerwehr oder in der Hausaufgabenbetreuung: Rund ein Drittel der Menschen in Deutschland engagiert sich ehrenamtlich, also freiwillig und ohne Bezahlung. Lange galt das Ehrenamt als Aufgabe für Rentnerinnen und Rentner mit viel freier Zeit. Inzwischen sind es aber vor allem Berufstätige und Studierende, die sich in ihrer Freizeit für andere einsetzen. Als wichtigste Gründe nennen sie den Wunsch, etwas Sinnvolles zu tun, neue Menschen kennenzulernen und eigene Fähigkeiten einzubringen.\n\nUntersuchungen zeigen, dass nicht nur die Gesellschaft profitiert. Wer sich engagiert, berichtet häufiger von Zufriedenheit und einem Gefühl von Zugehörigkeit. Gerade Menschen, die neu in eine Stadt gezogen sind oder deren Kinder aus dem Haus sind, finden über ein Ehrenamt schnell Anschluss. Auch beruflich kann es helfen: Wer im Verein Verantwortung übernimmt, sammelt Erfahrungen in Organisation und Teamarbeit, die Arbeitgeber durchaus schätzen.\n\nTrotzdem klagen viele Vereine über Nachwuchsmangel. Der Grund ist selten fehlende Bereitschaft, sondern Zeit: Lange Arbeitswege, Schichtdienst und die Betreuung eigener Kinder lassen wenig Raum. Deshalb bieten immer mehr Organisationen flexible Formen an — Einsätze an einzelnen Tagen statt fester wöchentlicher Termine oder Aufgaben, die man von zu Hause aus erledigen kann, etwa die Pflege einer Internetseite.\n\nAuch Firmen entdecken das Thema. Manche stellen ihre Beschäftigten für einige Stunden im Monat frei, damit sie sich engagieren können. Kritiker warnen allerdings davor, dass der Staat seine eigenen Aufgaben nicht auf Freiwillige abwälzen darf: Ehrenamt kann professionelle Arbeit ergänzen, aber nicht ersetzen — etwa in der Pflege oder in der Bildung.",
    [
      { prompt: "Wer engagiert sich heute besonders häufig ehrenamtlich?", options: ["Vor allem Rentner mit viel freier Zeit.", "Vor allem Berufstätige und Studierende.", "Fast nur Menschen ohne Arbeit."], answer: 1, explainAr: "الجملة المفتاحية: «Inzwischen sind es aber vor allem Berufstätige und Studierende». البديل a هو الصورة القديمة التي يصحّحها النص بكلمة aber، وc غير مذكور أصلًا." },
      { prompt: "Warum hilft ein Ehrenamt auch den Engagierten selbst?", options: ["Sie verdienen damit zusätzliches Geld.", "Sie müssen dadurch weniger arbeiten.", "Sie fühlen sich zufriedener und zugehöriger."], answer: 2, explainAr: "النص: المتطوعون يذكرون «Zufriedenheit und ein Gefühl von Zugehörigkeit». البديل a خاطئ لأن التطوع بلا أجر «ohne Bezahlung»، وb عكس الواقع." },
      { prompt: "Warum haben viele Vereine Probleme, neue Helfer zu finden?", options: ["Viele haben wegen Arbeit und Familie wenig Zeit.", "Den Menschen fehlt die Bereitschaft zu helfen.", "Ehrenamt ist in Deutschland verboten."], answer: 0, explainAr: "الجملة المفتاحية: «Der Grund ist selten fehlende Bereitschaft, sondern Zeit». البديل b هو ما ينفيه النص صراحة بـ selten...sondern." },
      { prompt: "Wie reagieren Organisationen auf den Zeitmangel?", options: ["Sie verlangen feste wöchentliche Termine.", "Sie bezahlen alle Helfer wie Angestellte.", "Sie bieten flexible Einsätze und Aufgaben von zu Hause an."], answer: 2, explainAr: "النص يذكر مهام في أيام منفردة بدل مواعيد أسبوعية ثابتة، وأعمالًا من البيت مثل صيانة موقع إلكتروني. البديل a هو النموذج القديم الذي يتجاوزونه." },
      { prompt: "Was warnen Kritiker im Zusammenhang mit Ehrenamt?", options: ["Der Staat darf seine Aufgaben nicht auf Freiwillige abwälzen.", "Firmen sollten Engagement verbieten.", "Ehrenamt schadet der beruflichen Karriere."], answer: 0, explainAr: "الجملة المفتاحية: التطوع «kann professionelle Arbeit ergänzen, aber nicht ersetzen». البديل c خاطئ لأن النص يقول إن الخبرة التطوعية تقدّرها الشركات." },
    ],
  ),
  teil2(
    "b2-batch2-lesen2-2",
    "الدفعة الثانية Teil 2 (2/4) — المال والبيئة: الإصلاح بدل الرمي",
    "Reparieren statt wegwerfen",
    "Die Waschmaschine streikt, das Handy-Display ist gesprungen, der Toaster heizt nicht mehr: Für viele ist der erste Gedanke der Kauf eines neuen Geräts. Dabei wäre eine Reparatur oft günstiger — für den Geldbeutel und für die Umwelt. Trotzdem landen in Deutschland jedes Jahr große Mengen Elektrogeräte im Müll, obwohl ein Teil davon noch zu retten wäre.\n\nEin Grund sind die Kosten: Eine Reparatur in der Werkstatt ist häufig fast so teuer wie ein neues Gerät, weil Arbeitszeit in Deutschland viel kostet und Ersatzteile manchmal schwer zu bekommen sind. Hinzu kommt, dass manche Geräte so gebaut sind, dass man sie kaum öffnen kann; Akkus sind fest verklebt, Schrauben nur mit Spezialwerkzeug zu lösen. Verbraucherschützer sprechen von einer „Wegwerfkultur“, die auch von Herstellern gefördert wird, die lieber neue Produkte verkaufen.\n\nDoch es gibt Gegenbewegungen. In Reparaturcafés helfen Ehrenamtliche Besuchern, ihre Geräte selbst zu reparieren — gegen eine kleine Spende und bei Kaffee und Kuchen. Gleichzeitig wächst der politische Druck: In der Europäischen Union wird ein Recht auf Reparatur diskutiert, das Hersteller verpflichten soll, Ersatzteile über Jahre anzubieten und Reparaturen zu fairen Preisen zu ermöglichen.\n\nGanz einfach ist die Sache trotzdem nicht. Bei alten Geräten kann ein neues Modell so viel weniger Strom verbrauchen, dass sich der Austausch ökologisch lohnt. Und bei sicherheitsrelevanten Teilen, etwa Bremsen am Fahrrad oder defekten Kabeln, gehört die Reparatur in die Hände von Fachleuten. Die klügste Entscheidung ist also nicht immer die Reparatur — aber sie sollte eine echte Option sein.",
    [
      { prompt: "Warum werfen viele Menschen defekte Geräte weg, statt sie zu reparieren?", options: ["Reparaturen sind oft fast so teuer wie neue Geräte.", "Reparaturen sind in Deutschland verboten.", "Neue Geräte sind immer umweltfreundlicher."], answer: 0, explainAr: "الجملة المفتاحية: الإصلاح «häufig fast so teuer wie ein neues Gerät» بسبب كلفة اليد العاملة وصعوبة قطع الغيار. البديل c يبالغ بكلمة immer، والنص يقول إن ذلك يصح أحيانًا فقط." },
      { prompt: "Was kritisieren Verbraucherschützer an manchen Geräten?", options: ["Sie sind zu leicht zu öffnen.", "Sie sind so gebaut, dass man sie kaum reparieren kann.", "Sie verbrauchen zu wenig Strom."], answer: 1, explainAr: "النص يذكر بطاريات ملصقة وبراغي تحتاج أدوات خاصة: أجهزة «kaum öffnen» يصعب فتحها. البديل a عكس النقد تمامًا." },
      { prompt: "Was passiert in einem Reparaturcafé?", options: ["Man kauft dort neue Geräte zum halben Preis.", "Ehrenamtliche helfen, Geräte selbst zu reparieren.", "Hersteller tauschen defekte Geräte kostenlos um."], answer: 1, explainAr: "المتطوعون يساعدون الزوار على إصلاح أجهزتهم بأنفسهم مقابل تبرع صغير. لا بيع ولا استبدال مجاني في النص." },
      { prompt: "Was soll ein Recht auf Reparatur in der EU erreichen?", options: ["Hersteller sollen Ersatzteile lange anbieten und Reparaturen ermöglichen.", "Alle Geräte müssen in Europa produziert werden.", "Reparaturen sollen für alle kostenlos sein."], answer: 0, explainAr: "الجملة المفتاحية: إلزام المصنّعين بتوفير قطع الغيار لسنوات وبأسعار عادلة. البديل c مبالغة: أسعار عادلة لا تعني مجانًا." },
      { prompt: "Wann kann ein neues Gerät ökologisch sinnvoller sein als eine Reparatur?", options: ["Wenn das neue Gerät eine schönere Farbe hat.", "Wenn das alte Gerät besonders viel Strom verbraucht.", "Nie, eine Reparatur ist immer besser."], answer: 1, explainAr: "النص يقول إن النموذج الجديد قد يستهلك كهرباء أقل بكثير فيستحق الاستبدال بيئيًا. البديل c يناقض خلاصة النص: الإصلاح خيار حقيقي لكنه ليس دائمًا الأفضل." },
    ],
  ),
);

BATCH2_B2.push(
  teil2(
    "b2-batch2-lesen2-3",
    "الدفعة الثانية Teil 2 (3/4) — التعليم والإعلام: الألواح في القسم",
    "Tablets im Unterricht: Werkzeug, kein Wundermittel",
    "Immer mehr Schulen statten ihre Klassen mit Tablets aus. Befürworter versprechen sich davon zeitgemäßen Unterricht: Schüler können Filme ansehen, Vokabeln mit Lernprogrammen üben und eigene Präsentationen gestalten. Auch schwächere Schüler profitieren, weil Aufgaben an ihr Tempo angepasst werden können und Fehler nicht vor der ganzen Klasse sichtbar werden.\n\nDoch die Geräte allein machen noch keinen guten Unterricht. Studien zeigen, dass der Lernerfolg vor allem davon abhängt, wie Lehrerinnen und Lehrer die Technik einsetzen. Wer das Tablet nur als teures Arbeitsblatt nutzt, erreicht wenig. Entscheidend ist eine gute Ausbildung der Lehrkräfte — und die fehlt an vielen Schulen, weil Fortbildungen Zeit und Geld kosten.\n\nHinzu kommen praktische Probleme. In manchen Schulgebäuden ist das Internet langsam oder fällt ganz aus. Außerdem lenken Spiele und Nachrichten die Aufmerksamkeit ab, wenn es keine klaren Regeln gibt. Viele Schulen sperren deshalb bestimmte Anwendungen während des Unterrichts und sammeln die Geräte in Pausen ein.\n\nEin weiterer Streitpunkt ist die Gerechtigkeit: Müssen Eltern die Geräte kaufen, werden Kinder aus ärmeren Familien benachteiligt. Deshalb verleihen viele Kommunen Tablets kostenlos an Schüler, ähnlich wie Schulbücher. Einig sind sich die meisten Experten nur in einem Punkt: Das Tablet ist ein Werkzeug wie Tafel und Buch. Es kann guten Unterricht unterstützen, aber es ersetzt weder die Lehrkraft noch das Üben.",
    [
      { prompt: "Welchen Vorteil haben Tablets für schwächere Schüler laut Text?", options: ["Sie müssen keine Hausaufgaben mehr machen.", "Sie bekommen bessere Noten ohne zu lernen.", "Aufgaben können an ihr Tempo angepasst werden."], answer: 2, explainAr: "الجملة المفتاحية: المهام تُكيَّف مع إيقاعهم، وأخطاؤهم لا تظهر أمام القسم كله. البديلان a وb مبالغات لا يقولها النص." },
      { prompt: "Wovon hängt der Lernerfolg mit Tablets vor allem ab?", options: ["Von der Marke der Geräte.", "Davon, wie die Lehrkräfte die Technik einsetzen.", "Von der Geschwindigkeit des Internets allein."], answer: 1, explainAr: "الدراسات في النص: النجاح يتوقف «vor allem» على كيفية استعمال المعلمين للتقنية. الإنترنت مشكلة عملية، لكنه ليس العامل الأهم." },
      { prompt: "Welches Problem nennt der Text im Schulalltag?", options: ["Schüler weigern sich, Tablets zu benutzen.", "Spiele und Nachrichten lenken die Schüler ab.", "Tablets sind für Kinder zu schwer."], answer: 1, explainAr: "النص يذكر الألعاب والرسائل كمشتتات، ولذلك تحجب مدارس كثيرة تطبيقات معينة وتجمع الأجهزة في الاستراحات." },
      { prompt: "Warum verleihen viele Kommunen Tablets kostenlos?", options: ["Damit Kinder aus ärmeren Familien nicht benachteiligt werden.", "Weil Eltern keine Tablets kaufen wollen.", "Weil die Geräte sonst kaputtgehen."], answer: 0, explainAr: "قضية العدالة: إذا اشترى الوالدان الأجهزة، تضرر أطفال الأسر الفقيرة. لذلك تُعار الأجهزة مجانًا مثل الكتب المدرسية." },
      { prompt: "Was ist die Schlussfolgerung des Textes?", options: ["Tablets werden Lehrer bald ersetzen.", "Tablets sind nutzlos und sollten verboten werden.", "Tablets können guten Unterricht unterstützen, ersetzen aber Lehrkraft und Üben nicht."], answer: 2, explainAr: "الخلاصة حرفيًا: اللوح أداة كالسبورة والكتاب، يدعم التدريس الجيد ولا يعوّض المعلم ولا التمرين. البديلان a وb تطرفان يرفضهما النص." },
    ],
  ),
  teil2(
    "b2-batch2-lesen2-4",
    "الدفعة الثانية Teil 2 (4/4) — السفر والنقل: القطارات الليلية",
    "Schlafend ans Ziel: Die Rückkehr der Nachtzüge",
    "Lange galten Nachtzüge als Auslaufmodell: zu langsam, zu teuer, zu unbequem. Viele Verbindungen in Europa wurden eingestellt, weil Reisende lieber flogen oder tagsüber mit dem Schnellzug fuhren. Inzwischen erlebt der Nachtzug jedoch eine Renaissance. Neue Betreiber bieten Verbindungen zwischen europäischen Großstädten an, und die Buchungszahlen steigen seit Jahren.\n\nDer Reiz liegt auf der Hand: Wer abends einsteigt und morgens ausgeruht im Zentrum einer anderen Stadt ankommt, spart eine Hotelübernachtung und den Weg zum Flughafen. Für viele Reisende zählt außerdem das Klima: Eine Zugfahrt verursacht deutlich weniger CO₂ als ein Flug auf derselben Strecke. Besonders junge Menschen und Familien nutzen das Angebot, aber auch Geschäftsreisende entdecken es wieder.\n\nGanz ohne Probleme ist die Entwicklung nicht. Schlafplätze sind begehrt und oft Wochen im Voraus ausgebucht, während die Preise an beliebten Tagen stark steigen. Außerdem fehlt es an modernen Wagen: Die Hersteller produzieren nur wenige Schlafwagen, weil die Nachfrage lange unsicher war. Und auf manchen Strecken sind die Schienen so ausgelastet, dass Nachtzüge warten müssen, bis Güterzüge vorbeigefahren sind.\n\nVerkehrsexperten fordern deshalb Investitionen in neue Wagen und ein europäisches Buchungssystem, in dem man grenzüberschreitende Reisen so einfach kaufen kann wie einen Flug. Ob der Nachtzug das Flugzeug auf mittleren Strecken wirklich ersetzen kann, bleibt abzuwarten. Dass er für viele Reisende wieder eine echte Alternative ist, steht dagegen außer Frage.",
    [
      { prompt: "Warum wurden früher viele Nachtzugverbindungen eingestellt?", options: ["Reisende bevorzugten Flüge oder Schnellzüge am Tag.", "Nachtzüge waren in Europa verboten.", "Es gab keine Schienen mehr."], answer: 0, explainAr: "الجملة المفتاحية: المسافرون فضّلوا الطيران أو القطار السريع نهارًا، فاعتُبر القطار الليلي بطيئًا ومكلفًا وغير مريح." },
      { prompt: "Welchen Vorteil hat der Nachtzug gegenüber dem Flugzeug?", options: ["Er ist immer schneller.", "Man spart Hotel und Weg zum Flughafen und schont das Klima.", "Man braucht kein Ticket."], answer: 1, explainAr: "النص يعدد: توفير ليلة فندق والطريق إلى المطار، وCO₂ أقل بكثير. البديل a خاطئ لأن البطء كان سبب تراجع القطارات الليلية أصلًا." },
      { prompt: "Welches Problem gibt es bei den Schlafplätzen?", options: ["Niemand möchte in ihnen schlafen.", "Sie sind nur für Geschäftsreisende reserviert.", "Sie sind oft lange im Voraus ausgebucht und werden teurer."], answer: 2, explainAr: "أماكن النوم مطلوبة ومحجوزة قبل أسابيع، والأسعار ترتفع في الأيام المرغوبة. البديل a عكس الطلب المتزايد في النص." },
      { prompt: "Warum fehlen moderne Schlafwagen?", options: ["Die Hersteller produzieren nur wenige, weil die Nachfrage lange unsicher war.", "Schlafwagen dürfen nicht mehr gebaut werden.", "Die Wagen sind alle zu alt und kaputt."], answer: 0, explainAr: "الجملة المفتاحية: المصنّعون ينتجون عربات نوم قليلة لأن الطلب ظل غير مؤكد مدة طويلة." },
      { prompt: "Was fordern Verkehrsexperten?", options: ["Ein Verbot von Inlandsflügen.", "Investitionen in Wagen und ein einfaches europäisches Buchungssystem.", "Weniger Nachtzüge und mehr Güterzüge."], answer: 1, explainAr: "المطالب: استثمار في عربات جديدة ونظام حجز أوروبي بسيط كحجز الطيران. البديل c عكس اتجاه النص، فازدحام السكك بالبضائع مشكلة لا مطلب." },
    ],
  ),
);
