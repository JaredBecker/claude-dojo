/* ClaudeDojo - views: dashboard, modules, module & section detail */

/* ============================================================
   VIEW: DASHBOARD
   ============================================================ */
function viewDashboard() {
  const v = el("div", { class: "view" });
  const belt = BELTS[state.beltIndex];
  const pct = Math.round(overallProgress() * 100);
  const nextBelt = BELTS[Math.min(BELTS.length - 1, state.beltIndex + 1)];

  v.appendChild(el("p", { class: "eyebrow" }, "Your training hall"));
  v.appendChild(el("h1", { class: "title", html: "Train hard. <em>Pass once.</em>" }));
  v.appendChild(el("p", { class: "lede" },
    "Summaries, flashcards, and a timed mock exam — built from your course notes so the real test feels like review."));

  // simple how-it-works guide so the flow is obvious without hunting through the menu
  const guide = el("div", { class: "guide" });
  guide.appendChild(el("h2", { class: "guide__title" }, "How to train here"));
  const steps = el("div", { class: "steps stagger" });
  [
    { n: "1", t: "Open a module", d: "Pick a course from the curriculum to work through.", href: "#modules" },
    { n: "2", t: "Study its sections", d: "Read each section's summary and key takeaways.", href: "#modules" },
    { n: "3", t: "Drill the flashcards", d: "Test your recall until the section sticks.", href: "#flashcards" },
    { n: "4", t: "Take the mock exam", d: "Prove it under the timer when you're ready.", href: "#exam" },
  ].forEach((s) => {
    steps.appendChild(el("a", { class: "step", href: s.href },
      el("span", { class: "step__num" }, s.n),
      el("div", { class: "step__t" }, s.t),
      el("div", { class: "step__d" }, s.d)));
  });
  guide.appendChild(steps);
  v.appendChild(guide);

  const hero = el("div", { class: "hero stagger" });

  // belt panel
  const beltPanel = el("div", { class: "panel panel--belt" });
  beltPanel.appendChild(el("div", { class: "beltboard__top" },
    el("div", {},
      el("div", { class: "beltboard__sub" }, "Current rank"),
      el("div", { class: "beltboard__name" }, belt.label)),
    el("div", { class: "beltboard__sub" }, pct + "% ready")));
  const beltVisual = el("div", { class: "belt-visual" });
  beltVisual.style.background = belt.color;
  beltPanel.appendChild(beltVisual);

  const ladder = el("div", { class: "ladder" });
  BELTS.forEach((b, i) => {
    const rung = el("div", { class: "ladder__rung" + (i <= state.beltIndex ? " is-earned" : "") + (i === state.beltIndex ? " is-current" : "") });
    rung.style.background = b.color; rung.title = b.label;
    ladder.appendChild(rung);
  });
  beltPanel.appendChild(ladder);

  const track = el("div", { class: "progress-track" });
  const fill = el("div", { class: "progress-fill" });
  track.appendChild(fill); beltPanel.appendChild(track);
  beltPanel.appendChild(el("div", { class: "progress-meta" },
    el("span", {}, state.beltIndex >= BELTS.length - 1 ? "Black belt — exam ready" : "Next: " + nextBelt.label),
    el("span", {}, masteredCount() + "/" + totalCards() + " cards")));
  requestAnimationFrame(() => (fill.style.width = pct + "%"));

  // recommendation
  const cta = el("div", { class: "panel" });
  cta.appendChild(el("div", { class: "beltboard__sub" }, "Recommended next step"));
  const rec = recommendNext();
  cta.appendChild(el("div", { class: "beltboard__name", style: "font-size:24px;margin:6px 0 14px;line-height:1.2" }, rec.label));
  cta.appendChild(el("p", { style: "color:var(--ink-soft);margin:0 0 20px;font-size:16px" }, rec.detail));
  const ctaRow = el("div", { class: "row" });
  ctaRow.appendChild(el("a", { class: "btn btn--primary", href: rec.href }, rec.button, "  →"));
  ctaRow.appendChild(el("a", { class: "btn btn--ghost", href: "#exam" }, "Mock exam"));
  cta.appendChild(ctaRow);
  hero.appendChild(beltPanel); hero.appendChild(cta);
  v.appendChild(hero);

  // stats
  const stats = el("div", { class: "stats stagger" });
  [
    { num: doneSectionCount() + "/" + totalSections(), label: "Sections studied" },
    { num: masteredCount(), label: "Flashcards mastered" },
    { num: state.bestExam == null ? "—" : state.bestExam + "%", label: "Best mock score" },
  ].forEach((s) => stats.appendChild(el("div", { class: "stat" },
    el("div", { class: "stat__num" }, s.num),
    el("div", { class: "stat__label" }, s.label))));
  v.appendChild(stats);
  return v;
}

function recommendNext() {
  const next = allSections().find((s) => !state.doneSections[s.id] && (s.flashcards?.length || s.keyPoints?.length));
  if (next) return { label: "Study: " + next.title, detail: next.moduleTitle + " · read the summary and key takeaways, then drill its flashcards.", button: "Open section", href: "#section/" + next.id };
  if ((state.bestExam || 0) < COURSE.passMark * 100) return { label: "Sit the mock exam", detail: "You've studied the available sections — now prove it under the timer.", button: "Start exam", href: "#exam" };
  return { label: "Review weak flashcards", detail: "Keep cards sharp until exam day. Shuffle the full deck.", button: "Open flashcards", href: "#flashcards" };
}

/* ============================================================
   VIEW: MODULES (top level)
   ============================================================ */
function viewModules() {
  const v = el("div", { class: "view" });
  v.appendChild(el("p", { class: "eyebrow" }, "Curriculum"));
  v.appendChild(el("h1", { class: "title" }, "Modules"));
  v.appendChild(el("p", { class: "lede" }, "Each module is a course in the certification. Open one to study its sections."));

  const grid = el("div", { class: "grid stagger" });
  COURSE.modules.forEach((m, i) => {
    const p = moduleProgress(m);
    const card = el("button", { class: "mod-card", onclick: () => (location.hash = "#module/" + m.id) });
    card.style.setProperty("--belt-white", beltColor(m.belt));
    card.appendChild(el("div", { class: "mod-card__kicker" }, "Module " + (i + 1)));
    card.appendChild(el("div", { class: "mod-card__title" }, m.title));
    card.appendChild(el("div", { class: "mod-card__desc" }, m.blurb || ""));

    // progress bar
    const track = el("div", { class: "progress-track", style: "margin-top:12px" });
    const fill = el("div", { class: "progress-fill" });
    fill.style.width = Math.round(p.pct * 100) + "%";
    track.appendChild(fill); card.appendChild(track);

    card.appendChild(el("div", { class: "mod-card__foot" },
      el("span", {}, p.total + " sections"),
      el("span", { class: "pill" + (p.done === p.total && p.total ? " pill--done" : "") },
        p.done === p.total && p.total ? "✓ Complete" : p.done + "/" + p.total + " done")));
    grid.appendChild(card);
  });
  v.appendChild(grid);
  return v;
}

/* ============================================================
   VIEW: MODULE DETAIL (list of sections)
   ============================================================ */
function viewModuleDetail(id) {
  const m = getModule(id);
  const v = el("div", { class: "view" });
  if (!m) { v.appendChild(el("p", {}, "Module not found.")); return v; }
  const p = moduleProgress(m);

  v.appendChild(el("button", { class: "back", onclick: () => (location.hash = "#modules") }, "← All modules"));
  v.appendChild(el("p", { class: "eyebrow" }, "Module · " + p.done + "/" + p.total + " sections studied"));
  v.appendChild(el("h1", { class: "title", style: "font-size:clamp(30px,5vw,48px)" }, m.title));
  if (m.blurb) v.appendChild(el("p", { class: "lede" }, m.blurb));

  const grid = el("div", { class: "grid stagger" });
  (m.sections || []).forEach((s, i) => {
    const done = !!state.doneSections[s.id];
    const filled = (s.flashcards?.length || 0) + (s.quiz?.length || 0) > 0;
    const card = el("button", { class: "mod-card", onclick: () => (location.hash = "#section/" + s.id) });
    // section cards climb the belt ladder visually: section 1 = white, 2 = yellow, 3 = orange, …
    card.style.setProperty("--belt-white", beltColor(BELTS[Math.min(i, BELTS.length - 1)].key));
    if (!filled) card.style.opacity = ".7";
    card.appendChild(el("div", { class: "mod-card__kicker" }, "Section " + (i + 1)));
    card.appendChild(el("div", { class: "mod-card__title" }, s.title));
    card.appendChild(el("div", { class: "mod-card__desc" }, truncate(s.summary, 110)));
    card.appendChild(el("div", { class: "mod-card__foot" },
      el("span", {}, filled ? (s.flashcards?.length || 0) + " cards" : "Not added yet"),
      el("span", { class: "pill" + (done ? " pill--done" : "") }, done ? "✓ Studied" : filled ? "To do" : "—")));
    grid.appendChild(card);
  });
  v.appendChild(grid);
  return v;
}

/* ============================================================
   VIEW: SECTION DETAIL
   ============================================================ */
function viewSectionDetail(id) {
  const s = getSection(id);
  const v = el("div", { class: "view" });
  if (!s) { v.appendChild(el("p", {}, "Section not found.")); return v; }

  v.appendChild(el("button", { class: "back", onclick: () => (location.hash = "#module/" + s.moduleId) }, "← " + s.moduleTitle));
  v.appendChild(el("p", { class: "eyebrow" }, s.moduleTitle));
  v.appendChild(el("h1", { class: "title", style: "font-size:clamp(30px,5vw,48px)" }, s.title));

  if (s.lead) v.appendChild(el("p", { class: "lesson-lead", html: mdInline(s.lead) }));

  if (s.content?.length) {
    const lesson = el("div", { class: "lesson stagger" });
    const callouts = [];
    let n = 0;
    s.content.forEach((blk) => {
      if (blk.callout) { callouts.push(blk); return; }
      lesson.appendChild(subsectionBlock(++n, blk));
    });
    v.appendChild(lesson);
    // callouts render full-width (outside the narrower lesson column), like the takeaways panel
    callouts.forEach((blk) => v.appendChild(calloutBlock(blk)));
  } else {
    const body = el("div", { class: "prose" });
    body.appendChild(el("p", { style: "font-size:20px" }, s.summary));
    v.appendChild(body);
  }

  if (s.keyPoints?.length) v.appendChild(takeawaysBlock(s.keyPoints));

  const hasCards = (s.flashcards?.length || 0) > 0;
  const done = !!state.doneSections[s.id];
  const row = el("div", { class: "row", style: "margin-top:30px" });
  if (hasCards) row.appendChild(el("a", { class: "btn btn--primary", href: "#flashcards/" + s.id }, "Drill " + s.flashcards.length + " flashcards"));
  const doneBtn = el("button", { class: "btn btn--ghost" }, done ? "✓ Studied — undo" : "Mark as studied");
  doneBtn.addEventListener("click", () => { state.doneSections[s.id] = !state.doneSections[s.id]; save(); syncBelt(); render(); });
  row.appendChild(doneBtn);
  v.appendChild(row);
  return v;
}

/* ---------- rich lesson block builders ---------- */
function subsectionBlock(n, blk) {
  const content = el("div", { class: "subsec__content" });
  if (blk.heading) content.appendChild(el("h3", { class: "subsec__head" }, blk.heading));
  if (blk.body) content.appendChild(el("p", { class: "subsec__body", html: mdInline(blk.body) }));
  if (blk.code) content.appendChild(el("div", { class: "codecard" },
    el("div", { class: "codecard__tab" }, blk.codeLabel || "SKILL.md"),
    el("pre", { class: "codecard__pre" }, blk.code)));
  if (blk.codeNote) content.appendChild(el("p", { class: "subsec__note", html: mdInline(blk.codeNote) }));
  if (blk.points?.length) {
    const ul = el("ul", { class: "subsec__points" });
    blk.points.forEach((p) => ul.appendChild(el("li", { html: mdInline(p) })));
    content.appendChild(ul);
  }
  return el("div", { class: "subsec" }, el("div", { class: "subsec__num" }, String(n)), content);
}
function calloutBlock(blk) {
  return el("div", { class: "callout" },
    el("div", { class: "callout__icon" }, blk.icon || "💡"),
    el("div", {},
      blk.title ? el("div", { class: "callout__title" }, blk.title) : null,
      el("p", { class: "callout__text", html: mdInline(blk.text || "") })));
}
function takeawaysBlock(points) {
  const ul = el("ul", { class: "takeaways__list" });
  points.forEach((p) => ul.appendChild(el("li", { html: mdInline(p) })));
  return el("div", { class: "takeaways" }, el("div", { class: "takeaways__title" }, "Key takeaways"), ul);
}
