/* ClaudeDojo - UI wiring: keyboard, reset modal, drawer, music, init */

/* keyboard: space=flip, arrows=navigate, 1/2=grade */
document.addEventListener("keydown", (e) => {
  if (parseHash().name !== "flashcards" || !deck.cards.length) return;
  if (e.code === "Space") { e.preventDefault(); flipCard(); }
  else if (e.code === "ArrowRight") { e.preventDefault(); nextCard(); }
  else if (e.code === "ArrowLeft") { e.preventDefault(); prevCard(); }
  else if (e.code === "Enter") { e.preventDefault(); markComplete(); }
});

/* reset progress — styled confirm modal (triggered from footer + side menu) */
const resetModal = document.getElementById("reset-modal");
function openReset() { resetModal.classList.add("is-on"); resetModal.setAttribute("aria-hidden", "false"); }
function closeReset() { resetModal.classList.remove("is-on"); resetModal.setAttribute("aria-hidden", "true"); }
document.querySelectorAll(".reset-btn").forEach((b) =>
  b.addEventListener("click", () => { setMenu(false); openReset(); }));
document.getElementById("reset-cancel").addEventListener("click", closeReset);
document.getElementById("reset-confirm").addEventListener("click", () => {
  state = defaultState(); save(); exam = null; syncBelt(); render(); closeReset();
});
resetModal.addEventListener("click", (e) => { if (e.target === resetModal) closeReset(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeReset(); });

/* slide-out menu drawer */
const menuToggle = document.getElementById("menu-toggle");
const drawer = document.getElementById("drawer");
const drawerScrim = document.getElementById("drawer-scrim");
function setMenu(open) {
  drawer.classList.toggle("is-open", open);
  drawerScrim.classList.toggle("is-open", open);
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  drawer.setAttribute("aria-hidden", String(!open));
}
menuToggle.addEventListener("click", () => setMenu(!drawer.classList.contains("is-open")));
drawerScrim.addEventListener("click", () => setMenu(false));
drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- background lofi music (streamed from YouTube) ---------- */
const LOFI_DEFAULT_ID = "sF80I-TQiW0";   // default track; user can paste their own in the drawer
const musicBtn = document.getElementById("music-toggle");
const musicInput = document.getElementById("music-input");
let ytPlayer = null, musicReady = false, wantPlay = true;
let lofiId = localStorage.getItem("claudedojo.lofi") || LOFI_DEFAULT_ID;
function parseYouTubeId(s) {
  s = (s || "").trim();
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/) || s.match(/^([A-Za-z0-9_-]{11})$/);
  return m ? m[1] : "";
}

function isPlaying() {
  return musicReady && ytPlayer.getPlayerState && ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
}
function paintMusicBtn() { musicBtn.classList.toggle("is-playing", isPlaying()); }
function tryPlay() { if (ytPlayer && musicReady && wantPlay) ytPlayer.playVideo(); }

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("yt-player", {
    width: "200", height: "120", videoId: lofiId,
    host: "https://www.youtube-nocookie.com",
    playerVars: { autoplay: 1, controls: 0, loop: 1, playlist: lofiId, playsinline: 1, origin: location.origin },
    events: {
      onReady: (e) => {
        musicReady = true; e.target.setVolume(40);
        try {                                  // resume the 12-hour mix where it left off
          const p = JSON.parse(localStorage.getItem("claudedojo.lofipos") || "null");
          if (p && p.id === lofiId && p.t > 5) e.target.seekTo(p.t, true);
        } catch (err) { /* ignore */ }
        tryPlay(); paintMusicBtn();
      },
      onStateChange: paintMusicBtn,
    },
  });
};

musicBtn.addEventListener("click", () => {
  wantPlay = !isPlaying();
  if (wantPlay) tryPlay();
  else if (musicReady) ytPlayer.pauseVideo();
  paintMusicBtn();
});

if (musicInput) {
  if (localStorage.getItem("claudedojo.lofi")) musicInput.value = lofiId;
  musicInput.addEventListener("keydown", (e) => e.stopPropagation());   // don't trigger card shortcuts while typing
  musicInput.addEventListener("change", () => {
    const id = parseYouTubeId(musicInput.value);
    if (!id) { musicInput.value = lofiId; return; }
    lofiId = id;
    localStorage.setItem("claudedojo.lofi", id);
    musicInput.value = id;
    wantPlay = true;
    if (ytPlayer && musicReady) ytPlayer.loadVideoById(id);
  });
}

// Browsers block audio until a real user gesture. Retry on every click until it actually plays.
function kickstartMusic() {
  tryPlay();
  setTimeout(() => { if (isPlaying()) document.removeEventListener("pointerdown", kickstartMusic); }, 500);
}
document.addEventListener("pointerdown", kickstartMusic);

(function loadYouTube() {
  if (window.YT) return;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

/* ---- player UI: waveform seek, scrolling title, resume position ---- */
function fmtClock(s) {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
}

const waveform = document.getElementById("waveform");
let scrubbing = false;
if (waveform) {
  const N = 48;
  for (let i = 0; i < N; i++) {
    // deterministic pseudo-waveform so the bars look organic but stable
    const v = 0.30 + 0.34 * Math.abs(Math.sin(i * 0.5)) + 0.22 * Math.abs(Math.sin(i * 1.7 + 1)) + 0.12 * ((i * 53 % 19) / 19);
    const bar = document.createElement("span");
    bar.className = "wave-bar";
    bar.style.height = Math.round(Math.min(1, v) * 100) + "%";
    waveform.appendChild(bar);
  }
  const fracAt = (e) => {
    const r = waveform.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };
  const preview = (frac) => {                 // live visual + time while dragging
    paintWave(frac);
    const timeEl = document.getElementById("music-time");
    const d = ytPlayer && musicReady ? ytPlayer.getDuration() : 0;
    if (d > 0 && timeEl) timeEl.textContent = fmtClock(d * frac);
  };
  const seekFrac = (frac) => {
    if (!ytPlayer || !musicReady) return;
    const d = ytPlayer.getDuration();
    if (d > 0) { ytPlayer.seekTo(d * frac, true); wantPlay = true; ytPlayer.playVideo(); }
  };
  let lastSeek = 0;
  waveform.addEventListener("pointerdown", (e) => {
    if (!ytPlayer || !musicReady) return;
    scrubbing = true;
    try { waveform.setPointerCapture(e.pointerId); } catch (err) {}
    preview(fracAt(e));
  });
  waveform.addEventListener("pointermove", (e) => {
    if (!scrubbing) return;
    const f = fracAt(e);
    preview(f);
    const now = Date.now();
    if (now - lastSeek > 140) { lastSeek = now; seekFrac(f); }   // throttle live seeking
  });
  const endScrub = (e) => {
    if (!scrubbing) return;
    scrubbing = false;
    try { waveform.releasePointerCapture(e.pointerId); } catch (err) {}
    seekFrac(fracAt(e));
  };
  waveform.addEventListener("pointerup", endScrub);
  waveform.addEventListener("pointercancel", () => { scrubbing = false; });
}
function paintWave(frac) {
  if (!waveform) return;
  const bars = waveform.children, cut = frac * bars.length;
  for (let i = 0; i < bars.length; i++) bars[i].classList.toggle("is-played", i < cut);
}

// scrolling "train-station" title — only animates when the text overflows
const ticker = document.getElementById("track-title");
let lastTitle = "";
function setTitle(text) {
  if (!ticker) return;
  ticker.innerHTML = "";
  const track = document.createElement("div");
  track.className = "ticker__track";
  const item = document.createElement("span");
  item.className = "ticker__item";
  item.textContent = text;
  track.appendChild(item);
  ticker.appendChild(track);
  requestAnimationFrame(() => {
    if (item.scrollWidth > ticker.clientWidth + 2) {
      track.appendChild(item.cloneNode(true));      // second copy for a seamless loop
      track.classList.add("is-scroll");
      track.style.setProperty("--dur", Math.max(8, Math.round(item.scrollWidth / 40)) + "s");
    }
  });
}

setInterval(() => {
  if (!ytPlayer || !musicReady || scrubbing) return;   // don't overwrite the playhead mid-drag
  const d = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
  const t = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
  const timeEl = document.getElementById("music-time"), durEl = document.getElementById("music-dur");
  if (timeEl) timeEl.textContent = fmtClock(t);
  if (durEl && d > 0) durEl.textContent = fmtClock(d);
  if (d > 0) paintWave(t / d);
  if (t > 0) localStorage.setItem("claudedojo.lofipos", JSON.stringify({ id: lofiId, t }));
  const data = ytPlayer.getVideoData ? ytPlayer.getVideoData() : null;
  if (data && data.title && data.title !== lastTitle) { lastTitle = data.title; setTitle(data.title); }
}, 1000);

window.addEventListener("resize", moveNavInk);
window.addEventListener("hashchange", render);
paintBeltChip();
render();
syncBelt();
