/* ClaudeDojo - views: flashcards & mock exam */

/* ============================================================
   VIEW: FLASHCARDS
   ============================================================ */
let deck = { cards: [], i: 0, flipped: false, scope: "all" };

function buildDeck(scope) {
  const cards = [];
  allSections().forEach((s) => {
    if (scope !== "all" && s.id !== scope) return;
    (s.flashcards || []).forEach((c, idx) =>
      cards.push({ ...c, sectionId: s.id, key: s.id + "::" + idx, section: s.title }));
  });
  return cards;
}

function viewFlashcards(scopeArg) {
  const v = el("div", { class: "view" });
  v.appendChild(el("p", { class: "eyebrow" }, "Drills"));
  v.appendChild(el("h1", { class: "title" }, "Flashcards"));

  const head = el("div", { class: "deck-head" });
  const sel = el("select", { class: "select", onchange: (e) => { location.hash = "#flashcards" + (e.target.value === "all" ? "" : "/" + e.target.value); } });
  sel.appendChild(el("option", { value: "all" }, "All sections"));
  COURSE.modules.forEach((m) => {
    const og = el("optgroup", { label: m.title });
    (m.sections || []).forEach((s) => {
      if (!(s.flashcards?.length)) return;
      const o = el("option", { value: s.id }, s.title);
      if (s.id === scopeArg) o.setAttribute("selected", "");
      og.appendChild(o);
    });
    if (og.children.length) sel.appendChild(og);
  });
  head.appendChild(sel);
  head.appendChild(el("button", { class: "btn btn--ghost btn--sm", onclick: () => { deck.cards = shuffle(deck.cards); deck.i = 0; deck.flipped = false; paintCard(); } }, "⤮ Shuffle"));
  v.appendChild(head);

  deck.scope = scopeArg || "all";
  deck.cards = buildDeck(deck.scope);
  deck.i = 0; deck.flipped = false;

  if (!deck.cards.length) {
    v.appendChild(el("div", { class: "empty" },
      el("h3", {}, "No cards here yet"),
      el("p", {}, "Add flashcards to a section in data.js and they'll appear instantly.")));
    return v;
  }

  v.appendChild(el("div", { class: "deck-progress", id: "deck-progress" }, ""));

  const stage = el("div", { class: "flash-stage" });
  const cardEl = el("div", { class: "flashcard", id: "flashcard", onclick: () => flipCard() });
  cardEl.appendChild(el("div", { class: "face face--front" },
    el("div", { class: "face__tag", id: "front-tag" }, ""),
    el("div", { class: "face__text", id: "front-text" }, ""),
    el("div", { class: "face__hint" }, "click / press space to flip")));
  cardEl.appendChild(el("div", { class: "face face--back" },
    el("div", { class: "face__tag" }, "Answer"),
    el("div", { class: "face__text", id: "back-text" }, "")));
  stage.appendChild(cardEl); v.appendChild(stage);

  // top row: Previous + Next, same size
  const nav = el("div", { class: "deck-controls" });
  nav.appendChild(el("button", { class: "btn btn--ghost deck-btn", id: "btn-prev", onclick: () => prevCard() }, "←  Previous"));
  nav.appendChild(el("button", { class: "btn btn--primary deck-btn", onclick: () => nextCard() }, "Next  →"));
  v.appendChild(nav);

  // below the nav: flip
  const flipRow = el("div", { class: "deck-flip" });
  flipRow.appendChild(el("button", { class: "btn btn--ghost deck-btn", onclick: () => flipCard() }, "Flip card"));
  v.appendChild(flipRow);

  // below: the deliberate "I've learned this" action
  const completeRow = el("div", { class: "deck-complete" });
  completeRow.appendChild(el("button", { class: "btn btn--mastery", id: "btn-complete", onclick: () => markComplete() }, "✓ I get it — mark complete"));
  v.appendChild(completeRow);

  setTimeout(paintCard, 0);
  return v;
}

function paintCard() {
  const c = deck.cards[deck.i];
  if (!c) return;
  const card = document.getElementById("flashcard");
  deck.flipped = false;
  card.classList.remove("is-flipped");
  card.classList.add("is-dealing");
  setTimeout(() => card.classList.remove("is-dealing"), 500);
  document.getElementById("front-tag").textContent = c.section + (state.mastered[c.key] ? "  ·  ✓ mastered" : "");
  document.getElementById("front-text").textContent = c.front;
  document.getElementById("back-text").textContent = c.back;
  const cbtn = document.getElementById("btn-complete");
  if (cbtn) {
    const m = state.mastered[c.key];
    cbtn.textContent = m ? "✓ Mastered" : "✓ I get it — mark complete";
    cbtn.classList.toggle("is-mastered", !!m);
  }
  const prog = document.getElementById("deck-progress");
  if (prog) prog.textContent = `CARD ${deck.i + 1} / ${deck.cards.length}`;
  const prev = document.getElementById("btn-prev");
  if (prev) prev.disabled = deck.i === 0;
}
function flipCard() {
  deck.flipped = !deck.flipped;
  document.getElementById("flashcard").classList.toggle("is-flipped", deck.flipped);
}
function nextCard() {
  if (deck.i < deck.cards.length - 1) { deck.i++; paintCard(); }
  else finishDeck();
}
function prevCard() {
  if (deck.i > 0) { deck.i--; paintCard(); }
}
function markComplete() {
  const c = deck.cards[deck.i];
  if (c) { state.mastered[c.key] = true; save(); syncBelt(); }
  nextCard();
}
function finishDeck() {
  const stage = document.querySelector(".flash-stage");
  const prog = document.getElementById("deck-progress");
  if (prog) prog.textContent = "DECK COMPLETE";
  const masteredHere = deck.cards.filter((c) => state.mastered[c.key]).length;
  if (stage) {
    stage.innerHTML = "";
    stage.appendChild(el("div", { class: "empty", style: "width:min(640px,100%)" },
      el("h3", {}, "Deck complete · " + masteredHere + "/" + deck.cards.length + " mastered"),
      el("p", {}, "Shuffle for another pass, or head to the mock exam."),
      el("div", { class: "row", style: "justify-content:center;margin-top:14px" },
        el("button", { class: "btn btn--ghost", onclick: () => render() }, "↻ Again"),
        el("a", { class: "btn btn--primary", href: "#exam" }, "Mock exam →"))));
  }
  document.querySelectorAll(".deck-controls, .deck-flip, .deck-complete").forEach((c) => { c.style.display = "none"; });
}

/* ============================================================
   VIEW: MOCK EXAM
   ============================================================ */
let exam = null;

function allQuizQuestions() {
  const qs = [];
  allSections().forEach((s) => (s.quiz || []).forEach((q) => qs.push({ ...q, section: s.title })));
  return qs;
}

function viewExam() {
  const v = el("div", { class: "view" });
  if (exam && !exam.finished) { v.appendChild(renderExamQuestion()); return v; }

  const pool = allQuizQuestions();
  v.appendChild(el("p", { class: "eyebrow" }, "The test"));
  v.appendChild(el("h1", { class: "title", html: "Mock <em>exam</em>" }));

  if (exam && exam.finished) { v.appendChild(renderResults()); return v; }

  if (!pool.length) {
    v.appendChild(el("div", { class: "empty" },
      el("h3", {}, "No questions yet"),
      el("p", {}, "Add quiz questions to your sections in data.js to generate an exam.")));
    return v;
  }

  const n = Math.min(COURSE.examLength, pool.length);
  v.appendChild(el("p", { class: "lede" },
    `${n} questions · ${COURSE.examMinutes} minute timer · pass at ${Math.round(COURSE.passMark * 100)}%. Just like the real thing — no peeking.`));

  const card = el("div", { class: "exam-card", style: "text-align:center" });
  card.appendChild(el("div", { class: "stat__num", style: "font-size:64px" }, n));
  card.appendChild(el("p", { style: "color:var(--ink-soft);margin:4px 0 22px" }, "questions drawn from " + pool.length + " in your bank"));
  card.appendChild(el("button", { class: "btn btn--primary", style: "font-size:19px;padding:15px 34px", onclick: () => startExam(pool, n) }, "Begin exam  →"));
  if (state.bestExam != null)
    card.appendChild(el("p", { style: "margin-top:18px;color:var(--ink-faint);font-size:15px" }, "Best so far: " + state.bestExam + "%"));
  v.appendChild(card);
  return v;
}

function startExam(pool, n) {
  const qs = shuffle(pool.slice()).slice(0, n).map((q) => {
    const opts = q.options.map((text, idx) => ({ text, correct: idx === q.answer }));
    const sh = shuffle(opts);
    return { q: q.q, section: q.section, explanation: q.explanation, options: sh, answerIdx: sh.findIndex((o) => o.correct), picked: null };
  });
  exam = { qs, i: 0, finished: false, secondsLeft: COURSE.examMinutes * 60, timer: null };
  exam.timer = setInterval(tick, 1000);
  render();
}
function tick() {
  if (!exam || exam.finished) return;
  exam.secondsLeft--;
  const t = document.querySelector(".exam-timer");
  if (t) { t.textContent = fmtTime(exam.secondsLeft); t.classList.toggle("is-low", exam.secondsLeft <= 60); }
  if (exam.secondsLeft <= 0) finishExam();
}

function renderExamQuestion() {
  const wrap = el("div", {});
  const q = exam.qs[exam.i];
  const card = el("div", { class: "exam-card" });

  card.appendChild(el("div", { class: "exam-bar" },
    el("span", { class: "exam-bar__q" }, `Question ${exam.i + 1} of ${exam.qs.length}`),
    el("span", { class: "exam-timer" + (exam.secondsLeft <= 60 ? " is-low" : "") }, fmtTime(exam.secondsLeft))));

  const track = el("div", { class: "progress-track", style: "margin:0 0 6px" });
  const fill = el("div", { class: "progress-fill" });
  fill.style.width = (exam.i / exam.qs.length) * 100 + "%";
  track.appendChild(fill); card.appendChild(track);

  card.appendChild(el("div", { class: "exam-q" }, q.q));

  const opts = el("div", { class: "options" });
  const letters = ["A", "B", "C", "D", "E", "F"];
  q.options.forEach((o, idx) => {
    const b = el("button", { class: "option", "data-letter": letters[idx] }, o.text);
    if (q.picked != null) {
      b.setAttribute("disabled", "");
      if (idx === q.answerIdx) b.classList.add("is-correct");
      else if (idx === q.picked) b.classList.add("is-wrong");
    }
    b.addEventListener("click", () => { if (q.picked == null) { q.picked = idx; render(); } });
    opts.appendChild(b);
  });
  card.appendChild(opts);

  if (q.picked != null) {
    const right = q.picked === q.answerIdx;
    card.appendChild(el("div", { class: "explain" },
      el("b", {}, right ? "Correct. " : "Not quite. "), q.explanation));
  }

  const foot = el("div", { class: "exam-foot" });
  foot.appendChild(el("span", { style: "color:var(--ink-faint);font-size:14px" }, q.section));
  const last = exam.i === exam.qs.length - 1;
  const nextBtn = el("button", { class: "btn btn--primary" }, last ? "Finish exam" : "Next →");
  nextBtn.disabled = q.picked == null;
  nextBtn.addEventListener("click", () => { if (last) finishExam(); else { exam.i++; render(); } });
  foot.appendChild(nextBtn);
  card.appendChild(foot);
  wrap.appendChild(card);
  return wrap;
}

function finishExam() {
  if (exam.timer) clearInterval(exam.timer);
  exam.finished = true;
  const correct = exam.qs.filter((q) => q.picked === q.answerIdx).length;
  exam.score = Math.round((correct / exam.qs.length) * 100);
  exam.correct = correct;
  state.examsTaken++;
  if (state.bestExam == null || exam.score > state.bestExam) state.bestExam = exam.score;
  save(); syncBelt(); render();
}

function renderResults() {
  const wrap = el("div", {});
  const pass = exam.score >= COURSE.passMark * 100;
  const card = el("div", { class: "exam-card result" });

  const R = 84, C = 2 * Math.PI * R;
  const ring = el("div", { class: "scorering " + (pass ? "pass" : "fail") });
  ring.innerHTML =
    `<svg width="200" height="200" viewBox="0 0 200 200">
       <circle class="scorering__track" cx="100" cy="100" r="${R}"></circle>
       <circle class="scorering__val" cx="100" cy="100" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}"></circle>
     </svg>
     <div class="scorering__pct">${exam.score}%</div>`;
  card.appendChild(ring);
  setTimeout(() => { ring.querySelector(".scorering__val").style.strokeDashoffset = C * (1 - exam.score / 100); }, 60);

  card.appendChild(el("div", { class: "verdict " + (pass ? "pass" : "fail") }, pass ? "Pass — nicely done" : "Not yet — keep training"));
  card.appendChild(el("p", { style: "color:var(--ink-soft);margin:0 0 18px" },
    `${exam.correct} / ${exam.qs.length} correct · pass mark ${Math.round(COURSE.passMark * 100)}%`));
  if (pass) launchConfetti();

  const row = el("div", { class: "row", style: "justify-content:center;margin-bottom:10px" });
  row.appendChild(el("button", { class: "btn btn--primary", onclick: () => { exam = null; render(); } }, "↻ Retake"));
  row.appendChild(el("a", { class: "btn btn--ghost", href: "#flashcards" }, "Review flashcards"));
  card.appendChild(row);

  const review = el("div", { style: "margin-top:18px;text-align:left" });
  review.appendChild(el("h3", { style: "font-family:var(--display);font-size:22px;margin:18px 0 4px" }, "Review"));
  exam.qs.forEach((q, i) => {
    const right = q.picked === q.answerIdx;
    const block = el("div", { class: "review-q" });
    block.appendChild(el("div", { class: "review-q__q" }, (i + 1) + ". " + q.q));
    block.appendChild(el("div", { class: "review-q__a " + (right ? "ok" : "no") },
      (right ? "✓ " : "✗ ") + "Your answer: " + (q.picked != null ? q.options[q.picked].text : "(skipped)")));
    if (!right) block.appendChild(el("div", { class: "review-q__a ok" }, "✓ Correct: " + q.options[q.answerIdx].text));
    block.appendChild(el("p", { style: "color:var(--ink-soft);font-size:15px;margin:8px 0 0" }, q.explanation));
    review.appendChild(block);
  });
  card.appendChild(review);
  wrap.appendChild(card);
  return wrap;
}
