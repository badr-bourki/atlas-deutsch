// دفعة أصلية جديدة Schreiben + Sprechen B2 (مواضيع من عالم telc، نصوص مكتوبة لهذه المنصة)
import type { SpeakingCard, WritingTask } from "./content";

export const EXTRA_FRIEND_G5_WRITING: WritingTask[] = [
  {
    id: "b2-friend2-schreiben-tanzkurs-beschwerde",
    level: "B2",
    titleAr: "شكوى: دورة رقص مزدحمة",
    situationDe: "Sie haben sich bei der Tanzschule „Rhythmus“ für einen Salsa-Kurs für Anfänger angemeldet (10 Abende, 180 Euro). In der Werbung stand: maximal 12 Teilnehmer, eine erfahrene Tanzlehrerin und ein großer, heller Saal. In Wirklichkeit sind 24 Personen im Kurs, Anfänger und Fortgeschrittene tanzen zusammen, die Lehrerin war schon dreimal nicht da und ein Vertreter hat den Unterricht übernommen. Außerdem ist der Saal so voll, dass man sich kaum bewegen kann. Schreiben Sie eine Beschwerde an die Tanzschule.",
    leitpunkte: [
      "Warum haben Sie sich für diesen Kurs angemeldet und was haben Sie erwartet?",
      "Was war im Kurs anders als in der Werbung versprochen?",
      "Welche Folgen hatte das für Ihr Lernen?",
      "Was fordern Sie von der Tanzschule?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe mich für den Kurs angemeldet, weil …", ar: "تسجلت في الدورة حيت…" },
      { de: "In Ihrer Werbung stand ausdrücklich, dass …", ar: "في الإعلان ديالكم كان مكتوب بوضوح بلي…" },
      { de: "Leider musste ich feststellen, dass …", ar: "للأسف لاحظت بلي…" },
      { de: "Dadurch konnte ich kaum etwas lernen.", ar: "بهذا ما قدرت نتعلم تقريبًا والو." },
      { de: "Ich fordere Sie auf, …", ar: "كنطالبكم باش…" },
      { de: "Ich bitte um eine schriftliche Antwort bis …", ar: "كنطلب جواب مكتوب قبل…" },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor sechs Wochen habe ich mich für Ihren Salsa-Kurs für Anfänger angemeldet und 180 Euro bezahlt. In Ihrer Werbung stand ausdrücklich, dass maximal zwölf Personen teilnehmen, dass eine erfahrene Tanzlehrerin den Kurs leitet und dass der Unterricht in einem großen, hellen Saal stattfindet. Genau deshalb habe ich mich für Ihre Tanzschule entschieden.

Leider musste ich feststellen, dass fast nichts davon stimmt. In unserem Kurs sind 24 Teilnehmer, Anfänger und Fortgeschrittene tanzen zusammen, und die Lehrerin war schon dreimal nicht da. Stattdessen hat ein Vertreter den Unterricht übernommen, der unsere Gruppe gar nicht kannte. Der Saal ist so voll, dass man beim Tanzen ständig mit anderen Paaren zusammenstößt.

Dadurch konnte ich bisher kaum etwas lernen. Die Schritte wurden zu schnell erklärt, und für Fragen blieb keine Zeit. Ehrlich gesagt habe ich das Gefühl, dass ich mein Geld umsonst ausgegeben habe.

Ich fordere Sie deshalb auf, mir einen Platz in einem kleineren Anfängerkurs anzubieten oder mir einen Teil des Betrags zurückzuzahlen. Bitte antworten Sie mir schriftlich bis zum 20. dieses Monats, damit wir eine faire Lösung finden.

Mit freundlichen Grüßen
Sara Benali`,
    modelNoteAr: "النموذج كيجاوب على النقاط الأربعة بنفس الترتيب: علاش تسجلتي، شنو تبدل على الإعلان، النتيجة على التعلم، ومن بعد المطالبة بحل واضح ومهلة للجواب. هاد البنية هي اللي كتعطي النقاط في telc.",
  },
  {
    id: "b2-friend2-schreiben-restaurant-anfrage",
    level: "B2",
    titleAr: "استفسار: حجز مطعم لحفلة عائلية",
    situationDe: "Ihre Eltern feiern bald ihren 30. Hochzeitstag. Sie möchten für 25 Personen ein Abendessen in einem Restaurant organisieren und haben im Internet das Restaurant „Zum alten Brunnen“ gefunden. Dort gibt es einen separaten Raum und ein Menü ab 35 Euro pro Person. Sie wissen aber nicht, ob der Raum an Ihrem Wunschtermin frei ist, ob es vegetarische Gerichte gibt und ob Sie einen eigenen Kuchen mitbringen dürfen. Schreiben Sie eine Anfrage an das Restaurant.",
    leitpunkte: [
      "Warum schreiben Sie und für welchen Anlass suchen Sie ein Restaurant?",
      "Fragen Sie nach dem freien Termin, dem Raum und der Personenzahl.",
      "Fragen Sie nach dem Menü, vegetarischen Gerichten und den Preisen.",
      "Fragen Sie, ob Sie einen eigenen Kuchen und Musik mitbringen dürfen.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich wende mich an Sie, weil …", ar: "كنتواصل معاكم حيت…" },
      { de: "Wir planen eine Feier mit etwa 25 Gästen.", ar: "كنخططو لحفلة فيها حوالي 25 ضيف." },
      { de: "Ist Ihr separater Raum am … noch frei?", ar: "واش القاعة الخاصة ديالكم خاوية نهار…؟" },
      { de: "Könnten Sie mir bitte mitteilen, ob …?", ar: "واش تقدرو تقولو ليا واش…؟" },
      { de: "Gibt es auch vegetarische Gerichte?", ar: "واش كاينين أطباق نباتية؟" },
      { de: "Ich freue mich auf Ihre Antwort.", ar: "كنتسنى الجواب ديالكم." },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich wende mich an Sie, weil meine Eltern in diesem Jahr ihren 30. Hochzeitstag feiern. Für diesen Anlass möchte ich ein Abendessen für unsere Familie organisieren. Im Internet habe ich Ihr Restaurant „Zum alten Brunnen“ gefunden und gelesen, dass Sie einen separaten Raum und Menüs ab 35 Euro pro Person anbieten. Das klingt für uns sehr passend.

Wir planen die Feier für Samstag, den 14. Juni, ab 19 Uhr mit etwa 25 Gästen. Ist Ihr separater Raum an diesem Abend noch frei? Und ist der Raum groß genug für 25 Personen, damit wir auch ein wenig Platz zum Tanzen haben?

Könnten Sie mir bitte auch Informationen zu Ihrem Menü schicken? Einige unserer Gäste essen kein Fleisch, deshalb wäre es wichtig zu wissen, ob es vegetarische Gerichte gibt. Was kostet das Menü genau pro Person, und sind die Getränke im Preis enthalten?

Außerdem würde ich gern wissen, ob wir einen eigenen Kuchen mitbringen dürfen und ob wir im Raum leise Musik abspielen können. Über eine baldige Antwort würde ich mich sehr freuen.

Mit freundlichen Grüßen
Yassine Amrani`,
    modelNoteAr: "في الـAnfrage خاص الأسئلة تكون واضحة ومباشرة، سؤال لكل نقطة. لاحظ صيغة الاحترام: Könnten Sie mir bitte mitteilen … وكتختم بطلب جواب قريب بلا ما تضغط.",
  },
  {
    id: "b2-friend2-schreiben-grundschule-anfrage",
    level: "B2",
    titleAr: "استفسار: تسجيل البنت في المدرسة الابتدائية",
    situationDe: "Ihre Tochter wird im Sommer sechs Jahre alt und soll ab September in die Grundschule gehen. Sie sind erst vor zwei Monaten in die Stadt gezogen und kennen das Schulsystem noch nicht gut. Auf der Internetseite der Grundschule „Am Park“ haben Sie gelesen, dass es eine Nachmittagsbetreuung bis 16 Uhr gibt. Sie wissen aber nicht, bis wann Sie Ihre Tochter anmelden müssen, welche Unterlagen Sie brauchen und ob es eine Eingewöhnungswoche gibt. Schreiben Sie eine Anfrage an die Schule.",
    leitpunkte: [
      "Stellen Sie sich und Ihre Tochter kurz vor und erklären Sie Ihre Situation.",
      "Fragen Sie nach der Anmeldefrist und den nötigen Unterlagen.",
      "Fragen Sie nach der Nachmittagsbetreuung und den Kosten.",
      "Fragen Sie, ob Sie die Schule vorher besichtigen können.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Meine Tochter wird im Sommer sechs Jahre alt.", ar: "بنتي غادي تكمل ست سنين في الصيف." },
      { de: "Wir sind erst vor zwei Monaten hierhergezogen.", ar: "يالاه رحلنا لهنا قبل شهرين." },
      { de: "Bis wann muss ich meine Tochter anmelden?", ar: "حتى لوقتاش خاصني نسجل بنتي؟" },
      { de: "Welche Unterlagen brauchen Sie von uns?", ar: "شنو الوثائق اللي خاصكم منا؟" },
      { de: "Wie viel kostet die Nachmittagsbetreuung?", ar: "شحال كتكلف الرعاية بعد الظهر؟" },
      { de: "Wäre es möglich, die Schule vorher zu besichtigen?", ar: "واش ممكن نزورو المدرسة قبل؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

mein Name ist Nadia El Fassi, und meine Tochter Lina wird im Sommer sechs Jahre alt. Ab September soll sie in die Grundschule gehen. Wir sind erst vor zwei Monaten in Ihre Stadt gezogen und kennen das Schulsystem hier noch nicht gut. Auf Ihrer Internetseite habe ich gelesen, dass Ihre Schule eine Nachmittagsbetreuung bis 16 Uhr anbietet, was für mich als berufstätige Mutter sehr wichtig wäre.

Deshalb möchte ich gern wissen, bis wann ich meine Tochter bei Ihnen anmelden muss. Welche Unterlagen brauchen Sie von uns, zum Beispiel eine Geburtsurkunde oder eine Bestätigung vom Kindergarten? Muss Lina vor der Einschulung auch zu einer Untersuchung beim Arzt?

Außerdem interessiert mich die Nachmittagsbetreuung: Wie viel kostet sie im Monat, und bekommt meine Tochter dort auch ein warmes Mittagessen? Gibt es am Anfang eine Eingewöhnungswoche, damit die Kinder sich langsam an die Schule gewöhnen können?

Wäre es außerdem möglich, die Schule vorher einmal zu besichtigen, vielleicht an einem Tag der offenen Tür? Ich freue mich auf Ihre Antwort und bedanke mich im Voraus.

Mit freundlichen Grüßen
Nadia El Fassi`,
    modelNoteAr: "هنا كتقدم راسك وبنتك في الأول، ومن بعد كتسول على الآجال والوثائق والرعاية والزيارة. كل فقرة نقطة وحدة، وهاد التنظيم كيخلي النص ساهل على المصحح.",
  },
  {
    id: "b2-friend2-schreiben-insel-urlaub-beschwerde",
    level: "B2",
    titleAr: "شكوى: عطلة في جزيرة مختلفة عن الإعلان",
    situationDe: "Sie haben bei dem Reiseveranstalter „Sonnenreisen“ eine Woche Urlaub auf einer Insel gebucht: ein Hotel direkt am Strand, ein ruhiges Zimmer mit Meerblick und Halbpension. Vor Ort war das Hotel aber 2 Kilometer vom Strand entfernt, Ihr Zimmer lag direkt über einer lauten Bar, und das Abendessen war jeden Tag fast gleich und oft kalt. Außerdem fiel der Ausflug mit dem Boot, den Sie extra bezahlt hatten, ohne Erklärung aus. Schreiben Sie eine Beschwerde an den Reiseveranstalter.",
    leitpunkte: [
      "Was haben Sie gebucht und was wurde Ihnen versprochen?",
      "Was war vor Ort anders als versprochen?",
      "Wie hat das Ihren Urlaub beeinflusst?",
      "Was erwarten Sie jetzt vom Reiseveranstalter?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich habe bei Ihnen eine Reise gebucht, und zwar …", ar: "حجزت عندكم رحلة، وهي…" },
      { de: "Versprochen wurde ein Zimmer mit Meerblick.", ar: "كان موعود بغرفة كتطل على البحر." },
      { de: "In Wirklichkeit lag das Hotel weit vom Strand entfernt.", ar: "في الحقيقة كان الفندق بعيد على الشاطئ." },
      { de: "Von Erholung konnte keine Rede sein.", ar: "ما كان حتى شي راحة." },
      { de: "Ich erwarte eine Rückzahlung von …", ar: "كنتوقع استرجاع ديال…" },
      { de: "Sonst sehe ich mich gezwungen, …", ar: "وإلا غادي نضطر باش…" },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

im Juli habe ich bei Ihnen eine Woche Urlaub auf der Insel gebucht und dafür 950 Euro bezahlt. In Ihrem Katalog stand: ein Hotel direkt am Strand, ein ruhiges Zimmer mit Meerblick und Halbpension mit frischen regionalen Gerichten. Zusätzlich habe ich einen Bootsausflug für 60 Euro gebucht.

Vor Ort sah alles ganz anders aus. Das Hotel lag nicht am Strand, sondern zwei Kilometer davon entfernt, sodass wir jeden Tag mit dem Bus fahren mussten. Unser Zimmer befand sich direkt über einer lauten Bar, und bis zwei Uhr nachts konnten wir kaum schlafen. Das Abendessen war jeden Tag fast gleich und oft schon kalt. Der Bootsausflug fiel am letzten Tag ohne jede Erklärung aus, und niemand konnte uns sagen, warum.

Von Erholung konnte in dieser Woche keine Rede sein. Wir kamen müder nach Hause zurück, als wir losgefahren waren, und das ärgert mich sehr, weil wir lange für diese Reise gespart hatten.

Ich erwarte deshalb eine Rückzahlung von mindestens 300 Euro sowie die 60 Euro für den ausgefallenen Ausflug. Bitte antworten Sie mir innerhalb von zwei Wochen, sonst sehe ich mich gezwungen, mich an eine Verbraucherschutzorganisation zu wenden.

Mit freundlichen Grüßen
Karim Haddad`,
    modelNoteAr: "الشكوى القوية كتقارن بين الوعد والحقيقة بأمثلة محددة وأرقام (2 كيلومتر، 60 أورو). وفي الختام مطالبة بمبلغ محدد ومهلة، بلا تهديد مبالغ فيه.",
  },
  {
    id: "b2-friend2-schreiben-alpen-hotel-anfrage",
    level: "B2",
    titleAr: "استفسار: فندق في جبال الألب في الشتاء",
    situationDe: "Sie möchten im Februar mit Ihrer Frau und Ihrem achtjährigen Sohn vier Tage in den Alpen verbringen. Sie haben das Hotel „Bergblick“ gefunden, das Familienzimmer und einen Skiverleih anbietet. Sie wissen nicht, ob es in Ihrem Zeitraum noch ein Familienzimmer gibt, ob Ihr Sohn an einem Skikurs für Kinder teilnehmen kann und ob man mit dem Zug zum Hotel kommt. Schreiben Sie eine Anfrage an das Hotel.",
    leitpunkte: [
      "Erklären Sie, wer reist und wann Sie kommen möchten.",
      "Fragen Sie nach einem Familienzimmer und dem Preis mit Frühstück.",
      "Fragen Sie nach Skikursen für Kinder und dem Skiverleih.",
      "Fragen Sie nach der Anreise mit dem Zug und einem Transfer.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Wir möchten im Februar vier Tage bei Ihnen verbringen.", ar: "بغينا ندوزو عندكم ربعة أيام في فبراير." },
      { de: "Haben Sie in diesem Zeitraum noch ein Familienzimmer frei?", ar: "واش مازال عندكم غرفة عائلية خاوية في هاد الفترة؟" },
      { de: "Was kostet das Zimmer inklusive Frühstück?", ar: "شحال ثمن الغرفة مع الفطور؟" },
      { de: "Gibt es einen Skikurs für Kinder?", ar: "واش كاينة دورة تزلج للأطفال؟" },
      { de: "Kann man bei Ihnen Skier ausleihen?", ar: "واش ممكن نكريو الزلاجات عندكم؟" },
      { de: "Holen Sie Gäste vom Bahnhof ab?", ar: "واش كتجيبو الضيوف من المحطة؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

meine Frau, unser achtjähriger Sohn und ich möchten im Februar vier Tage in den Alpen verbringen, und zwar vom 12. bis zum 16. Februar. Im Internet habe ich Ihr Hotel „Bergblick“ gefunden. Besonders gut gefällt uns, dass Sie Familienzimmer und einen eigenen Skiverleih anbieten.

Haben Sie in diesem Zeitraum noch ein Familienzimmer frei? Was würde das Zimmer für uns drei inklusive Frühstück kosten? Und gibt es bei Ihnen auch die Möglichkeit, abends im Hotel zu essen, oder müssen wir uns selbst um das Abendessen kümmern?

Unser Sohn hat noch nie auf Skiern gestanden. Bieten Sie einen Skikurs für Kinder an, und wie viel kostet er pro Tag? Außerdem würden wir gern wissen, ob wir bei Ihnen Skier und Skischuhe für die ganze Familie ausleihen können und ob wir diese vorher reservieren sollten.

Wir würden am liebsten mit dem Zug anreisen. Wie weit ist Ihr Hotel vom Bahnhof entfernt, und holen Sie Ihre Gäste dort ab, wenn wir Ihnen unsere Ankunftszeit mitteilen? Ich freue mich auf Ihre Antwort.

Mit freundlichen Grüßen
Omar Benjelloun`,
    modelNoteAr: "لاحظ التواريخ والأشخاص في الفقرة الأولى، ومن بعد كل سؤال في بلاصتو. كلمات بحال inklusive وvorher reservieren كيبينو مستوى B2.",
  },
  {
    id: "b2-friend2-schreiben-kreditkarte-beschwerde",
    level: "B2",
    titleAr: "شكوى: رسوم غير متوقعة على بطاقة الائتمان",
    situationDe: "Sie haben bei Ihrer Bank eine Kreditkarte bestellt, weil die Werbung sagte: „Im ersten Jahr kostenlos, keine versteckten Gebühren.“ Nach drei Monaten haben Sie auf Ihrem Kontoauszug gesehen, dass Ihnen jeden Monat 4,90 Euro für eine „Kartenversicherung“ abgebucht werden, die Sie nie bestellt haben. Außerdem wurde Ihre Karte im Urlaub im Ausland plötzlich gesperrt, obwohl genug Geld auf dem Konto war. Schreiben Sie eine Beschwerde an die Bank.",
    leitpunkte: [
      "Warum haben Sie die Kreditkarte bestellt und was wurde versprochen?",
      "Welche Gebühren wurden abgebucht und was ist im Urlaub passiert?",
      "Welche Probleme hat Ihnen das bereitet?",
      "Was fordern Sie von der Bank?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Laut Ihrer Werbung sollte die Karte im ersten Jahr kostenlos sein.", ar: "حسب الإعلان ديالكم، البطاقة خاصها تكون مجانية في العام الأول." },
      { de: "Auf meinem Kontoauszug habe ich festgestellt, dass …", ar: "لاحظت في كشف الحساب بلي…" },
      { de: "Diese Versicherung habe ich nie bestellt.", ar: "هاد التأمين عمري ما طلبتو." },
      { de: "Ohne Vorwarnung wurde meine Karte gesperrt.", ar: "توقفت البطاقة ديالي بلا حتى شي إنذار." },
      { de: "Das war für mich sehr peinlich.", ar: "هادشي كان محرج بزاف بالنسبة ليا." },
      { de: "Ich fordere die sofortige Rückbuchung der Beträge.", ar: "كنطالب بإرجاع المبالغ فورًا." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor drei Monaten habe ich bei Ihrer Bank eine Kreditkarte bestellt. In Ihrer Werbung hieß es ausdrücklich: „Im ersten Jahr kostenlos, keine versteckten Gebühren.“ Nur wegen dieses Angebots habe ich mich für Ihre Karte entschieden.

Nun habe ich auf meinem Kontoauszug festgestellt, dass mir jeden Monat 4,90 Euro für eine sogenannte Kartenversicherung abgebucht werden. Diese Versicherung habe ich nie bestellt und auch nie unterschrieben. Außerdem wurde meine Karte im Urlaub im Ausland plötzlich und ohne Vorwarnung gesperrt, obwohl genug Geld auf meinem Konto war. Als ich im Restaurant bezahlen wollte, funktionierte die Karte nicht, und das war für mich vor meinen Freunden sehr peinlich. Ich musste mir Geld leihen, um die Rechnung zu bezahlen.

Ich bin von Ihrer Bank sehr enttäuscht, weil ich mich auf Ihr Versprechen verlassen habe. So geht man nicht mit Kunden um.

Ich fordere die sofortige Rückbuchung aller abgebuchten Beträge und eine schriftliche Erklärung, warum meine Karte gesperrt wurde. Außerdem möchte ich, dass die Versicherung sofort gekündigt wird. Bitte antworten Sie mir innerhalb von zehn Tagen.

Mit freundlichen Grüßen
Lina Mansouri`,
    modelNoteAr: "في شكوى البنك استعمل كلمات دقيقة: Kontoauszug، abgebucht، gesperrt، Rückbuchung. هاد المفردات الخاصة بالموضوع كترفع النقطة في B2.",
  },
  {
    id: "b2-friend2-schreiben-sportkurs-anfrage",
    level: "B2",
    titleAr: "استفسار: دورة رياضية بعد العمل",
    situationDe: "Sie arbeiten den ganzen Tag im Büro und sitzen viel. Deshalb möchten Sie abends einen Sportkurs besuchen, um fit zu bleiben und Rückenschmerzen zu vermeiden. Das Sportzentrum „Aktiv“ in Ihrer Nähe bietet Kurse wie Yoga, Rückengymnastik und Krafttraining an. Sie wissen aber nicht, welche Kurse für Anfänger geeignet sind, was ein Monatsabo kostet und ob Sie zuerst eine Probestunde machen können. Schreiben Sie eine Anfrage an das Sportzentrum.",
    leitpunkte: [
      "Erklären Sie, warum Sie einen Sportkurs suchen.",
      "Fragen Sie, welche Kurse für Anfänger geeignet sind und wann sie stattfinden.",
      "Fragen Sie nach den Preisen und den Vertragsbedingungen.",
      "Fragen Sie nach einer kostenlosen Probestunde.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich arbeite im Büro und sitze den ganzen Tag.", ar: "كنخدم في مكتب وكنجلس النهار كامل." },
      { de: "Deshalb suche ich einen Sportkurs am Abend.", ar: "على هادشي كنقلب على دورة رياضية في العشية." },
      { de: "Welche Kurse eignen sich für Anfänger?", ar: "شنو الدورات اللي مناسبة للمبتدئين؟" },
      { de: "Wie viel kostet ein Monatsabo?", ar: "شحال كيكلف الاشتراك الشهري؟" },
      { de: "Wie lange läuft der Vertrag mindestens?", ar: "شحال هي أقل مدة للعقد؟" },
      { de: "Kann ich zuerst eine Probestunde machen?", ar: "واش نقدر ندير حصة تجريبية أولاً؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich arbeite im Büro und sitze fast den ganzen Tag vor dem Computer. In den letzten Monaten habe ich oft Rückenschmerzen, und ich merke, dass ich mich zu wenig bewege. Deshalb suche ich einen Sportkurs am Abend in der Nähe meiner Wohnung. Auf Ihrer Internetseite habe ich gesehen, dass Ihr Sportzentrum „Aktiv“ Yoga, Rückengymnastik und Krafttraining anbietet.

Da ich seit Jahren keinen Sport mehr gemacht habe, bin ich ein absoluter Anfänger. Welche Ihrer Kurse eignen sich für Anfänger, und an welchen Wochentagen finden sie statt? Für mich wären Kurse nach 18 Uhr ideal, weil ich vorher noch arbeiten muss.

Außerdem würde ich gern wissen, wie viel ein Monatsabo bei Ihnen kostet. Gibt es eine einmalige Aufnahmegebühr, und wie lange läuft der Vertrag mindestens? Kann ich den Vertrag jeden Monat kündigen, oder muss ich mich gleich für ein ganzes Jahr verpflichten?

Bevor ich mich entscheide, würde ich gern eine kostenlose Probestunde machen. Ist das bei Ihnen möglich, und muss ich mich dafür vorher anmelden? Über Ihre Antwort freue ich mich sehr.

Mit freundlichen Grüßen
Mehdi Rami`,
    modelNoteAr: "السبب في الأول (الجلوس ووجع الظهر) كيعطي للنص معنى، ومن بعد أسئلة على الدورات والثمن والعقد والحصة التجريبية. كلمة sich eignen für مهمة في B2.",
  },
  {
    id: "b2-friend2-schreiben-limonade-beschwerde",
    level: "B2",
    titleAr: "شكوى: مشروب ليموناضة فيه مشكلة",
    situationDe: "Sie kaufen seit Jahren die Zitronenlimonade der Firma „Frisch & Fruchtig“, weil sie wenig Zucker enthält und natürlich schmeckt. Letzte Woche haben Sie eine Kiste mit zwölf Flaschen gekauft. Die Limonade schmeckte aber stark nach Chemie, und in zwei Flaschen schwammen kleine dunkle Teilchen. Außerdem stand auf dem Etikett „ohne Zuckerzusatz“, aber in der Zutatenliste fanden Sie trotzdem Zucker. Schreiben Sie eine Beschwerde an die Firma.",
    leitpunkte: [
      "Seit wann kaufen Sie das Produkt und warum?",
      "Was war an den gekauften Flaschen nicht in Ordnung?",
      "Warum sind Sie enttäuscht oder besorgt?",
      "Was erwarten Sie von der Firma?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Seit Jahren kaufe ich Ihr Produkt, weil …", ar: "من سنين وأنا كنشري المنتج ديالكم حيت…" },
      { de: "Leider musste ich feststellen, dass …", ar: "للأسف لاحظت بلي…" },
      { de: "In zwei Flaschen schwammen dunkle Teilchen.", ar: "في جوج قراعي كانو عايمين قطع صغار كحلين." },
      { de: "Auf dem Etikett steht …, aber in Wirklichkeit …", ar: "مكتوب على الملصق… ولكن في الحقيقة…" },
      { de: "Ich mache mir Sorgen um meine Gesundheit.", ar: "كنخاف على الصحة ديالي." },
      { de: "Ich erwarte eine Erklärung und eine Entschädigung.", ar: "كنتوقع تفسير وتعويض." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

seit Jahren kaufe ich Ihre Zitronenlimonade, weil sie wenig Zucker enthält und angenehm natürlich schmeckt. Auch meine Kinder trinken sie gern, und bisher war ich mit der Qualität immer zufrieden.

Letzte Woche habe ich im Supermarkt eine Kiste mit zwölf Flaschen gekauft. Leider musste ich feststellen, dass die Limonade diesmal stark nach Chemie schmeckte und überhaupt nicht nach Zitrone. In zwei Flaschen schwammen sogar kleine dunkle Teilchen, die ich nicht erkennen konnte. Außerdem steht auf dem Etikett groß „ohne Zuckerzusatz“, aber in der kleinen Zutatenliste habe ich trotzdem Zucker gefunden. Das finde ich irreführend.

Ehrlich gesagt mache ich mir Sorgen um die Gesundheit meiner Familie, denn ich weiß nicht, was in diesen Flaschen war. Von einer Firma, der ich so lange vertraut habe, hätte ich das nicht erwartet.

Ich erwarte von Ihnen eine ehrliche Erklärung, wie es zu diesem Problem kommen konnte, sowie eine Rückzahlung des Kaufpreises. Die beiden Flaschen mit den Teilchen habe ich aufbewahrt und kann sie Ihnen gern zur Prüfung schicken. Bitte antworten Sie mir bald.

Mit freundlichen Grüßen
Salma Idrissi`,
    modelNoteAr: "لاحظ كيفاش النموذج كيبدا بالثقة القديمة في المنتج، ومن بعد كيوصف المشكلة بدقة، وكيسالي بطلب تفسير واسترجاع. هاد الأسلوب مؤدب ولكن حازم.",
  },
  {
    id: "b2-friend2-schreiben-werkstatt-beschwerde",
    level: "B2",
    titleAr: "شكوى: ورشة سيارات لم تصلح العطل",
    situationDe: "Ihr Auto hat seit einiger Zeit sehr viel Benzin verbraucht, und der Motor machte komische Geräusche. Sie haben das Auto in die Werkstatt „Autohaus Berger“ gebracht. Dort sagte man Ihnen, die Reparatur koste etwa 300 Euro und dauere zwei Tage. Am Ende haben Sie 520 Euro bezahlt und das Auto erst nach einer Woche zurückbekommen. Nach nur drei Tagen war das Geräusch wieder da, und der Benzinverbrauch ist genauso hoch wie vorher. Schreiben Sie eine Beschwerde an die Werkstatt.",
    leitpunkte: [
      "Warum haben Sie Ihr Auto in die Werkstatt gebracht und was wurde Ihnen gesagt?",
      "Wie lange hat die Reparatur gedauert und was hat sie gekostet?",
      "Was ist nach der Reparatur passiert?",
      "Was fordern Sie jetzt von der Werkstatt?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Mein Auto verbrauchte ungewöhnlich viel Benzin.", ar: "السيارة ديالي كانت كتستهلك بزاف ديال البنزين." },
      { de: "Mir wurde gesagt, dass die Reparatur etwa 300 Euro kostet.", ar: "قالو ليا بلي الإصلاح غادي يكلف حوالي 300 أورو." },
      { de: "Am Ende musste ich 520 Euro bezahlen.", ar: "في الأخير خاصني نخلص 520 أورو." },
      { de: "Nach nur drei Tagen war das Geräusch wieder da.", ar: "من بعد ثلاثة أيام فقط رجع الصوت." },
      { de: "Ich fühle mich schlecht behandelt.", ar: "كنحس بلي تعاملت بطريقة خايبة." },
      { de: "Ich fordere eine kostenlose Nachbesserung.", ar: "كنطالب بإصلاح مجاني للعطل." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor zwei Wochen habe ich mein Auto in Ihre Werkstatt gebracht, weil es ungewöhnlich viel Benzin verbrauchte und der Motor komische Geräusche machte. Ihr Mitarbeiter sagte mir, die Reparatur koste etwa 300 Euro und dauere höchstens zwei Tage. Darauf habe ich mich verlassen, weil ich das Auto für meine Arbeit brauche.

In Wirklichkeit musste ich eine ganze Woche warten, bis ich mein Auto zurückbekam, und am Ende habe ich statt 300 Euro sogar 520 Euro bezahlt. Niemand hatte mich vorher angerufen, um mir den höheren Preis zu erklären. Das allein fand ich schon sehr ärgerlich.

Noch schlimmer ist aber: Nach nur drei Tagen war das Geräusch wieder da, und der Benzinverbrauch ist genauso hoch wie vor der Reparatur. Ich habe also viel Geld bezahlt, aber das Problem besteht immer noch. Ehrlich gesagt fühle ich mich von Ihnen schlecht behandelt.

Ich fordere deshalb eine kostenlose Nachbesserung innerhalb der nächsten Woche. Sollte das nicht möglich sein, erwarte ich einen großen Teil meines Geldes zurück. Bitte melden Sie sich bis Freitag bei mir, damit wir das Problem klären können.

Mit freundlichen Grüßen
Bilal Cherif`,
    modelNoteAr: "الأرقام هنا هي قوة الشكوى: 300 ولات 520، يومين ولاو سيمانة. وكلمة Nachbesserung هي المصطلح الصحيح ملي الإصلاح ما نجحش.",
  },
  {
    id: "b2-friend2-schreiben-fotokurs-anfrage",
    level: "B2",
    titleAr: "استفسار: دورة تصوير فوتوغرافي",
    situationDe: "Sie fotografieren gern mit dem Handy, möchten aber lernen, mit einer richtigen Kamera gute Fotos zu machen. Die Volkshochschule bietet einen Fotokurs für Anfänger an, der an sechs Samstagen stattfindet. Sie besitzen noch keine eigene Kamera und wissen nicht, ob Sie eine ausleihen können. Außerdem möchten Sie wissen, was Sie im Kurs genau lernen und ob es am Ende eine Ausstellung der Fotos gibt. Schreiben Sie eine Anfrage an die Volkshochschule.",
    leitpunkte: [
      "Erklären Sie, warum Sie sich für den Fotokurs interessieren.",
      "Fragen Sie nach den Inhalten und dem Ablauf des Kurses.",
      "Fragen Sie, ob Sie eine Kamera ausleihen können und was der Kurs kostet.",
      "Fragen Sie nach der Anmeldung und einer möglichen Ausstellung.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Ich fotografiere gern, bisher aber nur mit dem Handy.", ar: "كنحب التصوير، ولكن حتى لدابا غير بالهاتف." },
      { de: "Ich interessiere mich für Ihren Fotokurs für Anfänger.", ar: "أنا مهتم بدورة التصوير للمبتدئين ديالكم." },
      { de: "Was genau lernt man in dem Kurs?", ar: "شنو بالضبط كنتعلمو في الدورة؟" },
      { de: "Ich besitze noch keine eigene Kamera.", ar: "مازال ما عنديش كاميرا ديالي." },
      { de: "Kann ich mir bei Ihnen eine Kamera ausleihen?", ar: "واش نقدر نكري كاميرا عندكم؟" },
      { de: "Bis wann muss ich mich anmelden?", ar: "حتى لوقتاش خاصني نتسجل؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

ich fotografiere sehr gern, bisher aber nur mit meinem Handy. Jetzt möchte ich lernen, mit einer richtigen Kamera gute Fotos zu machen, zum Beispiel von Landschaften und Menschen. Auf Ihrer Internetseite habe ich Ihren Fotokurs für Anfänger gefunden, der an sechs Samstagen stattfindet. Das passt gut zu meiner Arbeit, weil ich unter der Woche keine Zeit habe.

Ich würde gern wissen, was man in dem Kurs genau lernt. Geht es nur um die Technik der Kamera, oder üben wir auch draußen in der Stadt? Und wie groß ist die Gruppe? Mir ist wichtig, dass der Kursleiter genug Zeit für die Fragen aller Teilnehmer hat.

Außerdem besitze ich noch keine eigene Kamera. Kann ich mir bei Ihnen für die Dauer des Kurses eine Kamera ausleihen, und was kostet das? Wie hoch ist die Kursgebühr insgesamt, und gibt es eine Ermäßigung für Studenten?

Zuletzt möchte ich fragen, bis wann ich mich anmelden muss und ob es am Ende eine kleine Ausstellung mit unseren Fotos gibt. Das würde mich sehr motivieren. Ich freue mich auf Ihre Antwort.

Mit freundlichen Grüßen
Hana Berrada`,
    modelNoteAr: "الأسئلة مرتبة من المحتوى حتى التسجيل، وكل سؤال عندو سبب صغير (العمل، ما عنديش كاميرا). هاد التفاصيل كتخلي النص طبيعي وماشي غير لائحة أسئلة.",
  },
  {
    id: "b2-friend2-schreiben-kaffeemaschine-beschwerde",
    level: "B2",
    titleAr: "شكوى: آلة قهوة تعطلت بسرعة",
    situationDe: "Sie haben vor vier Monaten im Elektromarkt „Technikwelt“ eine teure Kaffeemaschine für 349 Euro gekauft. Der Verkäufer sagte, das Gerät sei sehr robust und habe drei Jahre Garantie. Nach nur vier Monaten macht die Maschine laute Geräusche, der Kaffee läuft nur noch langsam durch und schmeckt bitter. Als Sie die Maschine zurückbringen wollten, sagte ein Mitarbeiter, Sie hätten sie bestimmt falsch gereinigt, und eine Reparatur würde acht Wochen dauern. Schreiben Sie eine Beschwerde an den Elektromarkt.",
    leitpunkte: [
      "Was haben Sie gekauft und was hat der Verkäufer Ihnen versprochen?",
      "Welche Probleme hat die Maschine nach vier Monaten?",
      "Wie hat der Mitarbeiter im Geschäft reagiert?",
      "Was fordern Sie jetzt?",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Vor vier Monaten habe ich bei Ihnen … gekauft.", ar: "قبل ربعة شهور شريت عندكم…" },
      { de: "Der Verkäufer versicherte mir, dass …", ar: "البائع أكد ليا بلي…" },
      { de: "Nach nur vier Monaten funktioniert die Maschine nicht mehr richtig.", ar: "من بعد ربعة شهور فقط الآلة ما بقاتش خدامة مزيان." },
      { de: "Der Mitarbeiter behauptete einfach, dass …", ar: "الموظف ادعى ببساطة بلي…" },
      { de: "Damit bin ich überhaupt nicht einverstanden.", ar: "أنا ما متافقش مع هادشي نهائيًا." },
      { de: "Ich bestehe auf einem Austausch des Geräts.", ar: "كنصر على تبديل الجهاز." },
    ],
    kind: "Beschwerde",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

vor vier Monaten habe ich in Ihrem Elektromarkt eine Kaffeemaschine für 349 Euro gekauft. Ihr Verkäufer versicherte mir damals, das Gerät sei sehr robust, leicht zu reinigen und habe drei Jahre Garantie. Deshalb habe ich mich für dieses teure Modell entschieden.

Nach nur vier Monaten funktioniert die Maschine schon nicht mehr richtig. Sie macht laute Geräusche, der Kaffee läuft nur noch langsam durch und schmeckt bitter, obwohl ich sie immer nach der Anleitung gereinigt habe. Für ein Gerät in dieser Preisklasse ist das wirklich enttäuschend.

Als ich die Maschine gestern zurückbringen wollte, behauptete Ihr Mitarbeiter einfach, ich hätte sie bestimmt falsch gereinigt. Er hat sich das Gerät nicht einmal angesehen und sagte nur, eine Reparatur würde acht Wochen dauern. Damit bin ich überhaupt nicht einverstanden, denn ich habe Garantie und erwarte einen besseren Service.

Ich bestehe deshalb auf einem sofortigen Austausch des Geräts oder auf der Rückzahlung des Kaufpreises. Bitte antworten Sie mir innerhalb einer Woche, wie Sie das Problem lösen möchten.

Mit freundlichen Grüßen
Reda El Amrani`,
    modelNoteAr: "كلمة Garantie هي مفتاح هاد الشكوى: عندك ضمان، إذن المطالبة بالتبديل أو الاسترجاع منطقية. لاحظ صيغة ich bestehe auf + Dativ.",
  },
  {
    id: "b2-friend2-schreiben-trampolinpark-anfrage",
    level: "B2",
    titleAr: "استفسار: عيد ميلاد طفل في حديقة الترامبولين",
    situationDe: "Ihr Sohn wird nächsten Monat zehn Jahre alt. Sie möchten seinen Geburtstag mit zwölf Freunden im Trampolinpark „Jump & Fun“ feiern. Auf der Internetseite steht, dass es Geburtstagspakete mit Essen und Getränken gibt. Sie wissen aber nicht, was ein Paket pro Kind kostet, ob die Kinder spezielle Socken brauchen und ob ein Trainer die Gruppe betreut. Schreiben Sie eine Anfrage an den Trampolinpark.",
    leitpunkte: [
      "Erklären Sie den Anlass und wie viele Kinder kommen.",
      "Fragen Sie nach den Geburtstagspaketen und den Preisen.",
      "Fragen Sie nach Sicherheit, Socken und Betreuung durch einen Trainer.",
      "Fragen Sie, wie und bis wann Sie reservieren müssen.",
    ],
    minWords: 150,
    minutes: 30,
    phrases: [
      { de: "Mein Sohn wird nächsten Monat zehn Jahre alt.", ar: "ولدي غادي يكمل عشر سنين الشهر الجاي." },
      { de: "Wir möchten seinen Geburtstag bei Ihnen feiern.", ar: "بغينا نحتفلو بعيد ميلادو عندكم." },
      { de: "Was kostet ein Geburtstagspaket pro Kind?", ar: "شحال ثمن باقة عيد الميلاد لكل طفل؟" },
      { de: "Brauchen die Kinder spezielle Socken?", ar: "واش الأطفال خاصهم تقاشر خاصة؟" },
      { de: "Betreut ein Trainer die Gruppe?", ar: "واش كاين مدرب كيرافق المجموعة؟" },
      { de: "Bis wann müssen wir reservieren?", ar: "حتى لوقتاش خاصنا نحجزو؟" },
    ],
    kind: "Anfrage",
    register: "halbformell",
    modelAnswer: `Sehr geehrte Damen und Herren,

mein Sohn wird nächsten Monat zehn Jahre alt, und wir möchten seinen Geburtstag gern in Ihrem Trampolinpark „Jump & Fun“ feiern. Er würde zwölf Freunde einladen, die alle zwischen neun und elf Jahre alt sind. Als Termin passt uns am besten Samstag, der 21. März, am Nachmittag. Auf Ihrer Internetseite habe ich gelesen, dass Sie Geburtstagspakete mit Essen und Getränken anbieten.

Könnten Sie mir bitte erklären, was in so einem Paket enthalten ist? Wie lange dürfen die Kinder springen, und was kostet das Paket pro Kind? Dürfen wir außerdem einen eigenen Geburtstagskuchen mitbringen, oder müssen wir alles bei Ihnen bestellen?

Als Mutter ist mir die Sicherheit sehr wichtig. Brauchen die Kinder spezielle Socken, und können wir diese bei Ihnen kaufen? Betreut ein Trainer die Gruppe und erklärt den Kindern die Regeln, oder müssen die Eltern die ganze Zeit dabei bleiben?

Zuletzt würde ich gern wissen, wie ich reservieren kann und bis wann ich mich entscheiden muss. Ich freue mich auf Ihre Antwort.

Mit freundlichen Grüßen
Meryem Alaoui`,
    modelNoteAr: "في طلبات أعياد الميلاد ديما سول على الثمن لكل طفل، السلامة، وآخر أجل للحجز. هادو هما المعلومات اللي كيهمو أي والدين في الحقيقة.",
  },
];

export const EXTRA_FRIEND_G5_SPEAKING: SpeakingCard[] = [
  {
    id: "b2-friend2-sprechen-zucker-limonade",
    level: "B2",
    teil: 2,
    titleDe: "Zuckersteuer auf Limonade?",
    titleAr: "ضريبة على السكر في المشروبات الغازية؟",
    taskDe: "In vielen Ländern diskutiert man über eine Steuer auf zuckerhaltige Getränke wie Limonade und Cola. Befürworter sagen, so würden die Menschen gesünder leben. Gegner meinen, der Staat dürfe den Bürgern nicht vorschreiben, was sie trinken. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Vor- und Nachteile einer Zuckersteuer und sagen Sie Ihre eigene Meinung.",
    taskAr: "ناقش مع الشريك ديالك: واش خاص الدولة تفرض ضريبة على المشروبات اللي فيها السكر بحال الليموناضة والكولا باش الناس يعيشو بصحة أحسن، ولا هادشي تدخل في حرية المواطن؟ قول الرأي ديالك وعللو.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Einerseits … andererseits …", ar: "من جهة… ومن جهة أخرى…" },
      { de: "Befürworter argumentieren, dass …", ar: "المؤيدون كيقولو بلي…" },
      { de: "Dagegen spricht, dass …", ar: "اللي ضد هاد الفكرة هو…" },
      { de: "Meiner Meinung nach sollte der Staat …", ar: "في رأيي خاص الدولة…" },
      { de: "Was hältst du davon?", ar: "شنو رأيك في هادشي؟" },
      { de: "Da hast du recht, aber …", ar: "عندك الحق، ولكن…" },
    ],
    helpPoints: [
      "Gesundheit: Übergewicht und Diabetes bei Kindern",
      "Freiheit der Bürger und Verantwortung der Eltern",
      "Erfahrungen aus anderen Ländern",
      "Alternativen: Aufklärung in Schulen, weniger Werbung",
    ],
    modelAnswer: "Ich finde das Thema sehr interessant, weil Zucker in vielen Getränken versteckt ist. Einerseits spricht für eine Zuckersteuer, dass Limonade dann teurer wird und die Menschen vielleicht öfter Wasser trinken. Das wäre gut für die Gesundheit, besonders bei Kindern, die heute oft zu viel Zucker konsumieren und dadurch übergewichtig werden. Andererseits finde ich es problematisch, wenn der Staat den Bürgern vorschreibt, was sie trinken dürfen. Erwachsene sollten selbst entscheiden können, und eine Steuer trifft vor allem arme Familien. Meiner Meinung nach ist Aufklärung wichtiger als eine Steuer: In Schulen sollte man Kindern erklären, wie viel Zucker in einer Cola steckt, und die Werbung für süße Getränke sollte begrenzt werden. Eine kleine Steuer könnte aber trotzdem helfen, wenn das Geld in Sportprogramme für Kinder fließt. Was hältst du davon?",
    modelNoteAr: "في Teil 2 خاصك تعرض الإيجابيات والسلبيات بجوج، ومن بعد تعطي رأيك وتسول الشريك. عبارة einerseits … andererseits هي العمود الفقري ديال أي نقاش.",
  },
  {
    id: "b2-friend2-sprechen-insektensterben",
    level: "B2",
    teil: 2,
    titleDe: "Immer weniger Insekten – ein Problem?",
    titleAr: "اختفاء الحشرات: واش هادي مشكلة؟",
    taskDe: "Studien zeigen, dass es in Europa immer weniger Insekten gibt, zum Beispiel Bienen und Schmetterlinge. Manche Menschen finden das nicht schlimm, weil sie Insekten lästig finden. Andere warnen, dass ohne Insekten viele Pflanzen und Tiere nicht überleben können. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin, warum Insekten wichtig sind und was man zu ihrem Schutz tun kann.",
    taskAr: "ناقش مع الشريك: الحشرات بحال النحل والفراشات كينقصو بزاف. علاش هما مهمين للطبيعة والإنسان، وشنو نقدرو نديرو باش نحميوهم؟",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Viele Menschen unterschätzen, wie wichtig … ist.", ar: "بزاف ديال الناس كيستهينو بأهمية…" },
      { de: "Ohne Bienen gäbe es …", ar: "بلا نحل ما غاديش يكون…" },
      { de: "Ein Grund dafür ist …", ar: "واحد من الأسباب هو…" },
      { de: "Man könnte zum Beispiel …", ar: "ممكن مثلاً…" },
      { de: "Ich sehe das etwas anders, weil …", ar: "أنا كنشوفها بطريقة مختلفة حيت…" },
      { de: "Zusammenfassend kann man sagen, dass …", ar: "في الخلاصة نقدرو نقولو بلي…" },
    ],
    helpPoints: [
      "Bestäubung: Obst, Gemüse und Blumen brauchen Bienen",
      "Ursachen: Pestizide, weniger Wiesen und Blumen",
      "Folgen für Vögel und andere Tiere",
      "Lösungen: Blumen pflanzen, weniger Chemie in der Landwirtschaft",
    ],
    modelAnswer: "Meiner Meinung nach ist das Insektensterben ein ernstes Problem, auch wenn viele Menschen Insekten nur lästig finden. Ohne Bienen gäbe es viel weniger Obst und Gemüse, weil sie die Blüten bestäuben. Auch Vögel und andere Tiere brauchen Insekten als Nahrung. Ein Grund für das Sterben ist die moderne Landwirtschaft: Auf den Feldern werden viele Pestizide eingesetzt, und es gibt immer weniger Wiesen mit wilden Blumen. Aber auch in den Städten finden Insekten kaum noch Nahrung. Was kann man tun? Jeder kann auf dem Balkon Blumen pflanzen und auf chemische Mittel im Garten verzichten. Die Politik sollte außerdem die Bauern unterstützen, die ohne viel Chemie arbeiten. Ich denke, kleine Schritte von vielen Menschen können schon etwas verändern. Wie siehst du das?",
    modelNoteAr: "هنا كتشرح الأسباب والنتائج والحلول. كلمات بحال Bestäubung وPestizide كيبينو أن عندك مفردات الموضوع، وهادشي مهم بزاف في B2.",
  },
  {
    id: "b2-friend2-sprechen-drogenpraevention",
    level: "B2",
    teil: 2,
    titleDe: "Drogenprävention an Schulen",
    titleAr: "الوقاية من المخدرات في المدارس",
    taskDe: "Immer mehr Schulen bieten Programme zur Drogenprävention an, bei denen Ärzte, Polizisten oder ehemalige Süchtige mit den Schülern sprechen. Manche Eltern finden das gut, andere meinen, man solle mit Jugendlichen gar nicht über Drogen sprechen, weil sie sonst neugierig werden. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über Vor- und Nachteile solcher Programme.",
    taskAr: "ناقش مع الشريك: واش مزيان المدارس تنظم برامج للوقاية من المخدرات وتجيب أطباء أو مدمنين سابقين يهدرو مع التلاميذ، ولا هاد الهضرة غادي تخلي الشباب فضوليين أكثر؟",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Ich halte es für wichtig, dass …", ar: "كنعتبر مهم بلي…" },
      { de: "Jugendliche sollten wissen, welche Gefahren …", ar: "الشباب خاصهم يعرفو شنو هي الأخطار…" },
      { de: "Manche Eltern befürchten, dass …", ar: "بعض الوالدين كيخافو بلي…" },
      { de: "Aus meiner Sicht ist Schweigen gefährlicher als …", ar: "من وجهة نظري السكوت أخطر من…" },
      { de: "Es kommt darauf an, wie man …", ar: "كيعتمد على كيفاش…" },
      { de: "Stimmst du mir zu?", ar: "واش متافق معايا؟" },
    ],
    helpPoints: [
      "Aufklärung über Gefahren und Folgen von Drogen",
      "Gruppendruck unter Jugendlichen",
      "Rolle von Eltern, Lehrern und ehemaligen Süchtigen",
      "Angst, dass Schüler neugierig werden",
    ],
    modelAnswer: "Ich halte Drogenprävention an Schulen für sehr wichtig. Jugendliche sollten wissen, welche Gefahren von Drogen ausgehen, bevor sie zum ersten Mal damit in Kontakt kommen. Viele probieren Drogen nur wegen des Gruppendrucks, weil sie dazugehören wollen. Wenn ein ehemaliger Süchtiger ehrlich erzählt, wie sein Leben durch Drogen zerstört wurde, wirkt das stärker als jede Warnung im Lehrbuch. Manche Eltern befürchten, dass die Schüler durch solche Gespräche erst neugierig werden. Diese Angst kann ich verstehen, aber aus meiner Sicht ist Schweigen viel gefährlicher, denn die Jugendlichen finden ihre Informationen dann im Internet oder bei falschen Freunden. Entscheidend ist, dass die Programme altersgerecht sind und dass auch die Eltern einbezogen werden. Stimmst du mir zu?",
    modelNoteAr: "لاحظ كيفاش النموذج كيرد على الحجة المضادة (الخوف من الفضول) بلا ما يهاجمها. هاد الرد المؤدب على رأي الآخر هو مهارة أساسية في Teil 2.",
  },
  {
    id: "b2-friend2-sprechen-schoenheitsoperationen",
    level: "B2",
    teil: 2,
    titleDe: "Schönheitsoperationen – ja oder nein?",
    titleAr: "عمليات التجميل: نعم أم لا؟",
    taskDe: "Immer mehr Menschen lassen sich operieren, um schöner auszusehen, zum Beispiel die Nase oder die Lippen. In sozialen Medien sehen viele junge Menschen perfekte Gesichter und sind mit ihrem eigenen Aussehen unzufrieden. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin: Sind Schönheitsoperationen eine freie Entscheidung oder ein gefährlicher Trend?",
    taskAr: "ناقش مع الشريك: عمليات التجميل ولات منتشرة بزاف خصوصًا عند الشباب بسبب السوشيال ميديا. واش هادي حرية شخصية ولا ظاهرة خطيرة؟",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Jeder Mensch sollte selbst entscheiden, ob …", ar: "كل إنسان خاصو يقرر بنفسو واش…" },
      { de: "Das Problem ist, dass viele sich mit … vergleichen.", ar: "المشكلة هي أن بزاف كيقارنو راسهم مع…" },
      { de: "Eine Operation ist immer mit Risiken verbunden.", ar: "أي عملية فيها مخاطر." },
      { de: "Ich bin der Ansicht, dass …", ar: "أنا من الرأي بلي…" },
      { de: "Man sollte nicht vergessen, dass …", ar: "ما خاصناش ننساو بلي…" },
      { de: "Wie denkst du darüber?", ar: "شنو كتظن في هاد الموضوع؟" },
    ],
    helpPoints: [
      "Freiheit und Selbstbewusstsein",
      "Einfluss von sozialen Medien und Werbung",
      "Gesundheitliche Risiken und hohe Kosten",
      "Unterschied: medizinische Gründe oder nur Aussehen",
    ],
    modelAnswer: "Das ist ein schwieriges Thema. Einerseits sollte jeder erwachsene Mensch selbst entscheiden dürfen, was er mit seinem Körper macht. Wenn jemand seit Jahren unter seiner Nase leidet und sich nach einer Operation wohler fühlt, kann das sein Selbstbewusstsein stärken. Andererseits sehe ich einen gefährlichen Trend: In sozialen Medien sehen junge Menschen nur perfekte Gesichter, die oft mit Filtern bearbeitet sind. Sie vergleichen sich damit und sind mit ihrem normalen Aussehen unzufrieden. Außerdem ist jede Operation mit Risiken verbunden und kostet viel Geld. Meiner Meinung nach sollte man Schönheitsoperationen nicht verbieten, aber Jugendliche unter 18 Jahren sollten sie nicht machen dürfen. Wichtiger ist, dass wir lernen, uns so zu akzeptieren, wie wir sind. Wie denkst du darüber?",
    modelNoteAr: "النموذج كيفرق بين الحرية الشخصية والضغط ديال السوشيال ميديا، وكيقترح حل وسط (منع القاصرين). الحل الوسط كيبين نضج في النقاش.",
  },
  {
    id: "b2-friend2-sprechen-handy-grundschule",
    level: "B2",
    teil: 2,
    titleDe: "Handys in der Grundschule",
    titleAr: "الهواتف في المدرسة الابتدائية",
    taskDe: "Viele Grundschulen verbieten Handys im Unterricht und auf dem Schulhof. Manche Eltern sind dafür, weil die Kinder sich besser konzentrieren und mehr miteinander spielen. Andere Eltern möchten, dass ihre Kinder ein Handy haben, damit sie sie jederzeit erreichen können. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Vor- und Nachteile eines Handyverbots.",
    taskAr: "ناقش مع الشريك: واش خاص يمنعو الهواتف في المدرسة الابتدائية باش الأطفال يركزو ويلعبو مع بعضياتهم، ولا الوالدين خاصهم يقدرو يوصلو لولادهم في أي وقت؟",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Kinder in diesem Alter brauchen noch kein Handy, weil …", ar: "الأطفال في هاد السن مازال ما خاصهمش هاتف حيت…" },
      { de: "Ein Verbot hat den Vorteil, dass …", ar: "المنع عندو ميزة بلي…" },
      { de: "Eltern machen sich Sorgen und möchten …", ar: "الوالدين كيقلقو وبغاو…" },
      { de: "Als Kompromiss könnte man …", ar: "كحل وسط ممكن…" },
      { de: "Früher ging es auch ohne …", ar: "شحال هادي كانت الحياة بلا…" },
      { de: "Was wäre deine Lösung?", ar: "شنو غادي يكون الحل ديالك؟" },
    ],
    helpPoints: [
      "Konzentration im Unterricht und Spielen in der Pause",
      "Sicherheit: Eltern wollen ihre Kinder erreichen",
      "Mobbing und ungeeignete Inhalte im Internet",
      "Kompromiss: Handy bleibt im Ranzen oder beim Lehrer",
    ],
    modelAnswer: "Ich bin für ein Handyverbot in der Grundschule. Kinder zwischen sechs und zehn Jahren brauchen noch kein eigenes Smartphone. Ohne Handy konzentrieren sie sich im Unterricht besser, und in der Pause spielen sie miteinander, statt auf einen Bildschirm zu schauen. Außerdem gibt es weniger Mobbing über Nachrichten und Fotos. Ich verstehe aber auch die Eltern, die sich Sorgen machen und ihre Kinder nach der Schule erreichen möchten. Früher ging das auch ohne Handy, aber heute haben viele Eltern Angst. Als Kompromiss könnte man erlauben, dass die Kinder ein einfaches Handy im Ranzen haben, das während der Schulzeit ausgeschaltet bleibt. So sind sie auf dem Schulweg erreichbar, aber der Unterricht wird nicht gestört. Was wäre deine Lösung?",
    modelNoteAr: "هاد الموضوع قريب من الحياة اليومية، والمصحح كيبغي أمثلة شخصية صغيرة. الحل الوسط في الأخير (هاتف مطفي في المحفظة) كيعطي نهاية قوية.",
  },
  {
    id: "b2-friend2-sprechen-bilder-social-media",
    level: "B2",
    teil: 2,
    titleDe: "Fotos von Kindern in sozialen Medien",
    titleAr: "صور الأطفال في السوشيال ميديا",
    taskDe: "Viele Eltern stellen Fotos ihrer Kinder in sozialen Medien online, zum Beispiel vom Geburtstag oder aus dem Urlaub. Manche finden das normal und möchten ihre Freude mit Freunden teilen. Andere warnen, dass die Kinder später selbst entscheiden sollten, welche Bilder von ihnen im Internet sind. Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über dieses Thema.",
    taskAr: "ناقش مع الشريك: الوالدين كينشرو صور ولادهم في السوشيال ميديا. واش هادشي عادي ولا خاص الأطفال يقررو بنفسهم من بعد شنو يتنشر عليهم؟",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Ich kann verstehen, dass Eltern … teilen möchten.", ar: "كنقدر نفهم بلي الوالدين بغاو يشاركو…" },
      { de: "Aber man sollte bedenken, dass …", ar: "ولكن خاصنا نفكرو بلي…" },
      { de: "Was einmal im Internet ist, bleibt …", ar: "اللي تحط في الإنترنت كيبقى…" },
      { de: "Kinder haben ein Recht auf ihre Privatsphäre.", ar: "الأطفال عندهم حق في الخصوصية ديالهم." },
      { de: "Meiner Ansicht nach sollten Eltern vorher fragen, ob …", ar: "في نظري خاص الوالدين يسولو قبل واش…" },
      { de: "Siehst du das auch so?", ar: "واش كتشوفها حتى نتا هكذا؟" },
    ],
    helpPoints: [
      "Freude mit Familie und Freunden teilen",
      "Privatsphäre und Rechte der Kinder",
      "Gefahren: Fremde sehen die Fotos, Mobbing in der Schule",
      "Lösungen: private Gruppen, Gesichter nicht zeigen",
    ],
    modelAnswer: "Ich kann gut verstehen, dass Eltern Fotos ihrer Kinder teilen möchten. Sie sind stolz und wollen ihre Freude mit der Familie und mit Freunden teilen, die weit weg wohnen. Aber man sollte bedenken, dass ein Foto im Internet fast nie wieder verschwindet. Das Kind kann später in der Schule ausgelacht werden, weil peinliche Bilder von ihm kursieren. Außerdem wissen wir nicht, wer diese Fotos alles sieht und speichert. Meiner Ansicht nach haben auch kleine Kinder ein Recht auf ihre Privatsphäre. Eltern sollten deshalb nur wenige Fotos in privaten Gruppen teilen und keine Bilder posten, auf denen das Kind nackt ist oder weint. Ältere Kinder sollte man vorher fragen, ob sie mit dem Foto einverstanden sind. Siehst du das auch so?",
    modelNoteAr: "هنا كتوازن بين فرحة الوالدين وحق الطفل في الخصوصية. عبارة ein Recht auf etwas haben مفيدة في بزاف ديال مواضيع النقاش.",
  },
  {
    id: "b2-friend2-sprechen-umwelt-aktionstag",
    level: "B2",
    teil: 3,
    titleDe: "Einen Umwelt-Aktionstag planen",
    titleAr: "تنظيم يوم للبيئة في الحي",
    taskDe: "Sie möchten mit Ihrem Partner / Ihrer Partnerin in Ihrem Stadtteil einen Umwelt-Aktionstag organisieren. Die Nachbarn sollen zusammen den Park aufräumen und neue Bäume pflanzen. Planen Sie gemeinsam: Wann soll der Aktionstag stattfinden? Wie informieren Sie die Nachbarn? Was brauchen Sie an Material? Wer übernimmt welche Aufgabe?",
    taskAr: "خطط مع الشريك ليوم بيئي في الحي: تنظيف الحديقة وزرع أشجار جديدة. اتفقو على التاريخ، كيفاش تعلمو الجيران، شنو خاصكم من أدوات، وشكون يدير شنو.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Ich schlage vor, dass wir …", ar: "كنقترح بلي نديرو…" },
      { de: "Wie wäre es mit einem Samstag im Frühling?", ar: "شنو رأيك في سبت في الربيع؟" },
      { de: "Wir könnten Plakate aufhängen und …", ar: "ممكن نعلقو ملصقات و…" },
      { de: "Wer kümmert sich um …?", ar: "شكون غادي يتكلف بـ…؟" },
      { de: "Das ist eine gute Idee, aber wir brauchen auch …", ar: "هادي فكرة مزيانة، ولكن خاصنا حتى…" },
      { de: "Dann sind wir uns einig: …", ar: "إذن متافقين: …" },
    ],
    helpPoints: [
      "Termin: Samstag im Frühling, Beginn um 10 Uhr",
      "Werbung: Plakate, Nachricht in der Nachbarschaftsgruppe",
      "Material: Handschuhe, Müllsäcke, Schaufeln, junge Bäume",
      "Aufgaben: Erlaubnis der Stadt, Getränke und Essen organisieren",
    ],
    modelAnswer: "Also, ich schlage vor, dass wir den Aktionstag an einem Samstag im Frühling machen, zum Beispiel am 18. April. Dann ist das Wetter hoffentlich gut, und viele Nachbarn haben frei. Wir könnten um 10 Uhr im Park beginnen. Was hältst du davon? Damit viele Leute kommen, hängen wir Plakate im Supermarkt und in der Schule auf und schreiben eine Nachricht in unsere Nachbarschaftsgruppe. Wir brauchen Handschuhe, Müllsäcke und Schaufeln. Die jungen Bäume könnte uns die Stadt kostenlos geben, dafür müssen wir aber vorher eine Erlaubnis beantragen. Ich könnte mich um die Erlaubnis und die Plakate kümmern. Könntest du Getränke und ein paar Sandwiches für die Helfer organisieren? Am Ende machen wir ein gemeinsames Foto für die Zeitung. Dann sind wir uns einig, oder?",
    modelNoteAr: "في Teil 3 خاصك تقترح وتسول الشريك وتقسم المهام، ماشي غير تهضر بوحدك. عبارات بحال Wer kümmert sich um …? ضرورية في أي تخطيط.",
  },
  {
    id: "b2-friend2-sprechen-geld-flohmarkt",
    level: "B2",
    teil: 3,
    titleDe: "Einen Flohmarkt für einen guten Zweck planen",
    titleAr: "تنظيم سوق خيري لجمع المال",
    taskDe: "Ihr Deutschkurs möchte Geld für eine Kinderbibliothek sammeln. Sie und Ihr Partner / Ihre Partnerin sollen einen Flohmarkt organisieren, auf dem Bücher, Kleidung und Spielsachen verkauft werden. Planen Sie gemeinsam: Wann und wo findet der Flohmarkt statt? Wie bekommen Sie die Sachen zum Verkaufen? Wie machen Sie Werbung? Was passiert mit dem Geld?",
    taskAr: "خطط مع الشريك لسوق خيري (Flohmarkt) باش تجمعو فلوس لمكتبة أطفال: التاريخ والمكان، منين تجيبو السلعة، كيفاش تديرو الإعلان، وشنو تديرو بالفلوس.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Wir brauchen einen Ort, an dem viele Menschen vorbeikommen.", ar: "خاصنا بلاصة كيدوزو منها بزاف ديال الناس." },
      { de: "Jeder aus dem Kurs könnte … mitbringen.", ar: "كل واحد من الدورة يقدر يجيب…" },
      { de: "Die Preise sollten nicht zu hoch sein, weil …", ar: "الأثمنة ما خاصهاش تكون عالية حيت…" },
      { de: "Wir könnten auch Kuchen verkaufen, um …", ar: "ممكن حتى نبيعو الحلوى باش…" },
      { de: "Einverstanden. Und wer macht …?", ar: "متافق. وشكون غادي يدير…؟" },
      { de: "Am Ende zählen wir das Geld gemeinsam.", ar: "في الأخير كنحسبو الفلوس بجوج." },
    ],
    helpPoints: [
      "Ort und Termin: Schulhof am Samstagvormittag",
      "Sachen sammeln: Bücher, Kleidung, Spielsachen von den Kursteilnehmern",
      "Werbung: Plakate, soziale Medien, Zeitung",
      "Ziel: Geld für neue Kinderbücher, Rest spenden",
    ],
    modelAnswer: "Ich denke, wir sollten den Flohmarkt an einem Samstagvormittag auf dem Schulhof machen, weil dort viele Familien vorbeikommen. Jeder aus unserem Deutschkurs könnte Bücher, Kleidung und Spielsachen mitbringen, die er nicht mehr braucht. Die Sachen sammeln wir eine Woche vorher in der Schule und sortieren sie gemeinsam. Die Preise sollten nicht zu hoch sein, damit wirklich viele Leute etwas kaufen. Außerdem könnten wir Kuchen und Kaffee verkaufen, um noch mehr Geld zu sammeln. Für die Werbung mache ich Plakate und poste die Einladung in den sozialen Medien. Könntest du die Tische bei der Schule reservieren? Am Ende zählen wir das Geld gemeinsam und kaufen davon neue Kinderbücher für die Bibliothek. Wenn etwas übrig bleibt, spenden wir es an den Kindergarten. Bist du damit einverstanden?",
    modelNoteAr: "لاحظ تقسيم المهام بسؤال مباشر للشريك: Könntest du …? وفي الأخير تأكيد الاتفاق. هاد التفاعل هو اللي كيفرق بين نقطة مزيانة ونقطة ضعيفة في Teil 3.",
  },
  {
    id: "b2-friend2-sprechen-sportfest",
    level: "B2",
    teil: 3,
    titleDe: "Ein Sportfest für die Nachbarschaft planen",
    titleAr: "تنظيم مهرجان رياضي للحي",
    taskDe: "Sie möchten mit Ihrem Partner / Ihrer Partnerin ein kleines Sportfest für die Menschen in Ihrer Nachbarschaft organisieren, damit sich die Nachbarn besser kennenlernen. Planen Sie gemeinsam: Welche Sportarten bieten Sie an? Wann und wo findet das Fest statt? Was brauchen Sie? Wie laden Sie die Nachbarn ein?",
    taskAr: "خطط مع الشريك لمهرجان رياضي صغير في الحي باش الجيران يتعارفو: شنو الرياضات، إمتى وفين، شنو خاصكم، وكيفاش تعرضو على الناس.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Das Ziel ist, dass die Nachbarn sich kennenlernen.", ar: "الهدف هو أن الجيران يتعارفو." },
      { de: "Wir sollten Sportarten wählen, die jeder machen kann.", ar: "خاصنا نختارو رياضات يقدر يديرها أي واحد." },
      { de: "Für die Kinder könnten wir … organisieren.", ar: "للأطفال ممكن ننظمو…" },
      { de: "Was meinst du: Brauchen wir eine Erlaubnis?", ar: "شنو رأيك: واش خاصنا ترخيص؟" },
      { de: "Ich übernehme die Einladungen, und du …?", ar: "أنا نتكلف بالدعوات، ونتا…؟" },
      { de: "Gut, dann fassen wir zusammen: …", ar: "مزيان، إذن نلخصو: …" },
    ],
    helpPoints: [
      "Sportarten: Fußball, Volleyball, Lauf für Kinder, Yoga",
      "Ort: Wiese im Park, Sonntag im Sommer",
      "Material: Bälle, Netze, Wasser, kleine Preise",
      "Einladung: Zettel in Briefkästen, Plakat am Spielplatz",
    ],
    modelAnswer: "Ich finde, wir sollten das Sportfest an einem Sonntag im Sommer auf der Wiese im Park machen. Das Ziel ist ja, dass sich die Nachbarn kennenlernen und zusammen Spaß haben. Deshalb sollten wir Sportarten wählen, die jeder machen kann, zum Beispiel Volleyball und ein kleines Fußballturnier. Für die Kinder organisieren wir einen kurzen Lauf und Spiele mit dem Ball. Morgens könnten wir mit Yoga für alle beginnen, das ist entspannend. Wir brauchen Bälle, ein Netz, genug Wasser und kleine Preise für die Gewinner, zum Beispiel Medaillen aus Schokolade. Ich übernehme die Einladungen und werfe Zettel in die Briefkästen. Könntest du dich um die Bälle und das Netz kümmern? Und wir müssen vorher bei der Stadt fragen, ob wir eine Erlaubnis für die Wiese brauchen. Gut, dann fassen wir zusammen: Sonntag im Park, Sport für alle und gute Stimmung.",
    modelNoteAr: "النموذج كيبدا بالهدف (تعارف الجيران) وكيختار رياضات مناسبة للهدف. ملي كتربط الاختيارات بالهدف، التخطيط كيبان منطقي ومقنع.",
  },
  {
    id: "b2-friend2-sprechen-weihnachten-stress",
    level: "B2",
    teil: 3,
    titleDe: "Weihnachten ohne Stress feiern",
    titleAr: "الاحتفال بعيد الميلاد بلا توتر",
    taskDe: "Viele Menschen sind vor Weihnachten gestresst, weil sie Geschenke kaufen, kochen und die Wohnung dekorieren müssen. Sie möchten mit Ihrem Partner / Ihrer Partnerin ein entspanntes Weihnachtsfest für Ihre Freunde organisieren. Planen Sie gemeinsam: Wie vermeiden Sie Stress beim Einkaufen? Was gibt es zu essen? Welche Geschenke machen Sie? Wie gestalten Sie den Abend?",
    taskAr: "خطط مع الشريك لحفلة عيد ميلاد هادئة مع الأصدقاء بلا توتر: كيفاش تتفاداو ضغط التسوق، شنو غادي تاكلو، شنو الهدايا، وكيفاش غادي تكون السهرة.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Damit es nicht stressig wird, sollten wir …", ar: "باش ما يكونش توتر، خاصنا…" },
      { de: "Statt teurer Geschenke könnten wir …", ar: "بدل الهدايا الغالية ممكن…" },
      { de: "Jeder bringt etwas zu essen mit, dann …", ar: "كل واحد يجيب شي حاجة ياكلها، هكذا…" },
      { de: "Wir fangen früh an, damit …", ar: "كنبداو بكري باش…" },
      { de: "Hast du noch eine Idee für …?", ar: "واش عندك فكرة أخرى لـ…؟" },
      { de: "Ich glaube, so wird es ein schöner Abend.", ar: "كنظن هكذا غادي تكون سهرة زوينة." },
    ],
    helpPoints: [
      "Früh einkaufen und eine Liste machen",
      "Essen: jeder bringt ein Gericht mit",
      "Geschenke: selbst gemacht oder Wichteln mit kleinem Budget",
      "Abend: Musik, Spiele, Spaziergang statt Fernsehen",
    ],
    modelAnswer: "Damit Weihnachten nicht stressig wird, sollten wir schon Anfang Dezember mit der Planung anfangen und eine Liste machen. Ich schlage vor, dass jeder Freund ein Gericht mitbringt. Dann muss niemand stundenlang allein in der Küche stehen, und wir haben trotzdem ein großes, leckeres Essen. Statt teurer Geschenke machen wir Wichteln: Jeder zieht einen Namen und kauft ein kleines Geschenk für höchstens zehn Euro. Das ist lustig und schont den Geldbeutel. Die Dekoration machen wir einfach selbst, zum Beispiel mit Kerzen und Tannenzweigen aus dem Wald. Am Abend hören wir Musik, spielen ein Brettspiel und machen einen Spaziergang durch die beleuchteten Straßen, statt die ganze Zeit fernzusehen. Hast du noch eine Idee für den Abend? Ich glaube, so wird es ein ruhiges und schönes Fest.",
    modelNoteAr: "كلمة Wichteln (تبادل هدايا صغيرة بالقرعة) وكلمة Geldbeutel schonen مفردات ألمانية أصيلة. في Teil 3 الاقتراحات العملية البسيطة أحسن من الأفكار الكبيرة.",
  },
  {
    id: "b2-friend2-sprechen-kaffee-verkostung",
    level: "B2",
    teil: 3,
    titleDe: "Eine Kaffeeverkostung organisieren",
    titleAr: "تنظيم تذوق قهوة للأصدقاء",
    taskDe: "Sie und Ihr Partner / Ihre Partnerin trinken gern Kaffee und möchten für Ihre Freunde eine kleine Kaffeeverkostung organisieren. Dabei sollen verschiedene Kaffeesorten aus unterschiedlichen Ländern probiert werden. Planen Sie gemeinsam: Wo findet die Verkostung statt? Welche Kaffeesorten kaufen Sie? Was gibt es dazu zu essen? Wie laden Sie die Freunde ein?",
    taskAr: "خطط مع الشريك لجلسة تذوق قهوة مع الأصدقاء: فين غادي تكون، شنو أنواع القهوة من بلدان مختلفة، شنو يتكال معها، وكيفاش تعرضو على الأصدقاء.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Wir könnten Kaffeesorten aus drei Ländern probieren.", ar: "ممكن نجربو قهوة من ثلاثة بلدان." },
      { de: "Wichtig ist, dass wir die Sorten vergleichen können.", ar: "المهم هو أننا نقدرو نقارنو الأنواع." },
      { de: "Dazu passt am besten …", ar: "اللي كيناسب معها أكثر هو…" },
      { de: "Wir sollten nicht zu viele Sorten nehmen, weil …", ar: "ما خاصناش ناخدو أنواع بزاف حيت…" },
      { de: "Wer bringt die Kaffeemaschine mit?", ar: "شكون غادي يجيب آلة القهوة؟" },
      { de: "Dann schreibe ich die Einladungen.", ar: "إذن أنا نكتب الدعوات." },
    ],
    helpPoints: [
      "Ort: zu Hause oder in einem kleinen Café",
      "Sorten: Kaffee aus Äthiopien, Brasilien und Vietnam",
      "Dazu: Kuchen, Wasser zum Neutralisieren, kleine Karten zum Bewerten",
      "Einladung: Nachricht mit Termin, maximal acht Personen",
    ],
    modelAnswer: "Ich schlage vor, dass wir die Kaffeeverkostung bei mir zu Hause machen, an einem Samstagnachmittag. Wir laden höchstens acht Freunde ein, damit es gemütlich bleibt. Wir könnten Kaffeesorten aus drei Ländern probieren, zum Beispiel aus Äthiopien, Brasilien und Vietnam. Wichtig ist, dass wir die Sorten gut vergleichen können: Welche ist stark, welche schmeckt eher fruchtig? Wir sollten nicht zu viele Sorten nehmen, weil man sonst den Geschmack nicht mehr unterscheiden kann und nicht schlafen kann. Dazu gibt es Kuchen und Wasser, und jeder bekommt eine kleine Karte, auf der er seine Lieblingssorte notieren kann. Ich kaufe den Kaffee in einem speziellen Geschäft in der Innenstadt. Könntest du den Kuchen backen und deine Kaffeemaschine mitbringen? Dann schreibe ich die Einladungen an unsere Freunde.",
    modelNoteAr: "التفاصيل الصغيرة (بطاقة تقييم، ماء بين الأنواع) كتخلي الخطة حقيقية. ولاحظ التعليل بـweil في كل اختيار تقريبًا.",
  },
  {
    id: "b2-friend2-sprechen-oesterreich-reise",
    level: "B2",
    teil: 3,
    titleDe: "Eine Reise nach Österreich planen",
    titleAr: "التخطيط لرحلة إلى النمسا",
    taskDe: "Sie möchten mit Ihrem Partner / Ihrer Partnerin eine Woche Urlaub in Österreich machen. Sie interessieren sich für Städte, aber auch für die Berge und die Natur. Planen Sie gemeinsam: Welche Orte besuchen Sie? Wie reisen Sie dorthin? Wo übernachten Sie? Was möchten Sie dort unternehmen?",
    taskAr: "خطط مع الشريك لرحلة سيمانة في النمسا: شنو المدن والبلايص، كيفاش تسافرو، فين تباتو، وشنو الأنشطة اللي بغيتو تديرو.",
    points: 25,
    prepMinutes: 20,
    speakMinutes: 5,
    redemittel: [
      { de: "Ich würde gern zuerst nach Wien fahren, weil …", ar: "بغيت نمشي أولاً لفيينا حيت…" },
      { de: "Danach könnten wir in die Berge fahren.", ar: "من بعد ممكن نمشيو للجبال." },
      { de: "Mit dem Zug ist es bequemer als mit dem Auto.", ar: "بالقطار أريح من السيارة." },
      { de: "Wir sollten ein Hotel in der Nähe vom Bahnhof suchen.", ar: "خاصنا نقلبو على فندق قريب من المحطة." },
      { de: "Was hältst du von einem Ausflug nach …?", ar: "شنو رأيك في رحلة لـ…؟" },
      { de: "Dann buche ich die Tickets diese Woche.", ar: "إذن نحجز التذاكر هاد السيمانة." },
    ],
    helpPoints: [
      "Route: Wien (Kultur), Salzburg, dann Berge in Tirol",
      "Anreise: Zug, Tickets früh buchen",
      "Unterkunft: kleines Hotel oder Pension mit Frühstück",
      "Aktivitäten: Museen, Wandern, typisches Essen probieren",
    ],
    modelAnswer: "Also, ich würde gern zuerst für drei Tage nach Wien fahren, weil es dort viele Museen, schöne alte Gebäude und berühmte Cafés gibt. Danach könnten wir mit dem Zug nach Salzburg fahren und uns die Altstadt ansehen. Die letzten drei Tage verbringen wir in den Bergen in Tirol, wo wir wandern und die frische Luft genießen können. Mit dem Zug ist die Reise bequemer als mit dem Auto, und wir sehen unterwegs die Landschaft. Wir sollten kleine Hotels oder Pensionen in der Nähe vom Bahnhof suchen, am besten mit Frühstück, damit wir morgens keine Zeit verlieren. In Wien möchte ich unbedingt ein Stück Sachertorte probieren. Was hältst du von einem Ausflug zu einem See in den Bergen? Wenn du einverstanden bist, buche ich die Zugtickets noch diese Woche, weil sie dann billiger sind.",
    modelNoteAr: "خطة الرحلة مرتبة بالأيام والمدن، وكل اختيار معلل. هكذا كيبان التخطيط منظم، وهو المطلوب في Teil 3.",
  },
];
