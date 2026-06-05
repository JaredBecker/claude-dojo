/* ClaudeDojo - belt-up celebration + confetti */

/* ============================================================
   CELEBRATION + CONFETTI
   ============================================================ */
function celebrate(belt) {
  const overlay = document.getElementById("celebrate");
  overlay.querySelector(".celebrate__belt").style.background = belt.color;
  overlay.querySelector(".celebrate__text").textContent =
    belt.key === "black"
      ? "Black belt — you're exam ready. Go pass the real thing."
      : "You've earned your " + belt.label.toLowerCase() + ". Keep going.";
  overlay.classList.add("is-on");
  overlay.setAttribute("aria-hidden", "false");
  launchConfetti();
}
document.getElementById("celebrate-close").addEventListener("click", () => {
  const o = document.getElementById("celebrate");
  o.classList.remove("is-on");
  o.setAttribute("aria-hidden", "true");
});

function launchConfetti() {
  const canvas = document.getElementById("confetti");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = (canvas.width = window.innerWidth);
  const H = (canvas.height = window.innerHeight);
  const colors = ["#EA8FAD", "#E7C04B", "#5C9A57", "#4A7FB5", "#7E5AA2", "#C85A82"];
  const N = 140;
  const bits = Array.from({ length: N }, (_, k) => ({
    x: W / 2 + (k % 2 ? 1 : -1) * (k % 40) * 3, y: H / 2 - 40,
    vx: (((k * 9301 + 49297) % 233280) / 233280 - 0.5) * 14,
    vy: -6 - (((k * 1234 + 7) % 100) / 100) * 9,
    g: 0.32 + (k % 5) * 0.04, r: 5 + (k % 6),
    rot: (k % 360) * (Math.PI / 180), vr: (k % 2 ? 1 : -1) * 0.2,
    c: colors[k % colors.length],
  }));
  let frames = 0;
  function frame() {
    ctx.clearRect(0, 0, W, H); frames++;
    bits.forEach((b) => {
      b.vy += b.g; b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.vx *= 0.99;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
      ctx.fillStyle = b.c; ctx.fillRect(-b.r / 2, -b.r / 2, b.r, b.r * 0.6); ctx.restore();
    });
    if (frames < 220) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
  }
  frame();
}
