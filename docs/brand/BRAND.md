# Lesan – brand guide (v10.3)

## Name
**Lesan** (Arabic: **لِسان**). It joins German **lesen** ("to read") and Arabic **لسان** *lisān* ("tongue, language").
- Always spelled **Lesan**: one word, capital L. Not "LeSan", "Lisan" or "Lesani" (an unrelated Arabic-learning app uses "Lesani").
- Descriptor where context is needed: **Lesan – Deutsch lernen** (de) · *Lesan – learn German* (en) · **لِسان – تعلّم الألمانية** (ar).
- Product areas keep plain names: *GJU TestDaF Academy*, *Exam prep*, *Pronunciation*.
- Formerly "LeseTheorie Deutsch". Storage keys (`lt10_profile`) stay unchanged so existing progress keeps working.
- Before publishing in a store: run a trademark/app-store search for "Lesan" in DE, JO and EU.

## Tagline
| de | en | ar |
|---|---|---|
| Lesen. Verstehen. Ankommen. | Read your way to German. | اقرأ. افهم. انطلق. |

## Logo
An open book. The **ink** page carries a paper-white **L**, and the **saffron** page is the reader's light, with one ink dot as the reading eye. The shape has no reading direction, so it needs no mirroring in RTL.
- Files: `app/icons/icon.svg` (master, on paper), `icon-maskable.svg` (ink background, 60 % safe zone), and PNG 192/512 renders.
- Minimum size: 20 px. Clear space: ¼ of the mark's width on every side.
- Don't recolour the pages, don't add the old German-flag stripes, don't put the mark on saffron, and don't stretch it.

## Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| Ink | `#14213D` | text `#F3EFE6` on `#0D1424` | Text, structure, hero backgrounds |
| Saffron (`--accent`) | `#E9A23B` with ink text | `#F0B455` with ink text | **The** main action (primary buttons), streak/goal ring, highlights |
| Saffron strong | `#B7791F` | `#F6C878` | Button shadow, focus ring, Arabic wordmark |
| Teal (`--teal`) | `#1F7A7A` | `#4FB8B0` | Progress bars, success-adjacent accents |
| Paper (`--bg`) | `#FAF7F0` | `#0D1424` | Page background |
| Terracotta | `#B4452F` | – | Rare: illustrations, certificates |

**Reserved – never use for branding:** grammar gender colours **der `#2563eb` · die `#dc2626` · das `#059669`** and the CEFR level colours (A0 violet … C1 rose). Keeping them out of the brand keeps their meaning clear.

Measured contrast: ink on paper 14.9:1 · ink on saffron 7.4:1 · teal on white 5.1:1 · muted `#5B6476` on paper 5.6:1 · dark mode text 16.0:1, muted 6.5:1. All pass WCAG AA for body text. **Saffron strong `#B7791F` on paper is 3.4:1**: use it only for large text (≥ 24 px, like the Arabic wordmark) or non-text elements, never for small text.

## Type
| Role | Latin | Arabic |
|---|---|---|
| Interface, headings | **IBM Plex Sans** 400/500/600/700 | **IBM Plex Sans Arabic** (same family, same rhythm) |
| Reading texts | **Source Serif 4** | IBM Plex Sans Arabic |
Headings 700 with −0.015 em tracking (0 in Arabic). Body 16 px / 1.55. Reading texts 1.18 rem / 1.85.

## Voice
- **Warm, precise, encouraging.** Like a good tutor at GJU: never childish, never stiff.
- Short sentences. Say what to do next. Celebrate progress without exaggerating.
- Be honest about limits ("estimate", "not official", "AI-generated").
- German examples are always correct standard German. The Arabic is Modern Standard Arabic.

## UI motifs
- One saffron button per screen is *the* next step. Everything else is ink outline, ghost or soft.
- Cards: white on paper, 18 px radius, hairline border `#E6DFD1`.
- Hero banners: ink gradient with a soft teal glow in the top corner.
- Icons: line icons in `currentColor`. Emoji only as content illustrations (lesson pictures), never as the only label of a control.
