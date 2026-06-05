/* ClaudeDojo - hash router (references view fns, so load after the views) */

const app = document.getElementById("app");
const routes = {
  dashboard: viewDashboard,
  modules: viewModules,
  module: viewModuleDetail,
  section: viewSectionDetail,
  flashcards: viewFlashcards,
  exam: viewExam,
};
function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "dashboard";
  const [name, arg] = raw.split("/");
  return { name, arg };
}
function render() {
  const { name, arg } = parseHash();
  const fn = routes[name] || viewDashboard;
  app.innerHTML = "";
  app.appendChild(fn(arg));
  markActiveNav(name);
  window.scrollTo({ top: 0 });
}
function markActiveNav(name) {
  const map = { dashboard: "dashboard", modules: "modules", module: "modules", section: "modules", flashcards: "flashcards", exam: "exam" };
  const active = map[name] || "dashboard";
  document.querySelectorAll(".nav__link").forEach((a) =>
    a.classList.toggle("is-active", a.getAttribute("href").replace("#", "") === active));
  moveNavInk();
}
function moveNavInk() {
  const ink = document.querySelector(".nav__ink");
  const active = document.querySelector(".nav__link.is-active");
  if (!active || !ink) { if (ink) ink.style.opacity = 0; return; }
  ink.style.opacity = 1;
  ink.style.left = active.offsetLeft + "px";
  ink.style.width = active.offsetWidth + "px";
}
