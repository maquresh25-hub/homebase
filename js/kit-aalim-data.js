/* ʿAlim exam kit data. Derived from Muhammad’s class notes, Assessment I feedback, and class-clip summaries through 12/17/2026. Raw transcripts and audio are not in this file. */
export const AALIM_KIT = {
  "meta": {
    "id": "aalim",
    "title": "ʿAlim exam kit",
    "subtitle": "Darul Ihsan · Assessment I review and classes 11/9–12/17",
    "course": "Aalim",
    "progressKey": "hb-aalim-kit-progress",
    "sessionMinutes": 10,
    "assessment": {
      "name": "Assessment I",
      "date": "2026-11-04",
      "score": 251.9,
      "total": 400,
      "subjects": {
        "aqida": {
          "score": 44,
          "total": 100,
          "note": "Definitions too short; arguments missing numbered steps; several application items blank."
        },
        "zad": {
          "score": 52.5,
          "total": 100,
          "note": "Aḥādīth 1–3 and commentaries. 70% of the marks are commentary. Hijrah was translated as pilgrimage."
        },
        "lughah": {
          "score": 68.4,
          "total": 100,
          "note": "Lessons 1–9. Traps on A2, A5, A9; mubtadaʾ/khabar and ṣifah were incomplete."
        },
        "fiqh": {
          "score": 87,
          "total": 100,
          "note": "Through the makrūhāt of wuḍūʾ. First farḍ is the face, not hands; “not talking” is not a book mustaḥabb."
        },
        "sarf": {
          "score": null,
          "total": null,
          "note": "Not a separate Assessment I paper. Daily oral practice from later classes."
        }
      }
    },
    "assessmentII": ""
  },
  "subjects": {
    "aqida": {
      "id": "aqida",
      "name": "ʿAqīda",
      "short": "ʿAqīda",
      "order": 1,
      "blurb": "Full definitions, numbered argument builders, objection and response, Rūm 30:27, Faḍl/ʿAdl, Problem of Evil, and Prophethood intro. Start here.",
      "count": 33
    },
    "zad": {
      "id": "zad",
      "name": "Zād al-Ṭālibīn",
      "short": "Zād",
      "order": 2,
      "blurb": "Aḥādīth 1–16: recite with fading hints, word-by-word, then commentary — commentary is 70% of the marks.",
      "count": 39
    },
    "lughah": {
      "id": "lughah",
      "name": "Lughah",
      "short": "Lughah",
      "order": 3,
      "blurb": "Translation traps, rules with two examples, fix-and-explain, plural pronouns (L15), and non-human broken plurals (L16).",
      "count": 23
    },
    "sarf": {
      "id": "sarf",
      "name": "Ṣarf",
      "short": "Ṣarf",
      "order": 4,
      "blurb": "A little every day: oral pattern grids from Lessons 11–16 (including ism al-tafḍīl and the six Form I abwāb).",
      "count": 10
    },
    "fiqh": {
      "id": "fiqh",
      "name": "Fiqh",
      "short": "Fiqh",
      "order": 5,
      "blurb": "Ascent to Felicity: wuḍūʾ, ghusl, tayammum, wiping over khuffs & casts, and ḥayḍ/nifās/istiḥāḍah/maʿdhūr.",
      "count": 20
    }
  },
  "studyPlan": {
    "kind": "seven-day",
    "title": "One-week intensive",
    "intro": "Learn all 125 cards in seven days, starting after finals. There is no Assessment II date and no countdown — start the week when you are ready. Days 1–5 cover every card (learn, flashcards, missed-card review, and a daily Ṣarf drill). Day 6 is a write-out on paper. Day 7 is a timed mixed practice test.",
    "sessionMinutes": 10,
    "days": [
      {
        "n": 1,
        "title": "Day 1 · ʿAqīda part 1",
        "blurb": "Theological definitions, names and short questions, then the three argument builders. The Ṣarf drill begins Lesson 11 and the daily oral pattern.",
        "learn": [
          "aq-def-tawhid",
          "aq-def-wajib-wujud",
          "aq-def-mumkin",
          "aq-def-mustahil",
          "aq-def-huduth",
          "aq-def-imkan",
          "aq-arabic-name-parts",
          "aq-tahawi-name",
          "aq-deviant-sects",
          "aq-mutazilah-beliefs",
          "aq-oneness-aspects",
          "aq-huduth-argument",
          "aq-infinite-regress",
          "aq-tamanu"
        ],
        "sarf": [
          "sf-daily-oral",
          "sf-l11-fail"
        ],
        "steps": [
          "learn",
          "flash",
          "sarf"
        ],
        "estimateMin": 110
      },
      {
        "n": 2,
        "title": "Day 2 · ʿAqīda part 2",
        "blurb": "Objections, Rūm 30:27, the 20 attributes, kasb and taqdīr, plus Faḍl/ʿAdl, the Problem of Evil, closing Divinity, and Prophethood intro. Ṣarf adds Lesson 15 (ism al-tafḍīl).",
        "learn": [
          "aq-god-cause",
          "aq-infinite-universes",
          "aq-universe-not-nb",
          "aq-first-cause-allah",
          "aq-rum-3027",
          "aq-20-sets",
          "aq-manawiyya-seven",
          "aq-jabriyya-qadariyya",
          "aq-kasb",
          "aq-arg-assembly",
          "aq-arg-ai",
          "aq-arg-objective",
          "aq-taqdir-four",
          "aq-tahawiyya-p36",
          "aq-fadl-adl",
          "aq-problem-of-evil",
          "aq-theodicies",
          "aq-divinity-close",
          "aq-nubuwwah-intro"
        ],
        "sarf": [
          "sf-l11-states",
          "sf-l11-dual-plural",
          "sf-l15-tafdil"
        ],
        "steps": [
          "learn",
          "flash",
          "review",
          "sarf"
        ],
        "estimateMin": 115
      },
      {
        "n": 3,
        "title": "Day 3 · Zād",
        "blurb": "Aḥādīth 1–16: recite aloud with fading hints, word-by-word, then commentary (70% of the marks). Includes the December aḥādīth (dunyā/prison, upper hand, purification, bells, salām, siwāk, and ghībah).",
        "learn": [
          "zad-h1-recite",
          "zad-h1-words",
          "zad-h1-niyyah",
          "zad-h1-ikhlas",
          "zad-h1-two-meanings",
          "zad-h1-begin-books",
          "zad-h1-umm-qays",
          "zad-h1-three-stages",
          "zad-h1-mixed",
          "zad-h2-recite",
          "zad-h2-nasiha",
          "zad-h2-types",
          "zad-h3-recite",
          "zad-h3-meanings",
          "zad-h5-recite",
          "zad-h5-commentary",
          "zad-h6-recite",
          "zad-h6-haya-types",
          "zad-77-branches",
          "zad-h7-recite",
          "zad-h7-commentary",
          "zad-h8-recite",
          "zad-h8-commentary",
          "zad-h9-recite",
          "zad-h9-commentary",
          "zad-h10-recite",
          "zad-h10-commentary",
          "zad-h11-recite",
          "zad-h11-commentary",
          "zad-h12-recite",
          "zad-h12-commentary",
          "zad-h13-recite",
          "zad-h13-commentary",
          "zad-h14-recite",
          "zad-h14-commentary",
          "zad-h15-recite",
          "zad-h15-commentary",
          "zad-h16-recite",
          "zad-h16-commentary"
        ],
        "sarf": [
          "sf-l12-passive",
          "sf-daily-oral"
        ],
        "steps": [
          "learn",
          "flash",
          "review",
          "sarf"
        ],
        "estimateMin": 200
      },
      {
        "n": 4,
        "title": "Day 4 · Lughah plus Ṣarf",
        "blurb": "Translation traps, rules with two examples, fix-and-explain, L15 plural pronouns, and L16 non-human broken plurals. Ṣarf adds Lesson 16 (the six Form I abwāb and bāb faʿula intransitivity).",
        "learn": [
          "lg-trap-a2",
          "lg-trap-a5",
          "lg-trap-a9",
          "lg-a1-house",
          "lg-a3-book",
          "lg-a6-madrasa",
          "lg-hadha-kitab",
          "lg-rule-mubtada",
          "lg-rule-idafa",
          "lg-rule-sifa",
          "lg-def-nakira",
          "lg-shamsiyya",
          "lg-demonstratives",
          "lg-fix-1",
          "lg-fix-2",
          "lg-fix-3",
          "lg-fix-4",
          "lg-plural-at",
          "lg-inda-vs-li",
          "lg-jumlah-filiyya",
          "lg-damair-plural",
          "lg-nonhuman-plural",
          "lg-liman-hadhihi"
        ],
        "sarf": [
          "sf-l13-time-place",
          "sf-l14-ala",
          "sf-form1-six-abwab",
          "sf-karuma-intransitive"
        ],
        "steps": [
          "learn",
          "flash",
          "review",
          "sarf"
        ],
        "estimateMin": 155
      },
      {
        "n": 5,
        "title": "Day 5 · Fiqh plus weak spots",
        "blurb": "All Fiqh cards in book order — wuḍūʾ, ghusl, tayammum, wiping over khuffs and casts, and ḥayḍ/nifās/istiḥāḍah/maʿdhūr — plus a pass over any weak spots.",
        "learn": [
          "fq-def-hadath",
          "fq-def-najasah",
          "fq-def-fard-wajib",
          "fq-def-sunnah-mustahabb",
          "fq-def-makruh",
          "fq-wudu-faraid",
          "fq-wudu-face",
          "fq-wudu-sunan",
          "fq-wudu-mustahabb",
          "fq-wudu-makruh",
          "fq-wudu-nullifiers",
          "fq-ghusl-faraid",
          "fq-ghusl-sunan",
          "fq-wudu-categories",
          "fq-sources",
          "fq-water",
          "fq-tayammum",
          "fq-khuffayn",
          "fq-jabirah",
          "fq-hayd-nifas-madhur"
        ],
        "sarf": [
          "sf-daily-oral"
        ],
        "steps": [
          "learn",
          "flash",
          "review",
          "sarf"
        ],
        "estimateMin": 150
      },
      {
        "n": 6,
        "title": "Day 6 · Write-out",
        "blurb": "Write answers on paper, then tick the mark points you actually wrote. Missed and Assessment I weak cards come first, then the rest of the 125. Finish with the daily Ṣarf drill.",
        "learn": [],
        "sarf": [
          "sf-daily-oral"
        ],
        "steps": [
          "write",
          "review",
          "sarf"
        ],
        "estimateMin": 180,
        "testMinutes": 0
      },
      {
        "n": 7,
        "title": "Day 7 · Mixed practice test",
        "blurb": "A timed mixed practice across all five subjects. The target is two and a half hours; the clock pauses if you leave the tab, and does not lock you out when it runs down. End with the daily Ṣarf drill.",
        "learn": [],
        "sarf": [
          "sf-daily-oral"
        ],
        "steps": [
          "test",
          "sarf"
        ],
        "estimateMin": 160,
        "testMinutes": 150
      }
    ]
  },
  "gaps": [
    {
      "id": "77-vs-70",
      "flags": [
        "discrepancy"
      ],
      "title": "70 vs 77 branches of īmān",
      "body": "The 11/12 notes write 70 branches. Clip #120 says 77, in Imam al-Bayhaqī’s Shuʿab al-Īmān. The kit uses 77 and notes the discrepancy."
    },
    {
      "id": "manawiyya-6-vs-7",
      "flags": [
        "discrepancy"
      ],
      "title": "Maʿnawiyya list of 6 vs 7",
      "body": "The 11/16 notes list six maʿnawiyya and omit Murīd. Clip #040 lists seven: Ḥayy, ʿAlīm, Murīd, Qādir, Mutakallim, Samīʿ, Baṣīr. The kit uses the recording’s seven."
    },
    {
      "id": "sarf-l14-labels",
      "flags": [
        "discrepancy"
      ],
      "title": "Ṣarf L14 “short / medium / long”",
      "body": "The notes record the book’s labels. The teacher rejects them (clip #266). Learn the three patterns (mifʿal, mifʿala, mifʿāl), not those labels."
    },
    {
      "id": "taqdir-notes-only",
      "flags": [
        "notes-only"
      ],
      "title": "Masʾalat al-Taqdīr, four levels",
      "body": "The four levels (ʿilm, kitāba, mashīʾa, khalq) are in the 11/25 notes. No clip enumerates them."
    },
    {
      "id": "c2-regress",
      "flags": [
        "gap"
      ],
      "title": "Infinite regress (ʿAqīda C2)",
      "body": "Left blank (0/10). No model answer in the feedback, and the topic is not in the Nov 9–25 notes."
    },
    {
      "id": "d2-second",
      "flags": [
        "gap"
      ],
      "title": "Second response to an infinite series of universes",
      "body": "Assessment I D2 required two explained responses. Only one is on the paper. The second is not in the Nov notes."
    },
    {
      "id": "mutazila-third",
      "flags": [
        "gap"
      ],
      "title": "A third exam-ready Muʿtazila belief",
      "body": "“Universe is co-eternal” was rejected. A complete list of three is not in the Nov notes."
    },
    {
      "id": "tamanu-def",
      "flags": [
        "gap"
      ],
      "title": "Definition of tamānuʿ",
      "body": "C3 feedback asked for the definition. It is not written in the notes. The three outcomes are from your paper. Class 11/25 6:49–9:43 (clip #071) recalls a monotheism decision tree / table of two gods (“both can’t be gods”; “the one whose will prevails”) but does not state a formal definition. Still a gap."
    },
    {
      "id": "zad-commentary-gaps",
      "flags": [
        "gap"
      ],
      "title": "Zād commentary items marked “Please review”",
      "body": "B1 (meaning of niyyah), B4 (why both sentences of ḥadīth 1), C1 (grammatical emphasis of al-dīnu al-naṣīḥah), C5 (why the whole religion is naṣīḥah), and D1–D2 (three interpretations and the sabab of ḥadīth 3) are not reconstructed in this kit."
    },
    {
      "id": "fiqh-makruhat",
      "flags": [
        "gap"
      ],
      "title": "Full list of five makrūhāt of wuḍūʾ",
      "body": "Only part of the list is on the scored paper. The rest must come from the book, not from this kit."
    },
    {
      "id": "plural-drill-words",
      "flags": [],
      "title": "Lughah feminine-plural drill words (filled from class ex.1)",
      "body": "Filled from the 11/25 L14 ex.1 list (70:18–74:13, clip #247): ṭālibāt, mudarrisāt, ṭabībāt, muslimāt, zawjāt, akhawāt, fatayāt, judud/qadīmāt, kibār, ṭiwāl. This is the class exercise list, not a full reprint of every noun on pp. 72–77."
    },
    {
      "id": "sarf-full-grid",
      "flags": [
        "gap"
      ],
      "title": "Full 12-pronoun conjugation grid",
      "body": "Not written in the Nov notes. Daily oral practice should use the book’s tables."
    },
    {
      "id": "hadath-pdf",
      "flags": [
        "uncertain"
      ],
      "title": "Assessment I Fiqh A1 Ḥadath / Ḥadīth extract",
      "body": "The sheet heading says Ḥadath; the printed answer and feedback define Ḥadīth. The kit follows the 11/9 notes on ḥadath."
    },
    {
      "id": "arabic-vowels",
      "flags": [
        "uncertain"
      ],
      "title": "Vocalization of Arabic",
      "body": "Handwritten notes usually omit diacritics. Assessment I PDF extracts were often jumbled. Vocalized lines in the kit are the identified texts in a standard vocalization — confirm against the book or a muṣḥaf. Faint words are marked [?]."
    },
    {
      "id": "hadith-8",
      "flags": [],
      "title": "Zād ḥadīth 8 (filled)",
      "body": "Filled from the 11/19 notes (25:57–38:06) and clips #134–#138: recite, book/class translations, translator’s note on chosen naivety, the fājir, and al-ḥadīthu yufassiru baʿḍuhū baʿḍan. Two cards were added (zad-h8-recite, zad-h8-commentary). Faint handwritten letters and the margin gloss remain flagged uncertain on the recite card."
    },
    {
      "id": "hadith-studies",
      "flags": [
        "notes-only"
      ],
      "title": "Ḥadīth studies (writing and preservation)",
      "body": "Covered in the 11/12 and 11/19 notes and continued in the 12/3, 12/10, and 12/17 recordings (early preservation, Muṣannaf/Musnad/Ṣiḥāḥ, Imām Aḥmad, Bukhārī taʿlīq), but not in the five primary exam-kit subjects (ʿAqīda, Zād, Lughah, Ṣarf, Fiqh)."
    }
  ],
  "cards": [
    {
      "id": "aq-def-tawhid",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Tawḥīd",
      "prompt": "Define Tawḥīd in its theological usage. Write a full definition, not a one-word gloss.",
      "answer": "To declare, or affirm, the oneness of Allah. “Oneness” alone is Wahda, not the definition of Tawḥīd.",
      "markPoints": [
        {
          "text": "Declare / affirm (an act of testimony, not just a noun)",
          "marks": 1,
          "tip": "The exam deducted a mark for writing only “Oneness.”"
        },
        {
          "text": "The oneness of Allah",
          "marks": 1
        },
        {
          "text": "Do not confuse Tawḥīd with Wahda (“oneness” as a bare term)",
          "marks": 1,
          "tip": "Assessment I feedback: “Wahda would be oneness of Allah.”"
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A1 (2/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Tawḥīd = declaring the oneness of Allah; “oneness” alone is Waḥda."
    },
    {
      "id": "aq-def-wajib-wujud",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Wājib al-wujūd",
      "prompt": "Define Wājib al-wujūd in its theological or philosophical usage.",
      "answer": "The Necessary Existent: Allah’s existence is necessary in itself and uncaused.",
      "markPoints": [
        {
          "text": "Necessary existent (not just the word “necessary”)",
          "marks": 1
        },
        {
          "text": "Allah’s existence is necessary in itself",
          "marks": 1
        },
        {
          "text": "Uncaused",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A2 (2/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Wājib al-wujūd: the Necessary Existent — existence necessary in itself, uncaused."
    },
    {
      "id": "aq-def-mumkin",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Mumkin al-wujūd",
      "prompt": "Define Mumkin al-wujūd in its theological or philosophical usage.",
      "answer": "That whose existence is possible: it can be, or it can not be.",
      "markPoints": [
        {
          "text": "Whose existence is possible",
          "marks": 1
        },
        {
          "text": "It can be, or not be",
          "marks": 1
        },
        {
          "text": "A full definition, not only the word “possible”",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A3 (2/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Mumkin al-wujūd: existence is possible — it can be, or not be."
    },
    {
      "id": "aq-def-mustahil",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Mustaḥīl al-wujūd",
      "prompt": "Define Mustaḥīl al-wujūd in its theological or philosophical usage.",
      "answer": "That whose existence is impossible. It would be a contradiction, such as Allah having a partner.",
      "markPoints": [
        {
          "text": "Whose existence is impossible",
          "marks": 1
        },
        {
          "text": "It is contradictory / logically impossible",
          "marks": 1
        },
        {
          "text": "Example: Allah having a partner",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A4 (2/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Mustaḥīl al-wujūd: existence is impossible — a contradiction, like a partner for Allah."
    },
    {
      "id": "aq-def-huduth",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Dalīl al-ḥudūth",
      "prompt": "Define Dalīl al-ḥudūth in its theological or philosophical usage.",
      "answer": "The proof from origination. Ḥudūth means coming into existence after not existing — the creation argument.",
      "markPoints": [
        {
          "text": "Proof from origination (not only “creation argument” as a label)",
          "marks": 1
        },
        {
          "text": "Ḥudūth = coming into existence after not existing",
          "marks": 1
        },
        {
          "text": "It is the creation argument",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A5 (3/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Ḥudūth = coming into existence after not existing — the creation argument."
    },
    {
      "id": "aq-def-imkan",
      "subject": "aqida",
      "type": "definition",
      "title": "Define Dalīl al-imkān",
      "prompt": "Define Dalīl al-imkān in its theological or philosophical usage.",
      "answer": "The proof from contingency.",
      "markPoints": [
        {
          "text": "Proof from contingency",
          "marks": 2
        },
        {
          "text": "A full definition, not only the English label “contingency argument”",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I ʿAqīda A6 (3/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Dalīl al-imkān = the proof from contingency."
    },
    {
      "id": "aq-arabic-name-parts",
      "subject": "aqida",
      "type": "definition",
      "title": "Five parts of an Arabic name",
      "prompt": "What are the five parts of an Arabic name?",
      "answer": "Ism, Nasab, Nisba, Kunyah, and Laqab.",
      "markPoints": [
        {
          "text": "Ism (given name)",
          "marks": 1
        },
        {
          "text": "Nasab (lineage, ibn…)",
          "marks": 1
        },
        {
          "text": "Nisba (attribution, e.g. place or tribe)",
          "marks": 1
        },
        {
          "text": "Kunyah (Abū / Umm…)",
          "marks": 1
        },
        {
          "text": "Laqab (honorific or epithet)",
          "marks": 1,
          "tip": "You wrote “tribe, kunya, name, lineage, and place of origin” and scored 4/5. The five technical terms are Ism, Nasab, Nisba, Kunyah, Laqab."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda B1 (4/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Five name-parts: Ism, Nasab, Nisba, Kunyah, Laqab."
    },
    {
      "id": "aq-tahawi-name",
      "subject": "aqida",
      "type": "definition",
      "title": "Imām al-Ṭaḥāwī’s five name-parts",
      "prompt": "What are the five parts of Imām al-Ṭaḥāwī’s name?",
      "answer": "Ism: Aḥmad. Kunyah: Abū Jaʿfar. Nasab: Ibn Muḥammad ibn Salāma. Nisba: al-Ṭaḥāwī. Laqab: Ḥujjat al-Islām.",
      "markPoints": [
        {
          "text": "Ism: Aḥmad",
          "marks": 1
        },
        {
          "text": "Kunyah: Abū Jaʿfar",
          "marks": 1
        },
        {
          "text": "Nasab: Ibn Muḥammad ibn Salāma",
          "marks": 1
        },
        {
          "text": "Nisba: al-Ṭaḥāwī",
          "marks": 1
        },
        {
          "text": "Laqab: Ḥujjat al-Islām (written “Hujjah tul Islam” on the scored paper)",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda B2 (0/5)",
        "Instructor feedback"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The Laqab wording is taken from the scored paper’s feedback (“Hujjah tul Islam”). The Nasab on the paper ends with an ellipsis (“Ibn Muhammad ibn Salamah..”). Do not add further name-parts that are not on the paper.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Aḥmad · Abū Jaʿfar · Ibn Muḥammad ibn Salāma · al-Ṭaḥāwī · Ḥujjat al-Islām."
    },
    {
      "id": "aq-deviant-sects",
      "subject": "aqida",
      "type": "list",
      "title": "Three deviant sects of the past",
      "prompt": "List three of the deviant sects of the past.",
      "answer": "Muʿtazila, Khawārij, and Jabriyya. (Your paper wrote “Khuwarij” and “Jabariyyah”; the instructor marked Khawārij as the spelling to use.)",
      "markPoints": [
        {
          "text": "Muʿtazila",
          "marks": 1
        },
        {
          "text": "Khawārij (not “Khuwarij”)",
          "marks": 2
        },
        {
          "text": "Jabriyya",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda B3 (5/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Muʿtazila, Khawārij, Jabriyya — spell it Khawārij."
    },
    {
      "id": "aq-mutazilah-beliefs",
      "subject": "aqida",
      "type": "list",
      "title": "Three beliefs of the Muʿtazila",
      "prompt": "List three beliefs of the Muʿtazila. Do not use the claim that they held the universe to be co-eternal — that was marked wrong.",
      "answer": "From the scored paper and later class notes:\n1) They held the Qurʾān to be created (your paper; this was not corrected).\n2) They take the Qadariyya position of absolute free will: Allah has control over natural events, but not over human free will (notes 11/23; clip #048).\n- A third exam-ready belief was not written in the Nov 9–25 notes, and the “universe is co-eternal” line was explicitly rejected.",
      "markPoints": [
        {
          "text": "The Qurʾān is created (from your Assessment I answer; the instructor did not correct this line)",
          "marks": 2
        },
        {
          "text": "Absolute free will / Allah controls natural events but not agents’ acts (notes 11/23, clip #048)",
          "marks": 2
        },
        {
          "text": "A third belief — only if you can source it from class notes. Do not write “the universe is co-eternal.”",
          "marks": 1,
          "tip": "Assessment I: “They did not believe universe is co-eternal. Please review your notes.” The third item is a gap in the Nov notes."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda B4 (2/5)",
        "Instructor feedback",
        "Notes 11/23",
        "Clip #048"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "A complete list of three exam-ready Muʿtazila beliefs is not in the Nov 9–25 notes. The instructor rejected “universe is co-eternal.” Do not invent a third belief.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "listen": {
        "driveId": "1yPIzLwTvlv4UV4Z3HhFM4K5TCG6ojWB2",
        "start": 859,
        "end": 1110,
        "label": "Class 11/23 · 14:19–18:30",
        "clipId": "48",
        "clipDriveId": "1yPIzLwTvlv4UV4Z3HhFM4K5TCG6ojWB2"
      },
      "takeaway": "Qurʾān created + absolute free will; “co-eternal universe” was marked wrong."
    },
    {
      "id": "aq-oneness-aspects",
      "subject": "aqida",
      "type": "definition",
      "title": "Three aspects of the oneness of Allah",
      "prompt": "What are the three aspects of the oneness of Allah?",
      "answer": "His dhāt (essence), ṣifāt (attributes), and afʿāl (actions). Not “pre-eternal, post-eternal, and no one like him.”",
      "markPoints": [
        {
          "text": "Dhāt (essence)",
          "marks": 2
        },
        {
          "text": "Ṣifāt (attributes)",
          "marks": 1
        },
        {
          "text": "Afʿāl (actions)",
          "marks": 2,
          "tip": "You wrote pre-eternal, post-eternal, and no one like him, and scored 0/5."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda B5 (0/5)",
        "Instructor feedback",
        "Clip 11/9: Islam is anti-anthropomorphic: unique in dhāt, ṣifāt, and afʿāl",
        "Clip #2"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "listen": {
        "driveId": "1jf4KrheFAKGXh2nUCHHqgivqeeGJb_ld",
        "start": 172,
        "end": 228,
        "label": "Class 11/9 · 2:52–3:48",
        "clipId": "2",
        "clipDriveId": "1jf4KrheFAKGXh2nUCHHqgivqeeGJb_ld"
      },
      "takeaway": "Oneness in dhāt (essence), ṣifāt (attributes), afʿāl (actions)."
    },
    {
      "id": "aq-huduth-argument",
      "subject": "aqida",
      "type": "argument",
      "title": "Reconstruct Dalīl al-ḥudūth",
      "prompt": "Reconstruct the argument from origination (dalīl al-ḥudūth). Present it as numbered premises leading to a conclusion, and explain the reasoning behind each premise.",
      "answer": "The scored paper required numbered premises, an explanation for each, and a premise that the universe began to exist. A model that meets those mark points, using only the exam’s own wording and feedback:\n1. Everything that begins to exist (comes into existence after not existing) has a creator.\n2. The universe began to exist.\n3. Therefore the universe has a Creator.\n- Explain (1) from the meaning of ḥudūth.\n- Explain (2) as the missing premise the instructor named.\n- (3) follows only if (2) is stated.",
      "markPoints": [
        {
          "text": "Presented as numbered premises leading to a conclusion",
          "marks": 3,
          "tip": "You wrote a compressed equation and scored 4/12. Number the steps."
        },
        {
          "text": "Each premise is explained, not only listed",
          "marks": 3,
          "tip": "Feedback: “No explanation presented.”"
        },
        {
          "text": "A premise states that the universe began to exist",
          "marks": 4,
          "tip": "Feedback: you did not mention the universe began, so you could not reach “the universe has a creator.”"
        },
        {
          "text": "Conclusion: the universe has a Creator",
          "marks": 2
        }
      ],
      "marks": 12,
      "sources": [
        "Assessment I ʿAqīda C1 (4/12)",
        "Instructor feedback"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The full class wording of this argument is not in the Nov 9–25 notes (Assessment I was earlier). The steps above use only the exam question and the instructor’s feedback. Recheck against your earlier cosmological-argument notes before the exam.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Numbered premises + explanations + “the universe began to exist” → a Creator."
    },
    {
      "id": "aq-infinite-regress",
      "subject": "aqida",
      "type": "argument",
      "title": "The problem of infinite regress",
      "prompt": "Explain the problem of infinite regress. (This was Assessment I C2, left blank, 0/10.)",
      "answer": "This explanation is not in the handwritten notes from 11/9–11/25, and the scored paper has no instructor model answer because the question was left blank. Do not treat any reconstructed argument as exam-ready until you review the class materials on this point (sometimes called tasalsul in ʿAqīda terminology — that term is not in your Nov notes).",
      "markPoints": [
        {
          "text": "A sourced definition of infinite regress / the problem it poses for a beginningless chain of causes",
          "marks": 5,
          "tip": "Gap: not in the Nov notes or the scored-paper feedback."
        },
        {
          "text": "Why this matters for the cosmological argument (sourced from class, not guessed)",
          "marks": 5
        }
      ],
      "marks": 10,
      "sources": [
        "Assessment I ʿAqīda C2 (0/10)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "Blank on Assessment I; no model answer in the feedback, and the topic is not covered in the Nov 9–25 notes. Mark this card as a review gap — do not invent the argument.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Gap: no sourced explanation yet (tasalsul is not in the Nov notes)."
    },
    {
      "id": "aq-tamanu",
      "subject": "aqida",
      "type": "argument",
      "title": "Burhān al-tamānuʿ",
      "prompt": "What is burhān al-tamānuʿ? If two deities mutually disagree, why would this lead either to logical impossibilities or to the conclusion that only one is truly God? Explain the three possible logical outcomes and their implications. Start with a definition.",
      "answer": "You scored 10/15. You gave three outcomes but no definition, and the explanations were short.\nOutcomes you wrote:\n1. Both wills are nullified → neither is God.\n2. One overpowers the other → the weaker is not God by definition.\n3. Both occur → outcomes that can be logical impossibilities.\n- A formal definition of tamānuʿ is still not written in the class notes.\n- On 11/25 (6:49–9:43, clip #071) a student recalled an earlier “decision tree for the proof for monotheism” and a table of two gods who agree or disagree: “both can’t be gods”; “the one whose will prevails”; and a mention of “conditional shared power.”\n- The teacher did not restate a formal definition in that session, and he said he did not see a direct connection with qadar.\n- Use that recap as a reminder of the earlier lesson — not as a complete exam definition. Review your pre-November materials for the definition, then restate each outcome with a full implication.",
      "markPoints": [
        {
          "text": "Definition of tamānuʿ (not in the Nov notes — review class materials)",
          "marks": 3,
          "tip": "Feedback: “Did not mention the definition of Tamanu'.”"
        },
        {
          "text": "Outcome 1: both wills cancelled → neither is God, fully explained",
          "marks": 4
        },
        {
          "text": "Outcome 2: one overpowers the other → the other cannot be God, fully explained",
          "marks": 4
        },
        {
          "text": "Outcome 3: both occur → logical impossibility, fully explained",
          "marks": 4
        }
      ],
      "marks": 15,
      "sources": [
        "Assessment I ʿAqīda C3 (10/15)",
        "Instructor feedback",
        "Class 11/25 · 6:49–9:43 (recap only, clip #071)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "The formal definition of tamānuʿ is not in the notes or in the 11/25 recap. The three outcomes are from your exam answer; the instructor asked for a fuller explanation of each. The 11/25 clip recalls the monotheism table but does not define the term.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "listen": {
        "driveId": "1DjSVSwlhZUyJ4V9eDhrCaSlMluRvy6-x",
        "start": 400,
        "end": 633,
        "label": "Class 11/25 · 6:40–10:33",
        "clipId": "71",
        "clipDriveId": "1DjSVSwlhZUyJ4V9eDhrCaSlMluRvy6-x"
      },
      "takeaway": "Start with a definition, then the three outcomes with full implications."
    },
    {
      "id": "aq-god-cause",
      "subject": "aqida",
      "type": "objection",
      "title": "Objection: “Then God needs a cause”",
      "prompt": "A skeptic argues: “If everything requires a cause, then God must also require a cause.” How does a Muslim theologian respond? Does the cosmological argument actually claim that everything requires a cause?",
      "answer": "The argument does not claim that everything requires a cause — only that everything that begins to exist is created. Allah is a necessary being (wājib al-wujūd): He has no beginning, so He does not need a cause.",
      "markPoints": [
        {
          "text": "The argument does not say everything requires a cause — only what begins to exist",
          "marks": 2
        },
        {
          "text": "Allah is a necessary being, so He does not need a cause",
          "marks": 2,
          "tip": "Feedback: you omitted this and scored 2.5/5."
        },
        {
          "text": "He has no beginning",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda D1 (2.5/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Only what begins to exist needs a cause; Allah is necessary and has no beginning."
    },
    {
      "id": "aq-infinite-universes",
      "subject": "aqida",
      "type": "objection",
      "title": "An infinite series of universes",
      "prompt": "Someone argues: “Our universe came from another universe, and that from another, and so on.” Give two responses, each explained.",
      "answer": "One response, from your paper: there has to be a point of origin. The instructor marked this insufficient because a second, explained response was required. A second sourced response is not in the Nov 9–25 notes. Do not invent one.",
      "markPoints": [
        {
          "text": "First response, explained: a point of origin is still required (your paper)",
          "marks": 2
        },
        {
          "text": "Second response, explained — only if sourced from class notes",
          "marks": 3,
          "tip": "Gap: the Nov notes do not record a second response. Feedback: “You gave one response. Needed two responses, each explained.”"
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda D2 (2.5/5)",
        "Instructor feedback"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "Only one response is in the scored paper. The second response is a gap — do not invent it.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "There must be a point of origin — but give a second, explained response."
    },
    {
      "id": "aq-universe-not-nb",
      "subject": "aqida",
      "type": "objection",
      "title": "The universe as a necessary being",
      "prompt": "Someone claims: “The universe itself could be the necessary being, so there is no need to posit anything beyond it.” How might a proponent of the contingency argument challenge this?",
      "answer": "The universe cannot be a necessary being because it shows signs of contingency. Everything in it is between movement and rest; it is changing; it is finite. A necessary being must be independent and unchanging, which the universe is not.",
      "markPoints": [
        {
          "text": "The universe shows signs of contingency",
          "marks": 1
        },
        {
          "text": "It is changing (between movement and rest)",
          "marks": 1
        },
        {
          "text": "It is finite",
          "marks": 1
        },
        {
          "text": "A necessary being must be independent and unchanging; the universe is not",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda D3 (0/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "The universe moves, changes, and is finite, so it cannot be necessary."
    },
    {
      "id": "aq-first-cause-allah",
      "subject": "aqida",
      "type": "objection",
      "title": "From a first cause to Allah",
      "prompt": "The cosmological arguments may establish a first cause or necessary being. How does this establish the Islamic conception of Allah? What remains to be demonstrated?",
      "answer": "Through the proof of prophethood you can establish that the first cause is Allah.",
      "markPoints": [
        {
          "text": "Cosmological arguments alone reach a first cause / necessary being, not yet the full Islamic conception",
          "marks": 2
        },
        {
          "text": "The proof of prophethood is what identifies that first cause as Allah",
          "marks": 3,
          "tip": "This was the entire model answer on the scored paper. Elaborate from class if you have more, but do not invent further steps."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I ʿAqīda D4 (0/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "The first cause is shown to be Allah through the proof of prophethood."
    },
    {
      "id": "aq-rum-3027",
      "subject": "aqida",
      "type": "rum",
      "title": "Rūm 30:27 — resurrection is “easier”",
      "prompt": "The teacher flagged this as an exam question (clip #011, 11/9). What is Allah’s rational argument for resurrection in Rūm 30:27 (wa huwa ahwanu ʿalayh)?",
      "answer": "Making the prototype is harder than repeating it. “Easier” is said according to our logic, since nothing is hard for Allah. The verse was flagged in class even though the handwritten notes that day did not mark it as an exam question.",
      "markPoints": [
        {
          "text": "The verse is Rūm 30:27, and the phrase is wa huwa ahwanu ʿalayh",
          "marks": 1
        },
        {
          "text": "Making the first (the prototype) is harder than repeating it (resurrection)",
          "marks": 2
        },
        {
          "text": "“Easier” is according to our logic; nothing is hard for Allah",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Clip #011 (11/9)",
        "Snippet: ʿAqīda — Allah’s attributes, names and time",
        "Notes 11/9 cover related resurrection material (bāʿith bilā mashaqqa) but did not flag this verse"
      ],
      "flags": [
        "clip-only"
      ],
      "flagNote": "Flagged as an exam question in the 11/9 recording; the handwritten notes that day did not flag the verse. Arabic of the verse is not written out in the notes — confirm the wording from the muṣḥaf; do not rely on a reconstructed full āyah here.",
      "arabic": "وَهُوَ أَهْوَنُ عَلَيْهِ",
      "arabicNote": "Only the phrase cited in the clip summary is given here. Check the full āyah in a muṣḥaf; the complete verse was not transcribed in the notes.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1IFcKpBJtWl1tY5y27WNHzpwc4dGgaUjP",
        "start": 1567,
        "end": 1664,
        "label": "Class 11/9 · 26:07–27:44",
        "clipId": "11",
        "clipDriveId": "1IFcKpBJtWl1tY5y27WNHzpwc4dGgaUjP"
      },
      "takeaway": "Making the prototype is harder than repeating it; “easier” follows our logic."
    },
    {
      "id": "aq-20-sets",
      "subject": "aqida",
      "type": "list",
      "title": "The 20 wājib attributes — four sets",
      "prompt": "Name the four sets of the 20 necessary attributes of Allah, and how many are in each set. Then list each set.",
      "answer": "1 + 5 + 7 + 7 = 20.\n1) Ṣifa nafsiyya (1): wujūd (existence). Allah is wājib al-wujūd.\n2) Ṣifāt salbiyya (5): qidam, baqāʾ, mukhālafa li-l-ḥawādith, qiyām bi-nafsihi / al-Ghaniyy al-Muṭlaq, waḥdāniyya.\n3) Ṣifāt al-maʿānī (7): ḥayāh, ʿilm, irāda, qudra, kalām, samʿ, baṣar.\n4) Ṣifāt maʿnawiyya (7): Ḥayy, ʿAlīm, Murīd, Qādir, Mutakallim, Samīʿ, Baṣīr.",
      "markPoints": [
        {
          "text": "Nafsiyya (1): wujūd",
          "marks": 1
        },
        {
          "text": "Salbiyya (5): qidam, baqāʾ, mukhālafa, qiyām bi-nafsihi (notes: al-Ghaniyy al-Muṭlaq), waḥdāniyya",
          "marks": 2
        },
        {
          "text": "Maʿānī (7): ḥayāh, ʿilm, irāda, qudra, kalām, samʿ, baṣar",
          "marks": 2
        },
        {
          "text": "Maʿnawiyya (7), including Murīd — see the discrepancy card",
          "marks": 2
        }
      ],
      "marks": 7,
      "sources": [
        "Notes 11/16",
        "Clips #036–#040"
      ],
      "flags": [
        "discrepancy"
      ],
      "flagNote": "Clip #040 lists seven maʿnawiyya (Ḥayy, ʿAlīm, Murīd, Qādir, Mutakallim, Samīʿ, Baṣīr). The handwritten list on 11/16 has six and omits the Irāda → Murīd line. Use the recording’s seven and note the omission. Notes name the fourth salbiyya “Al-Ghaniyy Al-Mutlaq”; clip #040 names the same slot qiyām bi-nafsihi.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1-grYli2gpLnkxIykybOCZcb3pzPdP655",
        "start": 102,
        "end": 195,
        "label": "Class 11/16 · 1:42–3:15",
        "clipId": "36",
        "clipDriveId": "1-grYli2gpLnkxIykybOCZcb3pzPdP655"
      },
      "takeaway": "1 + 5 + 7 + 7 = 20: nafsiyya, salbiyya, maʿānī, maʿnawiyya."
    },
    {
      "id": "aq-manawiyya-seven",
      "subject": "aqida",
      "type": "list",
      "title": "Maʿnawiyya: seven, not six",
      "prompt": "List the ṣifāt maʿnawiyya. How many are there? What is missing from the 11/16 notes?",
      "answer": "Seven applied attributes, each the “being …” of a maʿānī attribute: Kawnuhu Ḥayyan (Ḥayy), ʿAlīman (ʿAlīm), Murīdan (Murīd), Qādiran (Qādir), Mutakalliman (Mutakallim), Samīʿan (Samīʿ), Baṣīran (Baṣīr). The 11/16 notes list six and omit Murīd / Irāda.",
      "markPoints": [
        {
          "text": "Ḥayy — kawnuhu ḥayyan",
          "marks": 1
        },
        {
          "text": "ʿAlīm — kawnuhu ʿalīman",
          "marks": 1
        },
        {
          "text": "Murīd — kawnuhu murīdan (missing from the 11/16 notes)",
          "marks": 1
        },
        {
          "text": "Qādir — kawnuhu qādiran",
          "marks": 1
        },
        {
          "text": "Mutakallim — kawnuhu mutakalliman",
          "marks": 1
        },
        {
          "text": "Samīʿ — kawnuhu samīʿan",
          "marks": 1
        },
        {
          "text": "Baṣīr — kawnuhu baṣīran",
          "marks": 1
        }
      ],
      "marks": 7,
      "sources": [
        "Clip #040 (11/16)",
        "Notes 11/16 (six items; Murīd not written)"
      ],
      "flags": [
        "discrepancy"
      ],
      "flagNote": "Use the recording’s list of seven. The notes omit Murīd. Total 1+5+7+7=20 only if Murīd is included.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1J-ZCda2I68dV7qq8YQTI00MQDd5YT6AQ",
        "start": 759,
        "end": 961,
        "label": "Class 11/16 · 12:39–16:01",
        "clipId": "40",
        "clipDriveId": "1J-ZCda2I68dV7qq8YQTI00MQDd5YT6AQ"
      },
      "takeaway": "Seven maʿnawiyya — the 11/16 notes omit Murīd / Irāda."
    },
    {
      "id": "aq-jabriyya-qadariyya",
      "subject": "aqida",
      "type": "definition",
      "title": "Jabriyya, Qadariyya, Ahl al-Sunna",
      "prompt": "What do the Jabriyya, the Qadariyya (and the Muʿtazila), and Ahl al-Sunna say about will and qadar?",
      "answer": "- Jabriyya: hard determinism — no human will (“Allah made me murder”).\n- Qadariyya, and the Muʿtazila (“ahl al-ʿadl wa l-tawḥīd”): absolute free will; Allah controls natural events but not agents’ acts.\n- Ahl al-Sunna take the middle: both free will and predestiny (compatibilism).\n- Class notes also wrote “Ahlul-Sunnah wa Jama'a and Sufi are compatibilists” — the “Sufi” wording is as written, possibly uncertain.",
      "markPoints": [
        {
          "text": "Jabriyya: no human will; hard determinism",
          "marks": 2
        },
        {
          "text": "Qadariyya / Muʿtazila: absolute free will; Allah controls nature but not human acts",
          "marks": 2
        },
        {
          "text": "Ahl al-Sunna: middle path — free will and predestiny (compatibilism)",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Notes 11/23",
        "Clip #048"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1yPIzLwTvlv4UV4Z3HhFM4K5TCG6ojWB2",
        "start": 859,
        "end": 1110,
        "label": "Class 11/23 · 14:19–18:30",
        "clipId": "48",
        "clipDriveId": "1yPIzLwTvlv4UV4Z3HhFM4K5TCG6ojWB2"
      },
      "takeaway": "Jabriyya: no will · Qadariyya: absolute will · Ahl al-Sunna: the middle."
    },
    {
      "id": "aq-kasb",
      "subject": "aqida",
      "type": "definition",
      "title": "Khalq and kasb",
      "prompt": "What is the classical Ahl al-Sunna answer on human actions? What proof-texts were given?",
      "answer": "Allah does the khalq (creation) of actions; the human does kasb (acquisition), choosing one of the options Allah created. Proof-texts from the 11/23 recording (clip #064; not written in the notes that day): “wa llāhu khalaqakum wa mā taʿmalūn” (Ṣāffāt 37:96) and “bi-mā kuntum taksibūn.”",
      "markPoints": [
        {
          "text": "Allah creates the actions (khalq)",
          "marks": 2
        },
        {
          "text": "The human acquires / chooses (kasb)",
          "marks": 2
        },
        {
          "text": "Ṣāffāt 37:96 and bi-mā kuntum taksibūn were cited in class (clip #064)",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Clip #063–#064 (11/23)",
        "Notes 11/23 (the three teacher arguments; kasb proof-texts were skipped in the notes)"
      ],
      "flags": [
        "clip-only"
      ],
      "flagNote": "The kasb proof-texts are from the recording; they were not written in the 11/23 notes.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1oMpd7LXkxsknFsfADfHbOx8nSwMO9Uxg",
        "start": 3513,
        "end": 3654,
        "label": "Class 11/23 · 58:33–1:00:54",
        "clipId": "63",
        "clipDriveId": "1oMpd7LXkxsknFsfADfHbOx8nSwMO9Uxg"
      },
      "takeaway": "Allah creates the action (khalq); the human acquires it by choosing (kasb)."
    },
    {
      "id": "aq-arg-assembly",
      "subject": "aqida",
      "type": "argument",
      "title": "Argument 1 — the assembly line",
      "prompt": "State the determinism argument (P1, P2, C), then the assembly-line / conveyor-belt reply and the error in the analogy. Number the steps.",
      "answer": "- P1: The complete description (laws of nature and physics) of the universe is an untouchable fact.\n- P2: My actions result from these natural laws.\n- C: Therefore I am not responsible for my actions.\nReply 1: The assembly-line / conveyor-belt analogy (a programmer knows and controls every step, yet we blame the machine if a bag is unsealed).\n- The error: no programmer is omnipotent or omniscient.\n- The notes’ margin is uncertain whether the error is “knowledge” or “control.”\n- The teacher said these three arguments are his own (clip #063).",
      "markPoints": [
        {
          "text": "P1 — laws of nature are untouchable facts",
          "marks": 1
        },
        {
          "text": "P2 — my actions result from those laws",
          "marks": 1
        },
        {
          "text": "C — therefore I am not responsible",
          "marks": 1
        },
        {
          "text": "Assembly-line analogy stated",
          "marks": 1
        },
        {
          "text": "The flaw: no programmer is omnipotent or omniscient",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/23",
        "Clips #050–#051, #054–#056, #063"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Margin on 11/23 is faint on whether the analogy’s error is “knowledge” or “control.” The clip names both omnipotence and omniscience.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1LJFOCuXx5oZxTS71amHa8nBBh0F6WHiM",
        "start": 1204,
        "end": 1443,
        "label": "Class 11/23 · 20:04–24:03",
        "clipId": "50",
        "clipDriveId": "1LJFOCuXx5oZxTS71amHa8nBBh0F6WHiM"
      },
      "takeaway": "Conveyor-belt reply: no programmer is omnipotent or omniscient."
    },
    {
      "id": "aq-arg-ai",
      "subject": "aqida",
      "type": "argument",
      "title": "Argument 2 — artificial intelligence",
      "prompt": "What is the teacher’s second reply to the determinism argument, using artificial intelligence? Number the steps.",
      "answer": "LLMs are fully programmed, yet they form their own sentences (the same prompt can give different answers), and we attribute the output to the AI. Even full predictability would only strengthen the comparison. The notes: “Entity has free will to make decisions but all choices are programmed.”",
      "markPoints": [
        {
          "text": "The entity is fully programmed / choices are programmed",
          "marks": 2
        },
        {
          "text": "It still produces its own output (we attribute the decision to it)",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/23",
        "Clips #057–#059"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1r1HyRRR52LYw_fpYpdCTG2e97JVw7xck",
        "start": 2516,
        "end": 2743,
        "label": "Class 11/23 · 41:56–45:43",
        "clipId": "57",
        "clipDriveId": "1r1HyRRR52LYw_fpYpdCTG2e97JVw7xck"
      },
      "takeaway": "Fully programmed AI still forms its own sentences, and we credit the AI."
    },
    {
      "id": "aq-arg-objective",
      "subject": "aqida",
      "type": "argument",
      "title": "Argument 3 — objective vs subjective",
      "prompt": "What is the teacher’s third (and, in class, strongest) reply? Number the steps.",
      "answer": "Objectively, Allah predetermined everything. Subjectively, each person experiences a real choice (for example, raising your hand). Moral responsibility follows intention. Even if everything were arranged (the hunting story: a brown jacket, a borrowed rifle), a last-moment knowing choice makes one sinful. There is no sin without intent, though compensation (diya) may still be owed.",
      "markPoints": [
        {
          "text": "Objectively: Allah predetermined everything",
          "marks": 1
        },
        {
          "text": "Subjectively: the person experiences a real choice",
          "marks": 2
        },
        {
          "text": "Responsibility follows intention (no sin without intent)",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/23",
        "Clips #060–#062"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1ZtyzCT1wOoSeRyf2hcdA8xYhDOSOpNg4",
        "start": 3068,
        "end": 3168,
        "label": "Class 11/23 · 51:08–52:48",
        "clipId": "60",
        "clipDriveId": "1ZtyzCT1wOoSeRyf2hcdA8xYhDOSOpNg4"
      },
      "takeaway": "Objectively predetermined, subjectively real choice; responsibility follows intent."
    },
    {
      "id": "aq-taqdir-four",
      "subject": "aqida",
      "type": "list",
      "title": "Masʾalat al-Taqdīr — four levels",
      "prompt": "List the four levels of Masʾalat al-Taqdīr as written on 11/25.",
      "answer": "1) Eternal Knowledge (al-ʿIlm): Allah knows everything that has happened, is happening, and will happen, including every choice a person will make.\n2) Recording (al-Kitāba): Allah recorded the measure and destiny of all creation in the Preserved Tablet (al-Lawḥ al-Maḥfūẓ) long before creating the heavens and the earth.\n3) Divine Will (al-Mashīʾa): Nothing occurs in the universe unless Allah wills and permits it.\n4) Creation (al-Khalq): Allah is the creator of all things, including the physical capacity and circumstances through which human actions take place.",
      "markPoints": [
        {
          "text": "ʿIlm — eternal knowledge, including future choices",
          "marks": 1
        },
        {
          "text": "Kitāba — recorded in al-Lawḥ al-Maḥfūẓ",
          "marks": 1
        },
        {
          "text": "Mashīʾa — nothing occurs unless He wills it",
          "marks": 1
        },
        {
          "text": "Khalq — He creates all things, including the capacity for human acts",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/25"
      ],
      "flags": [
        "notes-only"
      ],
      "flagNote": "No clip enumerates these four levels. Related 11/25 clips (#070–#075, #077) discuss irāda, kasb, and knowledge ≠ compulsion, but the four-level list is notes-only.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1cisPzKF0JeYfTP5P22T8WBAQPlqh-5ga",
        "start": 0,
        "end": 194,
        "label": "Class 11/25 · 0:00–3:14",
        "clipId": "70",
        "clipDriveId": "1cisPzKF0JeYfTP5P22T8WBAQPlqh-5ga"
      },
      "takeaway": "Four levels: Knowledge (ʿIlm), Recording (Kitāba), Will (Mashīʾa), Creation (Khalq)."
    },
    {
      "id": "aq-tahawiyya-p36",
      "subject": "aqida",
      "type": "definition",
      "title": "Ṭaḥāwiyya p.36 — decree and will",
      "prompt": "Give the meaning of the Ṭaḥāwiyya line on p.36: everything runs by His decree and will.",
      "answer": "Book translation from the notes: Everything occurs by Allah’s decree and will. Allah’s will is accomplished. The slaves have no will except what Allah has willed for them. What Allah has willed for them occurs and what Allah has not willed does not occur.",
      "markPoints": [
        {
          "text": "Everything occurs / runs by His decree and will",
          "marks": 1
        },
        {
          "text": "His will is accomplished",
          "marks": 1
        },
        {
          "text": "Servants have no will except what He has willed for them",
          "marks": 1
        },
        {
          "text": "What He willed occurs; what He did not will does not occur",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/23 and 11/25",
        "Clip #047"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "وكل شيء يجري بتقديره ومشيئته ومشيئته تنفذ لا مشيئة للعباد إلا ما شاء لهم فما شاء لهم كان وما لم يشأ لم يكن",
      "arabicNote": "Arabic as transcribed from the 11/23 and 11/25 notes (diacritics not written). 11/25 wrote “بتقدير ه” with a space; 11/23 has “بتقديره.” Use the 11/23 line.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1M_rUlT6xWVMq7HgaAo0ztAF8yRJ9Dvt5",
        "start": 616,
        "end": 860,
        "label": "Class 11/23 · 10:16–14:20",
        "clipId": "47",
        "clipDriveId": "1M_rUlT6xWVMq7HgaAo0ztAF8yRJ9Dvt5"
      },
      "takeaway": "Everything runs by His decree and will; slaves will only what Allah willed."
    },
    {
      "id": "zad-h1-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 1 — recite",
      "prompt": "Recite ḥadīth 1 of Zād al-Ṭālibīn aloud. Tap to reveal fading word hints if you stall. Then translate, watching the hijrah trap.",
      "answer": "Actions are only by intentions, and a person has only what he intended. Whoever’s hijrah (emigration) was to Allah and His Messenger, his hijrah is to Allah and His Messenger. Whoever’s hijrah was to a worldly gain he would obtain, or a woman he would marry, his hijrah is to that which he migrated to.\n- Trap: hijrah is emigration / migration, not “pilgrimage.” That wording cost marks on Assessment I (15/20).",
      "markPoints": [
        {
          "text": "Innama al-aʿmālu bi-l-niyyāt — actions are only by intentions",
          "marks": 4
        },
        {
          "text": "A person has only what he intended",
          "marks": 3
        },
        {
          "text": "Hijrah to Allah and His Messenger is hijrah to Allah and His Messenger",
          "marks": 4
        },
        {
          "text": "Hijrah to a dunyā he would obtain, or a woman he would marry, is to that which he migrated to",
          "marks": 4
        },
        {
          "text": "Hijrah translated as emigration / migration — not pilgrimage",
          "marks": 5,
          "tip": "You wrote “pilgrimage” throughout. The instructor wrote “Please review.”"
        }
      ],
      "marks": 20,
      "sources": [
        "Assessment I Zād A1 (15/20)",
        "Instructor feedback"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "",
      "arabic": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ وَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَتَزَوَّجُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
      "arabicNote": "Vocalized wording of the ḥadīth clearly identified on Assessment I A1. The PDF extract had jumbled diacritics; confirm against Zād al-Ṭālibīn before relying on every vowel.",
      "words": [
        "إِنَّمَا",
        "الْأَعْمَالُ",
        "بِالنِّيَّاتِ",
        "وَإِنَّمَا",
        "لِكُلِّ",
        "امْرِئٍ",
        "مَا",
        "نَوَى",
        "فَمَنْ",
        "كَانَتْ",
        "هِجْرَتُهُ",
        "إِلَى",
        "اللَّهِ",
        "وَرَسُولِهِ",
        "فَهِجْرَتُهُ",
        "إِلَى",
        "اللَّهِ",
        "وَرَسُولِهِ",
        "وَمَنْ",
        "كَانَتْ",
        "هِجْرَتُهُ",
        "إِلَى",
        "دُنْيَا",
        "يُصِيبُهَا",
        "أَوِ",
        "امْرَأَةٍ",
        "يَتَزَوَّجُهَا",
        "فَهِجْرَتُهُ",
        "إِلَى",
        "مَا",
        "هَاجَرَ",
        "إِلَيْهِ"
      ],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Actions are by intentions; hijrah = emigration, not pilgrimage."
    },
    {
      "id": "zad-h1-words",
      "subject": "zad",
      "type": "word-by-word",
      "title": "Ḥadīth 1 — word by word",
      "prompt": "Go word by word through ḥadīth 1. Say each meaning before revealing the next.",
      "answer": "- innamā = only / indeed\n- al-aʿmāl = the actions\n- bi-l-niyyāt = by the intentions\n- wa innamā li-kulli mriʾin mā nawā = a person has only what he intended\n- hijratihi = his hijrah (emigration, not pilgrimage)\n- ilā Allāh wa rasūlihi = to Allah and His Messenger\n- dunyā yuṣībuhā = a worldly thing he would obtain\n- imraʾatin yatazawwajuhā = a woman he would marry\n- ilā mā hājara ilayhi = to that which he migrated to",
      "markPoints": [
        {
          "text": "innamā al-aʿmālu bi-l-niyyāt",
          "marks": 1
        },
        {
          "text": "li-kulli mriʾin mā nawā",
          "marks": 1
        },
        {
          "text": "hijrah = emigration, not pilgrimage",
          "marks": 2
        },
        {
          "text": "dunyā yuṣībuhā / imraʾa yatazawwajuhā / ilā mā hājara ilayhi",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād A1"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ وَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَتَزَوَّجُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
      "arabicNote": "Same caveat as the recitation card: confirm vowels against the book.",
      "words": [
        "إِنَّمَا",
        "الْأَعْمَالُ",
        "بِالنِّيَّاتِ",
        "وَإِنَّمَا",
        "لِكُلِّ",
        "امْرِئٍ",
        "مَا",
        "نَوَى",
        "فَمَنْ",
        "كَانَتْ",
        "هِجْرَتُهُ",
        "إِلَى",
        "اللَّهِ",
        "وَرَسُولِهِ",
        "فَهِجْرَتُهُ",
        "إِلَى",
        "اللَّهِ",
        "وَرَسُولِهِ",
        "وَمَنْ",
        "كَانَتْ",
        "هِجْرَتُهُ",
        "إِلَى",
        "دُنْيَا",
        "يُصِيبُهَا",
        "أَوِ",
        "امْرَأَةٍ",
        "يَتَزَوَّجُهَا",
        "فَهِجْرَتُهُ",
        "إِلَى",
        "مَا",
        "هَاجَرَ",
        "إِلَيْهِ"
      ],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "innamā = only · aʿmāl = actions · niyyāt = intentions · hijrah = emigration."
    },
    {
      "id": "zad-h1-niyyah",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 1 — meaning of niyyah",
      "prompt": "What is the meaning of niyyah? Explain its significance in the acceptance and valuation of actions. (Commentary is 70% of the Zād marks.)",
      "answer": "Your exam answer (“deeds are weighed based on the intentions”) was marked insufficient, and the paper says only “Please review.” A full class definition is not in the Nov 9–25 notes (those classes had moved on to aḥādīth 5–9). Do not invent a longer model answer.",
      "markPoints": [
        {
          "text": "A sourced definition of niyyah (review pre-November notes / the book; not reconstructed here)",
          "marks": 2
        },
        {
          "text": "Significance for acceptance of actions — sourced, not guessed",
          "marks": 2
        },
        {
          "text": "Significance for how actions are valued — sourced, not guessed",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād B1 (1/5)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "Instructor wrote only “Please review.” The Nov notes do not restate this commentary.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Your niyyah answer was marked “Please review”; a full class definition is a gap."
    },
    {
      "id": "zad-h1-ikhlas",
      "subject": "zad",
      "type": "commentary",
      "title": "Niyyah and ikhlāṣ",
      "prompt": "What is the relationship between niyyah and ikhlāṣ? Are they identical concepts?",
      "answer": "From your paper (2/4): niyyah should be with ikhlāṣ (sincerity for the pleasure of Allah). They are not identical. A fuller class distinction is not written in the Nov notes.",
      "markPoints": [
        {
          "text": "They are related but not identical",
          "marks": 2
        },
        {
          "text": "Ikhlāṣ is sincerity for the pleasure of Allah (your paper)",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Zād B2 (2/4)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "The scored paper has no further model. Do not invent a longer distinction.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Niyyah should come with ikhlāṣ (sincerity), but the two are not identical."
    },
    {
      "id": "zad-h1-two-meanings",
      "subject": "zad",
      "type": "commentary",
      "title": "“Actions are by intentions” — two meanings",
      "prompt": "What are the two possible meanings of “Actions are by intentions”? What did the jurists differ on?",
      "answer": "From your paper (4/6): Ḥanafī — the action is rewarded (with intention). Shāfiʿī — no action is accepted without intention. The instructor did not print a correction, but asked (B3) for the two meanings and the jurists’ difference; B4 (why both sentences of the ḥadīth are mentioned) was marked “Please review” and is a separate gap.",
      "markPoints": [
        {
          "text": "One meaning, associated with the Ḥanafī discussion on your paper: reward / valuation",
          "marks": 3
        },
        {
          "text": "One meaning, associated with the Shāfiʿī discussion on your paper: acceptance depends on intention",
          "marks": 3
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Zād B3 (4/6)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Your wording is kept. A fuller statement of the two meanings is not in the Nov notes.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Ḥanafī: rewarded with intention · Shāfiʿī: not accepted without intention."
    },
    {
      "id": "zad-h1-begin-books",
      "subject": "zad",
      "type": "commentary",
      "title": "Why books begin with this ḥadīth",
      "prompt": "Why did classical Muslim authors frequently begin their books with ḥadīth 1?",
      "answer": "It is the foundation of all actions. It is required for the validity of some actions. Some scholars may begin with it to purify the author’s and the reader’s intention.",
      "markPoints": [
        {
          "text": "It is the foundation of all actions",
          "marks": 1
        },
        {
          "text": "Required for the validity of some actions",
          "marks": 2
        },
        {
          "text": "To purify the author’s and the reader’s intention",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Zād B5 (2/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Foundation of all actions; needed for validity of some; purifies intention."
    },
    {
      "id": "zad-h1-umm-qays",
      "subject": "zad",
      "type": "commentary",
      "title": "Muhājir Umm Qays",
      "prompt": "What is the relationship between the incident of Muhājir Umm Qays and this ḥadīth? Was the ḥadīth specifically narrated on account of that incident?",
      "answer": "From your paper: it was known that he travelled to Madinah for a woman; the ḥadīth was not specifically narrated on account of that incident — it is an example. The instructor said you did not explain the relationship. A fuller class explanation of that relationship is not in the Nov notes.",
      "markPoints": [
        {
          "text": "The incident is an example of hijrah for a woman, not the sabab of the ḥadīth",
          "marks": 2
        },
        {
          "text": "The relationship to “whoever’s hijrah was to a woman he would marry” — only if sourced from class",
          "marks": 3,
          "tip": "Feedback: you did not explain the relationship. Gap in the Nov notes."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād B6 (3/5)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "The relationship the instructor wanted is not spelled out in the feedback or the Nov notes.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Muhājir Umm Qays is an example — the ḥadīth was not narrated for that incident."
    },
    {
      "id": "zad-h1-three-stages",
      "subject": "zad",
      "type": "commentary",
      "title": "Examine intention at three stages",
      "prompt": "At what stages should a person examine and verify their intentions? How does this protect sincerity?",
      "answer": "Before, during, and after. Before: it sets the intention correctly. During: you can renew it if riyāʾ enters. After: to check that no showing off or change of intention occurred; you can make istighfār.",
      "markPoints": [
        {
          "text": "Before, during, and after",
          "marks": 2
        },
        {
          "text": "Before sets the intention; during renews if riyāʾ enters; after checks and allows istighfār",
          "marks": 3
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād B7 (4.5/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Check intention before (set it), during (renew it), after (review, istighfār)."
    },
    {
      "id": "zad-h1-mixed",
      "subject": "zad",
      "type": "commentary",
      "title": "Mixed intentions",
      "prompt": "What is the ruling or spiritual consequence when a person performs an action with mixed intentions, partly for Allah and partly for worldly motives?",
      "answer": "The action is accepted but the reward is reduced if intentions are mixed. If it is to show off, it is not accepted and can be sinful.",
      "markPoints": [
        {
          "text": "If mixed (partly for Allah, partly worldly): accepted, but the reward is reduced",
          "marks": 3
        },
        {
          "text": "If it is to show off: not accepted, and it can be sinful",
          "marks": 2,
          "tip": "Your paper said only “they will get the reward/sin of whatever they intended” (1/5)."
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād B8 (1/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Mixed intentions: accepted but less reward; showing off: not accepted."
    },
    {
      "id": "zad-h2-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 2 — recite",
      "prompt": "Recite ḥadīth 2 aloud, then translate.",
      "answer": "The religion is well-wishing (naṣīḥah). Not merely “the religion is sincere.”",
      "markPoints": [
        {
          "text": "Recite: al-dīnu al-naṣīḥah",
          "marks": 2
        },
        {
          "text": "Translate as “the religion is well-wishing,” not only “sincere”",
          "marks": 3
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād A2 (4/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الدِّينُ النَّصِيحَةُ",
      "arabicNote": "Standard vocalization of the ḥadīth identified on Assessment I A2. Confirm against the book.",
      "words": [
        "الدِّينُ",
        "النَّصِيحَةُ"
      ],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "The religion is well-wishing (naṣīḥah) — not merely “sincere.”"
    },
    {
      "id": "zad-h2-nasiha",
      "subject": "zad",
      "type": "commentary",
      "title": "Meaning of naṣīḥah",
      "prompt": "What is the meaning of naṣīḥah? Why is “advice” an insufficient translation?",
      "answer": "Well-wishing. It is loving people for Allah’s sake and wishing well for them regardless of how they are with you. It is not simply giving advice — it is wanting good for them sincerely.",
      "markPoints": [
        {
          "text": "Naṣīḥah = well-wishing (not only “advice” or only “sincerity”)",
          "marks": 2
        },
        {
          "text": "Loving people for Allah’s sake / wanting good for them, regardless of how they are with you",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Zād C2 (3/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Naṣīḥah = well-wishing for Allah’s sake, not simply giving advice."
    },
    {
      "id": "zad-h2-types",
      "subject": "zad",
      "type": "commentary",
      "title": "Types of naṣīḥah",
      "prompt": "Explain the different types of well-wishing (naṣīḥah) toward: Allah, His Messenger ﷺ, His Book, fellow Muslims, and leaders. The two categories of leaders in the commentary are political leaders and scholars.",
      "answer": "Your paper listed short verbs (follow commands; learn and follow; read, learn, follow; follow and good advisement) and was marked insufficient — it needed elaboration. The two categories of leaders (C4) are political leaders and scholars, not “anyone above you.” Fuller wording of each type is not in the Nov notes.",
      "markPoints": [
        {
          "text": "Naṣīḥah to Allah — sourced and elaborated, not a one-word “follow”",
          "marks": 1
        },
        {
          "text": "To the Messenger ﷺ — sourced and elaborated",
          "marks": 1
        },
        {
          "text": "To His Book — sourced and elaborated",
          "marks": 1
        },
        {
          "text": "To fellow Muslims — sourced and elaborated",
          "marks": 1
        },
        {
          "text": "Leaders = political leaders and scholars, with the naṣīḥah due to each",
          "marks": 1,
          "tip": "C4 feedback: “Political leaders and Scholars. Please review your notes.”"
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād C3 (3/4), C4 (2/4)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "The instructor asked for elaboration and named the two leader categories. The detailed commentary is not in the Nov notes. C1 (grammatical emphasis of al-dīnu al-naṣīḥah) and C5 (why the whole religion is called naṣīḥah) were 0 and “Please review” — also gaps.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Elaborate each type; leaders = political leaders and scholars."
    },
    {
      "id": "zad-h3-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 3 — recite",
      "prompt": "Recite ḥadīth 3 aloud, then translate carefully.",
      "answer": "A person is with whom he loves. The instructor corrected “they” to “he.”",
      "markPoints": [
        {
          "text": "Recite: al-marʾu maʿa man aḥabb",
          "marks": 2
        },
        {
          "text": "“A person / the man is with whom he loves” (not “they”)",
          "marks": 3
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Zād A3 (4/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْمَرْءُ مَعَ مَنْ أَحَبَّ",
      "arabicNote": "Standard vocalization of the ḥadīth identified on Assessment I A3. Confirm against the book.",
      "words": [
        "الْمَرْءُ",
        "مَعَ",
        "مَنْ",
        "أَحَبَّ"
      ],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "A person is with whom he loves — “he,” not “they.”"
    },
    {
      "id": "zad-h3-meanings",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 3 — three interpretations",
      "prompt": "What are the implications of “a person is with whom he loves”? Explain the three meanings or interpretations discussed in the commentary. Then, if you can source it, the context in which the Prophet ﷺ said this (D2 was left blank).",
      "answer": "Your paper (2/6) mentioned:\n- even if you are not as good, you can attain a higher status because of whom you are with\n- if you love a kāfir you will go to hell\n- choose your friends wisely\n- The instructor did not print the official three interpretations.\n- D2 (the incident / circumstances) was blank (0/4). Do not invent the three official interpretations or the sabab.",
      "markPoints": [
        {
          "text": "Three commentary interpretations — only if sourced from class / the book",
          "marks": 6,
          "tip": "Your three lines were marked 2/6. The official three are a gap in the Nov notes."
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Zād D1 (2/6), D2 (0/4)"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "The official three interpretations and the sabab are not in the Nov notes or the printed feedback.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Love raises status, so choose friends wisely; official three meanings are unsourced."
    },
    {
      "id": "zad-h5-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 5 — recite",
      "prompt": "Recite ḥadīth 5 aloud, then give the book and class translations.",
      "answer": "Book: “Gatherings are kept in confidence.” Class: “Gatherings are in trust.”",
      "markPoints": [
        {
          "text": "Recite the Arabic",
          "marks": 2
        },
        {
          "text": "Book translation: gatherings are kept in confidence",
          "marks": 1
        },
        {
          "text": "Class translation: gatherings are in trust",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/12",
        "Clip #113"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْمَجَالِسُ بِالْأَمَانَةِ",
      "arabicNote": "Arabic as identified in the 11/12 notes (al-majālis bi-l-amāna). Vowels supplied in a standard way; the notes did not write diacritics. A faint margin mark on that line is marked [?] in the transcription.",
      "words": [
        "الْمَجَالِسُ",
        "بِالْأَمَانَةِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1tkvVTVxsUPQCnQlpzsTAHNG33k3Qj9Wm",
        "start": 2305,
        "end": 2437,
        "label": "Class 11/12 · 38:25–40:37",
        "clipId": "113",
        "clipDriveId": "1tkvVTVxsUPQCnQlpzsTAHNG33k3Qj9Wm"
      },
      "takeaway": "Book: “Gatherings are kept in confidence.” Class: “Gatherings are in trust.”"
    },
    {
      "id": "zad-h5-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 5 — two types of trust",
      "prompt": "Commentary (this is where most of the marks are): what are the two types of trust in gatherings? What happens if someone speaks their own secret in public?",
      "answer": "Trust is of two types:\n1) Sensitive information in a gathering is not disclosed unless it is said that it may be.\n2) Whatever is being sought in the gathering (advice, consolation, and more) must be given the best of what is sought.\n- If a person speaks their own secret in public it is no longer a secret; if spoken in private it is a trust.\n- Everyone has a trust / amāna.",
      "markPoints": [
        {
          "text": "Do not disclose sensitive information unless permission is given",
          "marks": 2
        },
        {
          "text": "Give the best of what the gathering is seeking (advice, consolation, …)",
          "marks": 2
        },
        {
          "text": "A secret spoken in public is no longer a secret; in private it is a trust",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/12",
        "Clip #114"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1TC23ipRCfKZuSFj_KQ9B-Sv-ebjmrwh7",
        "start": 2434,
        "end": 2543,
        "label": "Class 11/12 · 40:34–42:23",
        "clipId": "114",
        "clipDriveId": "1TC23ipRCfKZuSFj_KQ9B-Sv-ebjmrwh7"
      },
      "takeaway": "Two trusts: keep sensitive talk private, and give the best of what is sought."
    },
    {
      "id": "zad-h6-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 6 — recite",
      "prompt": "Recite ḥadīth 6 aloud, then give the book and class translations.",
      "answer": "Book: “Modesty is a branch of faith.” Class: “Shyness (bashfulness) is a branch of belief.”",
      "markPoints": [
        {
          "text": "Recite the Arabic",
          "marks": 2
        },
        {
          "text": "Book: modesty is a branch of faith",
          "marks": 1
        },
        {
          "text": "Class: shyness / bashfulness is a branch of belief",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/12",
        "Clip #117"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ",
      "arabicNote": "Arabic as identified in the 11/12 notes. Vowels supplied in a standard way; the notes did not write diacritics.",
      "words": [
        "الْحَيَاءُ",
        "شُعْبَةٌ",
        "مِنَ",
        "الْإِيمَانِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1fprbnNcbFdKhnx63qmmuDNsy261ZQGpo",
        "start": 2928,
        "end": 3084,
        "label": "Class 11/12 · 48:48–51:24",
        "clipId": "117",
        "clipDriveId": "1fprbnNcbFdKhnx63qmmuDNsy261ZQGpo"
      },
      "takeaway": "Book: “Modesty is a branch of faith.” Class: “Shyness is a branch of belief.”"
    },
    {
      "id": "zad-h6-haya-types",
      "subject": "zad",
      "type": "commentary",
      "title": "Three kinds of ḥayāʾ, and which this ḥadīth means",
      "prompt": "Name al-ḥayāʾ al-ṭabīʿī / al-fiṭrī, al-ḥayāʾ al-sharʿī, and al-ḥayāʾ min Allāh. Which kind does this ḥadīth refer to?",
      "answer": "- Al-ḥayāʾ al-ṭabīʿī (or al-fiṭrī): natural modesty placed in every human at birth as part of fiṭra.\n- Al-ḥayāʾ al-sharʿī: modesty based on the Sharīʿa — glad at obedience, saddened by disobedience.\n- Al-ḥayāʾ min Allāh: the highest, from a deep sense of love and mindfulness of Allah.\n- The type in this ḥadīth is the shyness/modesty that comes from faith, not mere natural shyness.",
      "markPoints": [
        {
          "text": "Ṭabīʿī / fiṭrī: natural disposition",
          "marks": 1
        },
        {
          "text": "Sharʿī: based on Qurʾān and Sunna",
          "marks": 1
        },
        {
          "text": "Min Allāh: the highest, from love and mindfulness of Allah",
          "marks": 1
        },
        {
          "text": "This ḥadīth means the ḥayāʾ that comes from faith, not only natural shyness",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/12",
        "Clip #118"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1EjFQPOcnsenOM_xDimwNtSfUClYAg2Bx",
        "start": 3081,
        "end": 3329,
        "label": "Class 11/12 · 51:21–55:29",
        "clipId": "118",
        "clipDriveId": "1EjFQPOcnsenOM_xDimwNtSfUClYAg2Bx"
      },
      "takeaway": "Three ḥayāʾ: natural, Sharīʿa-based, and from Allah; the ḥadīth means faith-based."
    },
    {
      "id": "zad-77-branches",
      "subject": "zad",
      "type": "commentary",
      "title": "Branches of īmān — 77, not 70",
      "prompt": "How many branches of īmān did the Prophet ﷺ mention, according to class? What is the lowest branch? Why is ḥayāʾ a branch?",
      "answer": "- Use the recording: 77 branches (clip #120), in Imam al-Bayhaqī’s Shuʿab al-Īmān. The 11/12 notes write 70.\n- The lowest branch is removing something from the path — even that is for the sake of Allah.\n- Ḥayāʾ is a branch because it is how one controls desires and abstains from sin.\n- Īmān can be high or low (except when discussed in ʿAqīda as a binary).\n- Branches of nifāq and kufr also exist.",
      "markPoints": [
        {
          "text": "77 branches — from clip #120, not the notes’ 70",
          "marks": 2
        },
        {
          "text": "The collection named is Shuʿab al-Īmān (Imam al-Bayhaqī)",
          "marks": 1
        },
        {
          "text": "Lowest branch: removing something from the path",
          "marks": 1
        },
        {
          "text": "Ḥayāʾ is a branch because it restrains from sin",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/12",
        "Clip #120"
      ],
      "flags": [
        "discrepancy"
      ],
      "flagNote": "The handwritten notes say 70; the recording (clip #120) says 77. Use 77 and note the discrepancy.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1xO1HEGFbUE29e9EzDnIGEGiqOaX9tPzA",
        "start": 3474,
        "end": 3679,
        "label": "Class 11/12 · 57:54–1:01:19",
        "clipId": "120",
        "clipDriveId": "1xO1HEGFbUE29e9EzDnIGEGiqOaX9tPzA"
      },
      "takeaway": "77 branches (clip); lowest = removing harm from the path; ḥayāʾ controls desires."
    },
    {
      "id": "zad-h7-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 7 — recite",
      "prompt": "Recite ḥadīth 7 aloud, then give the book and class translations.",
      "answer": "Book: “Alcohol constitutes many sins.” Class: “The wine is the amalgamation of sin,” or “Wine is the gathering of many sins.”",
      "markPoints": [
        {
          "text": "Recite the Arabic",
          "marks": 2
        },
        {
          "text": "Book translation",
          "marks": 1
        },
        {
          "text": "Class translation (amalgamation / gathering of many sins)",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/17",
        "Clip #129"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْخَمْرُ جِمَاعُ الْإِثْمِ",
      "arabicNote": "Arabic as identified in the 11/17 notes (al-khamr jimāʿ al-ithm). Vowels supplied in a standard way.",
      "words": [
        "الْخَمْرُ",
        "جِمَاعُ",
        "الْإِثْمِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1ip2wJEaA5Xm2JBEiKOQCliRArSz8nmgw",
        "start": 4354,
        "end": 4416,
        "label": "Class 11/17 · 1:12:34–1:13:36",
        "clipId": "129",
        "clipDriveId": "1ip2wJEaA5Xm2JBEiKOQCliRArSz8nmgw"
      },
      "takeaway": "Book: “Alcohol constitutes many sins.” Class: “Wine is the gathering of many sins.”"
    },
    {
      "id": "zad-h7-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 7 — commentary",
      "prompt": "Give the book commentary (Ibn ʿUmar narration) and the class story about the person offered wine after refusing other sins.",
      "answer": "A narration from ʿAbd Allāh ibn ʿUmar:\n- “Alcohol is the mother of all obscenities and the gravest of sins. Whoever consumes alcohol abandons prayer and commits adultery with his mother and with his paternal and maternal aunts” (Sunan al-Bayhaqī, as written in the notes).\nClass story:\n- A person was called to prostrate to an idol, commit murder, and commit adultery, and refused all three.\n- Then he was offered wine, accepted, and committed the things he had refused.\n- A bracketed note on that story is partly illegible [?] in the scan.",
      "markPoints": [
        {
          "text": "Ibn ʿUmar: alcohol is the mother of obscenities; it leads to abandoning prayer and further sins",
          "marks": 2
        },
        {
          "text": "Class story: refused idolatry, murder, and zinā, then accepted wine and fell into the rest",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/17",
        "Clip #130"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The notes mark part of the class-story line as partly illegible [?].",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1dVFDe6gYY3HX59c6F-SQA-pKUTPtgi2g",
        "start": 4503,
        "end": 4598,
        "label": "Class 11/17 · 1:15:03–1:16:38",
        "clipId": "130",
        "clipDriveId": "1dVFDe6gYY3HX59c6F-SQA-pKUTPtgi2g"
      },
      "takeaway": "Alcohol is the mother of obscenities; the wine story shows it leads to other sins."
    },
    {
      "id": "zad-h8-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 8 — recite",
      "prompt": "Recite ḥadīth 8 aloud, then give the book and class translations.",
      "answer": "Book: “A believer is simple and noble and a transgressor is deceitful and ignoble.” Class: “The believer is simple and noble and the criminal is deceitful and ignoble” (handwritten margin also has “inhospitable” / “ignorant,” marked uncertain). Class gloss: the believer is simple (bholā-bhālā) and noble or generous; the sinner is deceitful and ignoble.",
      "markPoints": [
        {
          "text": "Recite the Arabic",
          "marks": 2
        },
        {
          "text": "Book: simple and noble / deceitful and ignoble",
          "marks": 1
        },
        {
          "text": "Class: simple (bholā-bhālā) and noble or generous; the criminal/sinner is deceitful and ignoble",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/19 · 25:57",
        "Handwritten notes, ḥadīth 8",
        "Clip #134"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Handwritten Arabic letters were faint in places; the class wording “inhospitable/ignorant” in the margin is marked [?]. Vocalization is supplied in a standard way — confirm against the book.",
      "arabic": "الْمُؤْمِنُ غَرٌّ كَرِيمٌ وَالْفَاجِرُ خِبٌّ لَئِيمٌ",
      "arabicNote": "Arabic as identified in the 11/19 notes (al-muʾminu gharrun karīm wa l-fājiru khibbun laʾīm). Vowels supplied in a standard way.",
      "words": [
        "الْمُؤْمِنُ",
        "غَرٌّ",
        "كَرِيمٌ",
        "وَالْفَاجِرُ",
        "خِبٌّ",
        "لَئِيمٌ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1K81FvZp4_Bj1wfsuZ5EMA9LBKxeOTupT",
        "start": 1554,
        "end": 1756,
        "label": "Class 11/19 · 25:54–29:16",
        "clipId": "134",
        "clipDriveId": "1K81FvZp4_Bj1wfsuZ5EMA9LBKxeOTupT"
      },
      "takeaway": "The believer is simple and noble; the transgressor is deceitful and ignoble."
    },
    {
      "id": "zad-h8-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 8 — simplicity, karīm, and the fājir",
      "prompt": "Give the class commentary on ḥadīth 8: why the believer may appear naive, how that is reconciled with “a believer is not stung from the same hole twice,” and what is said about the fājir. Mention the principle that aḥādīth explain one another.",
      "answer": "Translator’s note (11/19, 29:16–34:38, clips #135–#136):\n- A believer may be deceived in worldly matters not from ignorance but from noble character and detachment.\n- This is reconciled with “a believer is not stung from the same hole twice”: the believer is strategic but not attached enough to the dunyā to care — naivety by choice (he sees through it and chooses not to act).\nThe fājir (35:30–37:12, clip #137):\n- is acquainted with deception, is never deceived, and is ungenerous; always tallying and complaining, never content.\n- Class line: “the hole is not in the pocket or the bank, it is in the heart.”\n- Generous people feel rich with little (“Allah gives me so much”).\nPrinciple (38:06, clip #138):\n- al-ḥadīthu yufassiru baʿḍuhū baʿḍan — aḥādīth explain one another — because the Prophet’s ﷺ speech is revelation (wa mā yanṭiqu ʿani l-hawā, in huwa illā waḥyun yūḥā).\n- Karīm also means generous.",
      "markPoints": [
        {
          "text": "The believer’s apparent naivety is from noble character and detachment, not ignorance",
          "marks": 2
        },
        {
          "text": "Reconciled with “not stung from the same hole twice”: strategic, but naivety by choice",
          "marks": 2
        },
        {
          "text": "The fājir is never deceived, ungenerous, always tallying; the hole is in the heart",
          "marks": 2
        },
        {
          "text": "Principle: al-ḥadīthu yufassiru baʿḍuhū baʿḍan, because his ﷺ speech is revelation; karīm also = generous",
          "marks": 1
        }
      ],
      "marks": 7,
      "sources": [
        "Notes 11/19 · 29:16–38:06",
        "Clips #135–#138"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1oDRMikxIAMLxn27-wp1a3UwuuKUxstnX",
        "start": 1753,
        "end": 1989,
        "label": "Class 11/19 · 29:13–33:09",
        "clipId": "135",
        "clipDriveId": "1oDRMikxIAMLxn27-wp1a3UwuuKUxstnX"
      },
      "takeaway": "Naive by choice, not attached to dunyā; “the hole is in the heart.”"
    },
    {
      "id": "zad-h9-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 9 — recite",
      "prompt": "Recite ḥadīth 9 aloud, then give the book and class translations.",
      "answer": "Book: “Oppression will be darknesses on the Day of Judgement.” Class: “The oppression will be darkness on the day of standing,” or “The oppression is darkness on the day of standing.”",
      "markPoints": [
        {
          "text": "Recite the Arabic",
          "marks": 2
        },
        {
          "text": "Book: darknesses (plural) on the Day of Judgement",
          "marks": 1
        },
        {
          "text": "Class: darkness on the day of standing",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/24",
        "Clip #144"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الظُّلْمُ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ",
      "arabicNote": "Arabic as identified in the 11/24 notes. Vowels supplied in a standard way.",
      "words": [
        "الظُّلْمُ",
        "ظُلُمَاتٌ",
        "يَوْمَ",
        "الْقِيَامَةِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1T0GbWDJkbyTAuwFTmi3JS62WjoO54h5c",
        "start": 4985,
        "end": 5173,
        "label": "Class 11/24 · 1:23:05–1:26:13",
        "clipId": "144",
        "clipDriveId": "1T0GbWDJkbyTAuwFTmi3JS62WjoO54h5c"
      },
      "takeaway": "Book: “Oppression will be darknesses on the Day of Judgement.”"
    },
    {
      "id": "zad-h9-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 9 — ẓulm and darknesses",
      "prompt": "Give the book commentary and the class commentary on ḥadīth 9.",
      "answer": "Book:\n- Righteous deeds will be a source of light on that Day.\n- “Darknesses” may symbolically refer to the hardships and torments of the Day (Mirqāt al-Mafātīḥ 8:816 — the volume/page has a [?] in the notes).\n- Ẓulm (lit. putting a thing out of its place; oppression or wrongdoing) can be upon oneself — the worst of which is shirk, then major and minor sins — or related to others (wrongfully taking another’s honor, life, or property) (Jāmiʿ al-ʿUlūm wa-l-Ḥikam 334).\nClass:\n- The Prophet ﷺ uses the same root to convey that the darknesses will be multiple.\n- Islam is antithetical to oppression: it is to submit to Allah, admitting we have no power.\n- The fasting in Muḥarram is to commemorate the drowning of Firʿawn, a victory of the oppressed over the oppressor.",
      "markPoints": [
        {
          "text": "Righteous deeds are light; darknesses may mean hardships of that Day",
          "marks": 1
        },
        {
          "text": "Ẓulm on oneself (worst is shirk) or on others (honor, life, property)",
          "marks": 2
        },
        {
          "text": "Same root letters; darknesses are multiple; Islam is opposed to oppression",
          "marks": 1
        },
        {
          "text": "Muḥarram fasting and the victory over Firʿawn (class commentary)",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/24",
        "Clip #145"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The Mirqāt volume/page is marked [?] in the transcription.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "13Y1kX3zn7qcl44wnlvfKRxwcsBCYdn-x",
        "start": 5170,
        "end": 5398,
        "label": "Class 11/24 · 1:26:10–1:29:58",
        "clipId": "145",
        "clipDriveId": "13Y1kX3zn7qcl44wnlvfKRxwcsBCYdn-x"
      },
      "takeaway": "Ẓulm = putting a thing out of place; against self (worst: shirk) or against others."
    },
    {
      "id": "lg-trap-a2",
      "subject": "lughah",
      "type": "trap",
      "title": "Translation trap — that door is open",
      "prompt": "Translate: ذَٰلِكَ الْبَابُ مَفْتُوحٌ. Watch the iḍāfa trap.",
      "answer": "That door is open. Not “the door of that house is open.” It is not muḍāf / muḍāf ilayh. A muḍāf ilayh must be majrūr.",
      "markPoints": [
        {
          "text": "That door is open",
          "marks": 3
        },
        {
          "text": "Not an iḍāfa (“the door of that house”)",
          "marks": 1,
          "tip": "You scored 2/4 by reading it as iḍāfa."
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A2 (2/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "ذَٰلِكَ الْبَابُ مَفْتُوحٌ",
      "arabicNote": "Standard vocalization of the Assessment I A2 sentence. Confirm against the exam paper / book.",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "“That door is open” — no iḍāfa here."
    },
    {
      "id": "lg-trap-a5",
      "subject": "lughah",
      "type": "trap",
      "title": "Translation trap — this is a new car",
      "prompt": "Translate: هَٰذِهِ سَيَّارَةٌ جَدِيدَةٌ. Watch the alif-lām trap.",
      "answer": "This is a new car. Not “this car is new.” Sayyāra does not have alif-lām, so “this car” is incorrect.",
      "markPoints": [
        {
          "text": "This is a new car (hādhihi + indefinite predicate)",
          "marks": 3
        },
        {
          "text": "Not “this car is new,” because sayyāra has no alif-lām",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A5 (2/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذِهِ سَيَّارَةٌ جَدِيدَةٌ",
      "arabicNote": "Standard vocalization of Assessment I A5.",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "“This is a new car” — no alif-lām on sayyāra, so not “this car.”"
    },
    {
      "id": "lg-trap-a9",
      "subject": "lughah",
      "type": "trap",
      "title": "Translation trap — the small boy",
      "prompt": "Translate: الْوَلَدُ الصَّغِيرُ خَلْفَ الْبَيْتِ. Keep the adjective on the boy, and do not drop the preposition.",
      "answer": "The small boy is behind the house. (Not “the boy is small … the house.”)",
      "markPoints": [
        {
          "text": "The small boy (ṣifah of al-walad)",
          "marks": 2
        },
        {
          "text": "is behind the house",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A9 (2/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْوَلَدُ الصَّغِيرُ خَلْفَ الْبَيْتِ",
      "arabicNote": "Standard vocalization of Assessment I A9.",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "“The small boy is behind the house” — keep the adjective and the preposition."
    },
    {
      "id": "lg-a1-house",
      "subject": "lughah",
      "type": "trap",
      "title": "Translate — this is a big house",
      "prompt": "Translate: هَٰذَا بَيْتٌ كَبِيرٌ.",
      "answer": "This is a big house. (Indefinite bayt — same pattern as A5: “this is …,” not “this house …,” though you scored 4/4 here.)",
      "markPoints": [
        {
          "text": "This is a big house",
          "marks": 4
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A1 (4/4)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذَا بَيْتٌ كَبِيرٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "“This is a big house” — indefinite bayt, so “this is …,” not “this house.”"
    },
    {
      "id": "lg-a3-book",
      "subject": "lughah",
      "type": "trap",
      "title": "Translate — where is the student’s book?",
      "prompt": "Translate: أَيْنَ كِتَابُ الطَّالِبِ؟",
      "answer": "Where is the book of the student? (Iḍāfa: kitābu al-ṭālibi.)",
      "markPoints": [
        {
          "text": "Where is the student’s book / the book of the student",
          "marks": 4
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A3 (4/4)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "أَيْنَ كِتَابُ الطَّالِبِ؟",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "“Where is the book of the student?” — iḍāfa: kitābu al-ṭālibi."
    },
    {
      "id": "lg-a6-madrasa",
      "subject": "lughah",
      "type": "trap",
      "title": "Translate — that school is far",
      "prompt": "Translate: تِلْكَ الْمَدْرَسَةُ بَعِيدَةٌ.",
      "answer": "That school is far. The scored-paper extract of your answer says “that teacher is far,” yet you scored 4/4. The Arabic is al-madrasa (school).",
      "markPoints": [
        {
          "text": "That school is far",
          "marks": 4
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah A6 (4/4)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The PDF extract of your answer says “teacher,” but the Arabic is al-madrasa. Treat the Arabic, not the extract typo, as the prompt.",
      "arabic": "تِلْكَ الْمَدْرَسَةُ بَعِيدَةٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "“That school is far” — al-madrasa is school, not teacher."
    },
    {
      "id": "lg-rule-mubtada",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Mubtadaʾ and khabar — rule plus two examples",
      "prompt": "Define mubtadaʾ and khabar, and give two examples of complete nominal sentences. Then identify mubtadaʾ and khabar in: الْبَيْتُ كَبِيرٌ / هَٰذَا طَالِبٌ / الْمُدَرِّسُ فِي الْمَسْجِدِ.",
      "answer": "- Mubtadaʾ is the subject: what the sentence is talking about.\n- Khabar is the predicate: the information about the subject.\n- Examples must be two complete nominal sentences. Your paper had only one (hiya fī l-Pākistān) and did not elaborate the definitions (2.5/5).\nIdentifications (C1):\n1) al-baytu = mubtadaʾ, kabīrun = khabar.\n2) hādhā = mubtadaʾ (not “student”), ṭālibun = khabar.\n3) al-mudarrisu = mubtadaʾ, fī l-masjidi = khabar.",
      "markPoints": [
        {
          "text": "Mubtadaʾ: the subject, what the sentence is about",
          "marks": 1
        },
        {
          "text": "Khabar: the predicate, information about the subject",
          "marks": 1
        },
        {
          "text": "Two complete example sentences (not one)",
          "marks": 3,
          "tip": "You gave one example."
        },
        {
          "text": "C1 identifications: hādhā (not ṭālib) is mubtadaʾ in sentence 2; kabīr and ṭālib are khabar",
          "marks": 6
        }
      ],
      "marks": 11,
      "sources": [
        "Assessment I Lughah B1 (2.5/5), C1 (2.5/6)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [
        {
          "arabic": "الْبَيْتُ كَبِيرٌ",
          "note": "mubtadaʾ: al-baytu; khabar: kabīrun"
        },
        {
          "arabic": "هَٰذَا طَالِبٌ",
          "note": "mubtadaʾ: hādhā; khabar: ṭālibun"
        }
      ],
      "takeaway": "Mubtadaʾ = subject, khabar = predicate; give two complete nominal sentences."
    },
    {
      "id": "lg-rule-idafa",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Iḍāfa — rule plus two examples",
      "prompt": "What is an iḍāfa? Explain the relationship between muḍāf and muḍāf ilayh, then apply it to كِتَابُ الطَّالِبِ, بَابُ الْمَسْجِدِ, and مَكْتَبُ الْمُدَرِّسِ.",
      "answer": "Muḍāf is the possessed; muḍāf ilayh is the possessor. The muḍāf never takes al- or tanwīn. The muḍāf ilayh is majrūr — it does not automatically get two kasras (tanwīn) for jarr; with alif-lām it takes a single kasra.\nExamples: kitābu (muḍāf) al-ṭālibi (muḍāf ilayh, majrūr); bābu al-masjidi; maktabu al-mudarrisi.",
      "markPoints": [
        {
          "text": "Muḍāf = the possessed; muḍāf ilayh = the possessor",
          "marks": 2
        },
        {
          "text": "Muḍāf never has al- or tanwīn",
          "marks": 2,
          "tip": "You missed this."
        },
        {
          "text": "Muḍāf ilayh is majrūr; it does not always take two kasras",
          "marks": 1
        },
        {
          "text": "Identify muḍāf / muḍāf ilayh in the three constructions and state the case",
          "marks": 9
        }
      ],
      "marks": 14,
      "sources": [
        "Assessment I Lughah B4 (2.5/5), C2 (6/9)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [
        {
          "arabic": "كِتَابُ الطَّالِبِ",
          "note": "kitābu = muḍāf; al-ṭālibi = muḍāf ilayh, majrūr"
        },
        {
          "arabic": "بَابُ الْمَسْجِدِ",
          "note": "bābu = muḍāf; al-masjidi = muḍāf ilayh, majrūr"
        }
      ],
      "takeaway": "Muḍāf: no al-, no tanwīn · muḍāf ilayh: majrūr."
    },
    {
      "id": "lg-rule-sifa",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Ṣifah and mawṣūf — four agreements",
      "prompt": "Explain the relationship between ṣifah and mawṣūf. In which grammatical features must the ṣifah agree with the mawṣūf? Give two examples.",
      "answer": "The ṣifah must match the mawṣūf in four things: gender, number, definiteness (maʿrifa / nakira), and iʿrāb. Example from the feedback: al-baytu al-kabīru.",
      "markPoints": [
        {
          "text": "Gender",
          "marks": 1
        },
        {
          "text": "Number",
          "marks": 1
        },
        {
          "text": "Definiteness (maʿrifa / nakira)",
          "marks": 1
        },
        {
          "text": "Iʿrāb",
          "marks": 1
        },
        {
          "text": "Two examples (one is al-baytu al-kabīru from the feedback; add a second from class)",
          "marks": 1,
          "tip": "This question was left blank (0/5). “Please review your notes.”"
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Lughah B7 (0/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [
        {
          "arabic": "الْبَيْتُ الْكَبِيرُ",
          "note": "From the instructor’s feedback"
        },
        {
          "arabic": "الْوَلَدُ الصَّغِيرُ",
          "note": "From Assessment I A9, same agreement pattern"
        }
      ],
      "takeaway": "Ṣifah matches mawṣūf in gender, number, definiteness, and iʿrāb."
    },
    {
      "id": "lg-def-nakira",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Maʿrifa and nakira — two examples each",
      "prompt": "What is the difference between a definite (maʿrifa) and an indefinite (nakira) noun? Provide two examples of each.",
      "answer": "Definite often has alif-lām (al-kitābu). Indefinite often has tanwīn and no alif-lām (kitābun). Your paper mentioned ḍamma vs tanwīn; ḍamma alone does not make a noun definite.",
      "markPoints": [
        {
          "text": "Maʿrifa: typically alif-lām (and other definite types taught in class)",
          "marks": 1
        },
        {
          "text": "Nakira: no alif-lām, typically tanwīn",
          "marks": 1
        },
        {
          "text": "Two examples of each (kitābun / al-kitābu, plus a second pair)",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah B2 (4/4)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [
        {
          "arabic": "كِتَابٌ",
          "note": "nakira"
        },
        {
          "arabic": "الْكِتَابُ",
          "note": "maʿrifa"
        }
      ],
      "takeaway": "Definite: al- (al-kitābu) · indefinite: tanwīn (kitābun); ḍamma alone ≠ definite."
    },
    {
      "id": "lg-shamsiyya",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Shamsiyya and qamariyya",
      "prompt": "Explain ḥurūf shamsiyya vs ḥurūf qamariyya, and give five letters from each. Watch the lām trap.",
      "answer": "Sun letters: the lām of al- is not pronounced (it assimilates). Moon letters: the lām is pronounced. Lām itself is a sun letter, not a moon letter. You listed lām among the moon letters and lost a fraction of a mark.",
      "markPoints": [
        {
          "text": "Sun letters: do not pronounce the lām of al- (assimilation)",
          "marks": 1
        },
        {
          "text": "Moon letters: do pronounce the lām",
          "marks": 1
        },
        {
          "text": "Five sun letters, not including a mis-filed lām among the moon letters",
          "marks": 1
        },
        {
          "text": "Five moon letters — lām is not one of them",
          "marks": 1,
          "tip": "Feedback: “Laam is not part of the moon letters, it’s a sun letter.”"
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah B3 (3.9/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Sun letters swallow the lām of al-; lām itself is a sun letter."
    },
    {
      "id": "lg-demonstratives",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Hādhā, dhālika, hādhihi, tilka",
      "prompt": "Explain the differences between هَٰذَا, ذَٰلِكَ, هَٰذِهِ, and تِلْكَ, and give a sentence for each.",
      "answer": "The first two are masculine; the last two are feminine. They match the gender of the noun pointed to. Near vs far: hādhā / hādhihi (this, near), dhālika / tilka (that, far). Example from the feedback: hādhihi madrasatun (this is a school — madrasa is feminine).",
      "markPoints": [
        {
          "text": "Hādhā / dhālika are masculine; hādhihi / tilka are feminine",
          "marks": 2
        },
        {
          "text": "They agree in gender with the noun pointed to",
          "marks": 1
        },
        {
          "text": "A sentence for each (e.g. hādhihi madrasatun)",
          "marks": 1,
          "tip": "You wrote “this, that, this (dude), that (girl)” with no sentences (1/4)."
        }
      ],
      "marks": 4,
      "sources": [
        "Assessment I Lughah B5 (1/4)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذَا · ذَٰلِكَ · هَٰذِهِ · تِلْكَ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "hādhā/dhālika masculine, hādhihi/tilka feminine; hādhā/hādhihi near, others far."
    },
    {
      "id": "lg-hadha-kitab",
      "subject": "lughah",
      "type": "trap",
      "title": "Hādhā kitābun vs hādhā al-kitābu",
      "prompt": "Explain the difference in meaning and grammatical construction between هَٰذَا كِتَابٌ and هَٰذَا الْكِتَابُ.",
      "answer": "Hādhā kitābun: “This is a book” — a complete nominal sentence (mubtadaʾ / khabar). Hādhā al-kitābu: “this book …” — not a complete sentence; it still needs a khabar. You had the meanings (4/5) but did not name the mubtadaʾ / khabar construction.",
      "markPoints": [
        {
          "text": "Hādhā kitābun = “This is a book,” a complete sentence",
          "marks": 2
        },
        {
          "text": "Hādhā al-kitābu = “this book,” incomplete until a khabar is added",
          "marks": 2
        },
        {
          "text": "Name the construction: mubtadaʾ / khabar",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Assessment I Lughah C3 (4/5)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذَا كِتَابٌ · هَٰذَا الْكِتَابُ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "hādhā kitābun = “this is a book” · hādhā al-kitābu = “this book …” (incomplete)."
    },
    {
      "id": "lg-fix-1",
      "subject": "lughah",
      "type": "fix-explain",
      "title": "Fix and explain — hādhā sayyāra",
      "prompt": "Correct هَٰذَا سَيَّارَةٌ and briefly explain why.",
      "answer": "هَٰذِهِ سَيَّارَةٌ. Car (sayyāra) is feminine, so the demonstrative must be hādhihi, not hādhā. You wrote “alif lām,” which was the wrong correction, and you did not explain.",
      "markPoints": [
        {
          "text": "Change hādhā to hādhihi",
          "marks": 2
        },
        {
          "text": "Explain: sayyāra is feminine, so the demonstrative agrees in gender",
          "marks": 1,
          "tip": "Do not add alif-lām as the fix."
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I Lughah C4 item 1 (part of 5/10)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذَا سَيَّارَةٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "hādhihi sayyāra — sayyāra is feminine, so use hādhihi."
    },
    {
      "id": "lg-fix-2",
      "subject": "lughah",
      "type": "fix-explain",
      "title": "Fix and explain — hādhihi bayt",
      "prompt": "Correct هَٰذِهِ بَيْتٌ and briefly explain why.",
      "answer": "هَٰذَا بَيْتٌ. Bayt is masculine, so the demonstrative is hādhā. You correctly said to make “this” masculine; add the explanation.",
      "markPoints": [
        {
          "text": "Change hādhihi to hādhā",
          "marks": 2
        },
        {
          "text": "Explain: bayt is masculine",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I Lughah C4 item 2"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذِهِ بَيْتٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "hādhā bayt — bayt is masculine, so use hādhā."
    },
    {
      "id": "lg-fix-3",
      "subject": "lughah",
      "type": "fix-explain",
      "title": "Fix and explain — kitābu al-ṭālibu",
      "prompt": "Correct كِتَابُ الطَّالِبُ جَدِيدٌ and briefly explain why.",
      "answer": "كِتَابُ الطَّالِبِ جَدِيدٌ. Al-ṭālib is muḍāf ilayh, so it is majrūr (kasra on the bāʾ). You noted the kasra; explain that it is majrūr because of iḍāfa.",
      "markPoints": [
        {
          "text": "Kasra on ṭālib (al-ṭālibi)",
          "marks": 2
        },
        {
          "text": "Explain: muḍāf ilayh is majrūr",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I Lughah C4 item 3"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "كِتَابُ الطَّالِبُ جَدِيدٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "kitābu al-ṭālibi — muḍāf ilayh is majrūr (kasra)."
    },
    {
      "id": "lg-fix-4",
      "subject": "lughah",
      "type": "fix-explain",
      "title": "Fix and explain — al-baytu kabīra",
      "prompt": "Correct هَٰذَا الْبَيْتُ كَبِيرَةٌ and briefly explain why.",
      "answer": "هَٰذَا الْبَيْتُ كَبِيرٌ. Bayt is masculine, so the adjective kabīr must be masculine (and should also match in definiteness / iʿrāb as a khabar — kabīrun). You said to make “big” masculine; explain the ṣifah/khabar agreement.",
      "markPoints": [
        {
          "text": "Kabīra → kabīr (masculine)",
          "marks": 2
        },
        {
          "text": "Explain: it must agree with al-bayt in gender",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I Lughah C4 item 4"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَٰذَا الْبَيْتُ كَبِيرَةٌ",
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "al-baytu kabīrun — masculine bayt needs masculine kabīr."
    },
    {
      "id": "lg-plural-at",
      "subject": "lughah",
      "type": "plural-drill",
      "title": "Feminine plural — add -āt",
      "prompt": "Say aloud: how do you form the feminine sound plural? Then say a few nouns with āt added. This is an oral drill.",
      "answer": "- For many feminine nouns you form the sound feminine plural by adding -āt (and you can often also use a broken plural, e.g. judud alongside jadīdāt).\n- This -āt pattern works almost always for the feminine, not for the masculine.\nClass list from L14 ex.1 (11/25, 70:18–74:13, clip #247):\n- ṭālibāt, mudarrisāt, ṭabībāt, muslimāt, zawjāt (zawja = wife; zawj is the gender-neutral “spouse”), akhawāt, fatayāt, judud / qadīmāt, kibār, ṭiwāl.\n- This is the class exercise list, not a claim that it reprints every noun on pp. 72–77.",
      "markPoints": [
        {
          "text": "Sound feminine plural: add -āt (almost always available for feminine nouns, not masculine)",
          "marks": 2
        },
        {
          "text": "Recite at least two feminine plurals from the 11/25 class list (ṭālibāt, mudarrisāt, ṭabībāt, muslimāt, zawjāt, akhawāt, fatayāt…)",
          "marks": 2,
          "tip": "The book pages may have more nouns; use the class list or the book, not invented words."
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/24 · 70:51 (rule)",
        "Notes 11/25 · 70:18–74:13 (L14 ex.1 list)",
        "Clip #247"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [
        {
          "arabic": "طَالِبَاتٌ",
          "note": "ṭālibāt"
        },
        {
          "arabic": "مُدَرِّسَاتٌ",
          "note": "mudarrisāt"
        },
        {
          "arabic": "زَوْجَاتٌ",
          "note": "zawjāt — zawja = wife; zawj = spouse"
        }
      ],
      "listen": {
        "driveId": "1KAcCn3DqOmmKHs0GFtWWCLB-L5BkTGyg",
        "start": 4215,
        "end": 4453,
        "label": "Class 11/25 · 1:10:15–1:14:13",
        "clipId": "247",
        "clipDriveId": "1KAcCn3DqOmmKHs0GFtWWCLB-L5BkTGyg"
      },
      "takeaway": "Feminine sound plural adds -āt; works almost always for feminine, not masculine."
    },
    {
      "id": "lg-inda-vs-li",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "ʿInda vs lī",
      "prompt": "From Lughah L10 (11/9): what is the difference between ʿinda and lī, as taught in class? Give two examples if they are in your notes.",
      "answer": "- Both ʿinda and lī can be translated “I have,” but they are used differently.\n- Lī (the lām of possession) is for what belongs to you or for relations — a brother or sister.\n- ʿInda is for possessions you can carry, such as a book or a pen.\nClass examples (11/9, clip #183–#184):\n- qalamun laka; lī ukhtun wāḥida; hal laka akh? lā, laysa lī akh.\nLater drill (11/16):\n- a-ʿindaka qalamun yā Muḥammad? / a-laki akhun aw ukht?",
      "markPoints": [
        {
          "text": "Both can mean “I have,” but they are not interchangeable",
          "marks": 1
        },
        {
          "text": "Lī / lām of possession: belonging and relations (brother, sister)",
          "marks": 1
        },
        {
          "text": "ʿInda: possessions you can carry (book, pen)",
          "marks": 1
        },
        {
          "text": "A sourced example for each (e.g. lī ukhtun wāḥida; ʿindaka qalamun)",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/9 · 49:03",
        "Clip #183 (lām of possession examples)",
        "Clip #184 (li vs ʿinda)",
        "Notes 11/16 · 30:44 (drill)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "Vocalized in a standard way; confirm against the book.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [
        {
          "arabic": "لِي أُخْتٌ وَاحِدَةٌ",
          "note": "lī ukhtun wāḥida — I have one sister (relation; clip #183)"
        },
        {
          "arabic": "أَعِنْدَكَ قَلَمٌ",
          "note": "a-ʿindaka qalamun — do you have a pen? (carryable possession; 11/16)"
        }
      ],
      "listen": {
        "driveId": "1D_X77t4ZsjUqwDEdlfnzQf0nkDj4ct_L",
        "start": 2940,
        "end": 3053,
        "label": "Class 11/9 · 49:00–50:53",
        "clipId": "184",
        "clipDriveId": "1D_X77t4ZsjUqwDEdlfnzQf0nkDj4ct_L"
      },
      "takeaway": "Lī = belonging/relations (sister) · ʿinda = things you carry (pen, book)."
    },
    {
      "id": "lg-jumlah-filiyya",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Jumla fiʿliyya — fiʿl, fāʿil, mafʿūl bihi",
      "prompt": "From 11/11: what are the parts of a jumla fiʿliyya? State the rule and give two examples from class if you have them.",
      "answer": "A jumla fiʿliyya (verbal sentence) is built as fiʿl (verb) + fāʿil (doer) +, when there is an object, mafʿūl bihi. In the class examples the fāʿil is a hidden anā, and the mafʿūl bihi is manṣūb (fatḥa).\n\nClass examples (11/11, clip #195): uḥibbu Allāha; uḥibbu l-nabiyya; uḥibbu l-lughata l-ʿarabiyya.",
      "markPoints": [
        {
          "text": "Order: fiʿl + fāʿil + (if present) mafʿūl bihi",
          "marks": 2
        },
        {
          "text": "Mafʿūl bihi is manṣūb (fatḥa)",
          "marks": 1
        },
        {
          "text": "A sourced example (uḥibbu Allāha / uḥibbu l-lughata l-ʿarabiyya), with hidden anā as fāʿil",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/11 · 59:07",
        "Clip #195"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "Vocalized in a standard way; confirm against the book.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [
        {
          "arabic": "أُحِبُّ اللَّهَ",
          "note": "uḥibbu Allāha — fiʿl + hidden anā + mafʿūl bihi (manṣūb)"
        },
        {
          "arabic": "أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ",
          "note": "uḥibbu l-lughata l-ʿarabiyya"
        }
      ],
      "listen": {
        "driveId": "1_-D79QGNp9o50rsymvZy0Nh1NRu_ULL8",
        "start": 3544,
        "end": 3693,
        "label": "Class 11/11 · 59:04–1:01:33",
        "clipId": "195",
        "clipDriveId": "1_-D79QGNp9o50rsymvZy0Nh1NRu_ULL8"
      },
      "takeaway": "Verbal sentence = fiʿl + fāʿil (+ mafʿūl bihi, which is manṣūb)."
    },
    {
      "id": "sf-l11-fail",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 11 — active participle (oral grid)",
      "prompt": "Recite aloud: how is the active participle (ism al-fāʿil) built for masculine and feminine? Then recite a known example from the lesson (fāʿil / fāʿila).",
      "answer": "- Principle 1: the active participle refers to a person who does the action of the base letters.\n- Principle 2: masculine pattern فَاعِل (fāʿil) from the three base letters.\n- Principle 3: feminine pattern فَاعِلَة (fāʿila).\n- A full pronoun grid was not written in the Nov notes — recite the patterns from the book, then check the book. Do not use a guessed table.",
      "markPoints": [
        {
          "text": "It names the one who does the action of the root",
          "marks": 1
        },
        {
          "text": "Masculine: fāʿil (فَاعِل)",
          "marks": 1
        },
        {
          "text": "Feminine: fāʿila (فَاعِلَة)",
          "marks": 1
        },
        {
          "text": "Recite at least one sourced example from the book / notes, not a guessed verb table",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/13, Ṣarf Lesson 11",
        "Clips #251–#254"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Z8c5zbh07RJplzW8FZnFMI9OJJyCCqb8",
        "start": 480,
        "end": 558,
        "label": "Class 11/13 · 8:00–9:18",
        "clipId": "251",
        "clipDriveId": "1Z8c5zbh07RJplzW8FZnFMI9OJJyCCqb8"
      },
      "takeaway": "Active participle: doer of the action — fāʿil (m.), fāʿila (f.)."
    },
    {
      "id": "sf-l11-states",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 11 — rafʿ, naṣb, jarr (oral)",
      "prompt": "Recite the three grammatical states of nouns and how most singular nouns show them.",
      "answer": "Nouns enter three states: rafʿ (رفع), naṣb (نصب), and jarr (جر). They show these either by changes in vowelling on the last letter, or by changes in the lettering at the end. Most singular nouns (masculine or feminine) show the state by vowelling on the last letter. (The notes also discuss two ḍammas / fatḥas / kasras in principles 4–5.)",
      "markPoints": [
        {
          "text": "Three states: rafʿ, naṣb, jarr",
          "marks": 2
        },
        {
          "text": "Shown by last-letter vowelling, or by a change of ending letters",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/13, principles 4–5",
        "Clips #251–#252"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Z8c5zbh07RJplzW8FZnFMI9OJJyCCqb8",
        "start": 480,
        "end": 558,
        "label": "Class 11/13 · 8:00–9:18",
        "clipId": "251",
        "clipDriveId": "1Z8c5zbh07RJplzW8FZnFMI9OJJyCCqb8"
      },
      "takeaway": "Three states: rafʿ, naṣb, jarr — most singulars show them by the last vowel."
    },
    {
      "id": "sf-l11-dual-plural",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 11 — dual and sound plural (oral)",
      "prompt": "Recite how the dual is made, and the two ways of making a plural. Include the sound-plural endings.",
      "answer": "Dual: produced from the singular (class uses -āni / -ayni; the class flagged a typo in the book, and the notes follow the corrected form).\nPlurals are broken (jamʿ mukassar) or sound (jamʿ sālim). Sound plural endings: -ūna / -īna, and feminine -āt (a table is in the notes / class).\nCheck the book for the exact corrected dual table.",
      "markPoints": [
        {
          "text": "Dual: -āni (rafʿ) / -ayni (naṣb and jarr), using the class correction, not the book typo",
          "marks": 2
        },
        {
          "text": "Broken plural vs sound plural",
          "marks": 1
        },
        {
          "text": "Sound endings: -ūna / -īna, and -āt",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/13, principles 6–8",
        "Clip #252–#254"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Class flagged a typo in the book’s dual table. Follow the corrected form in your notes, not an uncorrected printed table.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1CKLkFzLEBz0IZI9sWED-pEwz7uqxNo7m",
        "start": 1229,
        "end": 1328,
        "label": "Class 11/13 · 20:29–22:08",
        "clipId": "252",
        "clipDriveId": "1CKLkFzLEBz0IZI9sWED-pEwz7uqxNo7m"
      },
      "takeaway": "Dual -āni/-ayni; plurals broken or sound (-ūna/-īna, feminine -āt)."
    },
    {
      "id": "sf-l12-passive",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 12 — passive participle (oral grid)",
      "prompt": "Recite: how is the passive participle (ism al-mafʿūl) built? Give the class example from ḍ-r-b.",
      "answer": "- Principle 1: ف ع ل “to do” becomes مفعول “that which was done.”\n- Principle 2: place the three base letters in a مَـ … و pattern. Example: ض ر ب → مضروب (a male who was struck / a masculine object that was [?] — the margin is faint).\n- Principle 3: feminine مفعولة, e.g. مضروبة.\n- Principle 4: dual and sound plural are like those of the active participle (Lesson 11). Passive participles do not use the broken plural.",
      "markPoints": [
        {
          "text": "Pattern mafʿūl (مَـ … و) for the masculine",
          "marks": 1
        },
        {
          "text": "Feminine mafʿūla",
          "marks": 1
        },
        {
          "text": "Example: maḍrūb / maḍrūba from ḍ-r-b",
          "marks": 1
        },
        {
          "text": "Dual and sound plural like the active participle; no broken plural",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/17, Ṣarf Lesson 12",
        "Clips #255–#256"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The margin gloss on maḍrūb / maḍrūba is marked [?] in the transcription.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1KfbzOrNU3-w-qLNHyxVf8M1JbdluodgF",
        "start": 94,
        "end": 253,
        "label": "Class 11/17 · 1:34–4:13",
        "clipId": "255",
        "clipDriveId": "1KfbzOrNU3-w-qLNHyxVf8M1JbdluodgF"
      },
      "takeaway": "Passive participle: mafʿūl / mafʿūla; dual & sound plural like fāʿil; no broken plural."
    },
    {
      "id": "sf-l13-time-place",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 13 — noun of time and place (oral)",
      "prompt": "Recite the patterns for ism al-ẓarf (noun of time and place), with the class example.",
      "answer": "- It describes the time when, or the place where, the action occurs.\n- Built on مَفْعَل or مَفْعِل. Example: س-ج-د → مَسْجِد (masjid).\n- There is no feminine form.\n- The dual is like that of the active participle.\n- It uses the broken plural, and that broken plural is ghayr munṣarif: only a single ḍamma (rafʿ) or a single fatḥa (naṣb and jarr) on the last letter — no tanwīn and no single kasra.",
      "markPoints": [
        {
          "text": "Patterns: mafʿal or mafʿil",
          "marks": 1
        },
        {
          "text": "Example: s-j-d → masjid",
          "marks": 1
        },
        {
          "text": "No feminine form; dual like the active participle",
          "marks": 1
        },
        {
          "text": "Broken plural is ghayr munṣarif (ḍamma / fatḥa only on the last letter)",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/18, Ṣarf Lesson 13",
        "Clip #258"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "مَفْعَل · مَفْعِل · مَسْجِد",
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Is1U8_57bapxdEDR9BqThdeJTrGCQ6J-",
        "start": 6160,
        "end": 6398,
        "label": "Class 11/18 · 1:42:40–1:46:38",
        "clipId": "258",
        "clipDriveId": "1Is1U8_57bapxdEDR9BqThdeJTrGCQ6J-"
      },
      "takeaway": "Time/place noun: mafʿal or mafʿil (masjid); no feminine; broken plural ghayr munṣarif."
    },
    {
      "id": "sf-l14-ala",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 14 — noun of usage (oral)",
      "prompt": "Recite the three patterns of ism al-āla (noun of usage / tool-noun), and the other principles. Do not use the book’s “short / medium / long” labels as if the teacher accepted them.",
      "answer": "- The noun of usage indicates a tool used to produce the action of the base letters.\n- Three patterns: مِفْعَل, مِفْعَلَة, مِفْعَال. A given root may use one, two, or all three.\n- It has no feminine form.\n- The dual is like the active participle.\n- The broken plural is ghayr munṣarif (no tanwīn, and no kasra, on the final letter).\n- The book designates the three patterns as short, medium, and long by letter-count. The teacher rejects those labels (clip #266).",
      "markPoints": [
        {
          "text": "It names a tool that produces the action of the root",
          "marks": 1
        },
        {
          "text": "Three patterns: mifʿal, mifʿala, mifʿāl",
          "marks": 2
        },
        {
          "text": "No feminine form; dual like the active participle",
          "marks": 1
        },
        {
          "text": "Broken plural is ghayr munṣarif",
          "marks": 1
        },
        {
          "text": "Do not treat “short / medium / long” as the teacher’s labels",
          "marks": 1,
          "tip": "Clip #266: the teacher rejects those labels."
        }
      ],
      "marks": 6,
      "sources": [
        "Notes 11/24, Ṣarf Lesson 14",
        "Clip #266"
      ],
      "flags": [
        "discrepancy"
      ],
      "flagNote": "The notes record the book’s short/medium/long labels. The teacher rejects them (clip #266). Learn the three patterns; do not repeat those labels as if they were endorsed.",
      "arabic": "مِفْعَل · مِفْعَلَة · مِفْعَال",
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1JGtI9rnNSvLfVwl1aYJZ3PLjkQJOVL30",
        "start": 328,
        "end": 564,
        "label": "Class 11/24 · 5:28–9:24",
        "clipId": "266",
        "clipDriveId": "1JGtI9rnNSvLfVwl1aYJZ3PLjkQJOVL30"
      },
      "takeaway": "Tool noun: mifʿal, mifʿala, mifʿāl; no feminine; broken plural ghayr munṣarif."
    },
    {
      "id": "sf-daily-oral",
      "subject": "sarf",
      "type": "grid",
      "title": "Daily oral — recite one Ṣarf pattern set",
      "prompt": "A short daily drill: pick one of Lessons 11–16 and recite its patterns aloud (fāʿil/fāʿila, mafʿūl/mafʿūla, mafʿal/mafʿil, or mifʿal/mifʿala/mifʿāl), then one sourced example from the book or notes.",
      "answer": "Use only patterns and examples that are in your notes or the book. This kit does not include a guessed 12-pronoun verb grid — that table was not written in the Nov notes.",
      "markPoints": [
        {
          "text": "Recited one full pattern set from Lessons 11–16",
          "marks": 2
        },
        {
          "text": "Gave a sourced example (from notes or the book), not a guessed conjugation",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Notes 11/13, 11/17, 11/18, 11/24"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "No full oral conjugation table (12 pronouns) is in the Nov notes. Daily practice should use the book’s tables, then self-check against the book.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "takeaway": "Recite one pattern set from Lessons 11–16 plus one sourced example."
    },
    {
      "id": "fq-def-hadath",
      "subject": "fiqh",
      "type": "definition",
      "title": "Define Ḥadath (ritual impurity)",
      "prompt": "Define ḥadath in its technical legal sense, including the two types and how each is lifted. (Treat this carefully: the scored PDF text for A1 may have mixed Ḥadath with Ḥadīth.)",
      "answer": "From the 11/9 notes (Ascent p.45): there are two types of ḥadath.\n- Al-ḥadath al-asghar (minor ritual impurity), lifted by wuḍūʾ. Causes include: passing wind; urination/defecation; deep sleep or [?] — a small marginal note also has “loss of consciousness,” etc.\n- Al-ḥadath al-akbar (major ritual impurity), lifted by ghusl. Causes: sexual intercourse; ejaculation or orgasm; menstruation or post-partum bleeding.\n- The Assessment I sheet labels A1 “Define Ḥadath” (3/3), but the printed answer and feedback are a definition of Ḥadīth (“a statement, action or tacit approval of the Prophet ﷺ”). Do not use that feedback as the definition of ḥadath.",
      "markPoints": [
        {
          "text": "Ḥadath is ritual impurity (not the definition of ḥadīth)",
          "marks": 1
        },
        {
          "text": "Asghar (minor), lifted by wuḍūʾ, with its causes",
          "marks": 1
        },
        {
          "text": "Akbar (major), lifted by ghusl, with its causes",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Notes 11/9, Ascent p.45",
        "Assessment I Fiqh A1 — PDF text may be misaligned",
        "Clip #147"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The scored extract for A1 looks like a Ḥadīth definition under a Ḥadath heading. This card follows the 11/9 notes on ḥadath. A faint [?] sits on a cause of minor impurity (deep sleep or …).",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1IWCuh0hEVIIn6NCUJ6Sx5e4OoK_4XO1l",
        "start": 4741,
        "end": 4800,
        "label": "Class 11/9 · 1:19:01–1:20:00",
        "clipId": "147",
        "clipDriveId": "1IWCuh0hEVIIn6NCUJ6Sx5e4OoK_4XO1l"
      },
      "takeaway": "Minor ḥadath → wuḍūʾ; major ḥadath → ghusl. (Paper feedback mixed it with Ḥadīth.)"
    },
    {
      "id": "fq-def-najasah",
      "subject": "fiqh",
      "type": "definition",
      "title": "Define Najāsa",
      "prompt": "Define najāsa in its technical legal sense.",
      "answer": "Your paper: impurity. You scored 3/3; the printed feedback does not add a longer model. Keep to the book’s technical sense (filth / ritual impurity of a substance), and do not invent a longer definition.",
      "markPoints": [
        {
          "text": "Najāsa as impurity / filth in the book’s technical sense",
          "marks": 3
        }
      ],
      "marks": 3,
      "sources": [
        "Assessment I Fiqh A2 (3/3)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "No longer model answer was printed. Confirm the book’s wording.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Najāsa = impurity: filth / ritual impurity of a substance."
    },
    {
      "id": "fq-def-fard-wajib",
      "subject": "fiqh",
      "type": "definition",
      "title": "Farḍ vs wājib (Ḥanafī)",
      "prompt": "Define farḍ and wājib, then explain the difference in the Ḥanafī school.",
      "answer": "Farḍ: mandatory, known by a definitive proof; to deny it is kufr. Wājib: mandatory, not known by a definitive proof; to deny it is not kufr — it is known by a ẓannī (probabilistic) proof. Both must be done. Your difference-question answer (B2, 4/6) omitted that wājib is known by ẓannī proof, and that both must be done.",
      "markPoints": [
        {
          "text": "Farḍ: definitive proof; denying it is kufr",
          "marks": 2
        },
        {
          "text": "Wājib: ẓannī proof; denying it is not kufr",
          "marks": 2
        },
        {
          "text": "Both must be done",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Fiqh A3–A4 (3/3 each), B2 (4/6)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Farḍ: definitive proof, denial is kufr · Wājib: ẓannī proof. Both must be done."
    },
    {
      "id": "fq-def-sunnah-mustahabb",
      "subject": "fiqh",
      "type": "definition",
      "title": "Sunna muʾakkada and mustaḥabb",
      "prompt": "Define sunna muʾakkada and mustaḥabb in their technical legal sense.",
      "answer": "Sunna muʾakkada: a necessary habit. It was rarely left (not “sometimes”). It is sinful if constantly left.\nMustaḥabb: good to do; no sin if left; reward if done.",
      "markPoints": [
        {
          "text": "Sunna muʾakkada: a necessary habit, rarely left (not “sometimes”)",
          "marks": 2
        },
        {
          "text": "Sinful if constantly left",
          "marks": 1
        },
        {
          "text": "Mustaḥabb: reward if done, no sin if left",
          "marks": 3
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Fiqh A5 (3/3), A6 (3/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Sunna muʾakkada: rarely left, sinful if constantly left · mustaḥabb: no sin if left."
    },
    {
      "id": "fq-def-makruh",
      "subject": "fiqh",
      "type": "definition",
      "title": "Makrūh taḥrīmī and tanzīhī",
      "prompt": "Define makrūh taḥrīmī and makrūh tanzīhī.",
      "answer": "Makrūh taḥrīmī: severely disliked, not established by definitive proof; denying it is not kufr; it is sinful if done even once.\nMakrūh tanzīhī: disliked; okay if done sometimes, but sinful if done constantly; also rewarding if you abstain from it.",
      "markPoints": [
        {
          "text": "Taḥrīmī: not by definitive proof; deny ≠ kufr",
          "marks": 1
        },
        {
          "text": "Taḥrīmī: sinful even if done once",
          "marks": 2
        },
        {
          "text": "Tanzīhī: disliked; sinful if done constantly",
          "marks": 1
        },
        {
          "text": "Tanzīhī: reward for abstaining",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Fiqh A7 (3/3), A8 (3/3)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Taḥrīmī: sinful if done even once · tanzīhī: sinful only if done constantly."
    },
    {
      "id": "fq-wudu-faraid",
      "subject": "fiqh",
      "type": "list",
      "title": "Four farāʾiḍ of wuḍūʾ (book order)",
      "prompt": "List the four obligatory integrals (farāʾiḍ) of wuḍūʾ, in the book’s order. Watch the first item.",
      "answer": "The first is washing the face, not washing the hands to the wrists (hands-to-wrists is a sunna). Then the arms to the elbows, masḥ of one-quarter of the head, and the feet to the ankles. (Your paper: “hands to wrists, arms to elbows, masah 1/4, feet to ankles” — 9/12.) Face demarcations (B5, 8/8): forehead to chin, earlobe to earlobe.",
      "markPoints": [
        {
          "text": "1. Washing the face (not hands to the wrists)",
          "marks": 3,
          "tip": "That first-item error cost marks."
        },
        {
          "text": "2. Arms to the elbows",
          "marks": 3
        },
        {
          "text": "3. Masḥ of one-quarter of the head",
          "marks": 3
        },
        {
          "text": "4. Feet to the ankles",
          "marks": 3
        }
      ],
      "marks": 12,
      "sources": [
        "Assessment I Fiqh B4 (9/12), B5 (8/8)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Face first (not hands), arms to elbows, masḥ ¼ head, feet to ankles."
    },
    {
      "id": "fq-wudu-face",
      "subject": "fiqh",
      "type": "list",
      "title": "Demarcations of the face for wuḍūʾ",
      "prompt": "What are the demarcations of the face for the purpose of wuḍūʾ?",
      "answer": "Forehead to chin, and earlobe to earlobe. (Your paper: “forhead to chin, lobe to lobe,” 8/8.)",
      "markPoints": [
        {
          "text": "Forehead to chin",
          "marks": 4
        },
        {
          "text": "Earlobe to earlobe",
          "marks": 4
        }
      ],
      "marks": 8,
      "sources": [
        "Assessment I Fiqh B5 (8/8)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Forehead to chin, earlobe to earlobe."
    },
    {
      "id": "fq-wudu-sunan",
      "subject": "fiqh",
      "type": "list",
      "title": "Sunna acts of wuḍūʾ",
      "prompt": "List at least eight sunna acts of wuḍūʾ, in the book’s order as far as you have them.",
      "answer": "Your paper (16/16) listed: niyya, basmala, siwāk, washing the hands; in order; not stopping; doing things three times; starting with the tips of the fingers and toes. Keep to the book’s list and order. Do not add items that belong under mustaḥabb or makrūh.",
      "markPoints": [
        {
          "text": "At least eight sunan, in the book’s order",
          "marks": 16,
          "tip": "Use the book to confirm order and count. Your scored list is the source here; do not invent extras."
        }
      ],
      "marks": 16,
      "sources": [
        "Assessment I Fiqh B6 (16/16)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Your scored list is kept. Confirm the book’s full official list and order when you review.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Niyya, basmala, siwāk, hands, in order, no stopping, three times, tips first."
    },
    {
      "id": "fq-wudu-mustahabb",
      "subject": "fiqh",
      "type": "list",
      "title": "Mustaḥabb acts of wuḍūʾ",
      "prompt": "Mention five recommended (mustaḥabb) acts of wuḍūʾ, in the book’s order. Watch the “not talking” trap.",
      "answer": "From your paper, kept where the instructor did not strike them: facing the qibla; saying duʿāʾs; saying Allah’s name for each limb; saying the shahādatayn. “Not talking” is not under the mustaḥabb category in the book (you scored 8/10).",
      "markPoints": [
        {
          "text": "Facing the qibla",
          "marks": 2
        },
        {
          "text": "Duʿāʾs / naming Allah on each limb / shahādatayn, as in the book",
          "marks": 6
        },
        {
          "text": "Do not list “not talking” as a mustaḥabb of the book",
          "marks": 2,
          "tip": "Struck off on the exam."
        }
      ],
      "marks": 10,
      "sources": [
        "Assessment I Fiqh B7 (8/10)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Qibla, duʿās, Allah’s name per limb, shahādatayn — “not talking” is not mustaḥabb."
    },
    {
      "id": "fq-wudu-makruh",
      "subject": "fiqh",
      "type": "list",
      "title": "Makrūh acts of wuḍūʾ",
      "prompt": "List at least five disliked (makrūh) acts of wuḍūʾ, in the book’s order. Watch the “stopping and starting” trap.",
      "answer": "- Your paper (4/10) had: isrāf (waste), using too little, and “stopping and starting again.”\n- The instructor: stopping and starting is not part of the makrūhāt mentioned; that falls under isrāf — wasting water unnecessarily.\n- A full list of five from the book is not written in the Nov notes. Use the book for the remaining items; do not invent them here.",
      "markPoints": [
        {
          "text": "Isrāf (wasting water)",
          "marks": 2
        },
        {
          "text": "Using too little water (if that is in the book’s list)",
          "marks": 2
        },
        {
          "text": "Three further book items — from the book, not invented",
          "marks": 4
        },
        {
          "text": "Do not list “stopping and starting again” as a separate makrūh",
          "marks": 2
        }
      ],
      "marks": 10,
      "sources": [
        "Assessment I Fiqh B8 (4/10)",
        "Instructor feedback"
      ],
      "flags": [
        "gap"
      ],
      "flagNote": "Only part of the list is in the scored paper. Complete the five from the book; this kit does not invent the missing makrūhāt.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": true,
      "examples": [],
      "takeaway": "Isrāf (waste), too little water; “stopping and starting” falls under isrāf."
    },
    {
      "id": "fq-wudu-nullifiers",
      "subject": "fiqh",
      "type": "list",
      "title": "Nullifiers of wuḍūʾ (book order, nine)",
      "prompt": "List the nullifiers of wuḍūʾ in the order written in the 11/9 notes (the list of nine; taught in class on 11/12).",
      "answer": "1) Anything that exits from the two openings.\n2) Filth that flows from other than the two openings (blood or pus or …? — a faint word).\n3) Vomiting a mouthful or more.\n4) Sleeping in a position such that the buttocks are not firmly planted on the ground.\n5) Loss of consciousness.\n6) Insanity.\n7) Drunkenness.\n8) Laughing out loud [for an adult] while performing the prayer.\n9) Contact between an erect (male genitalia and female genitalia).",
      "markPoints": [
        {
          "text": "What exits from the two openings",
          "marks": 1
        },
        {
          "text": "Flowing filth from elsewhere (blood, pus, …)",
          "marks": 1
        },
        {
          "text": "A mouthful or more of vomit",
          "marks": 1
        },
        {
          "text": "Sleep without the buttocks firmly planted",
          "marks": 1
        },
        {
          "text": "Loss of consciousness; insanity; drunkenness",
          "marks": 1
        },
        {
          "text": "Laughing out loud, for an adult, during ṣalāh",
          "marks": 1
        },
        {
          "text": "Contact between erect genitalia",
          "marks": 1
        }
      ],
      "marks": 7,
      "sources": [
        "Notes 11/9 (list written; taught 11/12, clips #155–#163)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "Item 2 ends with a faint word (“blood or pus or …?”) in the transcription.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1QWfBWQ8BfMT3oMcmH7X2CtKTXaEU_6-6",
        "start": 3843,
        "end": 4043,
        "label": "Class 11/12 · 1:04:03–1:07:23",
        "clipId": "155",
        "clipDriveId": "1QWfBWQ8BfMT3oMcmH7X2CtKTXaEU_6-6"
      },
      "takeaway": "Nine nullifiers: exits, flowing filth, mouthful vomit, sleep, consciousness, insanity…"
    },
    {
      "id": "fq-ghusl-faraid",
      "subject": "fiqh",
      "type": "list",
      "title": "Three farāʾiḍ of ghusl (book order)",
      "prompt": "List the three obligatory integrals of ghusl, in the book’s order.",
      "answer": "1) Rinse the entire mouth, once.\n2) Rinse the nose (and the bone, once) — the “bone” wording has a [?] in the 11/16 notes; 11/9 says “do so the same, once.”\n3) Wash whatever is possible, without undue difficulty, of the entire body, once.\n- Like wuḍūʾ, there is no need to gargle.\n- The notes stress navel, ears, creases at elbows and knees, hair, and between fingers and toes.",
      "markPoints": [
        {
          "text": "Rinse the entire mouth once",
          "marks": 1
        },
        {
          "text": "Rinse the nose once (see the [?] on “and the bone”)",
          "marks": 1
        },
        {
          "text": "Wash the entire body once, without undue hardship",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Notes 11/9 and 11/16 (Ascent p.48)",
        "Clips #165–#166"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "11/16: “Rinse the nose (and the bone, once)” is marked [?].",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1DJRzadKUusx8W4HUfyFDrL7i8V0gf07n",
        "start": 2726,
        "end": 2970,
        "label": "Class 11/16 · 45:26–49:30",
        "clipId": "165",
        "clipDriveId": "1DJRzadKUusx8W4HUfyFDrL7i8V0gf07n"
      },
      "takeaway": "Rinse mouth, rinse nose, wash the whole possible body — each once."
    },
    {
      "id": "fq-ghusl-sunan",
      "subject": "fiqh",
      "type": "list",
      "title": "Five sunan of ghusl (book order)",
      "prompt": "List the sunna of ghusl in the five steps written in the notes, in order.",
      "answer": "1) Intention (niyya).\n2) Washing the hands until the wrists.\n3) Washing one’s private parts, front and rear.\n4) Washing off any filth from the body.\n5) Performing wuḍūʾ first, then pouring water over the entire body starting with the head, for a total of three times.\nOn the sunna, start from the right side and wash three times before going to the left, and this is for the whole body.",
      "markPoints": [
        {
          "text": "Niyya",
          "marks": 1
        },
        {
          "text": "Hands to the wrists",
          "marks": 1
        },
        {
          "text": "Private parts, front and rear",
          "marks": 1
        },
        {
          "text": "Wash off filth",
          "marks": 1
        },
        {
          "text": "Wuḍūʾ, then pour over the body starting with the head, three times, right side first",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Notes 11/9 and 11/16",
        "Clips #167–#168"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1tZYi-TJV1jse0rlhIj1YuHNxJj-PoKcM",
        "start": 3058,
        "end": 3303,
        "label": "Class 11/16 · 50:58–55:03",
        "clipId": "167",
        "clipDriveId": "1tZYi-TJV1jse0rlhIj1YuHNxJj-PoKcM"
      },
      "takeaway": "Niyya, hands to wrists, private parts, remove filth, wuḍūʾ then full body ×3."
    },
    {
      "id": "fq-wudu-categories",
      "subject": "fiqh",
      "type": "list",
      "title": "When wuḍūʾ is farḍ, wājib, or mandūb",
      "prompt": "List the categories of wuḍūʾ (farḍ, wājib, mandūb) in the book’s order, with the items under each.",
      "answer": "Farḍ:\n1) the ritual prayer\n2) the prostration of recital\n3) touching a verse of the Qurʾān — unless with a non-attached barrier (a worn glove is attached; a glove used as a cloth is unattached)\nWājib:\n1) ṭawāf around the Kaʿba\n2) touching a book of Qurʾānic tafsīr\nMandūb / mustaḥabb:\n- before touching a book of fiqh or the like; renewing wuḍūʾ for another prayer; avoiding disagreement of other schools; before sleep; after waking; after every sin; after laughing out loud outside of ṣalāh.",
      "markPoints": [
        {
          "text": "Farḍ: ṣalāh, sajdat al-tilāwa, touching a Qurʾān verse (barrier rule)",
          "marks": 3
        },
        {
          "text": "Wājib: ṭawāf; touching a tafsīr",
          "marks": 2
        },
        {
          "text": "Mandūb items as listed in the 11/9 notes",
          "marks": 2
        }
      ],
      "marks": 7,
      "sources": [
        "Notes 11/9",
        "Clips #148–#150"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Dz4Deujn4w3hF_gThN3VcndjyB_wkBb8",
        "start": 4940,
        "end": 5169,
        "label": "Class 11/9 · 1:22:20–1:26:09",
        "clipId": "148",
        "clipDriveId": "1Dz4Deujn4w3hF_gThN3VcndjyB_wkBb8"
      },
      "takeaway": "Farḍ: ṣalāh, sajda tilāwa, touch Qurʾān · Wājib: ṭawāf, tafsīr · Mandūb: many."
    },
    {
      "id": "fq-sources",
      "subject": "fiqh",
      "type": "list",
      "title": "Principal sources of Islamic law",
      "prompt": "What are the principal sources of Islamic law? (B1, 6/6 on your paper.)",
      "answer": "Your paper: Qurʾān, ḥadīth, what the ṣaḥāba practiced, ijmāʿ, qiyās, istiḥsān, ʿurf. You scored 6/6. Keep the book’s list and order when you review; do not add unsourced items.",
      "markPoints": [
        {
          "text": "Qurʾān and ḥadīth / Sunna",
          "marks": 2
        },
        {
          "text": "Ijmāʿ and qiyās",
          "marks": 2
        },
        {
          "text": "Other items on your scored list (ṣaḥāba practice, istiḥsān, ʿurf) as the book has them",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Assessment I Fiqh B1 (6/6)"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "The official book list and order were not reprinted in the feedback. Your scored list is the source here.",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Qurʾān, ḥadīth, ṣaḥāba practice, ijmāʿ, qiyās, istiḥsān, ʿurf — 6/6."
    },
    {
      "id": "fq-water",
      "subject": "fiqh",
      "type": "list",
      "title": "Water that may be used for purification",
      "prompt": "List the different sources of water that may be used for ritual purification.",
      "answer": "Your paper (8/8): any natural water, that flows or that is big enough that ripples do not reach the other side; rain, ocean, sea, river, etc. The instructor added: even if it is not big enough, as long as the water is pure, it can be used.",
      "markPoints": [
        {
          "text": "Natural / pure water (rain, sea, river, ocean, and the like)",
          "marks": 4
        },
        {
          "text": "Purity matters; it can be used even if the body of water is not large, so long as the water is pure",
          "marks": 4,
          "tip": "The instructor’s addition to your “big enough” wording."
        }
      ],
      "marks": 8,
      "sources": [
        "Assessment I Fiqh B3 (8/8)",
        "Instructor feedback"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "assessment-i",
      "weak": false,
      "examples": [],
      "takeaway": "Any pure natural water works, even if small (instructor’s addition)."
    },
    {
      "id": "aq-fadl-adl",
      "subject": "aqida",
      "type": "definition",
      "title": "Faḍl vs ʿAdl — Hidāyah and Iḍlāl",
      "prompt": "Distinguish faḍl from ʿadl in Ṭaḥāwiyya, and explain how Allah’s guidance (hidāyah) and misguidance (iḍlāl) work.",
      "answer": "- Faḍl means excess or grace — giving more than is owed or deserved.\n- ʿAdl means justice — fairness, giving nothing extra.\n- Hidāyah (guidance) is an active divine grant from Allah’s faḍl; Allah owes it to no one.\n- Iḍlāl / yuḍillu (misguidance) is from Allah’s ʿadl: it does NOT mean Allah actively pushes someone into sin the way Shayṭān does, but rather that Allah forsakes/leaves them alone (khidhlān).\n- “Sealing the heart” means their beliefs will not change.",
      "markPoints": [
        {
          "text": "Faḍl = excess/grace (giving more than owed); ʿadl = justice/fairness",
          "marks": 2
        },
        {
          "text": "Hidāyah is Allah’s active divine grant (faḍl), not owed to anyone",
          "marks": 1
        },
        {
          "text": "Iḍlāl is Allah’s ʿadl: forsaking/leaving the person alone, not actively pushing them like Shayṭān",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Class 11/30 · 0:12–0:22",
        "Class 12/7 · 0:08–0:19",
        "Class 12/14 · 0:00–0:03"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "198ylcncBhG1QpFr3kHiTczkzDOU3pAbM",
        "start": 475,
        "end": 560,
        "label": "Class 12/7 · 7:55–9:20",
        "clipDriveId": "198ylcncBhG1QpFr3kHiTczkzDOU3pAbM"
      },
      "takeaway": "Faḍl = grace (more than owed) → hidāyah · ʿAdl = justice → iḍlāl (forsaking)."
    },
    {
      "id": "aq-problem-of-evil",
      "subject": "aqida",
      "type": "argument",
      "title": "The Problem of Evil — four premises",
      "prompt": "State the four premises of the atheist Problem of Evil and explain why the objector claims one must be false.",
      "answer": "1) God is omniscient (all-knowing — al-ʿAlīm).\n2) God is omnipotent (all-powerful — al-Qādir).\n3) God is omnibenevolent (all-good — al-Raḥmān).\n4) Evil exists in the world.\n- The objector argues that all four cannot hold simultaneously: if God knows evil exists, has the power to stop it, and is all-good, evil would not exist.\n- Since premise 4 is observable, they claim one of the first three must be false.",
      "markPoints": [
        {
          "text": "Premise 1: God is omniscient (all-knowing)",
          "marks": 1
        },
        {
          "text": "Premise 2: God is omnipotent (all-powerful)",
          "marks": 1
        },
        {
          "text": "Premise 3: God is omnibenevolent (all-good / al-Raḥmān)",
          "marks": 1
        },
        {
          "text": "Premise 4: Evil exists; objector claims (4) is observable so one of (1)–(3) must fail",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Class 11/30 · 0:28–0:35",
        "Class 12/7 · 0:28–0:32"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1uBj98tn1ar-ZJE1R4sL0oNNKfvaj6U4W",
        "start": 1709,
        "end": 1805,
        "label": "Class 11/30 · 28:29–30:05",
        "clipDriveId": "1uBj98tn1ar-ZJE1R4sL0oNNKfvaj6U4W"
      },
      "takeaway": "All-knowing, all-powerful, all-good + evil exists: objector says one must be false."
    },
    {
      "id": "aq-theodicies",
      "subject": "aqida",
      "type": "objection",
      "title": "Islamic responses to the Problem of Evil (Theodicies)",
      "prompt": "Give the three responses taught in class to the Problem of Evil, including the Qurʾānic example and the two categories of harm.",
      "answer": "1) No external obligation binds Allah — if something obligated Him, He would not be God; He does good out of His raḥmah and faḍl.\n2) Pixel vs. picture (greater good / delayed gratification): what looks purely evil in a single moment (the pixel) serves mercy or greater good in the whole picture.\n- Qurʾānic example: Mūsā and Khiḍr (killing the boy looked purely evil to Mūsā, yet protected his pious parents).\n- Also the ḥadīth ʿajaban li-amri al-muʾmin — trials yield patience and reward.\n3) Agential (volitional) vs. natural (non-volitional) harm: volitional evil arises from humans or Shayṭān exercising free will; natural harm serves as tests and greater good.\n- (These reconciliations are called theodicies.)",
      "markPoints": [
        {
          "text": "No external obligation binds Allah; good flows from His raḥmah and faḍl",
          "marks": 2
        },
        {
          "text": "Pixel vs. picture (greater good), illustrated by Mūsā & Khiḍr and ʿajaban li-amri al-muʾmin",
          "marks": 2
        },
        {
          "text": "Agential/volitional harm (free will of humans/Shayṭān) vs. natural/non-volitional harm (tests/greater good)",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Class 12/7 · 0:32–0:49"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1e19PWb3F0x2RJY2EpLfdMG4Zw_ckgZZK",
        "start": 2398,
        "end": 2480,
        "label": "Class 12/7 · 39:58–41:20",
        "clipDriveId": "1e19PWb3F0x2RJY2EpLfdMG4Zw_ckgZZK"
      },
      "takeaway": "No obligation on Allah · pixel vs picture · volitional vs natural harm."
    },
    {
      "id": "aq-divinity-close",
      "subject": "aqida",
      "type": "definition",
      "title": "Closing Divinity attributes (Ṭaḥāwiyya p. 36/40–41)",
      "prompt": "Explain mutaʿālin ʿan al-aḍdād wa-l-andād, the difference between ḥukm and amr, and how Imām al-Ṭaḥāwī closes the Divinity section.",
      "answer": "- Allah transcends opposites (aḍdād, sg. ḍidd) and equals/rivals (andād, sg. nidd).\n- Ḥukm is broader than amr: amr means command specifically, while ḥukm covers ruling, decree, effect, and passing judgment.\n- Allah’s will and decree are irresistible (ghālib — dominant/overpowering), cannot be averted, and occur at the exact moment He wills — neither before nor after.\n- Imām al-Ṭaḥāwī closes the Divinity section with: “We have believed in all of that and have certainty that everything is from Him” (āmannā bi-dhālika kullihi wa ayqannā anna kullan min ʿindihi).",
      "markPoints": [
        {
          "text": "Allah transcends opposites (aḍdād / ḍidd) and equals (andād / nidd)",
          "marks": 1
        },
        {
          "text": "Ḥukm (broader: ruling, decree, effect, judgment) vs. amr (specifically command)",
          "marks": 2
        },
        {
          "text": "Allah’s decree is irresistible (ghālib) and occurs at the exact moment He wills; closes with āmannā bi-dhālika kullihi...",
          "marks": 2
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/9 · 0:00–0:13"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1h6miqpL2vHDhZWh4gNcTP2pg-JzjpmbI",
        "start": 243,
        "end": 315,
        "label": "Class 12/9 · 4:03–5:15",
        "clipDriveId": "1h6miqpL2vHDhZWh4gNcTP2pg-JzjpmbI"
      },
      "takeaway": "Beyond opposites and rivals; ḥukm broader than amr; His will is irresistible."
    },
    {
      "id": "aq-nubuwwah-intro",
      "subject": "aqida",
      "type": "list",
      "title": "Prophethood intro — ʿAbduhu, Nabī vs Rasūl, and Historicity",
      "prompt": "Explain why Ṭaḥāwiyya begins Prophethood with ʿabduhu, why “elected” is a poor translation of muṣṭafā/mujtabā/murtaḍā, the difference between Nabī and Rasūl, and the two skeptical views of historicity.",
      "answer": "1) ʿAbduhu (His servant) comes first because servitude to Allah is the Prophet’s ﷺ highest station of honor and protects against deification.\n2) Muṣṭafā, mujtabā, murtaḍā mean chosen/selected/approved by Allah — NOT “elected” (which implies people voted).\n- When Allah is the fāʿil of ṣallā (ṣallallāhu ʿalayhi wa sallam), it means sending mercy / raising ranks (a verb + particle [ṣilah] shifts meaning, like dhahaba = go vs. dhahaba bi = destroy).\n3) Nabī vs. Rasūl: a Rasūl (pl. rusul) is sent with a new sharīʿah and generally given a scripture (kitāb or ṣuḥuf); a Nabī (pl. anbiyāʾ) affirms an existing law.\n- Every Rasūl is a Nabī, but not every Nabī is a Rasūl.\n4) Historicity (12/14):\n- Non-existence view (Nevo, Lüling) claims Muḥammad ﷺ never existed.\n- Revisionist view accepts he may have existed but claims Islam/Qurʾān/ḥadīth were assembled later by rulers or evolved from non-trinitarian Christianity — contradicted by contemporary non-Muslim documents and carbon-dated manuscripts.",
      "markPoints": [
        {
          "text": "ʿAbduhu = highest honor + protection against deification; muṣṭafā/mujtabā/murtaḍā = chosen, not “elected”",
          "marks": 2
        },
        {
          "text": "Ṣallā with Allah as fāʿil = sending mercy / raising ranks (verb + ṣilah shifts meaning)",
          "marks": 1
        },
        {
          "text": "Rasūl = new sharīʿah + generally scripture (kitāb/ṣuḥuf); Nabī affirms existing law; every Rasūl is a Nabī, not vice versa",
          "marks": 2
        },
        {
          "text": "Historicity: non-existence (Nevo, Lüling) vs. revisionist (late political/Christian synthesis), countered by early non-Muslim texts & carbon-dated manuscripts",
          "marks": 2
        }
      ],
      "marks": 7,
      "sources": [
        "Class 12/9 · 0:16–0:41",
        "Class 12/14 · 0:08–0:26"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "18r9Ml74-bmA_m1YX-nmCGXCpnJICu6lI",
        "start": 2283,
        "end": 2368,
        "label": "Class 12/9 · 38:03–39:28",
        "clipDriveId": "18r9Ml74-bmA_m1YX-nmCGXCpnJICu6lI"
      },
      "takeaway": "ʿAbduhu first · “chosen,” not “elected” · every Rasūl is a Nabī."
    },
    {
      "id": "zad-h10-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 10 — recite",
      "prompt": "Recite ḥadīth 10 aloud and give its translation.",
      "answer": "“The world (dunyā) is a prison for the believer and a paradise/garden for the disbeliever.”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-dunyā sijn al-muʾmin wa jannat al-kāfir",
          "marks": 2
        },
        {
          "text": "Accurate English translation",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/1 · 1:00–1:05"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
      "arabicNote": "Standard vocalized text of the ḥadīth taught on 12/1 (confirm against Zād al-Ṭālibīn).",
      "words": [
        "الدُّنْيَا",
        "سِجْنُ",
        "الْمُؤْمِنِ",
        "وَجَنَّةُ",
        "الْكَافِرِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1kRy5Zg_I-pHZMGXXKjLad3D0sQFyP-su",
        "start": 3745,
        "end": 3845,
        "label": "Class 12/1 · 1:02:25–1:04:05",
        "clipDriveId": "1kRy5Zg_I-pHZMGXXKjLad3D0sQFyP-su"
      },
      "takeaway": "The dunyā is a prison for the believer and a paradise for the disbeliever."
    },
    {
      "id": "zad-h10-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 10 — commentary (prison vs. paradise)",
      "prompt": "Explain why the dunyā is a prison for the believer and a paradise for the disbeliever, as taught in class.",
      "answer": "1) Relative to the Ākhirah: compared to the eternal bliss awaiting the believer in Jannah, this world is like a prison; compared to the punishment awaiting the disbeliever, this world is like a garden.\n2) Moral boundaries & obedience: the believer lives within Allah’s boundaries — restraining desires and obeying the Sharīʿah — and as īmān deepens, longs to leave the dunyā and meet Allah.\n- The disbeliever has no divine moral boundaries restraining their desires and wants to stay here forever.",
      "markPoints": [
        {
          "text": "Compared to the Ākhirah (Jannah vs. Hellfire), dunyā is a prison for the believer and a garden for the disbeliever",
          "marks": 2
        },
        {
          "text": "Believer lives under divine obedience/boundaries and longs to meet Allah; disbeliever follows desires without divine boundaries",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Class 12/1 · 1:02–1:20"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1kRy5Zg_I-pHZMGXXKjLad3D0sQFyP-su",
        "start": 3745,
        "end": 3845,
        "label": "Class 12/1 · 1:02:25–1:04:05",
        "clipDriveId": "1kRy5Zg_I-pHZMGXXKjLad3D0sQFyP-su"
      },
      "takeaway": "Relative to the Ākhirah, and because the believer lives within Allah’s boundaries."
    },
    {
      "id": "zad-h11-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 11 — recite",
      "prompt": "Recite ḥadīth 11 aloud and give its translation.",
      "answer": "“The upper hand is better than the lower hand.”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-yadu al-ʿulyā khayrun min al-yadi al-suflā",
          "marks": 2
        },
        {
          "text": "Accurate English translation",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/3 · 0:39–0:44"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى",
      "arabicNote": "Standard vocalized text of the ḥadīth taught on 12/3 (confirm against Zād al-Ṭālibīn).",
      "words": [
        "الْيَدُ",
        "الْعُلْيَا",
        "خَيْرٌ",
        "مِنَ",
        "الْيَدِ",
        "السُّفْلَى"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1KgL2G4jkhAHqb8iYLBaNDY9f0WX2S8hw",
        "start": 2383,
        "end": 2485,
        "label": "Class 12/3 · 39:43–41:25",
        "clipDriveId": "1KgL2G4jkhAHqb8iYLBaNDY9f0WX2S8hw"
      },
      "takeaway": "The upper hand is better than the lower hand."
    },
    {
      "id": "zad-h11-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 11 — commentary & grammar notes",
      "prompt": "Explain the meaning of “upper hand” vs. “lower hand”, plus the grammar/ṣarf points highlighted in class.",
      "answer": "Meaning:\n- The upper hand is the giving/generous hand; the lower hand is the receiving/begging hand.\n- Giving is universally recognized across cultures as noble — a fiṭrī (natural) attraction toward generosity.\nGrammar/Ṣarf notes:\n- Why al-ʿulyā and al-suflā are feminine (pattern fuʿlā, feminine ism al-tafḍīl): yad (hand) is feminine because paired body parts are generally feminine in Arabic.\n- Khayrun (and sharrun) are shortened ism al-tafḍīl forms (originally akhyaru / asharru), used here with min for comparison.",
      "markPoints": [
        {
          "text": "Upper hand = giving hand; lower hand = receiving hand; fiṭrī/universal nobility in generosity",
          "marks": 2
        },
        {
          "text": "Yad is feminine (paired body part), so al-ʿulyā / al-suflā take feminine ism al-tafḍīl (fuʿlā)",
          "marks": 2
        },
        {
          "text": "Khayrun (and sharrun) are shortened ism al-tafḍīl forms used with min",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/3 · 0:39–0:44, 0:52–0:58"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1KgL2G4jkhAHqb8iYLBaNDY9f0WX2S8hw",
        "start": 2383,
        "end": 2485,
        "label": "Class 12/3 · 39:43–41:25",
        "clipDriveId": "1KgL2G4jkhAHqb8iYLBaNDY9f0WX2S8hw"
      },
      "takeaway": "Upper = giving hand, lower = receiving; yad is feminine, so ʿulyā/suflā."
    },
    {
      "id": "zad-h12-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 12 — recite",
      "prompt": "Recite ḥadīth 12 aloud and give its translation.",
      "answer": "“Purification is half (a large portion) of faith (īmān).”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-ṭuhūru shaṭru al-īmān",
          "marks": 2
        },
        {
          "text": "Accurate translation (half / large portion of faith)",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/3 · 0:44–0:48"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الطُّهُورُ شَطْرُ الْإِيمَانِ",
      "arabicNote": "Standard vocalized text of the ḥadīth taught on 12/3 (confirm against Zād al-Ṭālibīn).",
      "words": [
        "الطُّهُورُ",
        "شَطْرُ",
        "الْإِيمَانِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1GQyGawCYXKYEYHvi_-b_xrF2g28mPAnK",
        "start": 2685,
        "end": 2780,
        "label": "Class 12/3 · 44:45–46:20",
        "clipDriveId": "1GQyGawCYXKYEYHvi_-b_xrF2g28mPAnK"
      },
      "takeaway": "Purification is half (a large portion) of faith."
    },
    {
      "id": "zad-h12-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 12 — commentary (shaṭr & īmān)",
      "prompt": "Explain the nuance of shaṭr and how īmān is used in this ḥadīth.",
      "answer": "Shaṭr is commonly translated as “half,” and linguistically means a portion — specifically a large portion/chunk depending on context. Here īmān refers not only to inward belief but encompasses outward righteous actions (aʿmāl, such as ṣalāh, which requires purification), making purification a major pillar of practical faith.",
      "markPoints": [
        {
          "text": "Shaṭr = a large portion / half depending on context",
          "marks": 1
        },
        {
          "text": "Īmān here includes outward actions (aʿmāl), so purification is a major part of practical faith",
          "marks": 2
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/3 · 0:44–0:48"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1GQyGawCYXKYEYHvi_-b_xrF2g28mPAnK",
        "start": 2685,
        "end": 2780,
        "label": "Class 12/3 · 44:45–46:20",
        "clipDriveId": "1GQyGawCYXKYEYHvi_-b_xrF2g28mPAnK"
      },
      "takeaway": "Shaṭr = a large portion; īmān here includes outward actions like ṣalāh."
    },
    {
      "id": "zad-h13-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 13 — recite",
      "prompt": "Recite ḥadīth 13 aloud and give its translation.",
      "answer": "“The bell is the musical instruments of Shayṭān.”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-jarasu mazāmīru al-shayṭān",
          "marks": 2
        },
        {
          "text": "Accurate English translation",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/15 · 0:53–0:55"
      ],
      "flags": [
        "uncertain"
      ],
      "flagNote": "12/15 briefly reviewed this ḥadīth’s meaning; confirm exact Arabic wording in Zād al-Ṭālibīn.",
      "arabic": "الْجَرَسُ مَزَامِيرُ الشَّيْطَانِ",
      "arabicNote": "Standard vocalized text matching the 12/15 discussion of bells and musical instruments; confirm against Zād al-Ṭālibīn.",
      "words": [
        "الْجَرَسُ",
        "مَزَامِيرُ",
        "الشَّيْطَانِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "12boKvjzrqqn_FRstvL2kbJb79q6OdTlP",
        "start": 3234,
        "end": 3290,
        "label": "Class 12/15 · 53:54–54:50",
        "clipDriveId": "12boKvjzrqqn_FRstvL2kbJb79q6OdTlP"
      },
      "takeaway": "The bell is the musical instrument of Shayṭān."
    },
    {
      "id": "zad-h13-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 13 — commentary (bells & musical instruments)",
      "prompt": "Why does the ḥadīth single out bells?",
      "answer": "Bells are used as a representative example for musical instruments in general — because they were among the most prominent and public musical sounds of that era.",
      "markPoints": [
        {
          "text": "Bells represent musical instruments in general",
          "marks": 1
        },
        {
          "text": "Singled out as the most prominent/public musical sound of the time",
          "marks": 1
        }
      ],
      "marks": 2,
      "sources": [
        "Class 12/15 · 0:53–0:55"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "12boKvjzrqqn_FRstvL2kbJb79q6OdTlP",
        "start": 3234,
        "end": 3290,
        "label": "Class 12/15 · 53:54–54:50",
        "clipDriveId": "12boKvjzrqqn_FRstvL2kbJb79q6OdTlP"
      },
      "takeaway": "Bells stand for musical instruments in general — the most public sound then."
    },
    {
      "id": "zad-h14-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 14 — recite",
      "prompt": "Recite ḥadīth 14 aloud and give its word-by-word translation.",
      "answer": "“The one who initiates salām is free from arrogance (pride).”\nWord by word: al-bādiʾu = the one who starts/initiates; bi-l-salāmi = with salām; barīʾun = free / innocent; min al-kibr = from pride/arrogance.",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-bādiʾu bi-l-salāmi barīʾun min al-kibr",
          "marks": 2
        },
        {
          "text": "Word-by-word gloss: al-bādiʾu (starter), barīʾun (free/innocent), al-kibr (pride/arrogance)",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Class 12/15 · 0:56–1:00"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْبَادِئُ بِالسَّلَامِ بَرِيءٌ مِنَ الْكِبْرِ",
      "arabicNote": "Standard vocalized text of the ḥadīth taught on 12/15 (confirm against Zād al-Ṭālibīn).",
      "words": [
        "الْبَادِئُ",
        "بِالسَّلَامِ",
        "بَرِيءٌ",
        "مِنَ",
        "الْكِبْرِ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1U8zVblJ7VL5x1xcW610KZv_VdDzx_OIB",
        "start": 3352,
        "end": 3460,
        "label": "Class 12/15 · 55:52–57:40",
        "clipDriveId": "1U8zVblJ7VL5x1xcW610KZv_VdDzx_OIB"
      },
      "takeaway": "The one who initiates salām is free from arrogance."
    },
    {
      "id": "zad-h14-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 14 — commentary & etiquettes of salām",
      "prompt": "Explain why initiating salām frees one from kibr, and list the key etiquettes of salām taught in class.",
      "answer": "Why free from kibr:\n- Someone who initiates salām does not view the other person as beneath them, nor greeting them as beneath themselves.\n- The Prophet ﷺ consistently strove to give salām first — even when Companions tried to beat him to it.\nEtiquettes taught:\n1) Passerby gives salām to those sitting; one entering a room gives salām to those inside.\n2) Give salām even to someone who dislikes you (doing iḥsān to one who is unkind is a sign of īmān).\n3) Replying to salām (radd al-salām) is wājib.\n4) Do not abbreviate salām in messages — write/say it properly and in full.",
      "markPoints": [
        {
          "text": "Does not consider others beneath them; Prophet ﷺ always initiated salām first",
          "marks": 2
        },
        {
          "text": "Passerby greets seated; entrant greets those inside; greet even those who dislike you",
          "marks": 2
        },
        {
          "text": "Replying to salām is wājib; do not abbreviate salām",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/15 · 0:56–1:17"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1U8zVblJ7VL5x1xcW610KZv_VdDzx_OIB",
        "start": 3352,
        "end": 3460,
        "label": "Class 12/15 · 55:52–57:40",
        "clipDriveId": "1U8zVblJ7VL5x1xcW610KZv_VdDzx_OIB"
      },
      "takeaway": "Initiating shows no pride; reply is wājib; give salām first and never abbreviate it."
    },
    {
      "id": "zad-h15-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 15 — recite",
      "prompt": "Recite ḥadīth 15 aloud and give its translation.",
      "answer": "“The toothstick (siwāk) is purification (or a tool of purification) for the mouth and pleasing to the Lord.”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-siwāku maṭharatun (or miṭharatun) li-l-fami marḍātun li-l-rabb",
          "marks": 2
        },
        {
          "text": "Accurate English translation",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/17 · 0:48–0:52"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ",
      "arabicNote": "Standard vocalized text; class notes both maṭharatun (maṣdar mīmī) and miṭharatun (ism al-ālah).",
      "words": [
        "السِّوَاكُ",
        "مَطْهَرَةٌ",
        "لِلْفَمِ",
        "مَرْضَاةٌ",
        "لِلرَّبِّ"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1ZzxJ4W--PDGPA5iT7x27VcMF6RotzXjO",
        "start": 2960,
        "end": 3075,
        "label": "Class 12/17 · 49:20–51:15",
        "clipDriveId": "1ZzxJ4W--PDGPA5iT7x27VcMF6RotzXjO"
      },
      "takeaway": "The siwāk purifies the mouth and is pleasing to the Lord."
    },
    {
      "id": "zad-h15-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 15 — commentary (ṣarf readings, pedagogy, taʿlīq)",
      "prompt": "Contrast the two vocalizations (miṭharah vs. maṭharah), note the Prophetic teaching method, and explain Bukhārī’s taʿlīq.",
      "answer": "1) Two ṣarf readings:\n- miṭharatun (kasrah on mīm, pattern mifʿalah) is ism al-ālah = “the tool of purification” for the mouth (with mirḍātun = tool of pleasing the Lord).\n- Maṭharatun (fatḥah on mīm) is a maṣdar mīmī = “purification” of the mouth and “pleasure” of the Lord.\n2) Prophetic pedagogy: incentivizing good habits with BOTH dunyā benefit (clean mouth) and ākhirah benefit (pleasing Allah).\n3) Uṣūl al-Ḥadīth note: Imām al-Bukhārī cites this as a taʿlīq (suspended narration without a full chain) in chapter headings — he does not use taʿlīq for the main narrations of his chapters.",
      "markPoints": [
        {
          "text": "Miṭharah = ism al-ālah (tool of purification) vs. maṭharah = maṣdar mīmī (purification)",
          "marks": 2
        },
        {
          "text": "Prophetic pedagogy: dual incentive of dunyā benefit + ākhirah benefit",
          "marks": 1
        },
        {
          "text": "Bukhārī taʿlīq = narration without chain, used in chapter headings rather than main chapter body",
          "marks": 1
        }
      ],
      "marks": 4,
      "sources": [
        "Class 12/17 · 0:48–0:56"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1ZzxJ4W--PDGPA5iT7x27VcMF6RotzXjO",
        "start": 2960,
        "end": 3075,
        "label": "Class 12/17 · 49:20–51:15",
        "clipDriveId": "1ZzxJ4W--PDGPA5iT7x27VcMF6RotzXjO"
      },
      "takeaway": "Miṭhara = tool (ism al-ālah) · maṭhara = purification (maṣdar mīmī); dunyā + ākhirah."
    },
    {
      "id": "zad-h16-recite",
      "subject": "zad",
      "type": "recite",
      "title": "Ḥadīth 16 — recite",
      "prompt": "Recite ḥadīth 16 aloud and give its translation.",
      "answer": "“Backbiting (ghībah) is worse (more severe) than adultery/fornication (zinā).”",
      "markPoints": [
        {
          "text": "Recite the Arabic: al-ghībatu ashaddu min al-zinā",
          "marks": 2
        },
        {
          "text": "Accurate English translation",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/17 · 0:56–1:01"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "الْغِيبَةُ أَشَدُّ مِنَ الزِّنَا",
      "arabicNote": "Standard vocalized text of the ḥadīth taught on 12/17 (confirm against Zād al-Ṭālibīn).",
      "words": [
        "الْغِيبَةُ",
        "أَشَدُّ",
        "مِنَ",
        "الزِّنَا"
      ],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Ga9FpsuY4HDYH3uxTfM_DEqIS5V70Qz6",
        "start": 3476,
        "end": 3578,
        "label": "Class 12/17 · 57:56–59:38",
        "clipDriveId": "1Ga9FpsuY4HDYH3uxTfM_DEqIS5V70Qz6"
      },
      "takeaway": "Backbiting (ghībah) is worse than zinā."
    },
    {
      "id": "zad-h16-commentary",
      "subject": "zad",
      "type": "commentary",
      "title": "Ḥadīth 16 — commentary (definition of ghībah & why worse than zinā)",
      "prompt": "Give the Prophetic definition of ghībah, explain why it is described as worse than zinā, and note the general principle about talking about people.",
      "answer": "- Definition of ghībah: dhikruka akhāka bi-mā yakrah — mentioning anything about your Muslim brother in his absence that he would dislike (even if true; if false, it is buhtān/slander; if carrying tales to cause discord, namīmah).\n- Why worse than zinā: A person who commits zinā generally recognizes it as a major ḥarām sin and feels guilt/repents, whereas backbiting is normalized and casually rationalized (and violates another person’s honor).\n- Six scholarly exceptions exist and will be covered next session.\n- General rule: refrain from talking about other people altogether.",
      "markPoints": [
        {
          "text": "Prophetic definition: dhikruka akhāka bi-mā yakrah (mentioning what your brother dislikes)",
          "marks": 2
        },
        {
          "text": "Why worse than zinā: perpetrator of zinā knows it is ḥarām, whereas ghībah is normalized/rationalized",
          "marks": 2
        },
        {
          "text": "Distinguish ghībah, buhtān, and namīmah; refrain from talking about people",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/17 · 0:56–1:15"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Ga9FpsuY4HDYH3uxTfM_DEqIS5V70Qz6",
        "start": 3476,
        "end": 3578,
        "label": "Class 12/17 · 57:56–59:38",
        "clipDriveId": "1Ga9FpsuY4HDYH3uxTfM_DEqIS5V70Qz6"
      },
      "takeaway": "Ghībah = disliked talk about your brother in his absence; it gets normalized."
    },
    {
      "id": "lg-damair-plural",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Plural pronouns (ḍamāʾir) & past-tense verbs (L15)",
      "prompt": "List the detached pronouns (ḍamāʾir) learned through Lesson 15, plus the plural feminine attached pronoun and past-tense verb examples.",
      "answer": "Detached pronouns learned so far:\n- 3rd person: huwa (he), hiya (she), hum (they, m.), hunna (they, f.)\n- 2nd person: anta (you, m.sg.), anti (you, f.sg.), antum (you, m.pl.), antunna (you, f.pl.)\n- 1st person: anā (I), naḥnu (we)\nAttached & past-tense examples from class:\n- Ayna akhūkunna? (“Where is your [f.pl.] brother?” — note English “your” doesn’t show plural feminine, Arabic -kunna does.)\n- Ayna dhahabtum yā ikhwānu? Dhahabnā ilā al-sūqi. (“Where did you [m.pl.] go, O brothers? We went to the market.”)",
      "markPoints": [
        {
          "text": "All 10 detached pronouns: huwa/hiya/hum/hunna, anta/anti/antum/antunna, anā/naḥnu",
          "marks": 2
        },
        {
          "text": "Attached -kunna (e.g., ayna akhūkunna?) and past-tense plural verbs (dhahabtum / dhahabnā)",
          "marks": 2
        }
      ],
      "marks": 4,
      "sources": [
        "Class 12/8 · 0:50–1:05",
        "Class 12/9 · 1:12–1:24"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هُوَ · هِيَ · هُمْ · هُنَّ · أَنْتَ · أَنْتِ · أَنْتُمْ · أَنْتُنَّ · أَنَا · نَحْنُ",
      "arabicNote": "Standard vocalized pronoun list reviewed in 12/9.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [
        "أَيْنَ أَخُوكُنَّ؟ — Where is your (f.pl.) brother?",
        "أَيْنَ ذَهَبْتُمْ يَا إِخْوَانُ؟ ذَهَبْنَا إِلَى السُّوقِ — Where did you go, O brothers? We went to the market."
      ],
      "listen": {
        "driveId": "1B9K-qG3bxd2nqHzANGBmhBxoj5dMBWo9",
        "start": 4948,
        "end": 4988,
        "label": "Class 12/9 · 1:22:28–1:23:08",
        "clipDriveId": "1B9K-qG3bxd2nqHzANGBmhBxoj5dMBWo9"
      },
      "takeaway": "hum/hunna · antum/antunna · -kunna = your (f.pl.) · dhahabtum / dhahabnā."
    },
    {
      "id": "lg-nonhuman-plural",
      "subject": "lughah",
      "type": "rule-examples",
      "title": "Non-human broken plurals — treated as singular feminine (L16)",
      "prompt": "State the rule for non-human (ghayr ʿāqil) broken plurals and contrast a non-human plural sentence with a human plural sentence.",
      "answer": "Rule: Every broken plural (jamʿ mukassar) of a non-intellectual / non-human being (ghayr ʿāqil) is treated grammatically as SINGULAR FEMININE — even when its singular is masculine.\n- It takes hādhihi, tilka, hiya, and a singular feminine adjective.\nNon-human example:\n- Hādhā kitābun jadīdun, huwa min Baljīkā → Plural: Hādhihi kutubun jadīdatun, hiya min Baljīkā (NOT hāʾulāʾi, NOT jududun, NOT hum).\n- Also: al-nujūmu jamīlatun; hādhihi anhārun; tilka sayyārātun.\nHuman contrast:\n- Hādhā ṭālibun jadīdun → Plural: Hāʾulāʾi ṭullābun jududun, hum min Baljīkā; ulāʾika ṭullābun (NOT tilka ṭullābun).",
      "markPoints": [
        {
          "text": "Rule: jamʿ mukassar of non-human/non-intellectual beings is treated as singular feminine",
          "marks": 2
        },
        {
          "text": "Uses hādhihi / tilka / hiya + singular feminine adjective (e.g., hādhihi kutubun jadīdatun, hiya min Baljīkā)",
          "marks": 2
        },
        {
          "text": "Human plurals use hāʾulāʾi / ulāʾika / hum + plural adjective (e.g., ulāʾika ṭullābun, NOT tilka)",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/15 · 0:25–0:35",
        "Class 12/17 · 1:28–1:50"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "هَذِهِ كُتُبٌ جَدِيدَةٌ، هِيَ مِنْ بَلْجِيكَا",
      "arabicNote": "Standard vocalized example from Madinah Book 1 L16 (12/15).",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [
        "هَذِهِ كُتُبٌ جَدِيدَةٌ — These are new books (non-human → singular feminine)",
        "هَؤُلَاءِ طُلَّابٌ جُدُدٌ — These are new students (human → plural)",
        "النُّجُومُ جَمِيلَةٌ — The stars are beautiful"
      ],
      "listen": {
        "driveId": "1MLm67U5c45DYk8wO-yl2PwUvc40FG9zk",
        "start": 1543,
        "end": 1658,
        "label": "Class 12/15 · 25:43–27:38",
        "clipDriveId": "1MLm67U5c45DYk8wO-yl2PwUvc40FG9zk"
      },
      "takeaway": "Non-human broken plurals act as singular feminine: hādhihi kutubun jadīdatun."
    },
    {
      "id": "lg-liman-hadhihi",
      "subject": "lughah",
      "type": "trap",
      "title": "Translation trap — li-man hādhihi al-aqlāmu?",
      "prompt": "Translate li-man hādhihi al-aqlāmu yā Muḥammadu? accurately and explain why you must keep hādhihi al-aqlāmu together.",
      "answer": "“To whom do these pens belong, O Muhammad?” (or “For whom are these pens, O Muhammad?”).\nTrap: Do not break hādhihi al-aqlāmu apart as “Whose pens are these?” — hādhihi (ism ishārah) + al-aqlāmu (definite mushār ilayh) form one single phrase (“these pens”), and al-aqlāmu takes hādhihi because it is a non-human broken plural.",
      "markPoints": [
        {
          "text": "Translate keeping “these pens” together: “To whom do these pens belong / For whom are these pens?”",
          "marks": 2
        },
        {
          "text": "Reason: hādhihi (ism ishārah) + al-aqlāmu (definite mushār ilayh) stay together as one phrase",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/15 · 0:21–0:24"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "لِمَنْ هَذِهِ الْأَقْلَامُ يَا مُحَمَّدُ؟",
      "arabicNote": "Standard vocalized sentence from L16 exercise (12/15).",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1MLm67U5c45DYk8wO-yl2PwUvc40FG9zk",
        "start": 1543,
        "end": 1658,
        "label": "Class 12/15 · 25:43–27:38",
        "clipDriveId": "1MLm67U5c45DYk8wO-yl2PwUvc40FG9zk"
      },
      "takeaway": "“To whom do these pens belong?” — hādhihi al-aqlāmu is one phrase."
    },
    {
      "id": "sf-l15-tafdil",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 15 — ism al-tafḍīl (comparative / superlative, oral)",
      "prompt": "Recite the masculine and feminine patterns of ism al-tafḍīl aloud, and name the two shortened irregular forms taught in class.",
      "answer": "Masculine: afʿalu (sg.), afʿalāni (dual), afʿalūna (sound pl.) [plus broken plural afāʿilu].\nFeminine: fuʿlā (sg.), fuʿlayāni (dual), fuʿlayātun (sound pl.) — seen in Ḥadīth 11: al-ʿulyā (uppermost) and al-suflā (lowest).\nIrregular shortened forms: khayrun (from akhyaru, better/best) and sharrun (from asharru, worse/worst), shortened due to constant usage.",
      "markPoints": [
        {
          "text": "Masculine: afʿalu, afʿalāni, afʿalūna",
          "marks": 2
        },
        {
          "text": "Feminine: fuʿlā, fuʿlayāni, fuʿlayātun (e.g., al-ʿulyā, al-suflā)",
          "marks": 2
        },
        {
          "text": "Shortened irregulars: khayrun (akhyaru) and sharrun (asharru)",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/3 · 0:56–0:58, 1:30–1:35"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "أَفْعَلُ · أَفْعَلَانِ · أَفْعَلُونَ | فُعْلَى · فُعْلَيَانِ · فُعْلَيَاتٌ",
      "arabicNote": "Standard vocalized patterns from 12/3 oral drill.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1o9bmFSO8oD4gYIlpII6ucBviX2d8PioG",
        "start": 5398,
        "end": 5460,
        "label": "Class 12/3 · 1:29:58–1:31:00",
        "clipDriveId": "1o9bmFSO8oD4gYIlpII6ucBviX2d8PioG"
      },
      "takeaway": "Comparative: afʿal (m.) / fuʿlā (f.); khayr and sharr are shortened forms."
    },
    {
      "id": "sf-form1-six-abwab",
      "subject": "sarf",
      "type": "grid",
      "title": "Lesson 16 — Verb Form I (Thulāthī Mujarrad) six abwāb (Table 16.1)",
      "prompt": "Explain why 3 × 3 = 9 theoretical past/present combinations reduce to 6 valid Form I abwāb, list all 6, and state the Form I passive present pattern.",
      "answer": "- Form I (base letters only) has 3 active past patterns (faʿala, faʿila, faʿula) and 3 active present patterns (yafʿalu, yafʿilu, yafʿulu).\n- With present-tense prefix letters a-t-y-n (ataynā) always carrying a fatḥah in Form I.\n- Of 9 theoretical combinations, 3 are cancelled, leaving 6 valid abwāb (Table 16.1 — required to memorize):\n1–3) faʿala → yafʿalu, yafʿilu, yafʿulu (all three work)\n4–5) faʿila → yafʿalu, yafʿilu (faʿila/yafʿulu does NOT work)\n6) faʿula → yafʿulu ONLY (faʿula/yafʿalu and faʿula/yafʿilu do NOT work)\n- Passive present (majhūl) of Form I is ALWAYS yufʿalu regardless of bāb.",
      "markPoints": [
        {
          "text": "3 active past (faʿala/faʿila/faʿula) × 3 active present (yafʿalu/yafʿilu/yafʿulu); prefix letters ataynā take fatḥah",
          "marks": 2
        },
        {
          "text": "6 valid abwāb: faʿala (all 3), faʿila (yafʿalu & yafʿilu only), faʿula (yafʿulu only)",
          "marks": 3
        },
        {
          "text": "Form I passive present is always yufʿalu",
          "marks": 1
        }
      ],
      "marks": 6,
      "sources": [
        "Class 12/3 · 1:35–1:47"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "فَعَلَ (يَفْعَلُ / يَفْعِلُ / يَفْعُلُ) · فَعِلَ (يَفْعَلُ / يَفْعِلُ) · فَعُلَ (يَفْعُلُ)",
      "arabicNote": "Table 16.1 six valid Form I abwāb taught on 12/3.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1gMNtQbXICOrfvBARgGX9R280IijJzzAK",
        "start": 6255,
        "end": 6330,
        "label": "Class 12/3 · 1:44:15–1:45:30",
        "clipDriveId": "1gMNtQbXICOrfvBARgGX9R280IijJzzAK"
      },
      "takeaway": "9 combinations − 3 impossible = 6 abwāb; Form I passive present is always yufʿalu."
    },
    {
      "id": "sf-karuma-intransitive",
      "subject": "sarf",
      "type": "rule-examples",
      "title": "Bāb faʿula / yafʿulu (karuma) — intrinsic traits & no passive",
      "prompt": "What type of meaning do verbs on the pattern faʿula (like karuma) carry, and why can they never take a passive (majhūl) form?",
      "answer": "Verbs on the pattern faʿula / yafʿulu (such as karuma, to be noble) express permanent, intrinsic qualities/traits. Because of this, they are always INTRANSITIVE — they take only a subject (fāʿil) and never a direct object (mafʿūl bihi). Without an object, they cannot be made passive (majhūl).",
      "markPoints": [
        {
          "text": "Faʿula pattern denotes permanent/intrinsic qualities (e.g., karuma = to be noble)",
          "marks": 1
        },
        {
          "text": "Always intransitive (subject only, no direct object), so it never has a passive (majhūl) form",
          "marks": 2
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/8 · 0:23–0:30"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": "كَرُمَ يَكْرُمُ",
      "arabicNote": "Model verb for bāb faʿula/yafʿulu discussed on 12/8.",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1gMNtQbXICOrfvBARgGX9R280IijJzzAK",
        "start": 6255,
        "end": 6330,
        "label": "Class 12/3 · 1:44:15–1:45:30",
        "clipDriveId": "1gMNtQbXICOrfvBARgGX9R280IijJzzAK"
      },
      "takeaway": "Faʿula verbs = permanent traits, always intransitive, so never passive."
    },
    {
      "id": "fq-tayammum",
      "subject": "fiqh",
      "type": "list",
      "title": "Tayammum — sharʿī mile, cold, wounds, and Janāzah/ʿĪd",
      "prompt": "Give the sharʿī mile distance for tayammum, the rulings for extreme cold, wounds (<50% vs. >50%), and fear of missing Janāzah/ʿĪd, plus lāḥiq vs. masbūq.",
      "answer": "1) Distance from water: 1 sharʿī (Hāshimī) mile = 1.86 km (1.16 English miles).\n2) Extreme cold: water is frozen or so cold that using it would cause death or sickness.\n3) Wounds: if less than half the body is wounded, wash healthy limbs and wipe over wounds (or skip if harmful); if the MAJORITY (>50%) of the body is wounded, perform tayammum (fiqh maxim: the majority takes the ruling of the whole).\n4) Fear of missing Janāzah or ʿĪd prayer (NOT Jumuʿah or regular farḍ): tayammum is permitted because Janāzah and ʿĪd have no makeup (qaḍāʾ).\n5) Two prayer terms noted: masbūq (a latecomer who joins the congregation after missing rakʿahs) and lāḥiq.",
      "markPoints": [
        {
          "text": "1 sharʿī mile = 1.86 km / 1.16 English miles",
          "marks": 1
        },
        {
          "text": "Extreme cold: frozen water or risk of death/sickness",
          "marks": 1
        },
        {
          "text": "Wounds: <50% wash healthy + wipe wounds; >50% (majority) → tayammum (majority = whole)",
          "marks": 2
        },
        {
          "text": "Permitted for fear of missing Janāzah or ʿĪd (no qaḍāʾ), NOT Jumuʿah/farḍ; note masbūq & lāḥiq",
          "marks": 2
        }
      ],
      "marks": 6,
      "sources": [
        "Class 11/30 · 1:30–1:47",
        "Class 12/3 · 1:00–1:04"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1cwjsSUDYwUIfDOHT6_M1AUXwojzxJ8OJ",
        "start": 5390,
        "end": 5480,
        "label": "Class 11/30 · 1:29:50–1:31:20",
        "clipDriveId": "1cwjsSUDYwUIfDOHT6_M1AUXwojzxJ8OJ"
      },
      "takeaway": "1 sharʿī mile = 1.86 km; majority wounded → tayammum; Janāzah/ʿĪd fear allowed."
    },
    {
      "id": "fq-khuffayn",
      "subject": "fiqh",
      "type": "list",
      "title": "Wiping over leather socks (al-masḥ ʿalā al-khuffayn)",
      "prompt": "State who may wipe over khuffs, the durations for resident vs. traveler, the wuḍūʾ timing rule, the sunnah manner of wiping, and key nullifiers.",
      "answer": "1) Who: Permissible for both men and women, whether resident (muqīm) or traveler (musāfir).\n2) Duration: Resident = 24 hours (1 complete day and night); Traveler = 72 hours (3 complete days and nights).\n3) Wuḍūʾ timing: It is NOT a condition to finish the entire wuḍūʾ before putting on khuffs — washing both feet, putting on khuffs, and then completing wuḍūʾ is valid (provided no ḥadath intervenes).\n4) Sunnah manner: Start from the TOES with fingers spread apart and wipe ONCE toward the shin (not ankle to toes).\n5) Key nullifiers: Expiration of the time period (exception: severe winter cold where removing them risks frostbite/harm), most of one foot leaving a khuff, etc.",
      "markPoints": [
        {
          "text": "Men & women, resident (24 hrs / 1 day & night) and traveler (72 hrs / 3 days & nights)",
          "marks": 2
        },
        {
          "text": "Washing feet, wearing khuffs, then completing wuḍūʾ is valid if no ḥadath intervenes",
          "marks": 1
        },
        {
          "text": "Sunnah: start at toes with fingers spread, wipe once toward shin",
          "marks": 1
        },
        {
          "text": "Nullifiers: time expiration (except severe cold/harm), most of one foot leaving khuff",
          "marks": 1
        }
      ],
      "marks": 5,
      "sources": [
        "Class 12/3 · 1:05–1:29 (Ascent to Felicity)"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "19SWhX8ugQrN0oQ2RV_qJRZgXxKROb0uV",
        "start": 4252,
        "end": 4332,
        "label": "Class 12/3 · 1:10:52–1:12:12",
        "clipDriveId": "19SWhX8ugQrN0oQ2RV_qJRZgXxKROb0uV"
      },
      "takeaway": "Resident 24 h, traveler 72 h; wipe toes → shin once; time expiry ends it."
    },
    {
      "id": "fq-jabirah",
      "subject": "fiqh",
      "type": "definition",
      "title": "Wiping over bandages & casts (jabīrah)",
      "prompt": "What is the ruling for a wound with a bandage or cast during wuḍūʾ/ghusl, and is niyyah required?",
      "answer": "Wipe over the bandage or cast instead of removing it. If the wound is so severe that even wiping over the bandage causes harm, leave that area unwashed. No intention (niyyah) is required for wiping over a cast/bandage (nor for wuḍūʾ itself).",
      "markPoints": [
        {
          "text": "Wipe over the bandage/cast; if wiping causes harm, leave it unwashed",
          "marks": 2
        },
        {
          "text": "No niyyah (intention) is required for wiping over a cast/bandage or for wuḍūʾ",
          "marks": 1
        }
      ],
      "marks": 3,
      "sources": [
        "Class 12/10 · 1:00–1:05"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1Er0X1pHyIfYAATCPe_jGx2chVFhA1JQo",
        "start": 3590,
        "end": 3655,
        "label": "Class 12/10 · 59:50–1:00:55",
        "clipDriveId": "1Er0X1pHyIfYAATCPe_jGx2chVFhA1JQo"
      },
      "takeaway": "Wipe over the bandage or cast; no niyyah needed."
    },
    {
      "id": "fq-hayd-nifas-madhur",
      "subject": "fiqh",
      "type": "list",
      "title": "Ḥayḍ, Nifās, Istiḥāḍah, and the Maʿdhūr",
      "prompt": "State what is unlawful during ḥayḍ/nifās, the minimum ṭuhr and maximum nifās durations, what counts as istiḥāḍah, and the four conditions of a maʿdhūr.",
      "answer": "1) Unlawful during ḥayḍ & nifās: prayer (NOT made up), fasting (MUST be made up), sexual intercourse, entering a mosque (even to pass through — courtyards, washrooms, and non-masjid women’s halls are excluded), reciting or touching the Qurʾān.\n2) Minimum ṭuhr (purity between menstrual cycles): 15 days (360 complete hours); bleeding during those 15 days is istiḥāḍah.\n3) Maximum nifās (postnatal bleeding): 40 days; bleeding past 40 days is istiḥāḍah. Nifās carries the same rulings as ḥayḍ.\n4) Istiḥāḍah (dysfunctional uterine bleeding): includes pregnancy bleeding, bleeding during delivery before most of the baby exits, bleeding past 40 days of nifās, or bleeding exceeding habit + maximum duration. Ruled like a continuous nosebleed.\n5) Maʿdhūr (excused person): 4 chronic conditions — constant urine, constant defecation/diarrhea, constant flatulence, continuous bleeding (istiḥāḍah/nosebleed).\n- Makes one wuḍūʾ per prayer time for the excused cause, but must renew wuḍūʾ if a DIFFERENT nullifier occurs.",
      "markPoints": [
        {
          "text": "Unlawful in ḥayḍ/nifās: ṣalāh (no qaḍāʾ), fasting (qaḍāʾ required), intercourse, entering masjid, reciting/touching Qurʾān",
          "marks": 2
        },
        {
          "text": "Minimum ṭuhr = 15 days (360 hrs); maximum nifās = 40 days",
          "marks": 2
        },
        {
          "text": "Istiḥāḍah cases (pregnancy, >40d nifās, exceeding habit+max) = continuous nosebleed ruling",
          "marks": 1
        },
        {
          "text": "Maʿdhūr: 4 chronic conditions (urine, defecation, flatulence, bleeding); renew wuḍūʾ if a different nullifier occurs",
          "marks": 2
        }
      ],
      "marks": 7,
      "sources": [
        "Class 12/10 · 1:05–1:24",
        "Class 12/17 · 1:18–1:25"
      ],
      "flags": [],
      "flagNote": "",
      "arabic": null,
      "arabicNote": "",
      "words": [],
      "exam": "post",
      "weak": false,
      "examples": [],
      "listen": {
        "driveId": "1SKewfx8x52Wd9b3I4448DJXNCtTM1m7a",
        "start": 4910,
        "end": 4980,
        "label": "Class 12/17 · 1:21:50–1:23:00",
        "clipDriveId": "1SKewfx8x52Wd9b3I4448DJXNCtTM1m7a"
      },
      "takeaway": "Ṭuhr min 15 days · nifās max 40 · maʿdhūr: one wuḍūʾ per prayer time."
    }
  ],
  "sources": {
    "notes": "Handwritten class notes, 11 classes from 9–25 November 2026 (20 scanned pages), transcribed on this machine under darul-ihsan-kit/notes/handwritten/. Raw scans and transcripts are not in this public repo.",
    "assessment": "Darul Ihsan Assessment I, submitted 4 November 2026, scored 251.9/400 (ʿAqīda 44, Zād 52.5, Lughah 68.4, Fiqh 87).",
    "recordings": "Darul Ihsan class recordings through 12/17/2026 (including the 10 recordings from 11/30–12/17) and COS-1 snippet transcripts. Raw full-class audio and transcripts are not committed to the public repo. Where a card has a recording source, a Listen control plays a short class clip inside the card — it does not open Drive.",
    "rule": "No Arabic wording and no ruling in this kit is invented. Where the notes, clips, or scored paper do not supply it, the card is flagged as a gap, as uncertain, as notes-only, or as clip-only."
  }
};
export const SUBJECT_ORDER = ["aqida", "zad", "lughah", "sarf", "fiqh"];
export function cardsOf(subject) {
  return AALIM_KIT.cards.filter((c) => c.subject === subject);
}
export function cardById(id) {
  return AALIM_KIT.cards.find((c) => c.id === id) || null;
}
