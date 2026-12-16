(function () {
  const INTRO_KEY = "gt-intro-seen";
  const DURATION = 2000;
  const intro = document.getElementById("dna-intro");
  const skip = document.getElementById("dna-intro-skip");
  const canvas = document.getElementById("dna-intro-canvas");
  if (!intro || !canvas) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let helix = null;
  let finished = false;

  function finishIntro() {
    if (finished) return;
    finished = true;
    if (helix) helix.stop();
    intro.classList.add("dna-intro--done");
    document.body.classList.remove("dna-intro-active");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch (_) {}
    window.setTimeout(function () {
      intro.remove();
    }, 450);
  }

  function drawFallback(p) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    const t = 1 - Math.pow(1 - p, 3);
    ctx.strokeStyle = "rgba(120, 220, 255, 0.7)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 40; i++) {
      const y = (i / 40) * h;
      const amp = 40 * (1 - t * 0.5);
      ctx.beginPath();
      ctx.moveTo(w / 2 - amp - t * w * 0.35, y);
      ctx.lineTo(w / 2 + amp + t * w * 0.35, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1 - t;
  }

  function runFallbackIntro() {
    document.body.classList.add("dna-intro-active");
    intro.classList.add("dna-intro--play");
    const t0 = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - t0) / DURATION);
      drawFallback(p);
      if (p < 1) requestAnimationFrame(frame);
      else finishIntro();
    }
    requestAnimationFrame(frame);
  }

  function startIntro() {
    document.body.classList.add("dna-intro-active");
    intro.setAttribute("aria-hidden", "false");
    intro.classList.add("dna-intro--play");

    if (typeof window.DnaHelixIntro !== "function" || !window.THREE) {
      runFallbackIntro();
      return;
    }

    helix = new window.DnaHelixIntro(canvas);
    if (!helix.renderer) {
      runFallbackIntro();
      return;
    }
    helix.duration = DURATION;
    helix.onComplete = finishIntro;
    helix.start();
  }

  if (prefersReduced) {
    intro.remove();
    return;
  }

  try {
    if (sessionStorage.getItem(INTRO_KEY) === "1") {
      intro.remove();
      return;
    }
  } catch (_) {}

  if (skip) skip.addEventListener("click", finishIntro);

  function waitForDeps(attempt) {
    if (window.THREE && typeof window.DnaHelixIntro === "function") {
      startIntro();
      return;
    }
    if (attempt > 40) {
      startIntro();
      return;
    }
    window.setTimeout(function () {
      waitForDeps(attempt + 1);
    }, 50);
  }

  if (document.readyState === "complete") waitForDeps(0);
  else window.addEventListener("load", function () {
    waitForDeps(0);
  });
})();