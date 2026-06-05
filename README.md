<div align="center">

# 🏯 ClaudeDojo

**Train hard. Pass once.**

A self-built study hall for earning **Anthropic certification** — summaries, flashcards, and a timed mock exam, all generated from course notes so the real test feels like review.

</div>

---

## What is this?

Anthropic certification is earned by completing a four-course learning path and then sitting an exam. **ClaudeDojo** is a little single-page study app I built to drill that material: read each section, flip through flashcards until it sticks, then prove it under a timer.

It tracks progress as a **karate belt progression** — the more you study and the better you score, the higher your belt climbs (white → yellow → orange → … → black), with a confetti belt-up when you rank up.

### The four-course path

The certification path is completed in order:

| # | Course |
|---|--------|
| 01 | **Introduction to Agent Skills** |
| 02 | **Building with the Claude API** |
| 03 | **Introduction to Model Context Protocol** |
| 04 | **Claude Code in Action** |

Each course becomes a **module** in the app, broken into **sections** (lessons). Every section carries a summary, key takeaways, a flashcard deck, and quiz questions that feed the mock exam.

## Features

- 🥋 **Belt progression** — overall mastery blends sections studied, cards mastered, and your best exam score into a belt rank.
- 📖 **Rich lessons** — each section renders a leading hook, numbered subsections, code samples, callouts, and a key-takeaways panel.
- 🃏 **Flashcards** — flip, navigate forward/back, shuffle, and mark cards as mastered. Filter by section or drill the whole deck.
- 📝 **Timed mock exam** — questions pulled from every section's quiz bank, shuffled options, instant explanations, and a scored results screen with review.
- 🎴 **A dojo atmosphere** — a painterly sakura backdrop, drifting petals, a frosted "rice-paper" reading panel, and an optional lo-fi YouTube stream you can scrub with a SoundCloud-style waveform (it even resumes where you left off).

## Running it

It's plain HTML/CSS/JS — **no build step, no dependencies**. But it must be served over **HTTP**, not opened as a `file://` path (the background music is a YouTube embed that needs a real page origin).

The easiest way:

1. Open the folder in **VS Code**.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **"Open with Live Server"** (serves it at `http://127.0.0.1:5500`).

Any static server works too — e.g. `python -m http.server` and visit the printed URL.

## Adding content

All course material lives in **`data.js`** — the only file you edit to add lessons. Add a `module` per course and a `section` per lesson; flashcards and quiz questions live inside each section and flow into the mock exam automatically. The schema is documented at the top of the file.

## Project structure

```
.
├── index.html          # markup + the painterly scene, drawer, footer
├── styles.css          # all styling (glossy-white + sakura-pink theme)
├── data.js             # COURSE content — edit this to add lessons
├── assets/
│   ├── scene.png        # backdrop illustration
│   └── kitty.svg        # the footer cat (recoloured, animated heart)
└── js/
    ├── utils.js         # DOM helper + formatting
    ├── state.js         # data model, localStorage, belt progression
    ├── views-learn.js   # dashboard, modules, section detail
    ├── views-drill.js   # flashcards + mock exam
    ├── celebrate.js     # belt-up overlay + confetti
    ├── router.js        # hash routing
    └── main.js          # keyboard, reset modal, drawer, music, init
```

Built with vanilla JavaScript and a lot of cherry blossoms.

---

<div align="center">

<img src="assets/kitty-badge.svg" width="90" alt="" />

Made with ❤️ by some guy named Jared

</div>
