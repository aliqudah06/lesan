# LeseTheorie Deutsch – Version 8 (Localhost Edition)

Adaptive German reading comprehension platform reverse-engineered from ReadTheory.org.

## Included Features in Version 8:
- **Phases 1 & 2:**
  - Compound Noun Deconstructor (*Komposita-Zerlegung*)
  - Grammatical Gender Color-Coding (*der = blue, die = red, das = green*)
  - Subordinate Clause Highlighter (*Nebensatz-Fokus & Verbletztstellung*)
  - 3-Stage Adaptive Placement Test (*Einstufungstest*)
  - Item Response Theory (IRT) & Elo-based Lexile scoring (325L–1300L)
  - Spaced Repetition queue for missed reading competencies
  - Foundation A1 texts starting at 325L Lexile
- **Phases 3 & 4:**
  - Karaoke live audio narration tracking
  - Audio speed presets (0.75x, 1.0x, 1.25x), rewind & restart buttons
  - D-A-CH regional dialect and cultural notes (Germany, Austria, Switzerland)
  - Pacing telemetry (seconds per question, WPM reading speed, rushed answer flags)
  - Official CEFR Goethe-Institut & telc Can-Do checklist (A1–C1)
  - Printable / Exportable Student Progress Report Card
- **Full Trilingual Localization:** Deutsch 🇩🇪, English 🇬🇧, and العربية 🇸🇦.
- **Enterprise Storage:** Multi-tier persistence (LocalStorage + IndexedDB + local server JSON disk storage).

## How to Run:
1. **Windows:** Double-click `start_windows.bat` (or run `python server.py`).
2. **Mac / Linux:** Run `./start_mac_linux.sh` or `python3 server.py`.
3. Open `http://localhost:8000` in your browser.
4. **Offline / Standalone:** Double-click `german_reading_theory.html` directly to run without a server.
