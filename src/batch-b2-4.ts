// الدفعة الرابعة B2 — Hören: 4 مجموعات كاملة أصلية بصيغة telc B2 الحقيقية
// Teil 1: 6 أخبار إذاعية و5 عبارات (30 ثانية قراءة) · Teil 2: مقابلة و10 عبارات (60 ثانية)
// Teil 3: 5 إعلانات قصيرة و5 عبارات · كل نص يُسمع مرة واحدة في الامتحان · 20 سؤالًا / 75 نقطة
// النصوص أصلية مكتوبة للمنصة وتُقرأ بصوت ألماني مولّد في المتصفح — ليست تسجيلات telc ولا بشرية.
// كل مفتاح رُوجع بحلّ مستقل اعتمادًا على النص المكتوب؛ العبارة الخاطئة يناقضها النص صراحة.
import type { Exercise } from "./content";

const RF = ["richtig", "falsch"];
type Q = [prompt: string, richtig: boolean, explainAr: string];

const META: Record<number, { titleAr: string; instructionAr: string; instructionDe: string; minutes: number }> = {
  1: {
    titleAr: "أخبار إذاعية — الفهم العام",
    instructionAr: "ستسمع 6 أخبار قصيرة، وعندك 5 عبارات فقط: خبر واحد بلا عبارة. اقرأ العبارات أولًا (30 ثانية في الامتحان)، ثم استمع مرة واحدة وقرّر: richtig أم falsch؟",
    instructionDe: "Sie hören sechs Nachrichten. Dazu lösen Sie fünf Aufgaben. Sie hören die Nachrichten nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 30 Sekunden Zeit.",
    minutes: 5,
  },
  2: {
    titleAr: "مقابلة إذاعية — فهم التفاصيل",
    instructionAr: "اقرأ العبارات العشر أولًا (60 ثانية في الامتحان)، ثم استمع إلى المقابلة مرة واحدة. العبارات مرتبة بنفس ترتيب المعلومات في الحوار.",
    instructionDe: "Sie hören ein Interview. Dazu lösen Sie zehn Aufgaben. Sie hören das Interview nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind. Lesen Sie jetzt die Aussagen. Sie haben dafür 60 Sekunden Zeit.",
    minutes: 7,
  },
  3: {
    titleAr: "إعلانات قصيرة — الفهم الانتقائي",
    instructionAr: "ستسمع 5 إعلانات قصيرة (محطة، رسالة صوتية، تنبيهات). ركّز على الأسماء والأرقام والأوقات، واستمع مرة واحدة كما في الامتحان.",
    instructionDe: "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.",
    minutes: 6,
  },
};

function hoeren(set: number, teil: 1 | 2 | 3, themeAr: string, audio: string[], qs: Q[]): Exercise {
  const meta = META[teil]!;
  return {
    id: `b2-batch4-set${set}-teil${teil}`,
    level: "B2", section: "Hören", teil,
    titleAr: `المجموعة ${set} · Teil ${teil} — ${meta.titleAr} (${themeAr})`,
    instructionAr: meta.instructionAr,
    instructionDe: meta.instructionDe,
    minutes: meta.minutes, points: 25,
    audio,
    audioNoteAr: "الصوت مولّد آليًا من نص أصلي للمنصة، ماشي تسجيل telc. في الامتحان الحقيقي: مرة واحدة فقط.",
    questions: qs.map(([prompt, richtig, explainAr], i) => ({
      prompt: `${i + 1}. ${prompt}`, options: RF, answer: richtig ? 0 : 1, explainAr,
    })),
  };
}

export const BATCH4_B2: Exercise[] = [
  // ================= المجموعة 1: عمل · سكن · صحة =================
  hoeren(1, 1, "عمل وسكن وصحة", [
    "Nachricht eins: Die Zahl der Arbeitslosen in Deutschland ist im vergangenen Monat gesunken. Rund vierzigtausend Menschen weniger waren ohne Arbeit als im Monat davor. Die Arbeitslosenquote liegt jetzt bei fünf Komma acht Prozent.",
    "Nachricht zwei: Wohnen in Großstädten wird weiter teurer. Die Mieten stiegen im vergangenen Jahr um durchschnittlich vier Prozent. Am stärksten war der Anstieg in Berlin, wo neue Verträge besonders teuer sind.",
    "Nachricht drei: Ärzte warnen vor einer frühen Grippewelle in diesem Winter. Sie empfehlen eine Impfung, besonders für Menschen über sechzig und für chronisch Kranke. Die Impfung ist in den meisten Praxen ab sofort möglich.",
    "Nachricht vier: Die Bahn setzt ab Dezember zusätzliche Nachtzüge zwischen Hamburg und München ein. Damit reagiert das Unternehmen auf die stark gestiegene Nachfrage nach klimafreundlichen Reisen.",
    "Nachricht fünf: Die Stadt will in den nächsten zwei Jahren fünfhundert neue Bäume pflanzen. Sie sollen im Sommer Schatten spenden und die Luft verbessern. Bürger können online Vorschläge für Standorte machen.",
    "Nachricht sechs: In zwanzig Städten testen Bibliotheken zurzeit, ob sich eine Öffnung am Sonntag lohnt. Das Pilotprojekt läuft ein Jahr. Danach entscheiden die Städte, ob sie die Sonntagsöffnung dauerhaft einführen.",
  ], [
    ["Die Zahl der Arbeitslosen ist gestiegen.", false, "النص يقول «ist ... gesunken» أي نقصت، و«vierzigtausend Menschen weniger». العبارة تقول العكس، إذن falsch."],
    ["In Berlin stiegen die Mieten am stärksten.", true, "الجملة المفتاحية: «Am stärksten war der Anstieg in Berlin». إذن richtig."],
    ["Die Grippeimpfung wird nur für Kinder empfohlen.", false, "التوصية خصوصًا «für Menschen über sechzig und für chronisch Kranke» — ماشي غير الأطفال. إذن falsch."],
    ["Die Stadt pflanzt fünfhundert neue Bäume.", true, "سمعت «fünfhundert neue Bäume pflanzen» حرفيًا. إذن richtig."],
    ["Alle Bibliotheken in Deutschland öffnen jetzt sonntags.", false, "غير مشروع تجريبي: «In zwanzig Städten testen Bibliotheken» لمدة سنة. كلمة «alle» هي الفخ. إذن falsch."],
  ]),
  hoeren(1, 2, "مقابلة مع مديرة روضة", [
    "Moderator: Frau Haddad, Sie leiten seit zwei Jahren eine Kindertagesstätte in Essen. Wie viele Kinder betreuen Sie dort?",
    "Frau Haddad: Wir haben fünfundsiebzig Kinder in vier Gruppen, und wir sind vierzehn Erzieherinnen und Erzieher.",
    "Moderator: Sie sind mit neunzehn Jahren aus dem Libanon nach Deutschland gekommen. War Erzieherin Ihr Traumberuf?",
    "Frau Haddad: Ehrlich gesagt nein. Ich wollte Ärztin werden, aber mein Abschluss wurde hier nicht anerkannt. Also habe ich eine Ausbildung zur Erzieherin gemacht. Am Anfang war ich enttäuscht, aber heute bin ich sehr glücklich mit meinem Beruf.",
    "Moderator: Was war am Anfang am schwersten für Sie?",
    "Frau Haddad: Ganz klar die Sprache, besonders die Gespräche mit den Eltern. Da braucht man viele Fachwörter und muss auch diplomatisch sein. Meine Kollegen haben mir viel geholfen, und abends habe ich einen Deutschkurs bis zum Niveau B2 besucht.",
    "Moderator: Heute sprechen Sie fließend Deutsch. Was raten Sie anderen, die neu hier sind?",
    "Frau Haddad: Sprecht jeden Tag, auch mit Fehlern. Wer wartet, bis alles perfekt ist, spricht nie. Und Kinder sind die besten Lehrer: Sie korrigieren ehrlich und lachen mit einem, nicht über einen.",
    "Moderator: Der Personalmangel in Kitas ist ein großes Thema. Gilt das auch für Ihre Einrichtung?",
    "Frau Haddad: Leider ja. Zwei Stellen sind seit Monaten unbesetzt. Manchmal müssen wir Gruppen zusammenlegen. Aber wir schließen nie früher, denn die Eltern verlassen sich auf uns.",
    "Moderator: Was wünschen Sie sich von der Politik?",
    "Frau Haddad: Eine bessere Bezahlung und kleinere Gruppen. Geld allein reicht nicht: Wer fünfundzwanzig Kinder allein betreut, kann keinem Kind wirklich gerecht werden.",
    "Moderator: Und was ist Ihr persönlicher Plan für die Zukunft?",
    "Frau Haddad: Nächstes Jahr beginne ich berufsbegleitend ein Studium der Sozialpädagogik. Ärztin werde ich nicht mehr, aber vielleicht bilde ich später selbst Erzieherinnen und Erzieher aus.",
  ], [
    ["Frau Haddad leitet die Kita seit fünf Jahren.", false, "قال المقدّم «seit zwei Jahren» — عامان ماشي خمسة. falsch."],
    ["In der Kita werden fünfundsiebzig Kinder betreut.", true, "«Wir haben fünfundsiebzig Kinder in vier Gruppen». richtig."],
    ["Erzieherin war von Anfang an ihr Traumberuf.", false, "قالت «Ehrlich gesagt nein. Ich wollte Ärztin werden». falsch."],
    ["Ihr Abschluss wurde in Deutschland nicht anerkannt.", true, "«mein Abschluss wurde hier nicht anerkannt» — لهذا بدّلت المهنة. richtig."],
    ["Am Anfang waren die Gespräche mit den Eltern besonders schwer.", true, "«besonders die Gespräche mit den Eltern» بسبب المصطلحات والدبلوماسية. richtig."],
    ["Sie rät, erst zu sprechen, wenn man keine Fehler mehr macht.", false, "نصيحتها العكس: «Sprecht jeden Tag, auch mit Fehlern». falsch."],
    ["In ihrer Kita sind alle Stellen besetzt.", false, "«Zwei Stellen sind seit Monaten unbesetzt». falsch."],
    ["Die Kita schließt wegen des Personalmangels manchmal früher.", false, "«wir schließen nie früher» — أبدًا، لأن الوالدين يعتمدون عليهم. falsch."],
    ["Sie wünscht sich von der Politik nur mehr Geld.", false, "طلبت شيئين: «bessere Bezahlung und kleinere Gruppen»، وقالت «Geld allein reicht nicht». falsch."],
    ["Sie möchte später vielleicht selbst Erzieher ausbilden.", true, "«vielleicht bilde ich später selbst Erzieherinnen und Erzieher aus». richtig."],
  ]),
  hoeren(1, 3, "محطة وعيادة وسكن", [
    "Achtung am Gleis: Der Regionalexpress nach Dortmund fährt heute nicht von Gleis fünf, sondern von Gleis sieben ab. Außerdem hat der Zug etwa zehn Minuten Verspätung. Wir bitten um Ihr Verständnis.",
    "Guten Tag, hier ist die Praxis von Frau Dr. Neumann. Unsere Praxis bleibt wegen Urlaub bis zum zwanzigsten August geschlossen. In dringenden Fällen wenden Sie sich bitte an die Vertretung, Herrn Dr. Sommer.",
    "Liebe Kundinnen und Kunden, unser Angebot heute an der Fischtheke: Frischer Lachs ist heute dreißig Prozent günstiger. Greifen Sie zu, nur solange der Vorrat reicht.",
    "Hier spricht Ihre Hausverwaltung. Wegen Reparaturarbeiten wird das Wasser am Donnerstag zwischen neun und elf Uhr abgestellt. Bitte stellen Sie sich darauf ein. Vielen Dank.",
    "Guten Tag, hier ist die Sprachschule Lingua. Ihr B2-Kurs beginnt am Montag um achtzehn Uhr in Raum zweihundertvier. Bitte bringen Sie Ihren Ausweis und die Kursbestätigung mit.",
  ], [
    ["Der Zug nach Dortmund fährt von Gleis fünf ab.", false, "الإعلان: «nicht von Gleis fünf, sondern von Gleis sieben». falsch."],
    ["Die Arztpraxis ist bis zum zwanzigsten August geschlossen.", true, "«bleibt wegen Urlaub bis zum zwanzigsten August geschlossen». richtig."],
    ["Der Lachs ist heute dreißig Prozent günstiger.", true, "«Frischer Lachs ist heute dreißig Prozent günstiger». richtig."],
    ["Das Wasser wird am Freitag abgestellt.", false, "اليوم هو «am Donnerstag» من 9 إلى 11، ماشي الجمعة. falsch."],
    ["Die Kursteilnehmer sollen ihren Ausweis mitbringen.", true, "«Bitte bringen Sie Ihren Ausweis ... mit». richtig."],
  ]),

  // ================= المجموعة 2: تعليم · بيئة · مال =================
  hoeren(2, 1, "تعليم وبيئة ومال", [
    "Nachricht eins: Der Bund stellt zwei Milliarden Euro für den Ausbau von Ganztagsschulen bereit. Damit sollen mehr Betreuungsplätze für Grundschulkinder entstehen, besonders in großen Städten.",
    "Nachricht zwei: Dieser Sommer war der heißeste seit Beginn der Wetteraufzeichnungen. Die Temperaturen lagen im Durchschnitt eins Komma acht Grad über dem langjährigen Mittel. Besonders der Juli war außergewöhnlich trocken.",
    "Nachricht drei: Die Inflation ist im vergangenen Monat auf zwei Komma eins Prozent gesunken. Lebensmittel wurden allerdings weiter teurer, vor allem Brot und Gemüse. Energiepreise gingen dagegen deutlich zurück.",
    "Nachricht vier: Beim Stadtmarathon sind am Sonntag rund dreißigtausend Läuferinnen und Läufer gestartet. Die Strecke führte durch die Innenstadt und entlang des Flusses. Viele Straßen waren bis zum Nachmittag gesperrt.",
    "Nachricht fünf: Immer mehr Hausbesitzer installieren Solaranlagen auf ihren Dächern. Die Zahl der neuen Anlagen stieg im vergangenen Jahr um fünfundzwanzig Prozent. Experten führen das auf gesunkene Preise und staatliche Förderung zurück.",
    "Nachricht sechs: Die Monatskarte für Bus und Bahn in unserer Stadt wird im kommenden Jahr nicht teurer. Der Stadtrat hat beschlossen, den Preis zu halten, um mehr Menschen zum Umsteigen zu bewegen.",
  ], [
    ["Der Bund gibt Geld für Ganztagsschulen.", true, "«Der Bund stellt zwei Milliarden Euro für den Ausbau von Ganztagsschulen bereit». richtig."],
    ["Der Sommer war kälter als üblich.", false, "كان «der heißeste seit Beginn der Wetteraufzeichnungen». falsch."],
    ["Lebensmittel sind billiger geworden.", false, "«Lebensmittel wurden allerdings weiter teurer» — اللي رخص هو الطاقة. falsch."],
    ["Die Zahl der Solaranlagen ist um fünfundzwanzig Prozent gestiegen.", true, "«stieg ... um fünfundzwanzig Prozent». richtig."],
    ["Die Monatskarte wird im kommenden Jahr teurer.", false, "«wird ... nicht teurer» والمجلس قرر إبقاء الثمن. falsch."],
  ]),
  hoeren(2, 2, "مقابلة مع مؤسس مقهى إصلاح", [
    "Moderatorin: Herr Berger, Ihr Reparaturcafé gibt es seit zweitausendneunzehn. Was passiert dort genau?",
    "Herr Berger: Jeden Samstag kommen Menschen mit kaputten Dingen zu uns: Fahrräder, Lampen, Kleidung, manchmal sogar alte Radios. Dreißig Ehrenamtliche helfen beim Reparieren, und dazu gibt es Kaffee und Kuchen.",
    "Moderatorin: Warum haben Sie das Café gegründet?",
    "Herr Berger: Mein Vater war Handwerker und hat alles repariert. Heute werfen wir viel zu viel weg, nur weil eine Kleinigkeit kaputt ist. Das wollte ich ändern, wenigstens in unserem Viertel.",
    "Moderatorin: Was wird am häufigsten repariert?",
    "Herr Berger: Fahrräder und Elektrogeräte. Handys dagegen selten, weil uns oft die Ersatzteile fehlen. Die Hersteller machen es einem da wirklich schwer.",
    "Moderatorin: Und was kostet eine Reparatur bei Ihnen?",
    "Herr Berger: Gar nichts, alles ist kostenlos. Wer möchte, spendet etwas für Werkzeug und Kaffee. Davon können wir neue Geräte für die Werkstatt kaufen.",
    "Moderatorin: Wie erfolgreich sind Sie? Wie viele Dinge werden wirklich repariert?",
    "Herr Berger: Etwa achtzig Prozent können wir direkt reparieren. Bei den übrigen bestellen wir Ersatzteile, und die Besitzer kommen in der nächsten Woche wieder.",
    "Moderatorin: Sie kritisieren die Hersteller. Was müsste sich ändern?",
    "Herr Berger: Geräte müssen sich öffnen lassen, und Ersatzteile müssen viele Jahre verfügbar sein. Die Europäische Union arbeitet an einem Recht auf Reparatur. Das ist ein wichtiger Schritt.",
    "Moderatorin: Sie waren früher Ingenieur. Arbeiten Sie noch in Ihrem Beruf?",
    "Herr Berger: Ja, aber nur noch in Teilzeit. So habe ich mehr Zeit für das Café und für meine Familie. Weniger Geld, aber ehrlich gesagt: mehr Leben.",
    "Moderatorin: Und wie geht es mit dem Reparaturcafé weiter?",
    "Herr Berger: Nächstes Jahr eröffnen wir einen zweiten Standort, und wir planen Kurse für Schülerinnen und Schüler. Wer früh lernt zu reparieren, wirft später weniger weg.",
  ], [
    ["Das Reparaturcafé wurde 2019 gegründet.", true, "المقدّمة: «Ihr Reparaturcafé gibt es seit zweitausendneunzehn». richtig."],
    ["Im Café arbeiten dreißig Ehrenamtliche.", true, "«Dreißig Ehrenamtliche helfen beim Reparieren». richtig."],
    ["Sein Vater hat kaputte Dinge immer weggeworfen.", false, "العكس: «Mein Vater war Handwerker und hat alles repariert». falsch."],
    ["Handys werden im Café am häufigsten repariert.", false, "الأكثر هي «Fahrräder und Elektrogeräte» والهواتف «selten». falsch."],
    ["Eine Reparatur im Café kostet zwanzig Euro.", false, "«Gar nichts, alles ist kostenlos» — التبرع اختياري. falsch."],
    ["Etwa achtzig Prozent der Dinge können direkt repariert werden.", true, "«Etwa achtzig Prozent können wir direkt reparieren». richtig."],
    ["Herr Berger findet, Ersatzteile sollten nur kurz verfügbar sein.", false, "طالب بالعكس: «Ersatzteile müssen viele Jahre verfügbar sein». falsch."],
    ["Er arbeitet heute nur noch in Teilzeit als Ingenieur.", true, "«Ja, aber nur noch in Teilzeit». richtig."],
    ["Er verdient jetzt mehr Geld als früher.", false, "قال «Weniger Geld, aber ... mehr Leben». falsch."],
    ["Das Café plant Kurse für Schüler.", true, "«wir planen Kurse für Schülerinnen und Schüler». richtig."],
  ]),
  hoeren(2, 3, "مطار وبنك وجامعة", [
    "Achtung, eine Durchsage für die Passagiere des Fluges nach Wien: Das Boarding beginnt in wenigen Minuten an Gate B zwölf, nicht wie ursprünglich geplant an Gate B neun. Bitte halten Sie Ihre Bordkarte bereit.",
    "Guten Tag, hier ist Ihre Bank. Wir möchten Ihren Beratungstermin am Donnerstag um vierzehn Uhr bestätigen. Falls Sie den Termin nicht wahrnehmen können, rufen Sie uns bitte zurück.",
    "Der Wetterdienst warnt: Ab achtzehn Uhr sind heute schwere Gewitter mit starkem Regen möglich. Vermeiden Sie Aufenthalte im Freien und sichern Sie lose Gegenstände auf Balkonen.",
    "Eine Information der Universitätsbibliothek: Während der Prüfungszeit bleibt die Bibliothek bis zweiundzwanzig Uhr geöffnet. Bitte denken Sie daran, Ihren Studierendenausweis mitzubringen.",
    "Liebe Bürgerinnen und Bürger, der Recyclinghof ist am Samstag wegen Bauarbeiten geschlossen. Ab Montag gelten wieder die normalen Öffnungszeiten. Wir danken für Ihr Verständnis.",
  ], [
    ["Das Boarding für den Flug nach Wien ist an Gate B neun.", false, "«an Gate B zwölf, nicht ... an Gate B neun». falsch."],
    ["Der Beratungstermin bei der Bank ist am Donnerstag um vierzehn Uhr.", true, "«Ihren Beratungstermin am Donnerstag um vierzehn Uhr bestätigen». richtig."],
    ["Die Gewitter werden am Vormittag erwartet.", false, "«Ab achtzehn Uhr» — في المساء ماشي الصباح. falsch."],
    ["Die Bibliothek ist in der Prüfungszeit bis zweiundzwanzig Uhr geöffnet.", true, "«bleibt die Bibliothek bis zweiundzwanzig Uhr geöffnet». richtig."],
    ["Der Recyclinghof ist am Samstag geöffnet.", false, "«ist am Samstag wegen Bauarbeiten geschlossen». falsch."],
  ]),
];

BATCH4_B2.push(
  // ================= المجموعة 3: نقل · إعلام · أسرة =================
  hoeren(3, 1, "نقل وإعلام وأسرة", [
    "Nachricht eins: Die Stadt baut in diesem Jahr zwölf Kilometer neue Radwege. Besonders an großen Kreuzungen sollen Radfahrer künftig sicherer unterwegs sein. Autofahrer müssen sich an einigen Stellen auf weniger Parkplätze einstellen.",
    "Nachricht zwei: Jugendliche sehen heute deutlich weniger fern als noch vor zehn Jahren. Stattdessen nutzen sie Streamingdienste und kurze Videos auf dem Handy. Auch Zeitungen lesen viele junge Menschen nur noch online.",
    "Nachricht drei: Immer mehr Väter nehmen Elternzeit. Inzwischen bleibt mehr als jeder vierte Vater nach der Geburt eines Kindes zu Hause, im Durchschnitt für drei Monate. Vor zehn Jahren waren es noch deutlich weniger.",
    "Nachricht vier: Die Krankenhäuser der Region suchen dringend Blutspender. Besonders die Blutgruppe null negativ wird gebraucht. Wer spenden möchte, kann ohne Termin in die Klinik kommen.",
    "Nachricht fünf: Für Studierende entstehen in der Stadt tausend neue Wohnheimplätze. Die ersten Häuser sollen im kommenden Herbst fertig sein. Trotzdem bleibt die Wohnungssuche für viele Studierende schwierig.",
    "Nachricht sechs: Der Mindestlohn steigt ab Januar auf dreizehn Euro fünfzig pro Stunde. Davon profitieren besonders Beschäftigte in der Gastronomie und im Einzelhandel. Arbeitgeberverbände warnen vor höheren Kosten.",
  ], [
    ["Die Stadt baut zwölf Kilometer neue Radwege.", true, "«Die Stadt baut ... zwölf Kilometer neue Radwege». richtig."],
    ["Jugendliche sehen mehr fern als früher.", false, "«sehen heute deutlich weniger fern als noch vor zehn Jahren». falsch."],
    ["Mehr als jeder vierte Vater nimmt Elternzeit.", true, "«mehr als jeder vierte Vater» يبقى في البيت بعد الولادة. richtig."],
    ["Es entstehen nur hundert neue Wohnheimplätze für Studierende.", false, "العدد «tausend neue Wohnheimplätze» ماشي مئة. falsch."],
    ["Der Mindestlohn steigt ab Januar.", true, "«Der Mindestlohn steigt ab Januar auf dreizehn Euro fünfzig». richtig."],
  ]),
  hoeren(3, 2, "مقابلة مع صحفية محلية", [
    "Moderator: Frau Krüger, Sie arbeiten seit fünfzehn Jahren bei einer Lokalzeitung. Wie hat sich Ihr Beruf verändert?",
    "Frau Krüger: Enorm. Früher haben wir einmal am Tag eine Zeitung gedruckt. Heute veröffentlichen wir Nachrichten rund um die Uhr online, mit Fotos und kurzen Videos. Die gedruckte Zeitung gibt es noch, aber sie ist nicht mehr das Wichtigste.",
    "Moderator: Lesen die Menschen überhaupt noch lokale Nachrichten?",
    "Frau Krüger: Ja, sogar mehr als früher, aber anders: kurz auf dem Handy, morgens im Bus. Lange Artikel lesen vor allem ältere Leserinnen und Leser, oft noch auf Papier.",
    "Moderator: Viele Zeitungen haben finanzielle Probleme. Wie geht es Ihrer Redaktion?",
    "Frau Krüger: Ehrlich gesagt: Es ist schwierig. Werbung wandert ins Internet, und junge Leute zahlen selten für Nachrichten. Wir haben deshalb ein günstiges Online-Abo eingeführt. Das hilft, aber es reicht noch nicht.",
    "Moderator: Was bedeutet das für die Qualität der Berichterstattung?",
    "Frau Krüger: Wir sind heute zwölf Journalistinnen und Journalisten, früher waren wir zwanzig. Wir müssen schneller arbeiten und können nicht mehr zu jedem Termin gehen. Trotzdem prüfen wir jede Information zweimal, bevor wir sie veröffentlichen.",
    "Moderator: Stichwort Falschnachrichten: Wie gehen Sie damit um?",
    "Frau Krüger: In sozialen Netzwerken verbreiten sich Gerüchte in Minuten. Unsere Aufgabe ist es, ruhig zu prüfen: Wer sagt das? Gibt es Beweise? Manchmal dauert das Stunden, aber Genauigkeit ist wichtiger als Schnelligkeit.",
    "Moderator: Warum sind Sie trotzdem Journalistin geblieben?",
    "Frau Krüger: Weil lokale Berichterstattung die Demokratie stärkt. Wenn niemand mehr über den Stadtrat berichtet, kontrolliert ihn auch niemand. Außerdem liebe ich es, Menschen aus unserer Stadt kennenzulernen und ihre Geschichten zu erzählen.",
    "Moderator: Was raten Sie jungen Menschen, die Journalisten werden möchten?",
    "Frau Krüger: Lernt schreiben, aber auch filmen und mit Daten arbeiten. Und bleibt neugierig: Stellt Fragen, auch unbequeme. Das ist der Kern unseres Berufs.",
  ], [
    ["Frau Krüger arbeitet seit fünfzehn Jahren bei einer Lokalzeitung.", true, "المقدّم: «seit fünfzehn Jahren bei einer Lokalzeitung». richtig."],
    ["Die gedruckte Zeitung ist heute das Wichtigste.", false, "«sie ist nicht mehr das Wichtigste» — الأهم هو النشر الإلكتروني. falsch."],
    ["Junge Menschen lesen lange Artikel vor allem auf Papier.", false, "المقالات الطويلة على الورق يقرأها «vor allem ältere Leserinnen und Leser». falsch."],
    ["Die Redaktion hat ein günstiges Online-Abo eingeführt.", true, "«Wir haben deshalb ein günstiges Online-Abo eingeführt». richtig."],
    ["Früher arbeiteten in der Redaktion zwölf Journalisten.", false, "اليوم 12، و«früher waren wir zwanzig». falsch."],
    ["Die Journalisten prüfen jede Information zweimal.", true, "«prüfen wir jede Information zweimal, bevor wir sie veröffentlichen». richtig."],
    ["Für Frau Krüger ist Schnelligkeit wichtiger als Genauigkeit.", false, "قالت العكس: «Genauigkeit ist wichtiger als Schnelligkeit». falsch."],
    ["Sie findet, lokale Berichterstattung stärkt die Demokratie.", true, "«lokale Berichterstattung die Demokratie stärkt». richtig."],
    ["Sie rät jungen Journalisten, nur schreiben zu lernen.", false, "نصحت أيضًا: «auch filmen und mit Daten arbeiten». falsch."],
    ["Sie mag es, Geschichten von Menschen aus ihrer Stadt zu erzählen.", true, "«ich liebe es, Menschen ... kennenzulernen und ihre Geschichten zu erzählen». richtig."],
  ]),
  hoeren(3, 3, "طريق وروضة وسينما", [
    "Und nun eine Verkehrsmeldung: Auf der Autobahn A drei in Richtung Köln staut sich der Verkehr auf einer Länge von acht Kilometern. Grund ist ein Unfall kurz vor dem Autobahnkreuz. Rechnen Sie mit einer halben Stunde mehr Fahrzeit.",
    "Guten Tag, hier ist die Kita Sonnenschein. Unser Sommerfest findet am Freitag ab fünfzehn Uhr im Garten statt. Wir freuen uns, wenn jede Familie einen Kuchen oder einen Salat mitbringt.",
    "Liebe Kinobesucher, der Film heute Abend beginnt um zwanzig Uhr fünfzehn in Saal drei. Bitte schalten Sie Ihre Handys aus. Wir wünschen Ihnen einen schönen Filmabend.",
    "Eine Information der Post: Unser Paketshop schließt in dieser Woche bereits um achtzehn Uhr statt um zwanzig Uhr. Ab nächster Woche gelten wieder die normalen Öffnungszeiten.",
    "Hallo, hier ist Ihr Fitnessstudio. Der Yoga-Kurs am Dienstag muss leider ausfallen, weil die Trainerin krank ist. Stattdessen bieten wir zur gleichen Zeit einen Pilates-Kurs an.",
  ], [
    ["Auf der A drei gibt es einen Stau von acht Kilometern.", true, "«staut sich der Verkehr auf einer Länge von acht Kilometern». richtig."],
    ["Das Sommerfest der Kita ist am Samstag.", false, "الحفل «am Freitag ab fünfzehn Uhr» ماشي السبت. falsch."],
    ["Der Film beginnt in Saal fünf.", false, "«beginnt um zwanzig Uhr fünfzehn in Saal drei». falsch."],
    ["Der Paketshop schließt diese Woche früher als sonst.", true, "«schließt ... bereits um achtzehn Uhr statt um zwanzig Uhr». richtig."],
    ["Der Yoga-Kurs findet am Dienstag statt.", false, "«muss leider ausfallen» وبدلًا منه Pilates. falsch."],
  ]),

  // ================= المجموعة 4: صحة · مال · سكن =================
  hoeren(4, 1, "صحة ومال وسكن", [
    "Nachricht eins: Schon dreißig Minuten Bewegung am Tag senken das Risiko für Herzkrankheiten deutlich. Das zeigt eine neue Studie mit zehntausend Teilnehmern. Dabei ist es egal, ob man läuft, Rad fährt oder schwimmt.",
    "Nachricht zwei: Viele Menschen sparen zurzeit weniger Geld als früher. Als Grund nennen sie die gestiegenen Preise für Lebensmittel und Energie. Gleichzeitig zahlen Banken für Tagesgeld wieder höhere Zinsen als in den vergangenen Jahren.",
    "Nachricht drei: Im Handwerk sind noch zwanzigtausend Ausbildungsplätze frei. Besonders gesucht werden Elektroniker, Sanitärinstallateure und Bäcker. Betriebe werben inzwischen auch gezielt um junge Frauen.",
    "Nachricht vier: Die Museen der Stadt öffnen am Samstag bis Mitternacht. Bei der langen Nacht der Museen gibt es Führungen, Musik und ein spezielles Programm für Kinder. Der Eintritt kostet zehn Euro für alle Häuser.",
    "Nachricht fünf: Der Fluss in unserer Region ist deutlich sauberer geworden. Nach Jahren der Verschmutzung kehren sogar seltene Fischarten zurück. Umweltschützer führen das auf bessere Kläranlagen und strengere Regeln für Fabriken zurück.",
    "Nachricht sechs: Die Stadt testet ein neues Wohnprojekt: Fünfzehn kleine Häuser, sogenannte Tiny Houses, entstehen auf einem ehemaligen Parkplatz. Sie sollen vor allem jungen Menschen und Alleinstehenden günstiges Wohnen ermöglichen.",
  ], [
    ["Dreißig Minuten Bewegung am Tag sind gut für das Herz.", true, "«dreißig Minuten Bewegung am Tag senken das Risiko für Herzkrankheiten». richtig."],
    ["Die Menschen sparen zurzeit mehr Geld als früher.", false, "«sparen zurzeit weniger Geld als früher» بسبب الأسعار. falsch."],
    ["Im Handwerk gibt es noch viele freie Ausbildungsplätze.", true, "«noch zwanzigtausend Ausbildungsplätze frei». richtig."],
    ["Der Fluss ist in den letzten Jahren schmutziger geworden.", false, "«ist deutlich sauberer geworden» والأسماك النادرة رجعت. falsch."],
    ["Das Wohnprojekt besteht aus fünfzehn kleinen Häusern.", true, "«Fünfzehn kleine Häuser, sogenannte Tiny Houses». richtig."],
  ]),
  hoeren(4, 2, "مقابلة مع مهندسة سكن ميسور", [
    "Moderatorin: Frau Demir, Sie sind Architektin und bauen bezahlbare Wohnungen für eine Baugenossenschaft. Was macht Ihre Häuser günstiger als andere?",
    "Frau Demir: Wir bauen einfach, aber gut: keine Tiefgarage, keine teuren Fassaden, dafür große Fenster und gute Dämmung. Außerdem gehört das Grundstück der Genossenschaft, wir müssen es nicht teuer kaufen.",
    "Moderatorin: Wie hoch ist die Miete in Ihren Wohnungen?",
    "Frau Demir: Etwa acht Euro pro Quadratmeter. Auf dem freien Markt zahlen die Menschen in unserer Stadt oft zwölf oder mehr. Für eine Familie ist das ein Unterschied von mehreren hundert Euro im Monat.",
    "Moderatorin: Wer darf in diesen Wohnungen leben?",
    "Frau Demir: Mitglieder der Genossenschaft, und wir achten auf eine gute Mischung: Familien, ältere Menschen, Studierende und Geflüchtete wohnen bei uns Tür an Tür. Das funktioniert erstaunlich gut.",
    "Moderatorin: Gibt es genug solcher Wohnungen?",
    "Frau Demir: Nein, leider nicht. Auf jede freie Wohnung kommen bei uns über hundert Bewerbungen. Wir bauen jedes Jahr etwa sechzig neue Wohnungen, aber der Bedarf ist viel größer.",
    "Moderatorin: Was bremst Sie am meisten: Geld oder Regeln?",
    "Frau Demir: Beides. Baumaterial ist teurer geworden, und Genehmigungen dauern oft zwei Jahre. Manchmal frage ich mich, ob wir ein Haus bauen oder einen Berg aus Papier.",
    "Moderatorin: Sie selbst wohnen auch in einer Genossenschaftswohnung. Warum?",
    "Frau Demir: Weil ich sicher wohnen möchte, ohne Angst vor Kündigung oder starken Mieterhöhungen. Diese Sicherheit wünsche ich mir für alle Menschen, nicht nur für die mit viel Geld.",
    "Moderatorin: Was ist Ihr nächstes Projekt?",
    "Frau Demir: Ein Haus nur aus Holz, mit einem Gemeinschaftsgarten auf dem Dach. Und wir planen Wohnungen, in denen ältere Menschen und Studierende sich gegenseitig helfen.",
  ], [
    ["Frau Demir baut für eine private Immobilienfirma.", false, "المقدّمة قالت «für eine Baugenossenschaft» — تعاونية سكنية ماشي شركة عقارية خاصة. falsch."],
    ["Ihre Häuser haben eine teure Tiefgarage.", false, "قالت «keine Tiefgarage, keine teuren Fassaden». falsch."],
    ["Die Miete beträgt etwa acht Euro pro Quadratmeter.", true, "«Etwa acht Euro pro Quadratmeter». richtig."],
    ["Auf dem freien Markt ist die Miete günstiger.", false, "في السوق الحر «oft zwölf oder mehr» — أغلى. falsch."],
    ["In den Wohnungen leben nur Familien.", false, "خليط: «Familien, ältere Menschen, Studierende und Geflüchtete». falsch."],
    ["Auf jede freie Wohnung kommen über hundert Bewerbungen.", true, "«über hundert Bewerbungen» لكل شقة خالية. richtig."],
    ["Genehmigungen dauern oft nur wenige Wochen.", false, "«Genehmigungen dauern oft zwei Jahre». falsch."],
    ["Sie wohnt selbst in einer Genossenschaftswohnung.", true, "سألتها المقدّمة «Sie selbst wohnen auch in einer Genossenschaftswohnung» فأجابت «Weil ich sicher wohnen möchte». richtig."],
    ["Ihr nächstes Haus wird aus Beton gebaut.", false, "المشروع «Ein Haus nur aus Holz» — من الخشب فقط، ماشي الخرسانة. falsch."],
    ["Ältere Menschen und Studierende sollen sich gegenseitig helfen.", true, "«Wohnungen, in denen ältere Menschen und Studierende sich gegenseitig helfen». richtig."],
  ]),
  hoeren(4, 3, "صيدلية ومدرسة وفندق", [
    "Guten Tag, hier ist die Apotheke am Markt. Am Sonntag haben wir Notdienst und sind von neun bis dreizehn Uhr für Sie da. Danach übernimmt die Apotheke am Bahnhof.",
    "Liebe Eltern, der Elternabend der Klasse vier b wird verschoben: Er findet nicht am Dienstag, sondern am Mittwoch um neunzehn Uhr in der Aula statt. Wir bitten um Ihr Verständnis.",
    "Guten Morgen und herzlich willkommen in unserem Hotel. Das Frühstück gibt es von halb sieben bis zehn Uhr im Restaurant im Erdgeschoss. An der Rezeption helfen wir Ihnen rund um die Uhr weiter.",
    "Guten Tag, hier ist die Autowerkstatt Schneider. Ihr Wagen wird leider erst morgen fertig, weil ein Ersatzteil fehlt. Wir rufen Sie an, sobald Sie das Auto abholen können.",
    "Eine Information des Bürgeramts: Termine können Sie ab sofort bequem online buchen. Ohne Termin müssen Sie mit langen Wartezeiten rechnen, besonders am Montagvormittag.",
  ], [
    ["Die Apotheke am Markt hat am Sonntag Notdienst.", true, "«Am Sonntag haben wir Notdienst» من 9 إلى 13. richtig."],
    ["Der Elternabend ist am Dienstag.", false, "تأجل: «nicht am Dienstag, sondern am Mittwoch». falsch."],
    ["Das Frühstück gibt es bis zehn Uhr.", true, "«von halb sieben bis zehn Uhr». richtig."],
    ["Das Auto ist heute fertig.", false, "«wird leider erst morgen fertig» لأن قطعة غيار ناقصة. falsch."],
    ["Ohne Termin geht es im Bürgeramt schneller.", false, "«Ohne Termin müssen Sie mit langen Wartezeiten rechnen». falsch."],
  ]),
);
