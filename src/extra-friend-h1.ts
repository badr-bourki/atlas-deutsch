// دفعة Schreiben B2 أصلية جديدة لموقع Atlas Deutsch — 18 مهمة (12 Beschwerde و6 Anfrage)،
// مواضيع معروفة من عالم telc لكن بسيناريوهات وتفاصيل جديدة مكتوبة خصيصًا لهذه المنصة، دون نسخ أي نص مصدر.
import type { WritingTask } from "./content";

export const EXTRA_FRIEND_H1_WRITING: WritingTask[] = [
  {
    id: "b2-friend3-schreiben-fahrradtour-beschwerde",
    level: "B2",
    titleAr: "شكوى: جولة دراجات أُلغيت في آخر لحظة",
    situationDe: "Sie haben bei der Firma „Rad & Fluss“ für den 17. Mai eine geführte Fahrradtour entlang der Mosel für zwei Personen gebucht und 118 Euro im Voraus bezahlt. Im Angebot standen Leihräder mit Helm, ein Picknick am Fluss und ein Begleitbus für das Gepäck. Am Abend vor der Tour kam eine kurze SMS: Die Tour falle wegen „organisatorischer Gründe“ aus. Eine neue Terminmöglichkeit wurde nicht angeboten, und auf Ihre E-Mail vom 18. Mai haben Sie bis heute keine Antwort erhalten. Schreiben Sie eine Beschwerde an die Firma.",
    leitpunkte: [
      "Warum haben Sie die Tour gebucht und was war im Preis enthalten?",
      "Wie und wann haben Sie von der Absage erfahren?",
      "Welche Folgen hatte die kurzfristige Absage für Sie?",
      "Was fordern Sie von der Firma und bis wann?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich hatte die Tour für zwei Personen gebucht.", ar: "كنت حجزت الجولة لجوج أشخاص." },
      { de: "Im Angebot stand ausdrücklich, dass …", ar: "في العرض كان مكتوب بوضوح بلي…" },
      { de: "Erst am Abend vorher erfuhr ich, dass …", ar: "غير في الليلة اللي قبل عرفت بلي…" },
      { de: "Auf meine E-Mail habe ich keine Antwort erhalten.", ar: "ما توصلت حتى بجواب على الإيميل ديالي." },
      { de: "Ich fordere die vollständige Rückzahlung.", ar: "كنطالب باسترجاع المبلغ كامل." },
      { de: "Bitte antworten Sie mir bis spätestens …", ar: "جاوبوني من فضلكم قبل…" },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

am 3. Mai habe ich bei Ihrer Firma eine geführte Fahrradtour entlang der Mosel für den 17. Mai gebucht und 118 Euro im Voraus bezahlt. Die Tour war ein Geschenk zum Geburtstag meiner Schwester. Im Angebot standen Leihräder mit Helm, ein Picknick am Fluss und ein Begleitbus für das Gepäck. Genau diese Leistungen haben mich überzeugt.

Leider erfuhr ich erst am Abend vor der Tour durch eine kurze SMS, dass die Tour wegen „organisatorischer Gründe“ ausfällt. Eine Erklärung gab es nicht, und auch ein neuer Termin wurde mir nicht angeboten. Auf meine E-Mail vom 18. Mai habe ich bis heute keine Antwort erhalten.

Die kurzfristige Absage war für uns sehr ärgerlich. Wir hatten bereits ein Hotel in Koblenz reserviert und konnten die Übernachtung nicht mehr kostenlos stornieren. Außerdem war die Enttäuschung meiner Schwester groß, weil sie sich seit Wochen auf diesen Tag gefreut hatte.

Ich fordere deshalb die vollständige Rückzahlung der 118 Euro sowie eine schriftliche Erklärung für die Absage. Bitte überweisen Sie den Betrag bis spätestens 10. Juni auf mein Konto und antworten Sie mir schriftlich.

Mit freundlichen Grüßen
Yassine El Amrani`,
    modelNoteAr: "النموذج كيمشي بنفس ترتيب النقاط: الحجز والثمن، كيفاش وصل خبر الإلغاء، الضرر (الأوتيل وخيبة الأمل)، ومن بعد المطالبة بالاسترجاع مع مهلة محددة. التواريخ والأرقام كيعطيو الشكوى قوة.",
  },
  {
    id: "b2-friend3-schreiben-staubsaugerroboter-beschwerde",
    level: "B2",
    titleAr: "شكوى: روبوت مكنسة لا يعمل كما وُعد",
    situationDe: "Sie haben vor zwei Monaten im Online-Shop „TechHaus“ einen Staubsaugerroboter für 329 Euro gekauft. In der Produktbeschreibung stand, dass er Tierhaare zuverlässig entfernt, Teppiche erkennt und per App gesteuert werden kann. In Wirklichkeit bleibt er ständig an Teppichkanten hängen, lässt viele Tierhaare liegen und die App verliert fast jeden Tag die Verbindung. Der Kundenservice hat Ihnen nur zweimal denselben allgemeinen Tipp geschickt, der nicht geholfen hat. Schreiben Sie eine Beschwerde an den Online-Shop.",
    leitpunkte: [
      "Warum haben Sie sich für dieses Modell entschieden?",
      "Welche Probleme treten im Alltag auf?",
      "Wie hat der Kundenservice bisher reagiert?",
      "Welche Lösung erwarten Sie?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe mich für dieses Modell entschieden, weil …", ar: "اخترت هاد الموديل حيت…" },
      { de: "In der Produktbeschreibung wurde versprochen, dass …", ar: "في وصف المنتج كان موعود بلي…" },
      { de: "Stattdessen bleibt das Gerät ständig hängen.", ar: "بدل ذلك الجهاز كيبقى حاصل ديما." },
      { de: "Die Tipps des Kundenservice haben nicht geholfen.", ar: "نصائح خدمة الزبناء ما نفعاتش." },
      { de: "Ich bitte um ein Ersatzgerät oder die Rückzahlung.", ar: "كنطلب جهاز بديل ولا استرجاع الثمن." },
      { de: "Ich erwarte eine Lösung innerhalb von zwei Wochen.", ar: "كنتسنى حل في ظرف جوج أسابيع." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor zwei Monaten habe ich in Ihrem Online-Shop einen Staubsaugerroboter für 329 Euro gekauft. Ich habe mich für dieses Modell entschieden, weil in der Produktbeschreibung stand, dass es Tierhaare zuverlässig entfernt, Teppiche automatisch erkennt und bequem per App gesteuert werden kann. Da wir eine Katze haben, waren mir diese Funktionen besonders wichtig.

Leider entspricht das Gerät überhaupt nicht den Versprechen. Es bleibt ständig an den Teppichkanten hängen und muss von mir befreit werden. Viele Tierhaare bleiben einfach liegen, sodass ich danach doch selbst saugen muss. Außerdem verliert die App fast jeden Tag die Verbindung zum Roboter, und geplante Reinigungen starten nicht.

Ich habe mich bereits dreimal an Ihren Kundenservice gewendet. Zweimal erhielt ich nur denselben allgemeinen Tipp, den ich schon ausprobiert hatte. Eine echte Lösung wurde mir nicht angeboten.

Ich erwarte deshalb ein funktionierendes Ersatzgerät oder die vollständige Rückzahlung des Kaufpreises. Bitte teilen Sie mir innerhalb von zwei Wochen mit, wie wir weiter vorgehen, und schicken Sie mir gegebenenfalls ein Rücksendeetikett.

Mit freundlichen Grüßen
Lena Fischer`,
    modelNoteAr: "هنا الشكوى مبنية على المقارنة: شنو وعد الإعلان مقابل شنو وقع في الدار، من بعد رد خدمة الزبناء الضعيف، وفي الأخير حلان واضحان (بديل أو استرجاع) مع مهلة. هاد المقارنة هي قلب أي Beschwerde.",
  },
  {
    id: "b2-friend3-schreiben-wohnen-auf-zeit-beschwerde",
    level: "B2",
    titleAr: "شكوى: شقة مؤقتة مختلفة عن الصور",
    situationDe: "Sie arbeiten für drei Monate in einer anderen Stadt und haben über die Agentur „Wohnen auf Zeit“ ein möbliertes Ein-Zimmer-Apartment für 780 Euro im Monat gemietet. In der Anzeige standen eine ruhige Lage, eine moderne Küche und schnelles Internet. Nach dem Einzug am 1. April stellten Sie fest: Die Wohnung liegt direkt über einer lauten Bar, der Herd funktioniert nur teilweise und das Internet fällt mehrmals am Tag aus, obwohl Sie im Homeoffice arbeiten. Die Agentur vertröstet Sie seit zwei Wochen. Schreiben Sie eine Beschwerde an die Agentur.",
    leitpunkte: [
      "Warum haben Sie die Wohnung gemietet und was wurde versprochen?",
      "Was ist in der Wohnung anders als in der Anzeige?",
      "Welche Probleme entstehen dadurch für Ihre Arbeit?",
      "Was fordern Sie von der Agentur?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe die Wohnung für drei Monate gemietet, weil …", ar: "كريت الشقة لثلاثة أشهر حيت…" },
      { de: "In der Anzeige war von einer ruhigen Lage die Rede.", ar: "في الإعلان كان الكلام على موقع هادئ." },
      { de: "In Wirklichkeit liegt die Wohnung über einer Bar.", ar: "في الحقيقة الشقة فوق بار صاخب." },
      { de: "Das Internet fällt mehrmals am Tag aus.", ar: "الإنترنت كيقطع بزاف ديال المرات في النهار." },
      { de: "Seit zwei Wochen werde ich nur vertröstet.", ar: "من جوج أسابيع وأنا كنتسنى بلا حل." },
      { de: "Ich fordere eine Mietminderung oder eine andere Wohnung.", ar: "كنطالب بتخفيض الكراء ولا شقة أخرى." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

seit dem 1. April wohne ich in dem Ein-Zimmer-Apartment, das ich über Ihre Agentur für drei Monate gemietet habe. Die Miete beträgt 780 Euro im Monat. In Ihrer Anzeige standen eine ruhige Lage, eine moderne Küche und schnelles Internet. Da ich beruflich für ein Projekt in der Stadt bin und im Homeoffice arbeite, waren mir diese Punkte besonders wichtig.

In Wirklichkeit sieht die Wohnung ganz anders aus. Sie liegt direkt über einer Bar, in der bis spät in die Nacht laute Musik läuft. In der Küche funktionieren nur zwei von vier Herdplatten, und das Internet fällt mehrmals am Tag aus. Dadurch wurden schon zwei Videokonferenzen mit meinen Kollegen unterbrochen, was für meine Arbeit sehr peinlich war.

Ich habe mich sofort bei Ihnen gemeldet, werde aber seit zwei Wochen nur vertröstet. Niemand hat sich die Probleme vor Ort angesehen.

Ich fordere deshalb eine deutliche Mietminderung für die vergangenen Wochen und eine schnelle Reparatur von Herd und Internet. Alternativ bitte ich um eine andere, ruhige Wohnung zum gleichen Preis. Bitte antworten Sie mir bis Freitag schriftlich.

Mit freundlichen Grüßen
Omar Haddad`,
    modelNoteAr: "النموذج كيربط كل مشكل بنتيجتو على الخدمة (الضجيج، الإنترنت، الاجتماعات)، وهادا كيقوّي المطالبة. لاحظ كلمة „vertröstet“ كتعني كيأجلوك بالوعود بلا حل.",
  },
  {
    id: "b2-friend3-schreiben-autovermietung-beschwerde",
    level: "B2",
    titleAr: "شكوى: رسوم إضافية عند كراء سيارة",
    situationDe: "Sie haben bei der Autovermietung „MobilPlus“ für ein Wochenende einen Kleinwagen gemietet. Der vereinbarte Preis betrug 96 Euro inklusive Versicherung und 600 Freikilometer. Sie haben das Auto am Sonntagabend pünktlich und vollgetankt zurückgegeben; ein Mitarbeiter bestätigte mündlich, dass alles in Ordnung sei. Eine Woche später wurden 214 Euro von Ihrer Kreditkarte abgebucht: 70 Euro für angebliche Kratzer und 48 Euro für eine Tankfüllung. Fotos oder ein Protokoll haben Sie nie erhalten. Schreiben Sie eine Beschwerde an die Autovermietung.",
    leitpunkte: [
      "Was hatten Sie gebucht und zu welchem Preis?",
      "Wie verlief die Rückgabe des Autos?",
      "Welche Beträge wurden später abgebucht und warum ist das falsch?",
      "Was fordern Sie von der Firma?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Der vereinbarte Preis betrug 96 Euro.", ar: "الثمن المتفق عليه كان 96 أورو." },
      { de: "Ich habe das Auto pünktlich und vollgetankt zurückgegeben.", ar: "رجعت السيارة في الوقت وبخزان عامر." },
      { de: "Ihr Mitarbeiter bestätigte, dass alles in Ordnung sei.", ar: "الموظف ديالكم أكد بلي كلشي مزيان." },
      { de: "Trotzdem wurden 214 Euro abgebucht.", ar: "ومع ذلك تقطعو 214 أورو." },
      { de: "Ich habe weder Fotos noch ein Protokoll erhalten.", ar: "ما توصلت لا بصور لا بمحضر." },
      { de: "Ich fordere die sofortige Rückbuchung.", ar: "كنطالب بإرجاع المبلغ فورًا." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vom 9. bis 11. Mai habe ich bei Ihrer Firma einen Kleinwagen gemietet. Der vereinbarte Preis betrug 96 Euro inklusive Versicherung und 600 Freikilometer. Diese Bedingungen stehen auch in meiner Buchungsbestätigung, die ich Ihnen gern zusenden kann.

Am Sonntagabend habe ich das Auto pünktlich und vollgetankt an Ihrer Station zurückgegeben. Ihr Mitarbeiter hat das Fahrzeug kurz angesehen und mündlich bestätigt, dass alles in Ordnung sei. Ein Protokoll habe ich nicht bekommen, weil er meinte, das sei nicht nötig.

Umso überraschter war ich, als eine Woche später 214 Euro von meiner Kreditkarte abgebucht wurden. Auf Nachfrage hieß es, es gebe Kratzer am Auto und der Tank sei nicht voll gewesen. Dafür habe ich weder Fotos noch ein schriftliches Protokoll erhalten. Die Kratzer waren außerdem schon bei der Abholung vorhanden, was ich Ihrem Kollegen damals gezeigt hatte.

Ich fordere die sofortige Rückbuchung der 118 Euro, die über den vereinbarten Preis hinaus abgebucht wurden. Bitte senden Sie mir außerdem alle Belege zu, auf die Sie sich berufen. Ich erwarte Ihre Antwort innerhalb von zehn Tagen.

Mit freundlichen Grüßen
Jonas Weber`,
    modelNoteAr: "هاد النموذج كيستعمل الأدلة: تأكيد الحجز، كلام الموظف، غياب الصور والمحضر. في الشكاوى المالية، الأرقام الدقيقة والمطالبة بمبلغ محدد كيعطيو مصداقية كبيرة.",
  },
  {
    id: "b2-friend3-schreiben-freizeitverein-anfrage",
    level: "B2",
    titleAr: "استفسار: الانضمام إلى نادٍ ترفيهي",
    situationDe: "Sie sind vor Kurzem in eine neue Stadt gezogen und möchten neue Leute kennenlernen. Im Internet haben Sie den Freizeitverein „Gemeinsam aktiv“ gefunden, der Wanderungen, Kochabende und Sportkurse anbietet. Auf der Webseite steht ein Mitgliedsbeitrag von 15 Euro im Monat, aber nicht, ob man zuerst an einer Probestunde teilnehmen kann, wie man sich anmeldet und ob es Ermäßigungen für Studierende gibt. Sie sind Studentin und haben nur abends und am Wochenende Zeit. Schreiben Sie eine Anfrage an den Verein.",
    leitpunkte: [
      "Warum schreiben Sie und was suchen Sie?",
      "Fragen Sie nach einer Probestunde und der Anmeldung.",
      "Fragen Sie nach den Angeboten am Abend und am Wochenende.",
      "Fragen Sie nach dem Beitrag und einer Ermäßigung für Studierende.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich bin vor Kurzem in Ihre Stadt gezogen.", ar: "انتقلت مؤخرًا لمدينتكم." },
      { de: "Ich möchte gern neue Leute kennenlernen.", ar: "بغيت نتعرف على ناس جداد." },
      { de: "Kann man zuerst an einer Probestunde teilnehmen?", ar: "واش يمكن نشارك أولًا في حصة تجريبية؟" },
      { de: "Welche Angebote finden abends statt?", ar: "شنو الأنشطة اللي كتكون في المساء؟" },
      { de: "Gibt es eine Ermäßigung für Studierende?", ar: "واش كاين تخفيض للطلبة؟" },
      { de: "Über eine Antwort würde ich mich freuen.", ar: "غادي نفرح إلا جاوبتوني." },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich bin vor Kurzem für mein Studium in Ihre Stadt gezogen und kenne hier noch fast niemanden. Deshalb suche ich einen Verein, in dem ich neue Leute kennenlernen und gleichzeitig etwas für meine Gesundheit tun kann. Im Internet habe ich Ihren Freizeitverein „Gemeinsam aktiv“ gefunden. Besonders die Wanderungen und die Kochabende klingen für mich sehr interessant.

Bevor ich Mitglied werde, würde ich gern wissen, ob man zuerst an einer Probestunde oder an einer Veranstaltung teilnehmen kann, ohne sich gleich anzumelden. Wie läuft die Anmeldung danach genau ab, und ab wann könnte ich mitmachen?

Da ich tagsüber an der Universität bin, habe ich nur abends und am Wochenende Zeit. Welche Ihrer Angebote finden in dieser Zeit statt? Gibt es zum Beispiel eine Wandergruppe am Samstag oder einen Kochabend unter der Woche?

Auf Ihrer Webseite steht ein Mitgliedsbeitrag von 15 Euro im Monat. Gibt es eine Ermäßigung für Studierende, und muss man für einzelne Kurse zusätzlich bezahlen?

Über eine Antwort würde ich mich sehr freuen.

Mit freundlichen Grüßen
Salma Idrissi`,
    modelNoteAr: "في الـAnfrage كنبداو بالسبب الشخصي، من بعد أسئلة مرتبة: تجربة، أوقات، ثمن. كل سؤال واضح ومباشر، وهادا هو المطلوب في telc بدل الأسئلة العامة.",
  },
  {
    id: "b2-friend3-schreiben-engagement-jugendliche-anfrage",
    level: "B2",
    titleAr: "استفسار: التطوع مع الشباب",
    situationDe: "Sie haben in der Zeitung gelesen, dass das Jugendzentrum „Offene Tür“ ehrenamtliche Helferinnen und Helfer sucht. Angeboten werden Hausaufgabenhilfe, ein Fußballtraining für Jugendliche zwischen 13 und 17 Jahren und ein Kochprojekt am Freitag. Sie arbeiten als Erzieher, haben aber nur zweimal pro Woche nachmittags Zeit. Sie möchten wissen, welche Aufgaben zu Ihnen passen, ob es eine Einarbeitung gibt und ob man ein polizeiliches Führungszeugnis braucht. Schreiben Sie eine Anfrage an das Jugendzentrum.",
    leitpunkte: [
      "Warum schreiben Sie und welche Erfahrung bringen Sie mit?",
      "Fragen Sie nach den konkreten Aufgaben und den Zeiten.",
      "Fragen Sie nach Einarbeitung und Ansprechpartnern.",
      "Fragen Sie nach den Voraussetzungen, zum Beispiel einem Führungszeugnis.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "In der Zeitung habe ich gelesen, dass Sie … suchen.", ar: "قريت في الجريدة بلي كتقلبو على…" },
      { de: "Ich arbeite als Erzieher und habe Erfahrung mit Jugendlichen.", ar: "كنخدم كمربي وعندي تجربة مع الشباب." },
      { de: "Ich hätte zweimal pro Woche nachmittags Zeit.", ar: "عندي الوقت جوج مرات في الأسبوع في العشية." },
      { de: "Gibt es eine Einarbeitung für neue Helfer?", ar: "واش كاين تأطير للمتطوعين الجداد؟" },
      { de: "Brauche ich ein polizeiliches Führungszeugnis?", ar: "واش خاصني شهادة حسن السيرة؟" },
      { de: "Gern komme ich zu einem persönlichen Gespräch vorbei.", ar: "بكل سرور نجي لمقابلة شخصية." },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

in der Zeitung habe ich gelesen, dass Ihr Jugendzentrum „Offene Tür“ ehrenamtliche Helferinnen und Helfer sucht. Ich arbeite seit fünf Jahren als Erzieher und habe viel Erfahrung mit Jugendlichen. In meiner Freizeit möchte ich mich gern zusätzlich engagieren, weil ich weiß, wie wichtig verlässliche Ansprechpartner für junge Menschen sind.

Besonders interessieren mich die Hausaufgabenhilfe und das Fußballtraining für die 13- bis 17-Jährigen. Ich hätte zweimal pro Woche nachmittags Zeit, zum Beispiel dienstags und donnerstags ab 15 Uhr. Würden diese Zeiten zu Ihren Angeboten passen, und welche Aufgaben könnte ich konkret übernehmen?

Außerdem würde ich gern wissen, ob es für neue Helfer eine Einarbeitung gibt und wer meine Ansprechperson im Team wäre. Am Anfang wäre es für mich hilfreich, die Jugendlichen und die Abläufe erst einmal kennenzulernen.

Brauche ich für die Tätigkeit ein polizeiliches Führungszeugnis oder andere Unterlagen? Falls ja, würde ich es gleich beantragen, damit wir keine Zeit verlieren. Gern komme ich auch zu einem persönlichen Gespräch bei Ihnen vorbei, um alles Weitere in Ruhe zu besprechen und das Jugendzentrum kennenzulernen.

Mit freundlichen Grüßen
Karim Bennis`,
    modelNoteAr: "النموذج كيقدّم الخبرة أولًا باش يقنع، من بعد كيسول على المهام والأوقات والتأطير والوثائق. عرض المقابلة الشخصية في الأخير كيعطي انطباع جدي.",
  },
  {
    id: "b2-friend3-schreiben-kursbeschreibung-anfrage",
    level: "B2",
    titleAr: "استفسار: تفاصيل دورة في وصف غامض",
    situationDe: "Sie möchten sich beruflich weiterbilden und haben auf der Webseite der Akademie „Zukunft lernen“ einen Kurs „Digitale Büroorganisation“ gefunden. Die Kursbeschreibung ist aber sehr allgemein: Es stehen keine genauen Termine, keine Angaben zu den Inhalten der einzelnen Module und nichts darüber, ob der Kurs online oder in Präsenz stattfindet. Der Preis beträgt 490 Euro, aber es ist unklar, ob ein Zertifikat und die Unterlagen darin enthalten sind. Ihr Arbeitgeber würde die Kosten nur mit einer genauen Beschreibung übernehmen. Schreiben Sie eine Anfrage an die Akademie.",
    leitpunkte: [
      "Warum interessieren Sie sich für den Kurs?",
      "Fragen Sie nach Terminen, Dauer und Ort oder Online-Format.",
      "Fragen Sie nach den genauen Inhalten der Module.",
      "Fragen Sie, was im Preis enthalten ist, und bitten Sie um eine schriftliche Beschreibung für Ihren Arbeitgeber.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich interessiere mich für Ihren Kurs, weil …", ar: "مهتم بالدورة ديالكم حيت…" },
      { de: "In der Kursbeschreibung fehlen leider genaue Angaben.", ar: "للأسف وصف الدورة ناقصاه معلومات دقيقة." },
      { de: "Findet der Kurs online oder in Präsenz statt?", ar: "واش الدورة عن بعد ولا حضوريًا؟" },
      { de: "Welche Inhalte behandeln die einzelnen Module?", ar: "شنو المحتوى ديال كل وحدة؟" },
      { de: "Ist ein Zertifikat im Preis enthalten?", ar: "واش الشهادة داخلة في الثمن؟" },
      { de: "Mein Arbeitgeber braucht eine genaue Beschreibung.", ar: "المشغّل ديالي محتاج وصف دقيق." },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich interessiere mich für Ihren Kurs „Digitale Büroorganisation“, weil ich in meiner Arbeit immer mehr digitale Aufgaben übernehme und mich in diesem Bereich gezielt weiterbilden möchte. Auf Ihrer Webseite habe ich die Kursbeschreibung gelesen, aber leider fehlen dort mehrere wichtige Angaben.

Zuerst würde ich gern wissen, wann der nächste Kurs beginnt und wie lange er dauert. Findet der Unterricht online oder in Präsenz in Ihren Räumen statt, und an welchen Wochentagen und zu welchen Zeiten sind die Termine geplant? Da ich berufstätig bin, wäre ein Abend- oder Wochenendkurs für mich ideal.

Außerdem ist mir nicht klar, welche Inhalte die einzelnen Module genau behandeln. Geht es zum Beispiel auch um Tabellenkalkulation und die Organisation von E-Mails, oder liegt der Schwerpunkt nur auf der Ablage von Dokumenten?

Der Preis beträgt 490 Euro. Ist darin ein Zertifikat enthalten, und bekommen die Teilnehmer die Unterlagen auch digital? Mein Arbeitgeber würde die Kosten übernehmen, braucht dafür aber eine genaue schriftliche Beschreibung des Kurses. Könnten Sie mir diese bitte per E-Mail zusenden?

Mit freundlichen Grüßen
Nadia Cherif`,
    modelNoteAr: "هاد الـAnfrage مبنية على نقص في الوصف: كل فقرة كتسول على معلومة ناقصة (المواعيد، المحتوى، الثمن). ذكر المشغّل كيبرر علاش خاصك الوصف المكتوب.",
  },
  {
    id: "b2-friend3-schreiben-renovierungskurs-beschwerde",
    level: "B2",
    titleAr: "شكوى: دورة ترميم بلا تطبيق عملي",
    situationDe: "Sie haben sich bei der Volkshochschule für einen Renovierungskurs am Wochenende angemeldet (zwei Samstage, 140 Euro). In der Beschreibung stand, dass die Teilnehmer praktisch üben: Wände streichen, Tapeten kleben und kleine Reparaturen selbst ausführen, Material inklusive. In Wirklichkeit saßen 30 Personen in einem kleinen Raum und hörten nur Vorträge. Praktisch geübt wurde gar nicht, und am zweiten Samstag fiel der Kurs wegen Krankheit des Dozenten ersatzlos aus. Eine Information darüber bekamen Sie erst vor Ort. Schreiben Sie eine Beschwerde an die Volkshochschule.",
    leitpunkte: [
      "Warum haben Sie den Kurs gebucht und was wurde versprochen?",
      "Wie lief der erste Kurstag wirklich ab?",
      "Was passierte am zweiten Samstag?",
      "Was fordern Sie von der Volkshochschule?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe den Kurs gebucht, weil ich praktisch üben wollte.", ar: "حجزت الدورة حيت بغيت نتدرب عمليًا." },
      { de: "Versprochen wurde, dass die Teilnehmer selbst …", ar: "كان موعود بلي المشاركين غادي يديرو بنفسهم…" },
      { de: "Stattdessen hörten wir nur Vorträge.", ar: "بدل ذلك سمعنا غير محاضرات." },
      { de: "Der zweite Termin fiel ersatzlos aus.", ar: "الحصة الثانية تلغات بلا تعويض." },
      { de: "Davon erfuhr ich erst vor Ort.", ar: "عرفت بهذا غير ملي وصلت لتماك." },
      { de: "Ich fordere einen Ersatztermin oder die Rückzahlung.", ar: "كنطالب بحصة تعويضية ولا استرجاع الثمن." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich habe mich für Ihren Renovierungskurs an zwei Samstagen angemeldet und 140 Euro bezahlt. Ich renoviere gerade meine Wohnung und wollte vor allem praktisch üben. In Ihrer Beschreibung stand ausdrücklich, dass die Teilnehmer Wände streichen, Tapeten kleben und kleine Reparaturen selbst ausführen, Material inklusive. Genau das hat mich überzeugt.

Der erste Kurstag lief jedoch ganz anders. Dreißig Personen saßen in einem kleinen Raum und hörten stundenlang nur Vorträge. Praktisch geübt wurde gar nicht, und Fragen konnten wegen der vielen Teilnehmer kaum beantwortet werden. Das Material, das angeblich inklusive war, haben wir nicht einmal gesehen.

Am zweiten Samstag fuhr ich wieder zur Volkshochschule und erfuhr erst vor Ort, dass der Kurs wegen Krankheit des Dozenten ersatzlos ausfällt. Niemand hatte uns vorher eine E-Mail geschickt, obwohl meine Adresse bei der Anmeldung angegeben war.

Ich fordere deshalb einen Ersatztermin mit echtem praktischem Teil und einer kleineren Gruppe oder die vollständige Rückzahlung der Kursgebühr von 140 Euro. Bitte teilen Sie mir bis Ende nächster Woche schriftlich mit, welche Lösung Sie mir anbieten.

Mit freundlichen Grüßen
Peter Lang`,
    modelNoteAr: "الشكوى كتمشي زمنيًا: الوعد، النهار الأول، النهار الثاني، المطالبة. التفصيل ديال «الإيميل كان عندهم» كيقوّي الحجة بلا ما تحتاج تعصب في الأسلوب.",
  },
  {
    id: "b2-friend3-schreiben-naturmuseum-anfrage",
    level: "B2",
    titleAr: "استفسار: زيارة متحف طبيعة مع فصل دراسي",
    situationDe: "Sie sind Lehrerin an einer Grundschule und möchten mit Ihrer vierten Klasse (24 Kinder) das Naturmuseum besuchen. Auf der Webseite steht, dass es Führungen für Schulklassen und einen Workshop zum Thema „Waldtiere“ gibt. Unklar ist, ob der Workshop für die vierte Klasse geeignet ist, wie lange Führung und Workshop dauern und was der Eintritt für eine Schulklasse kostet. Sie planen den Besuch an einem Dienstagvormittag im Juni und brauchen außerdem einen Raum, in dem die Kinder ihr Frühstück essen können. Schreiben Sie eine Anfrage an das Museum.",
    leitpunkte: [
      "Warum schreiben Sie und mit wem möchten Sie kommen?",
      "Fragen Sie nach Führung, Workshop und Eignung für die vierte Klasse.",
      "Fragen Sie nach Dauer, Terminen und Preisen für Schulklassen.",
      "Fragen Sie nach einem Frühstücksraum und der Anmeldung.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich bin Lehrerin an einer Grundschule.", ar: "أنا معلمة في مدرسة ابتدائية." },
      { de: "Ich möchte mit meiner vierten Klasse Ihr Museum besuchen.", ar: "بغيت نزور المتحف ديالكم مع قسمي الرابع." },
      { de: "Ist der Workshop für Kinder dieser Altersgruppe geeignet?", ar: "واش الورشة مناسبة لأطفال هاد السن؟" },
      { de: "Wie lange dauern Führung und Workshop?", ar: "شحال كتاخد الجولة والورشة من الوقت؟" },
      { de: "Was kostet der Eintritt für eine Schulklasse?", ar: "شحال ثمن الدخول لفصل دراسي؟" },
      { de: "Gibt es einen Raum für das Frühstück der Kinder?", ar: "واش كاينة قاعة لفطور الأطفال؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich bin Lehrerin an einer Grundschule und möchte mit meiner vierten Klasse Ihr Naturmuseum besuchen. Wir behandeln im Unterricht gerade das Thema Wald und seine Tiere, deshalb würde ein Besuch bei Ihnen sehr gut zu unserem Projekt passen. Die Klasse besteht aus 24 Kindern im Alter von neun bis zehn Jahren.

Auf Ihrer Webseite habe ich gelesen, dass Sie Führungen für Schulklassen und einen Workshop zum Thema „Waldtiere“ anbieten. Ist dieser Workshop für Kinder der vierten Klasse geeignet, und was genau machen die Kinder dabei? Dürfen sie zum Beispiel selbst etwas basteln oder Tiere aus der Nähe betrachten?

Wir planen den Besuch an einem Dienstagvormittag im Juni. Welche Termine wären noch frei, und wie lange dauern Führung und Workshop zusammen? Was kostet der Eintritt für eine Schulklasse, und müssen Begleitpersonen auch bezahlen?

Außerdem bräuchten wir einen Raum, in dem die Kinder ihr mitgebrachtes Frühstück essen können. Ist das bei Ihnen möglich? Bitte teilen Sie mir auch mit, wie die Anmeldung abläuft und bis wann ich mich melden muss.

Mit freundlichen Grüßen
Claudia Sommer`,
    modelNoteAr: "الأسئلة هنا عملية بزاف: السن، المدة، الثمن، قاعة الفطور، التسجيل. في الامتحان، الأسئلة الملموسة المرتبطة بالموقف كتاخد نقاط أكثر من الأسئلة العامة.",
  },
  {
    id: "b2-friend3-schreiben-appartementhaus-beschwerde",
    level: "B2",
    titleAr: "شكوى: إقامة في بيت شقق بلا تدفئة",
    situationDe: "Sie haben für eine Dienstreise fünf Nächte im Appartementhaus „Stadtblick“ gebucht (65 Euro pro Nacht). Versprochen wurden ein ruhiges Zimmer mit Küche, WLAN und ein Parkplatz im Hof. Als Sie am 12. November ankamen, war die Heizung im Zimmer defekt, das WLAN funktionierte nicht und der Parkplatz war an andere Gäste vermietet, sodass Sie jeden Abend einen kostenpflichtigen Parkplatz in der Nähe suchen mussten. Die Rezeption war nur bis 18 Uhr besetzt und versprach jeden Tag eine Reparatur, die nie kam. Schreiben Sie eine Beschwerde an das Appartementhaus.",
    leitpunkte: [
      "Was hatten Sie gebucht und was wurde versprochen?",
      "Welche Mängel gab es im Zimmer und beim Parkplatz?",
      "Wie hat die Rezeption auf Ihre Beschwerden reagiert?",
      "Was fordern Sie als Ausgleich?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich hatte für fünf Nächte ein Zimmer gebucht.", ar: "كنت حجزت غرفة لخمس ليالي." },
      { de: "Versprochen wurden WLAN und ein Parkplatz im Hof.", ar: "كان موعود بالواي فاي وموقف في الساحة." },
      { de: "Die Heizung war während des ganzen Aufenthalts defekt.", ar: "التدفئة كانت خاسرة طوال الإقامة." },
      { de: "Jeden Tag wurde mir eine Reparatur versprochen.", ar: "كل نهار كانوا كيوعدوني بالإصلاح." },
      { de: "Leider ist nichts passiert.", ar: "للأسف ما وقع والو." },
      { de: "Ich fordere eine Erstattung von … Euro.", ar: "كنطالب بتعويض ديال… أورو." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vom 12. bis 17. November habe ich wegen einer Dienstreise fünf Nächte in Ihrem Appartementhaus gewohnt und 65 Euro pro Nacht bezahlt. Bei der Buchung wurden mir ein ruhiges Zimmer mit Küche, funktionierendes WLAN und ein Parkplatz im Hof versprochen. Für meine Arbeit am Abend war besonders das Internet wichtig.

Leider stimmte fast nichts davon. Die Heizung im Zimmer war defekt, sodass es nachts empfindlich kalt war, und das WLAN funktionierte während des ganzen Aufenthalts nicht. Der versprochene Parkplatz war an andere Gäste vermietet, deshalb musste ich jeden Abend einen kostenpflichtigen Parkplatz in der Nähe suchen und habe dafür insgesamt 45 Euro bezahlt.

Ich habe mich gleich am ersten Abend an der Rezeption beschwert. Man versprach mir jeden Tag eine Reparatur, aber passiert ist nichts. Nach 18 Uhr war die Rezeption nicht einmal mehr besetzt, sodass ich niemanden erreichen konnte.

Ich fordere deshalb eine Erstattung von 100 Euro für die Mängel sowie die Rückzahlung meiner Parkkosten von 45 Euro. Bitte überweisen Sie den Betrag innerhalb von zwei Wochen und antworten Sie mir schriftlich.

Mit freundlichen Grüßen
Thomas Berger`,
    modelNoteAr: "النموذج كيحسب الضرر بالأرقام (45 أورو موقف + 100 تعويض) وكيبين بلي الشكوى تكررت بلا نتيجة. هادا كيخلي المطالبة معقولة ومقنعة.",
  },
  {
    id: "b2-friend3-schreiben-backstage-musical-anfrage",
    level: "B2",
    titleAr: "استفسار: جولة خلف كواليس مسرحية غنائية",
    situationDe: "Ihre Tochter wird 16 Jahre alt und ist ein großer Musical-Fan. Sie haben gehört, dass das Theater „Lichtburg“ Führungen hinter die Kulissen seiner Musical-Produktion anbietet, bei denen man Kostüme, Maske und Bühne sehen kann. Auf der Webseite stehen aber keine Termine und keine Preise. Sie möchten wissen, ob man die Führung mit einer Vorstellung am selben Abend kombinieren kann, ob es eine Mindest- oder Höchstzahl an Teilnehmern gibt und ob man als Geschenk einen Gutschein kaufen kann. Schreiben Sie eine Anfrage an das Theater.",
    leitpunkte: [
      "Warum schreiben Sie und für wen ist das Geschenk gedacht?",
      "Fragen Sie nach Terminen, Dauer und Preis der Backstage-Führung.",
      "Fragen Sie, ob Führung und Vorstellung kombinierbar sind.",
      "Fragen Sie nach Teilnehmerzahl und einem Gutschein.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Meine Tochter wird bald 16 Jahre alt.", ar: "بنتي غادي تكمل قريبًا 16 عام." },
      { de: "Sie ist ein großer Musical-Fan.", ar: "هي معجبة كبيرة بالمسرحيات الغنائية." },
      { de: "Ich habe gehört, dass Sie Führungen hinter die Kulissen anbieten.", ar: "سمعت بلي كتقدمو جولات خلف الكواليس." },
      { de: "Kann man die Führung mit einer Vorstellung kombinieren?", ar: "واش يمكن نجمع الجولة مع عرض في نفس الليلة؟" },
      { de: "Gibt es eine Höchstzahl an Teilnehmern?", ar: "واش كاين عدد أقصى للمشاركين؟" },
      { de: "Kann ich einen Gutschein als Geschenk kaufen?", ar: "واش نقدر نشري قسيمة كهدية؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

meine Tochter wird im nächsten Monat 16 Jahre alt und ist ein großer Musical-Fan. Zum Geburtstag möchte ich ihr etwas Besonderes schenken. Von einer Bekannten habe ich gehört, dass Ihr Theater „Lichtburg“ Führungen hinter die Kulissen der aktuellen Musical-Produktion anbietet, bei denen man Kostüme, die Maske und die Bühne aus der Nähe sehen kann. Das wäre für meine Tochter ein unvergessliches Erlebnis.

Leider habe ich auf Ihrer Webseite keine Termine und keine Preise für diese Führungen gefunden. Könnten Sie mir bitte mitteilen, an welchen Tagen die Backstage-Führung stattfindet, wie lange sie dauert und was sie pro Person kostet?

Außerdem würde ich gern wissen, ob man die Führung mit einer Vorstellung am selben Abend kombinieren kann. Gibt es dafür ein Kombiticket, und wie viel würde es für zwei Personen kosten? Gibt es außerdem eine Mindest- oder Höchstzahl an Teilnehmern, und ist die Führung für Jugendliche ab 16 Jahren geeignet?

Da es ein Geschenk sein soll, frage ich mich auch, ob ich einen Gutschein kaufen kann, den meine Tochter dann selbst einlöst.

Über Ihre Antwort freue ich mich sehr.

Mit freundlichen Grüßen
Miriam Wolf`,
    modelNoteAr: "السبب الشخصي (عيد ميلاد البنت) كيعطي للرسالة روح، والأسئلة كتغطي المواعيد والثمن والتذكرة المشتركة والقسيمة. لاحظ „unvergessliches Erlebnis“ تعبير جميل لمستوى B2.",
  },
  {
    id: "b2-friend3-schreiben-obstkiste-beschwerde",
    level: "B2",
    titleAr: "شكوى: صندوق فواكه يصل تالفًا ومتأخرًا",
    situationDe: "Sie haben bei der Firma „Meine Kiste“ ein Abo für eine wöchentliche Obstkiste abgeschlossen (22 Euro pro Woche). Versprochen wurden frisches, regionales Obst und eine Lieferung jeden Freitag bis 12 Uhr. In den letzten drei Wochen kam die Kiste aber erst am Samstagabend, viele Äpfel waren angestoßen, die Erdbeeren schon schimmelig und statt der angekündigten Kirschen lagen zweimal nur Bananen in der Kiste. Auf Ihre Beschwerde per E-Mail antwortete die Firma nur mit einem allgemeinen Satz und lieferte weiter wie bisher. Schreiben Sie eine Beschwerde an die Firma.",
    leitpunkte: [
      "Warum haben Sie das Abo abgeschlossen und was wurde versprochen?",
      "Was war in den letzten drei Wochen falsch?",
      "Wie hat die Firma auf Ihre erste Beschwerde reagiert?",
      "Was fordern Sie jetzt, zum Beispiel Ersatz, Erstattung oder Kündigung?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe ein Abo für eine wöchentliche Obstkiste abgeschlossen.", ar: "اشتركت في صندوق فواكه أسبوعي." },
      { de: "Versprochen wurden frisches Obst und eine Lieferung bis 12 Uhr.", ar: "كان موعود بفواكه طازجة وتوصيل قبل 12." },
      { de: "Die Erdbeeren waren schon schimmelig.", ar: "الفراولة كانت معفنة أصلًا." },
      { de: "Statt der angekündigten Kirschen lagen nur Bananen in der Kiste.", ar: "بدل الكرز المعلن كان غير الموز في الصندوق." },
      { de: "Auf meine Beschwerde erhielt ich nur eine allgemeine Antwort.", ar: "على الشكوى ديالي توصلت غير بجواب عام." },
      { de: "Sonst sehe ich mich gezwungen, das Abo zu kündigen.", ar: "وإلا غادي نضطر نلغي الاشتراك." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor zwei Monaten habe ich bei Ihrer Firma ein Abo für eine wöchentliche Obstkiste für 22 Euro abgeschlossen. Ich habe mich dafür entschieden, weil Sie frisches, regionales Obst und eine Lieferung jeden Freitag bis 12 Uhr versprechen. So wollte ich am Wochenende immer frisches Obst für meine Familie haben.

In den letzten drei Wochen hat das leider überhaupt nicht funktioniert. Die Kiste kam jedes Mal erst am Samstagabend, viele Äpfel waren angestoßen und die Erdbeeren schon schimmelig, sodass ich sie wegwerfen musste. Außerdem lagen statt der angekündigten Kirschen zweimal nur Bananen in der Kiste, obwohl meine Kinder Bananen gar nicht mögen.

Auf meine Beschwerde per E-Mail erhielt ich nur einen allgemeinen Satz, dass Ihnen Qualität wichtig sei. Geändert hat sich danach nichts, die nächste Lieferung war wieder zu spät und teilweise verdorben.

Ich fordere deshalb eine Erstattung für die drei mangelhaften Kisten und eine verlässliche Lieferung am Freitagvormittag. Sollte das nicht möglich sein, sehe ich mich gezwungen, das Abo sofort zu kündigen. Bitte antworten Sie mir bis Ende dieser Woche.

Mit freundlichen Grüßen
Fatima Zahra Alaoui`,
    modelNoteAr: "الشكوى كتجمع ثلاثة مشاكل (التأخير، الجودة، الاستبدال) وكتبين بلي المحاولة الأولى فشلت، ومن بعد كتهدد بالإلغاء بشكل مهذب: „sehe ich mich gezwungen“ صيغة رسمية قوية.",
  },
  {
    id: "b2-friend3-schreiben-kostenlose-apps-beschwerde",
    level: "B2",
    titleAr: "شكوى: تطبيق «مجاني» يخصم مالًا",
    situationDe: "Sie haben eine Sprachlern-App heruntergeladen, die im App-Store als „kostenlos“ und „ohne Abo“ beworben wurde. Nach drei Tagen verlangte die App plötzlich eine Zahlung, um die Übungen fortzusetzen, und von Ihrem Konto wurden 59,99 Euro für ein Jahresabo abgebucht, das Sie nie bewusst abgeschlossen haben. Die Kündigung in der App ist versteckt und funktioniert nicht; der Support antwortet seit einer Woche nicht. Schreiben Sie eine Beschwerde an den Anbieter der App.",
    leitpunkte: [
      "Warum haben Sie die App heruntergeladen und was wurde versprochen?",
      "Was passierte nach drei Tagen und welcher Betrag wurde abgebucht?",
      "Welche Probleme hatten Sie mit Kündigung und Support?",
      "Was fordern Sie vom Anbieter?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Die App wurde als kostenlos und ohne Abo beworben.", ar: "التطبيق كان معلن كمجانًا وبلا اشتراك." },
      { de: "Nach drei Tagen verlangte die App plötzlich eine Zahlung.", ar: "بعد ثلاثة أيام التطبيق طلب فجأة الدفع." },
      { de: "Von meinem Konto wurden 59,99 Euro abgebucht.", ar: "تقطعو من حسابي 59,99 أورو." },
      { de: "Ein solches Abo habe ich nie bewusst abgeschlossen.", ar: "هاد الاشتراك عمري ما وافقت عليه بوعي." },
      { de: "Die Kündigung ist in der App versteckt.", ar: "الإلغاء مخبي داخل التطبيق." },
      { de: "Ich fordere die sofortige Rückerstattung und die Löschung meiner Daten.", ar: "كنطالب بالاسترجاع الفوري وحذف بياناتي." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor zwei Wochen habe ich Ihre Sprachlern-App heruntergeladen, weil sie im App-Store als „kostenlos“ und ausdrücklich „ohne Abo“ beworben wurde. Ich wollte die Übungen erst einmal in Ruhe ausprobieren, bevor ich mich für ein kostenpflichtiges Angebot entscheide.

Nach nur drei Tagen verlangte die App plötzlich eine Zahlung, um die Übungen fortzusetzen. Kurz darauf wurden 59,99 Euro für ein Jahresabo von meinem Konto abgebucht. Ein solches Abo habe ich nie bewusst abgeschlossen; mir wurde an keiner Stelle klar gezeigt, dass nach der Testphase automatisch Kosten entstehen. Das empfinde ich als irreführend und unfair gegenüber den Nutzern.

Als ich das Abo kündigen wollte, war die entsprechende Funktion in der App kaum zu finden, und der Vorgang brach mehrmals ab. An Ihren Support habe ich zweimal geschrieben, aber seit einer Woche keine Antwort erhalten.

Ich fordere deshalb die sofortige Rückerstattung der 59,99 Euro, die Bestätigung der Kündigung und die Löschung meiner gespeicherten Daten. Bitte antworten Sie mir innerhalb von sieben Tagen, sonst werde ich mich an eine Verbraucherschutzstelle wenden.

Mit freundlichen Grüßen
David Klein`,
    modelNoteAr: "هاد الشكوى كتستعمل كلمات قوية ولكن مهذبة: „irreführend“ و„unfair“، والتهديد الأخير بحماية المستهلك كيكون في النهاية فقط. الترتيب: الوعد، الخصم، صعوبة الإلغاء، المطالبة.",
  },
  {
    id: "b2-friend3-schreiben-kultur-kulinarik-anfrage",
    level: "B2",
    titleAr: "استفسار: مهرجان ثقافة ومأكولات لمجموعة",
    situationDe: "Sie organisieren für Ihren Sprachkurs einen Ausflug mit 15 Erwachsenen und haben vom Festival „Kultur und Kulinarik“ in Ihrer Stadt gelesen. Dort gibt es Konzerte, Kochvorführungen und Stände mit Gerichten aus verschiedenen Ländern. Auf dem Plakat stehen Datum und Ort, aber keine Preise und kein Programm. Sie möchten wissen, ob es Gruppenkarten gibt, ob man an einem Kochworkshop teilnehmen kann und ob es auch vegetarische und halal Gerichte gibt, weil in Ihrer Gruppe unterschiedliche Ernährungsweisen vertreten sind. Schreiben Sie eine Anfrage an die Festivalorganisation.",
    leitpunkte: [
      "Warum schreiben Sie und mit welcher Gruppe möchten Sie kommen?",
      "Fragen Sie nach Programm, Zeiten und den Angeboten des Festivals.",
      "Fragen Sie nach Gruppenkarten und Preisen.",
      "Fragen Sie nach Kochworkshop und nach vegetarischen sowie halal Gerichten.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich organisiere einen Ausflug für meinen Sprachkurs.", ar: "كننظم رحلة لقسم اللغة ديالي." },
      { de: "Wir wären eine Gruppe von 15 Erwachsenen.", ar: "غادي نكونو مجموعة ديال 15 بالغ." },
      { de: "Könnten Sie mir das Programm zusenden?", ar: "واش تقدرو تصيفطو ليا البرنامج؟" },
      { de: "Gibt es Gruppenkarten zu einem ermäßigten Preis?", ar: "واش كاينين تذاكر جماعية بثمن مخفض؟" },
      { de: "Kann man an einem Kochworkshop teilnehmen?", ar: "واش يمكن نشاركو في ورشة طبخ؟" },
      { de: "Gibt es auch vegetarische und halal Gerichte?", ar: "واش كاينين أطباق نباتية وحلال؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich organisiere für meinen Sprachkurs einen Ausflug und bin dabei auf Ihr Festival „Kultur und Kulinarik“ gestoßen. Wir wären eine Gruppe von 15 Erwachsenen aus verschiedenen Ländern, und gerade die Verbindung von Musik und Essen aus aller Welt passt wunderbar zu unserem Kurs. Auf dem Plakat stehen Datum und Ort, aber leider keine weiteren Informationen.

Könnten Sie mir bitte das Programm zusenden? Uns interessiert besonders, wann die Konzerte beginnen und ob es Führungen oder Vorführungen gibt, bei denen man etwas über die Küchen der verschiedenen Länder lernen kann. Wie lange ist das Festival an diesem Tag geöffnet?

Außerdem würde ich gern wissen, was der Eintritt kostet und ob es für Gruppen ab 15 Personen ermäßigte Karten gibt. Müssen wir die Karten im Voraus reservieren, oder können wir sie an der Tageskasse kaufen?

Schließlich noch eine Frage zum Essen: Kann unsere Gruppe an einem Kochworkshop teilnehmen, und gibt es an den Ständen auch vegetarische und halal Gerichte? In unserer Gruppe gibt es unterschiedliche Ernährungsweisen, und alle sollen etwas Passendes finden.

Über Ihre Antwort würde ich mich sehr freuen.

Mit freundlichen Grüßen
Amina Rahal`,
    modelNoteAr: "الاستفسار كيربط المهرجان بالمجموعة (قسم لغة متعدد الثقافات) وكيخلي سؤال الأكل الحلال والنباتي طبيعي ومبرر. هاد التبرير كيقوّي أي سؤال في الـAnfrage.",
  },
  {
    id: "b2-friend3-schreiben-reisebuero-beschwerde",
    level: "B2",
    titleAr: "شكوى: رحلة منظمة غيّرت برنامجها",
    situationDe: "Sie haben im Reisebüro „Sonnenreisen“ eine fünftägige Busreise nach Prag für 549 Euro gebucht. Im Programm standen ein Hotel im Stadtzentrum, eine Stadtführung auf Deutsch und ein Ausflug zur Burg Karlstein. Vor Ort lag das Hotel 12 Kilometer außerhalb, die Stadtführung fand nur auf Englisch statt und der Ausflug zur Burg wurde ohne Ersatz gestrichen. Der Reiseleiter sagte nur, das sei „aus organisatorischen Gründen“ nicht anders möglich gewesen. Schreiben Sie eine Beschwerde an das Reisebüro.",
    leitpunkte: [
      "Was hatten Sie gebucht und was stand im Programm?",
      "Was war vor Ort anders als versprochen?",
      "Wie reagierte der Reiseleiter auf Ihre Kritik?",
      "Was fordern Sie vom Reisebüro?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich hatte eine fünftägige Busreise nach Prag gebucht.", ar: "كنت حجزت رحلة بالحافلة لبراغ لخمسة أيام." },
      { de: "Im Programm stand ein Hotel im Stadtzentrum.", ar: "في البرنامج كان أوتيل في وسط المدينة." },
      { de: "In Wirklichkeit lag das Hotel zwölf Kilometer außerhalb.", ar: "في الحقيقة الأوتيل كان على بعد 12 كيلومتر." },
      { de: "Der Ausflug wurde ohne Ersatz gestrichen.", ar: "الرحلة تلغات بلا تعويض." },
      { de: "Der Reiseleiter zeigte kein Verständnis für unsere Kritik.", ar: "المرشد ما بين حتى تفهم للنقد ديالنا." },
      { de: "Ich fordere eine angemessene Preisminderung.", ar: "كنطالب بتخفيض مناسب في الثمن." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

im April habe ich in Ihrem Reisebüro eine fünftägige Busreise nach Prag für 549 Euro gebucht. Im Programm standen ein Hotel im Stadtzentrum, eine Stadtführung auf Deutsch und ein Ausflug zur Burg Karlstein. Diese Punkte waren für mich der Hauptgrund, mich für Ihre Reise zu entscheiden, weil ich kein Englisch spreche und abends gern zu Fuß in der Altstadt unterwegs sein wollte.

Vor Ort sah alles anders aus. Das Hotel lag zwölf Kilometer außerhalb der Stadt, sodass wir jeden Abend auf den Bus angewiesen waren. Die Stadtführung fand nur auf Englisch statt, und ich habe fast nichts verstanden. Der Ausflug zur Burg Karlstein wurde am dritten Tag ohne Ersatz und ohne Erklärung gestrichen.

Als wir uns beim Reiseleiter beschwerten, sagte er nur, das sei aus organisatorischen Gründen nicht anders möglich gewesen. Verständnis für unsere Enttäuschung zeigte er nicht, und eine Entschädigung wurde uns nicht angeboten.

Ich fordere deshalb eine angemessene Preisminderung von mindestens 150 Euro, weil mehrere versprochene Leistungen nicht erbracht wurden. Bitte antworten Sie mir schriftlich innerhalb von zwei Wochen.

Mit freundlichen Grüßen
Helga Brandt`,
    modelNoteAr: "النموذج كيبين علاش كل تغيير مهم شخصيًا (ما كتهضرش الإنجليزية، بغات تتمشى في المدينة القديمة). الربط بين الوعد والأثر الشخصي هو اللي كيفرق بين شكوى عادية وشكوى B2.",
  },
  {
    id: "b2-friend3-schreiben-matratze-beschwerde",
    level: "B2",
    titleAr: "شكوى: مرتبة تسبب آلام الظهر",
    situationDe: "Sie haben im Möbelhaus „SchlafGut“ eine Matratze für 699 Euro gekauft. Der Verkäufer versprach eine orthopädische Stützung des Rückens und ein Probeliegen von 100 Nächten mit kostenloser Rückgabe. Nach vier Wochen haben Sie jeden Morgen Rückenschmerzen, und die Matratze hat in der Mitte bereits eine deutliche Kuhle. Als Sie die Rückgabe nutzen wollten, sagte das Möbelhaus, die 100 Nächte gälten nur für Online-Käufe, und bot Ihnen nur einen Gutschein über 100 Euro an. Schreiben Sie eine Beschwerde an das Möbelhaus.",
    leitpunkte: [
      "Warum haben Sie diese Matratze gekauft und was wurde versprochen?",
      "Welche Probleme haben Sie seit dem Kauf?",
      "Wie reagierte das Möbelhaus auf Ihre Rückgabe?",
      "Was fordern Sie jetzt?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Der Verkäufer versprach eine orthopädische Stützung.", ar: "البائع وعد بدعم طبي للظهر." },
      { de: "Außerdem war von 100 Nächten Probeliegen die Rede.", ar: "وزيد كان الكلام على 100 ليلة تجربة." },
      { de: "Seit vier Wochen habe ich jeden Morgen Rückenschmerzen.", ar: "من أربعة أسابيع عندي ألم الظهر كل صباح." },
      { de: "Die Matratze hat bereits eine deutliche Kuhle.", ar: "المرتبة ولات فيها حفرة واضحة أصلًا." },
      { de: "Mir wurde nur ein Gutschein angeboten.", ar: "تعرض عليا غير قسيمة." },
      { de: "Ich bestehe auf der versprochenen Rückgabe.", ar: "كنصر على الإرجاع الموعود." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor sechs Wochen habe ich in Ihrem Möbelhaus eine Matratze für 699 Euro gekauft. Ihr Verkäufer hat mich ausführlich beraten und mir eine orthopädische Stützung des Rückens versprochen. Außerdem war ausdrücklich von 100 Nächten Probeliegen mit kostenloser Rückgabe die Rede, falls ich nicht zufrieden sein sollte. Genau deshalb habe ich mich für dieses teure Modell entschieden.

Leider bin ich überhaupt nicht zufrieden. Seit vier Wochen wache ich jeden Morgen mit Rückenschmerzen auf, und in der Mitte der Matratze hat sich bereits eine deutliche Kuhle gebildet. Von einer guten Stützung kann keine Rede sein; meine alte Matratze war ehrlich gesagt bequemer.

Als ich letzte Woche die versprochene Rückgabe nutzen wollte, hieß es plötzlich, die 100 Nächte gälten nur für Online-Käufe. Mir wurde lediglich ein Gutschein über 100 Euro angeboten. Davon war beim Kauf nie die Rede, und ich fühle mich schlecht beraten.

Ich bestehe deshalb auf der Rücknahme der Matratze und der vollständigen Rückzahlung des Kaufpreises, wie es mir versprochen wurde. Bitte teilen Sie mir bis Ende nächster Woche mit, wann die Abholung möglich ist.

Mit freundlichen Grüßen
Stefan Krüger`,
    modelNoteAr: "هنا الحجة الأقوى هي وعد البائع الشفهي بـ100 ليلة تجربة. النموذج كيكرر الوعد في البداية والنهاية باش يبين التناقض، وكلمة „ich bestehe auf“ كتعني الإصرار الرسمي.",
  },
  {
    id: "b2-friend3-schreiben-kaese-beschwerde",
    level: "B2",
    titleAr: "شكوى: طلبية جبن وصلت ذائبة",
    situationDe: "Sie haben bei der Online-Käserei „Alpenhof“ für eine Familienfeier ein Käsepaket für 84 Euro bestellt. Versprochen wurden eine Kühlbox mit Kühlakkus und eine Lieferung innerhalb von zwei Tagen. Das Paket kam erst nach fünf Tagen an, die Kühlakkus waren warm und mehrere Käsesorten waren weich, teilweise sogar verdorben und rochen unangenehm. Die Feier war da schon vorbei, und Sie mussten kurzfristig Käse im Supermarkt kaufen. Der Kundenservice bot Ihnen nur 10 Prozent Rabatt auf die nächste Bestellung an. Schreiben Sie eine Beschwerde an die Käserei.",
    leitpunkte: [
      "Was hatten Sie bestellt und was wurde zur Lieferung versprochen?",
      "In welchem Zustand kam das Paket an?",
      "Welche Folgen hatte das für Ihre Feier?",
      "Was fordern Sie von der Käserei?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich hatte ein Käsepaket für eine Familienfeier bestellt.", ar: "كنت طلبت باقة جبن لحفلة عائلية." },
      { de: "Versprochen wurden eine Kühlbox und eine Lieferung in zwei Tagen.", ar: "كان موعود بصندوق مبرد وتوصيل في يومين." },
      { de: "Das Paket kam erst nach fünf Tagen an.", ar: "الطرد وصل غير بعد خمسة أيام." },
      { de: "Mehrere Sorten waren verdorben und rochen unangenehm.", ar: "بزاف ديال الأنواع كانوا فاسدين وريحتهم خايبة." },
      { de: "Ich musste kurzfristig Ersatz im Supermarkt kaufen.", ar: "اضطريت نشري بديل بسرعة من السوق." },
      { de: "Ein Rabatt auf die nächste Bestellung reicht mir nicht.", ar: "تخفيض على الطلب الجاي ما كافينيش." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

für eine Familienfeier habe ich bei Ihrer Online-Käserei ein Käsepaket für 84 Euro bestellt. Auf Ihrer Webseite versprechen Sie eine Kühlbox mit Kühlakkus und eine Lieferung innerhalb von zwei Tagen. Deshalb habe ich mich darauf verlassen, dass der Käse rechtzeitig und frisch ankommt.

Das Paket wurde jedoch erst nach fünf Tagen geliefert. Die Kühlakkus waren längst warm, mehrere Käsesorten waren weich und teilweise sogar verdorben. Sie rochen so unangenehm, dass ich sie aus gesundheitlichen Gründen nicht servieren konnte und wegwerfen musste.

Die Feier war zu diesem Zeitpunkt schon vorbei. Ich musste am Tag der Feier kurzfristig Käse im Supermarkt kaufen, was mich zusätzliches Geld und viel Stress gekostet hat. Auf meine Beschwerde bot mir Ihr Kundenservice nur zehn Prozent Rabatt auf die nächste Bestellung an. Das ist für mich keine ernsthafte Lösung, zumal ich nach dieser Erfahrung gar nicht mehr bei Ihnen bestellen möchte.

Ich fordere die vollständige Rückzahlung der 84 Euro. Bitte überweisen Sie den Betrag innerhalb von zehn Tagen und bestätigen Sie mir den Erhalt dieser E-Mail.

Mit freundlichen Grüßen
Julie Moreau`,
    modelNoteAr: "الشكوى كترفض عرض التخفيض بتبرير واضح: ما بغاتش تطلب مرة أخرى. رفض الحل الضعيف مع التبرير كيبين مستوى B2 في الحجاج المهذب.",
  },
  {
    id: "b2-friend3-schreiben-hotel-thermen-beschwerde",
    level: "B2",
    titleAr: "شكوى: فندق بحمامات حرارية مغلقة",
    situationDe: "Sie haben für ein Wellness-Wochenende zwei Nächte im Hotel „Thermenblick“ gebucht (320 Euro). Ausschlaggebend war die hoteleigene Therme mit Sauna und Ruheraum, die im Preis enthalten sein sollte. Als Sie am Freitag ankamen, war die Therme wegen angeblicher Wartungsarbeiten geschlossen – darüber wurden Sie vorher nicht informiert. Als Ersatz bot man Ihnen nur einen Gutschein für ein Getränk an der Bar. Auch das Frühstück, das bis 11 Uhr gehen sollte, endete schon um 9:30 Uhr. Schreiben Sie eine Beschwerde an das Hotel.",
    leitpunkte: [
      "Warum haben Sie dieses Hotel gebucht und was war im Preis enthalten?",
      "Was war vor Ort anders als versprochen?",
      "Welchen Ersatz hat man Ihnen angeboten und warum reicht er nicht?",
      "Was fordern Sie vom Hotel?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ausschlaggebend für meine Buchung war die hoteleigene Therme.", ar: "السبب الحاسم للحجز كان الحمام الحراري ديال الفندق." },
      { de: "Die Therme sollte im Preis enthalten sein.", ar: "الحمام كان خاصو يكون داخل في الثمن." },
      { de: "Darüber wurde ich vorher nicht informiert.", ar: "ما تعلمتش بهذا من قبل." },
      { de: "Als Ersatz bot man mir nur einen Getränkegutschein an.", ar: "كتعويض تعرضت عليا غير قسيمة مشروب." },
      { de: "Das ist kein angemessener Ausgleich.", ar: "هادا ماشي تعويض مناسب." },
      { de: "Ich fordere eine deutliche Preisminderung.", ar: "كنطالب بتخفيض واضح في الثمن." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

für ein Wellness-Wochenende habe ich zwei Nächte in Ihrem Hotel „Thermenblick“ gebucht und 320 Euro bezahlt. Ausschlaggebend für meine Entscheidung war die hoteleigene Therme mit Sauna und Ruheraum, die laut Ihrer Webseite im Preis enthalten ist. Ich wollte mich nach einer anstrengenden Arbeitsphase richtig erholen und habe mich wochenlang auf dieses Wochenende gefreut.

Als ich am Freitag ankam, war die Therme wegen angeblicher Wartungsarbeiten geschlossen. Darüber wurde ich vorher nicht informiert, obwohl meine E-Mail-Adresse und Telefonnummer bei der Buchung angegeben waren. Auch das Frühstück, das bis 11 Uhr angeboten werden sollte, endete bereits um 9:30 Uhr, sodass ich am Samstag fast nichts mehr bekam.

Als Ersatz bot man mir lediglich einen Gutschein für ein Getränk an der Bar an. Das ist kein angemessener Ausgleich für ein geschlossenes Wellness-Angebot, das der Hauptgrund meiner Buchung war.

Ich fordere deshalb eine deutliche Preisminderung von 120 Euro. Bitte antworten Sie mir schriftlich innerhalb von zwei Wochen und überweisen Sie den Betrag auf mein Konto.

Mit freundlichen Grüßen
Rania Benjelloun`,
    modelNoteAr: "كلمة „ausschlaggebend“ كتعني السبب الحاسم، وهي مفتاح الشكوى: الحمام الحراري هو علاش حجزتي أصلًا. النموذج كيقارن التعويض الهزيل (قسيمة مشروب) بالضرر الحقيقي.",
  },
];
