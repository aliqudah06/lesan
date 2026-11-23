# LeseTheorie Deutsch – Implementation Roadmap & Task List

A structured, phased engineering task list to implement advanced pedagogical, linguistic, and analytical enhancements on the LeseTheorie Deutsch platform.

## Phase 1: German-Specific Linguistic Tools (High Impact / Immediate Value)

* [x] **1.1 Compound Noun Deconstructor (*Komposita-Zerlegung*)**

  * [x] Build a decomposition engine for long German compound nouns (e.g., *Hochspannungsleitungen* → *hoch* + *Spannung* + *Leitung*).

  * [x] Add an interactive breakdown chip in the vocabulary tooltip displaying root components, individual meanings, and connecting letters (*Fugen-s*, *Fugen-en*).

  * [x] Create a reusable dictionary map for compound words in existing B1–C1 passages.

* [x] **1.2 Grammatical Gender Color-Coding (*der / die / das*)**

  * [x] Add a toggle button in the reading toolbar: *"Grammatik-Farben"* (off by default).

  * [x] Implement subtle text-color highlighting for German nouns:

    * Maskulin (*der*): Soft slate-blue (`#2563eb`)

    * Feminin (*die*): Warm coral-red (`#dc2626`)

    * Neutrum (*das*): Emerald-green (`#059669`)

  * [x] Add an inline legend in the reader footer so students intuitively associate colors with grammatical gender.

* [x] **1.3 Sentence Structure & Subordinate Clause Highlighter (*Nebensatz-Fokus*)**

  * [x] Implement a syntax visualizer identifying German subordinate clauses (*weil, obwohl, dass, sodass, indem*).

  * [x] Highlight the conjunction at the clause opening and the conjugated verb kicked to the clause ending (*Verbletztstellung*).

  * [x] Add explanatory tooltips on complex sentence structures for B1+ learners.

## Phase 2: Adaptive Placement & Scoring Engine

* [x] **2.1 Diagnostic Placement Test (*Einstufungstest*)**

  * [x] Design an initial 3-stage adaptive placement flow for first-time visitors before their first regular quiz.

  * [x] Stage 1: Neutral A2/B1 passage (3 questions).

  * [x] Stage 2: Branch to B2 (if score ≥ 67%) or A1/A2 (if score < 67%).

  * [x] Stage 3: Calibrate precise starting Lexile rating (400L–1200L) and set initial CEFR benchmark automatically.

* [x] **2.2 Item Response Theory (IRT) & Elo-Based Level Calibration**

  * [x] Replace static point increments (+10L / -10L) with question-weighted calibration based on question difficulty and CEFR tier.

  * [x] Award higher Lexile gains when a B1 student correctly answers a complex C1 inference question.

  * [x] Dampen rating penalties for attempting stretch passages beyond current skill tier.

* [x] **2.3 Spaced Repetition for Missed Competencies (*Fehler-Wiederholung*)**

  * [x] Track competency miss-rates in `AppStorage` with date timestamps.

  * [x] Prioritize queuing passages containing questions that address a student's lowest competency (*Schlussfolgerungen*, *Wortschatz im Kontext*) after 3-day and 7-day intervals.

  * [x] Add a visual badge on recommended library passages: *"Empfohlen zur Wiederholung"*.

## Phase 3: Audio Narration & Accessibility Enhancements

* [x] **3.1 Karaoke-Style Live Text Tracking**

  * [x] Connect the Web Speech API `SpeechSynthesisUtterance.onboundary` event to passage paragraphs.

  * [x] Highlight active sentences and spoken words in real time with a gentle amber/emerald glow.

  * [x] Implement auto-scrolling to follow narration down long texts.

* [x] **3.2 Audio Playback Toolbar**

  * [x] Place permanent speed controls (0.75x, 1.0x, 1.25x) directly beside the passage title.

  * [x] Add a restart audio button and sentence-rewind (5 seconds back) control.

* [x] **3.3 Regional Dialect & Cultural Variation Notes (*D-A-CH*)**

  * [x] Add cultural information tags highlighting Austrian and Swiss German linguistic differences (e.g., Austrian *Kaffeehauskultur* terms, *Grüß Gott*, Swiss orthography without *ß*).

## Phase 4: Advanced Student Analytics & Goethe/telc Standards

* [x] **4.1 Question Pacing & Time-on-Task Telemetry**

  * [x] Track seconds spent reading the text versus seconds spent answering each question.

  * [x] Display pacing feedback in the review modal: flag answers submitted in under 10 seconds as potential impulsive guesses.

  * [x] Calculate words-per-minute (WPM) reading speed and correlate it with comprehension accuracy.

* [x] **4.2 CEFR Competency Checklist (Goethe-Institut / telc Alignment)**

  * [x] Create an interactive milestone checklist in the Diagnostic Dashboard mapping progress to official CEFR descriptors:

    * **A1:** Can identify basic everyday names, words, and simple notices.

    * **A2:** Can locate specific predictable information in simple everyday texts (menus, advertisements).

    * **B1:** Can understand main points in clear factual texts on familiar subjects.

    * **B2:** Can read articles and reports concerned with contemporary problems and arguments.

    * **C1:** Can understand long, complex factual and literary texts with stylistic nuances.

  * [x] Check off milestones automatically as students achieve ≥ 80% accuracy in related skill categories.

* [x] **4.3 Exportable Student Progress Report**

  * [x] Add an *"Auswertung drucken / PDF Report"* button in the Progress Dashboard.

  * [x] Generate a formatted printable report summarizing total reading volume, accuracy radar chart, Lexile growth curve, and specific recommendations.

## Phase 5: Classroom, Multi-Student & Authoring Tools

* \[ \] **5.1 Multi-User Profiles & Class Switching**

  * \[ \] Allow switching between multiple learner profiles on the same local browser without data overwrites.

  * \[ \] Add export and import of individual student records for classroom submissions.

* \[ \] **5.2 Enhanced Question Authoring Wizard**

  * \[ \] Expand the single-question form in `addTextModal` to support authoring 4–7 questions sequentially.

  * \[ \] Add automated validation to ensure every newly authored text includes at least 3 distinct question skill types (*Hauptgedanke, Detailverständnis, Schlussfolgerung*).