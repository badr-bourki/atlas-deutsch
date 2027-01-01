// محتوى أصلي مكتوب لهذه المنصة بصيغة مهام telc وشرح دارجة — مواضيع جديدة: الرضّع، الانتخابات، الدببة البنية، قطار النوم، الحرف القديمة.
import type { Exercise, SpeakingCard, WritingTask } from "./content";

export const EXTRA_FRIEND_F: Exercise[] = [
  {
    "id": "b2-friend-lesen2-babys",
    "level": "B2",
    "section": "Lesen",
    "teil": 2,
    "titleAr": "كيف يتعلّم الرضّع الكلام؟",
    "instructionAr": "اقرأ النص ثم اختر الجواب الصحيح لكل سؤال. هناك جواب واحد صحيح فقط.",
    "instructionDe": "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Antwort a, b oder c.",
    "minutes": 20,
    "points": 25,
    "passage": [
      {
        "heading": "Lernen beginnt vor dem ersten Wort",
        "text": "Lange bevor ein Baby sein erstes Wort spricht, beginnt es zu lernen. Schon Neugeborene erkennen die Stimme ihrer Mutter und unterscheiden sie von fremden Stimmen. Mit wenigen Monaten reagieren sie auf den Rhythmus der Sprache, die um sie herum gesprochen wird. Forscher sprechen von einer Art Statistik im Kopf: Das Kind hört, welche Laute oft zusammen auftreten, und erkennt so allmählich, wo ein Wort endet und das nächste beginnt."
      },
      {
        "heading": "Warum Wiederholung hilft",
        "text": "Eltern wiederholen Sätze oft ganz automatisch, sprechen langsamer und betonen wichtige Wörter stärker. Diese sogenannte Ammensprache ist kein Zufall: Sie hilft dem Kind, Muster zu erkennen. Entscheidend ist aber nicht nur das Zuhören. Kinder lernen am besten, wenn Erwachsene auf ihre Laute reagieren, sie anschauen und das Gespräch wie einen Ball hin und her spielen. Ein Bildschirm allein kann diese Rückmeldung nicht ersetzen."
      },
      {
        "heading": "Zwei Sprachen sind kein Hindernis",
        "text": "Viele Eltern fragen sich, ob zwei Sprachen das Kind verwirren. Studien zeigen das Gegenteil: Kinder können von Anfang an zwei Sprachen trennen, wenn sie beide regelmäßig hören. Manchmal mischen sie Wörter, doch das ist ein Zeichen von Kreativität, nicht von Überforderung. Wichtig ist ein reiches Angebot: Geschichten, Lieder und Gespräche im Alltag."
      }
    ],
    "questions": [
      {
        "prompt": "Was können Neugeborene bereits?",
        "options": [
          "Die Stimme ihrer Mutter erkennen",
          "Erste Wörter nachsprechen",
          "Zwei Sprachen unterscheiden"
        ],
        "answer": 0,
        "explainAr": "النص: «Schon Neugeborene erkennen die Stimme ihrer Mutter». إذن a."
      },
      {
        "prompt": "Wie erkennt das Kind Wortgrenzen?",
        "options": [
          "Durch lautes Vorsprechen der Eltern",
          "Es bemerkt, welche Laute oft zusammen auftreten",
          "Durch Bilderbücher ohne Text"
        ],
        "answer": 1,
        "explainAr": "الطفل كيلاحظ الأصوات اللي كتتكرر مع بعضها، وهكذا كيعرف فين كتسالي الكلمة. إذن b."
      },
      {
        "prompt": "Warum ist die Ammensprache hilfreich?",
        "options": [
          "Sie ist grammatisch einfacher",
          "Sie enthält nur kurze Wörter",
          "Sie macht Muster durch Betonung und Wiederholung deutlich"
        ],
        "answer": 2,
        "explainAr": "التكرار والكلام البطيء وتشديد الكلمات المهمة كيساعد الطفل يميّز الأنماط. إذن c."
      },
      {
        "prompt": "Was kann ein Bildschirm nicht ersetzen?",
        "options": [
          "Die Reaktion der Erwachsenen auf das Kind",
          "Das Hören von Liedern",
          "Das Anschauen von Bildern"
        ],
        "answer": 0,
        "explainAr": "النص واضح: الشاشة ما تقدرش تعوّض تفاعل الكبار وردّهم على أصوات الطفل. إذن a."
      },
      {
        "prompt": "Was sagen Studien zu zwei Sprachen?",
        "options": [
          "Sie verwirren das Kind immer",
          "Kinder können sie von Anfang an trennen",
          "Man sollte erst eine Sprache perfekt lernen"
        ],
        "answer": 1,
        "explainAr": "الدراسات كتقول العكس: الطفل يقدر يفرّق بين لغتين من البداية، وخلط الكلمات علامة إبداع. إذن b."
      }
    ]
  },
  {
    "id": "b2-friend-lesen2-wahlen",
    "level": "B2",
    "section": "Lesen",
    "teil": 2,
    "titleAr": "الشباب والانتخابات: لماذا يصوّت كثيرون لأول مرة؟",
    "instructionAr": "اقرأ النص ثم اختر الجواب الصحيح لكل سؤال. هناك جواب واحد صحيح فقط.",
    "instructionDe": "Lesen Sie den Text und wählen Sie bei jeder Aufgabe die richtige Antwort a, b oder c.",
    "minutes": 20,
    "points": 25,
    "passage": [
      {
        "heading": "Erstwähler sind keine Seltenheit mehr",
        "text": "Bei der letzten Bundestagswahl durften rund drei Millionen junge Menschen zum ersten Mal wählen. Anders als oft behauptet, war ihre Beteiligung nicht niedriger als die der älteren Wähler. Besonders in Städten gingen viele Erstwähler zur Wahl, während auf dem Land die Wege zum Wahllokal länger und die Angebote des öffentlichen Verkehrs schlechter sind."
      },
      {
        "heading": "Themen statt Parteibuch",
        "text": "Umfragen zeigen, dass junge Wähler sich seltener fest an eine Partei binden. Sie entscheiden sich häufiger nach Themen: Klimaschutz, bezahlbare Mieten und gute Ausbildung stehen weit oben. Informationen holen sie sich vor allem aus sozialen Netzwerken und kurzen Videos. Experten warnen jedoch, dass dort oft nur Ausschnitte gezeigt werden und Zusammenhänge verloren gehen."
      },
      {
        "heading": "Schulen bereiten vor",
        "text": "Viele Schulen organisieren vor Wahlen Podiumsdiskussionen und Probeabstimmungen. Wer einmal einen Stimmzettel in der Hand hatte, fühlt sich am Wahltag sicherer. Lehrer berichten, dass besonders das Gespräch mit Kandidaten vor Ort das Interesse weckt. Demokratie, so ein Schulleiter, lernt man nicht aus dem Buch, sondern durch Mitmachen."
      }
    ],
    "questions": [
      {
        "prompt": "Wie war die Wahlbeteiligung der Erstwähler?",
        "options": [
          "Deutlich niedriger als bei Älteren",
          "Nicht niedriger als bei älteren Wählern",
          "Nur in Städten messbar"
        ],
        "answer": 1,
        "explainAr": "النص: مشاركتهم «war nicht niedriger als die der älteren Wähler». إذن b."
      },
      {
        "prompt": "Warum wählen auf dem Land weniger junge Menschen?",
        "options": [
          "Sie interessieren sich nicht für Politik",
          "Die Wege sind länger und der Verkehr schlechter",
          "Es gibt keine Wahllokale"
        ],
        "answer": 1,
        "explainAr": "السبب عملي: المسافة طويلة والنقل العمومي ضعيف، ماشي غياب الاهتمام. إذن b."
      },
      {
        "prompt": "Wonach entscheiden sich junge Wähler häufig?",
        "options": [
          "Nach der Tradition der Familie",
          "Nach dem Aussehen der Kandidaten",
          "Nach Themen wie Klima und Mieten"
        ],
        "answer": 2,
        "explainAr": "الشباب كيختاروا حسب المواضيع: المناخ، الكراء، التكوين. إذن c."
      },
      {
        "prompt": "Welche Gefahr sehen Experten in sozialen Netzwerken?",
        "options": [
          "Videos sind zu lang",
          "Zusammenhänge gehen durch Ausschnitte verloren",
          "Junge Menschen lesen dort zu viel"
        ],
        "answer": 1,
        "explainAr": "الخطر هو المقاطع القصيرة اللي كتضيّع السياق الكامل. إذن b."
      },
      {
        "prompt": "Was weckt laut Lehrern besonders Interesse?",
        "options": [
          "Gespräche mit Kandidaten vor Ort",
          "Lange Lehrbücher über Demokratie",
          "Probeabstimmungen ohne Diskussion"
        ],
        "answer": 0,
        "explainAr": "الحوار المباشر مع المرشحين هو اللي كيحرّك الاهتمام، والديمقراطية كتتعلّم بالممارسة. إذن a."
      }
    ]
  },
  {
    "id": "b2-friend-sprach2-baeren",
    "level": "B2",
    "section": "Sprachbausteine",
    "teil": 2,
    "titleAr": "عودة الدببة البنية إلى أوروبا",
    "instructionAr": "اقرأ النص واختر لكل فراغ الكلمة المناسبة من لائحة الكلمات. كل كلمة تُستعمل مرة واحدة فقط، وتبقى خمس كلمات زائدة.",
    "instructionDe": "Lesen Sie den Text und wählen Sie für jede Lücke (1–10) das passende Wort aus der Wortliste. Jedes Wort darf nur einmal verwendet werden. Fünf Wörter bleiben übrig.",
    "minutes": 15,
    "points": 15,
    "passage": [
      {
        "text": "Wörter: Rückgang, verantwortlich, Studie, Fortpflanzungsrate, Lebensraum, geschützt, Konflikte, Maßnahmen, Bestand, Klimawandel, jagen, Winterruhe, Nahrung, Gebiete, streng\n\nDie Rückkehr der Braunbären\n\nSeit einigen Jahren kehren Braunbären in Gebiete zurück, in denen sie lange verschwunden waren. Ihr (1) ___ war vor allem eine Folge der Jagd und der Zerstörung ihres (2) ___. Eine neue (3) ___ zeigt nun, dass sich der (4) ___ in mehreren Ländern langsam erholt. Dafür sind strenge Schutzgesetze (5) ___, denn die Tiere stehen unter (6) ___ Schutz. Trotzdem kommt es immer wieder zu (7) ___ mit Bauern, wenn Bären Schafe reißen oder Bienenstöcke plündern. Deshalb fordern Fachleute (8) ___ wie Elektrozäune und Entschädigungen für betroffene Landwirte. Auch der (9) ___ verändert das Leben der Bären: Weil die Winter kürzer werden, verkürzt sich ihre (10) ___, und sie suchen früher nach Nahrung."
      }
    ],
    "questions": [
      {
        "prompt": "(1)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 0,
        "explainAr": "Rückgang = التراجع، وهو نتيجة الصيد وتدمير الموطن."
      },
      {
        "prompt": "(2)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 4,
        "explainAr": "Lebensraum = الموطن الطبيعي للحيوان."
      },
      {
        "prompt": "(3)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 2,
        "explainAr": "Eine Studie zeigt = دراسة تُظهر."
      },
      {
        "prompt": "(4)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 8,
        "explainAr": "Bestand = عدد الحيوانات/المخزون الحيوي الذي يتعافى."
      },
      {
        "prompt": "(5)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 1,
        "explainAr": "verantwortlich für = مسؤول عن؛ القوانين الصارمة هي السبب."
      },
      {
        "prompt": "(6)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 14,
        "explainAr": "unter strengem Schutz stehen = تحت حماية صارمة."
      },
      {
        "prompt": "(7)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 6,
        "explainAr": "Konflikte mit Bauern = نزاعات مع الفلاحين."
      },
      {
        "prompt": "(8)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 7,
        "explainAr": "Maßnahmen fordern = المطالبة بإجراءات مثل الأسوار الكهربائية."
      },
      {
        "prompt": "(9)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 9,
        "explainAr": "Klimawandel = تغير المناخ الذي يقصّر الشتاء."
      },
      {
        "prompt": "(10)",
        "options": [
          "Rückgang",
          "verantwortlich",
          "Studie",
          "Fortpflanzungsrate",
          "Lebensraum",
          "geschützt",
          "Konflikte",
          "Maßnahmen",
          "Bestand",
          "Klimawandel",
          "jagen",
          "Winterruhe",
          "Nahrung",
          "Gebiete",
          "streng"
        ],
        "answer": 11,
        "explainAr": "Winterruhe = السبات الشتوي الذي يقصر مع الشتاء القصير."
      }
    ]
  },
  {
    "id": "b2-friend-sprach1-schlafzug",
    "level": "B2",
    "section": "Sprachbausteine",
    "teil": 1,
    "titleAr": "شكوى عن قطار النوم — فراغات القواعد",
    "instructionAr": "اختر الكلمة الصحيحة قواعديًا لكل فراغ (a أو b أو c). انتبه لنهاية الجملة الفرعية والمبني للمجهول وKonjunktiv.",
    "instructionDe": "Wählen Sie für jede Lücke das richtige Wort a, b oder c.",
    "minutes": 15,
    "points": 15,
    "passage": [
      {
        "heading": "Beschwerde über eine Nachtzugfahrt",
        "text": "(1) Sehr geehrte Damen und Herren, ich schreibe Ihnen, ___ ich mit meiner Fahrt im Nachtzug sehr unzufrieden war.\n(2) Ich hatte ein Bett im Schlafwagen gebucht, ___ mir ein ruhiges Abteil versprochen worden war.\n(3) Als ich einstieg, stellte ich fest, dass mein Bett bereits ___ war.\n(4) Der Schaffner sagte, er ___ leider nichts für mich tun.\n(5) Ich musste die ganze Nacht im Sitzen verbringen, ___ ich für ein Bett bezahlt hatte.\n(6) Am nächsten Morgen war ich so müde, dass ich meinen Termin fast ___ hätte.\n(7) Ich bitte Sie, mir den Preisunterschied zu ___.\n(8) Außerdem erwarte ich eine Entschuldigung ___ die Unannehmlichkeiten.\n(9) Sollten Sie nicht antworten, ___ ich mich an die Verbraucherzentrale wenden.\n(10) Ich hoffe, dass Sie mein Anliegen ernst ___ und mir bald antworten."
      }
    ],
    "questions": [
      {
        "prompt": "(1)",
        "options": [
          "weil",
          "denn",
          "obwohl"
        ],
        "answer": 0,
        "explainAr": "weil كتجيب جملة فرعية والفعل كيمشي للآخر: «weil ich ... unzufrieden war»."
      },
      {
        "prompt": "(2)",
        "options": [
          "nachdem",
          "obwohl",
          "damit"
        ],
        "answer": 0,
        "explainAr": "nachdem = بعدما، والزمن Plusquamperfekt «versprochen worden war» كيأكدها."
      },
      {
        "prompt": "(3)",
        "options": [
          "besetzt",
          "besetzen",
          "besetzte"
        ],
        "answer": 0,
        "explainAr": "Passiv Zustand: «war besetzt» = كان محجوزًا/مشغولًا."
      },
      {
        "prompt": "(4)",
        "options": [
          "könne",
          "kann",
          "konnte gestern"
        ],
        "answer": 0,
        "explainAr": "Konjunktiv I في الكلام المنقول: er könne."
      },
      {
        "prompt": "(5)",
        "options": [
          "obwohl",
          "weil",
          "sodass"
        ],
        "answer": 0,
        "explainAr": "obwohl = رغم أنني دفعت ثمن سرير. التناقض هو المفتاح."
      },
      {
        "prompt": "(6)",
        "options": [
          "verpasst",
          "verpassen",
          "verpasse"
        ],
        "answer": 0,
        "explainAr": "Konjunktiv II الماضي: fast verpasst hätte = كدت أفوّت الموعد."
      },
      {
        "prompt": "(7)",
        "options": [
          "erstatten",
          "erstatten zu",
          "erstattet"
        ],
        "answer": 0,
        "explainAr": "بعد zu كنستعملوا المصدر: zu erstatten = أن تردّوا لي الفرق."
      },
      {
        "prompt": "(8)",
        "options": [
          "für",
          "über",
          "an"
        ],
        "answer": 0,
        "explainAr": "Entschuldigung für + Akkusativ تركيب ثابت."
      },
      {
        "prompt": "(9)",
        "options": [
          "werde",
          "würde gestern",
          "wäre"
        ],
        "answer": 0,
        "explainAr": "جملة شرطية بدون wenn: «Sollten Sie nicht antworten, werde ich...» مستقبل."
      },
      {
        "prompt": "(10)",
        "options": [
          "nehmen",
          "nimmt",
          "genommen"
        ],
        "answer": 0,
        "explainAr": "ernst nehmen تركيب ثابت، والفاعل Sie كياخد nehmen."
      }
    ]
  },
  {
    "id": "b2-friend-lesen1-handwerk",
    "level": "B2",
    "section": "Lesen",
    "teil": 1,
    "titleAr": "حرف قديمة وحياة المدينة — مطابقة العناوين",
    "instructionAr": "اقرأ النصوص الخمسة واختر العنوان المناسب لكل نص من العناوين العشرة. خمسة عناوين لا تُستعمل.",
    "instructionDe": "Lesen Sie die fünf Texte und wählen Sie für jeden Text die passende Überschrift (a–j). Fünf Überschriften bleiben übrig.",
    "minutes": 15,
    "points": 25,
    "passage": [
      {
        "heading": "Überschriften",
        "text": "a) Puppenmacher hält altes Handwerk lebendig\nb) Nachtmarkt lockt Tausende in die Altstadt\nc) Fluss bekommt sein natürliches Bett zurück\nd) Senioren gründen Wohngemeinschaft\ne) Lastenräder kostenlos ausleihen\nf) Neue Fabrik schafft fünfhundert Arbeitsplätze\ng) Fußballturnier der Schulen abgesagt\nh) Preise für Brot steigen weiter\ni) Flughafen plant neue Landebahn\nj) Universität eröffnet neues Labor"
      },
      {
        "heading": "Text 1",
        "text": "In einer kleinen Werkstatt schnitzt Meister Brenner seit vierzig Jahren Holzpuppen von Hand. Jede Figur ist ein Unikat, und seine Tochter lernt jetzt das Handwerk, damit die Tradition nicht ausstirbt."
      },
      {
        "heading": "Text 2",
        "text": "Bis Mitternacht drängten sich die Besucher zwischen den Ständen der Altstadt. Musik, Essensgerüche und Lichterketten machten den ersten Nachtmarkt des Jahres zu einem Erfolg, den die Stadt nun jeden Monat wiederholen will."
      },
      {
        "heading": "Text 3",
        "text": "Früher floss der Fluss in einem geraden Betonbett. Jetzt darf er wieder Kurven machen, Uferpflanzen wachsen, und Fische kehren zurück. Die Renaturierung schützt außerdem die Stadt vor Hochwasser."
      },
      {
        "heading": "Text 4",
        "text": "Fünf Frauen und Männer zwischen siebzig und fünfundachtzig Jahren teilen sich eine große Wohnung. Sie kochen gemeinsam, helfen sich im Alltag und sagen, Einsamkeit sei für sie kein Thema mehr."
      },
      {
        "heading": "Text 5",
        "text": "Wer einen schweren Einkauf transportieren muss, kann sich ab sofort ein Lastenrad an drei Stationen der Stadt ausleihen. Die ersten zwei Stunden sind frei, eine Registrierung genügt."
      }
    ],
    "questions": [
      {
        "prompt": "Text 1",
        "options": [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j"
        ],
        "answer": 0,
        "explainAr": "النص عن صانع دمى خشبية يحافظ على الحرفة، إذن a."
      },
      {
        "prompt": "Text 2",
        "options": [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j"
        ],
        "answer": 1,
        "explainAr": "سوق ليلي في المدينة القديمة جذب الآلاف، إذن b."
      },
      {
        "prompt": "Text 3",
        "options": [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j"
        ],
        "answer": 2,
        "explainAr": "النهر يعود إلى مجراه الطبيعي، إذن c."
      },
      {
        "prompt": "Text 4",
        "options": [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j"
        ],
        "answer": 3,
        "explainAr": "مسنون أسسوا سكنًا مشتركًا، إذن d."
      },
      {
        "prompt": "Text 5",
        "options": [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j"
        ],
        "answer": 4,
        "explainAr": "دراجات شحن مجانية للإعارة، إذن e."
      }
    ]
  },
  {
    "id": "b2-friend-hoeren3-ansagen",
    "level": "B2",
    "section": "Hören",
    "teil": 3,
    "titleAr": "إعلانات المحطة والانتخابات — الفهم الانتقائي",
    "instructionAr": "ستسمع 5 إعلانات قصيرة. ركّز على الأرقام والأوقات، واستمع مرة واحدة كما في الامتحان، ثم قرّر: richtig أم falsch؟",
    "instructionDe": "Sie hören fünf kurze Texte. Dazu lösen Sie fünf Aufgaben. Sie hören jeden Text nur einmal. Entscheiden Sie beim Hören, ob die Aussagen richtig oder falsch sind.",
    "minutes": 8,
    "points": 25,
    "audio": [
      "Durchsage am Bahnhof: Der Nachtzug nach Wien fährt heute nicht von Gleis sieben, sondern von Gleis zwölf ab. Die Abfahrt verzögert sich um zwanzig Minuten. Fahrgäste mit Reservierung im Schlafwagen wenden sich bitte an das Personal am Bahnsteig.",
      "Anrufbeantworter des Wahlamts: Guten Tag, hier ist das Wahlamt der Stadt. Die Briefwahlunterlagen können Sie noch bis Freitag, achtzehn Uhr, persönlich abholen. Bringen Sie bitte Ihren Personalausweis mit. Am Sonntag öffnen die Wahllokale um acht Uhr.",
      "Durchsage im Zug: Sehr geehrte Fahrgäste, im Speisewagen erhalten Sie heute ein warmes Frühstück bis zehn Uhr. Danach bleibt der Speisewagen wegen einer technischen Störung geschlossen. Getränke bekommen Sie weiterhin beim Zugpersonal.",
      "Radiomeldung: Wegen des starken Schneefalls bleiben morgen alle Grundschulen im Landkreis geschlossen. Die Kindergärten öffnen dagegen wie gewohnt. Eltern werden gebeten, sich auf der Internetseite der Stadt zu informieren.",
      "Ansage im Kaufhaus: Liebe Kundinnen und Kunden, unser Haus schließt heute ausnahmsweise schon um neunzehn Uhr. Die Kassen im Erdgeschoss bleiben bis zum Schluss geöffnet. Wir danken für Ihr Verständnis."
    ],
    "audioNoteAr": "الصوت هنا ألماني مولّد في المتصفح من نص أصلي للمنصة، وليس تسجيل telc. النص الكامل (Transkript) يظهر بعد التصحيح.",
    "questions": [
      {
        "prompt": "1. Der Nachtzug nach Wien fährt von Gleis zwölf ab.",
        "options": [
          "richtig",
          "falsch"
        ],
        "answer": 0,
        "explainAr": "الإعلان: القطار الليلي يغادر من الرصيف 12 ماشي 7. إذن richtig."
      },
      {
        "prompt": "2. Briefwahlunterlagen kann man bis Sonntag abholen.",
        "options": [
          "richtig",
          "falsch"
        ],
        "answer": 1,
        "explainAr": "آخر أجل هو الجمعة 18:00، ماشي الأحد. إذن falsch."
      },
      {
        "prompt": "3. Im Speisewagen gibt es den ganzen Tag warmes Essen.",
        "options": [
          "richtig",
          "falsch"
        ],
        "answer": 1,
        "explainAr": "الفطور الساخن حتى 10:00 فقط، وبعدها تُغلق عربة المطعم. إذن falsch."
      },
      {
        "prompt": "4. Morgen bleiben auch die Kindergärten geschlossen.",
        "options": [
          "richtig",
          "falsch"
        ],
        "answer": 1,
        "explainAr": "المدارس الابتدائية مغلقة، لكن رياض الأطفال تفتح كالعادة. إذن falsch."
      },
      {
        "prompt": "5. Das Kaufhaus schließt heute um neunzehn Uhr.",
        "options": [
          "richtig",
          "falsch"
        ],
        "answer": 0,
        "explainAr": "الإعلان يقول الإغلاق استثناءً على 19:00. إذن richtig."
      }
    ]
  }
];

export const EXTRA_FRIEND_F_WRITING: WritingTask[] = [
  {
    "id": "b2-friend-schreiben-schlafzug",
    "level": "B2",
    "kind": "Beschwerde",
    "titleAr": "شكوى — سرير محجوز في قطار النوم لم يكن متاحًا",
    "situationDe": "Sie haben für eine Nachtzugfahrt ein Bett im Schlafwagen gebucht und dafür einen Aufpreis bezahlt. Bei der Abfahrt war Ihr Bett jedoch bereits besetzt, und das Personal konnte Ihnen keinen Ersatz anbieten, sodass Sie die ganze Nacht im Sitzen verbringen mussten. Schreiben Sie eine E-Mail an die Bahngesellschaft. Behandeln Sie mindestens drei der vier Punkte.",
    "leitpunkte": [
      "Beschreiben Sie Ihre Buchung (Strecke, Datum, Aufpreis) und was Ihnen versprochen wurde.",
      "Erklären Sie konkret, was in der Nacht passiert ist und wie das Personal reagiert hat.",
      "Beschreiben Sie die Folgen für Sie (Müdigkeit, wichtiger Termin am Morgen).",
      "Fordern Sie eine Erstattung des Aufpreises und eine Entschuldigung. Setzen Sie eine Frist für die Antwort."
    ],
    "minWords": 150,
    "minutes": 30,
    "phrases": [
      {
        "de": "Sehr geehrte Damen und Herren,",
        "ar": "بداية رسمية للشكوى."
      },
      {
        "de": "ich hatte ein Bett im Schlafwagen gebucht und dafür einen Aufpreis bezahlt.",
        "ar": "كنت قد حجزت سريرًا ودفعت مبلغًا إضافيًا."
      },
      {
        "de": "Leider war mein Bett bereits besetzt, und mir wurde kein Ersatz angeboten.",
        "ar": "للأسف كان سريري مشغولًا ولم يُعرض عليّ بديل."
      },
      {
        "de": "Ich musste die ganze Nacht im Sitzen verbringen.",
        "ar": "اضطررت لقضاء الليل كله جالسًا."
      },
      {
        "de": "Ich bitte Sie um die Erstattung des Aufpreises.",
        "ar": "أطلب ردّ المبلغ الإضافي."
      },
      {
        "de": "Bitte antworten Sie mir schriftlich bis zum …",
        "ar": "ردّوا كتابيًا قبل تاريخ…"
      }
    ],
    "modelAnswer": "Sehr geehrte Damen und Herren,\n\nfür die Nacht vom 12. auf den 13. Mai hatte ich auf der Strecke München–Wien ein Bett im Schlafwagen gebucht und dafür einen Aufpreis von 60 Euro bezahlt. Als ich einstieg, war mein Bett jedoch bereits besetzt. Der Schaffner erklärte mir, er könne leider nichts tun, und bot mir auch keinen anderen Platz an. So musste ich die ganze Nacht im Sitzen verbringen.\n\nAm nächsten Morgen kam ich völlig übermüdet in Wien an und musste einen wichtigen beruflichen Termin fast absagen. Das ist für mich besonders ärgerlich, weil ich den Aufpreis gerade für eine ruhige Nacht und einen ausgeruhten Morgen bezahlt hatte.\n\nIch bitte Sie deshalb um die Erstattung des Aufpreises von 60 Euro sowie um eine schriftliche Entschuldigung. Bitte antworten Sie mir bis zum kommenden Freitag. Andernfalls werde ich mich an die Verbraucherzentrale wenden.\n\nMit freundlichen Grüßen\nYassine El Amrani",
    "modelNoteAr": "بنية الشكوى: حجز واتفاق، مشكلة محددة، ضرر حقيقي، ثم طلب ومهلة. بدّل التاريخ والمبلغ بما يناسبك."
  }
];

export const EXTRA_FRIEND_F_SPEAKING: SpeakingCard[] = [
  {
    "id": "b2-friend-sprechen-wahlen",
    "level": "B2",
    "teil": 2,
    "titleDe": "Sollten junge Menschen ab 16 wählen dürfen?",
    "titleAr": "هل يجب أن يصوّت الشباب من سن 16؟",
    "taskDe": "Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über das Thema: Sollten junge Menschen schon ab 16 Jahren wählen dürfen? Sprechen Sie über Vorteile und Nachteile, über politische Bildung in der Schule und über Ihre eigenen Erfahrungen. Reagieren Sie aufeinander und kommen Sie zu einem gemeinsamen Ergebnis.",
    "taskAr": "ناقشا: هل يحق للشباب التصويت من سن 16؟ تحدثا عن المزايا والعيوب والتربية السياسية في المدرسة وتجربتكما، وتفاعلا معًا واخلصا إلى نتيجة مشتركة.",
    "points": 25,
    "prepMinutes": 6,
    "speakMinutes": 5,
    "redemittel": [
      {
        "de": "Meiner Meinung nach sollten junge Menschen …",
        "ar": "في رأيي يجب أن…"
      },
      {
        "de": "Einerseits … andererseits …",
        "ar": "من جهة… ومن جهة أخرى…"
      },
      {
        "de": "Dagegen spricht, dass …",
        "ar": "ومما يعارض ذلك أن…"
      },
      {
        "de": "Da stimme ich dir zu, aber …",
        "ar": "أتفق معك، لكن…"
      },
      {
        "de": "Zusammenfassend können wir sagen, dass …",
        "ar": "وخلاصة القول يمكننا أن نقول…"
      }
    ],
    "helpPoints": [
      "Vorteile: frühe politische Beteiligung",
      "Nachteile: wenig Erfahrung, Einfluss der Eltern",
      "Politische Bildung in der Schule",
      "Eigene Erfahrung mit Wahlen"
    ],
    "modelAnswer": "Meiner Meinung nach sollten junge Menschen ab sechzehn wählen dürfen, denn Entscheidungen über Klima, Schule und Ausbildung betreffen sie direkt. Einerseits fehlt manchen noch Erfahrung, andererseits lernen sie Verantwortung nur durch Mitmachen. Wichtig ist, dass Schulen vorher gut vorbereiten, zum Beispiel mit Diskussionen und Probeabstimmungen. Zusammenfassend können wir sagen: Wählen ab sechzehn ist sinnvoll, wenn politische Bildung dazugehört.",
    "modelNoteAr": "نقاش B2 قوي: رأي واضح، مزايا وعيوب، شرط عملي، ثم خلاصة مشتركة."
  }
];
