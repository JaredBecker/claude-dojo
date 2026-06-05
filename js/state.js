/* ClaudeDojo - data model, persistent state & belt progression */

const BELTS = [
  { key: "white",  label: "White belt",  color: "#F2EDE2" },
  { key: "yellow", label: "Yellow belt", color: "#E7C04B" },
  { key: "orange", label: "Orange belt", color: "#DD8B3F" },
  { key: "green",  label: "Green belt",  color: "#5C9A57" },
  { key: "blue",   label: "Blue belt",   color: "#4A7FB5" },
  { key: "purple", label: "Purple belt", color: "#7E5AA2" },
  { key: "brown",  label: "Brown belt",  color: "#7A5238" },
  { key: "black",  label: "Black belt",  color: "#221E1A" },
];
const beltColor = (k) => (BELTS.find((b) => b.key === k) || BELTS[0]).color;

/* ---------- flatten helpers ---------- */
function allSections() {
  const out = [];
  COURSE.modules.forEach((m) =>
    (m.sections || []).forEach((s) =>
      out.push({ ...s, moduleId: m.id, moduleTitle: m.title, belt: m.belt })));
  return out;
}
function getModule(id) { return COURSE.modules.find((m) => m.id === id); }
function getSection(id) {
  for (const m of COURSE.modules) {
    const s = (m.sections || []).find((x) => x.id === id);
    if (s) return { ...s, moduleId: m.id, moduleTitle: m.title, belt: m.belt };
  }
  return null;
}
function moduleProgress(m) {
  const secs = m.sections || [];
  const done = secs.filter((s) => state.doneSections[s.id]).length;
  return { done, total: secs.length, pct: secs.length ? done / secs.length : 0 };
}

/* ---------- persistent state ---------- */
const SKEY = "claudedojo.v2";
const defaultState = () => ({
  doneSections: {},     // sectionId -> true
  mastered: {},         // "sectionId::cardIndex" -> true/false
  bestExam: null,
  examsTaken: 0,
  beltIndex: 0,
});
let state = load();
function load() {
  try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(SKEY)) || {}); }
  catch { return defaultState(); }
}
function save() { localStorage.setItem(SKEY, JSON.stringify(state)); }

/* ---------- progress math ---------- */
function totalCards() { return allSections().reduce((n, s) => n + (s.flashcards?.length || 0), 0); }
function masteredCount() { return Object.keys(state.mastered).filter((k) => state.mastered[k]).length; }
function doneSectionCount() { return allSections().filter((s) => state.doneSections[s.id]).length; }
function totalSections() { return allSections().length; }

/* Overall mastery blends sections studied, cards mastered, and best exam. */
function overallProgress() {
  const secs = totalSections() || 1;
  const cards = totalCards() || 1;
  const secPart = doneSectionCount() / secs;           // 40%
  const cardPart = masteredCount() / cards;            // 40%
  const examPart = (state.bestExam || 0) / 100;        // 20%
  return Math.min(1, secPart * 0.4 + cardPart * 0.4 + examPart * 0.2);
}
function targetBeltIndex() { return Math.min(BELTS.length - 1, Math.round(overallProgress() * (BELTS.length - 1))); }

function syncBelt() {
  const target = targetBeltIndex();
  if (target > state.beltIndex) {
    const newBelt = BELTS[target];
    state.beltIndex = target; save(); celebrate(newBelt);
  } else {
    state.beltIndex = Math.max(state.beltIndex, target); save();
  }
  paintBeltChip();
}
function paintBeltChip() {
  const belt = BELTS[state.beltIndex];
  const chip = document.getElementById("belt-chip");
  if (!chip) return;   // belt now lives on the dashboard, not the drawer
  chip.querySelector(".belt-chip__swatch").style.background = belt.color;
  chip.querySelector(".belt-chip__label").textContent = belt.label;
}
