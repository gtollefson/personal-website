(function () {
  const INTRO_KEY = "gt-intro-seen";
  const intro = document.getElementById("dna-intro");
  const skip = document.getElementById("dna-intro-skip");
  if (!intro) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function finishIntro() {
    intro.classList.add("dna-intro--done");
    document.body.classList.remove("dna-intro-active");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch (_) {}
    window.setTimeout(function () {
      intro.remove();
    }, 700);
  }

  function startIntro() {
    document.body.classList.add("dna-intro-active");
    intro.setAttribute("aria-hidden", "false");
    requestAnimationFrame(function () {
      intro.classList.add("dna-intro--play");
    });
    window.setTimeout(finishIntro, 2600);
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

  skip.addEventListener("click", function () {
    finishIntro();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startIntro);
  } else {
    startIntro();
  }
})();