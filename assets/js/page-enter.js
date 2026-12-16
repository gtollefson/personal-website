(function () {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loaderMs = Math.max(0, parseInt(loader.getAttribute("data-loader-ms") || "1000", 10) || 1000);

  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".site-footer");
  const blocks = Array.from(document.querySelectorAll("main .hero, main .section"));

  function markReveals() {
    blocks.forEach(function (sec) {
      var title = sec.querySelector(":scope > h1, :scope > h2");
      Array.from(sec.children).forEach(function (el) {
        if (el === title) {
          el.classList.add("reveal", "reveal--title");
        } else {
          el.classList.add("reveal", "reveal--content");
        }
      });
    });
    if (header) header.classList.add("reveal", "reveal--header");
    if (footer) footer.classList.add("reveal", "reveal--footer");
  }

  function show(el) {
    if (el) el.classList.add("is-visible");
  }

  function runReveal() {
    document.body.classList.remove("is-page-loading");
    document.body.classList.add("page-enter-revealing");

    var delay = 0;
    var titleGap = 100;
    var contentGap = 45;

    setTimeout(function () {
      show(header);
    }, delay);
    delay += 90;

    blocks.forEach(function (sec) {
      var title = sec.querySelector(".reveal--title");
      var contents = sec.querySelectorAll(".reveal--content");
      (function (t, d) {
        setTimeout(function () {
          show(t);
        }, d);
      })(title, delay);
      delay += titleGap;
      contents.forEach(function (el, ci) {
        (function (node, d) {
          setTimeout(function () {
            show(node);
          }, d);
        })(el, delay + ci * contentGap);
      });
      delay += contents.length * contentGap + 60;
    });

    setTimeout(function () {
      show(footer);
    }, delay);

    setTimeout(function () {
      document.body.classList.add("page-enter-complete");
      loader.remove();
    }, delay + 500);
  }

  function dismissLoader() {
    loader.classList.add("page-loader--out");
    window.setTimeout(runReveal, 380);
  }

  markReveals();

  if (reduced) {
    loader.remove();
    document.body.classList.add("page-enter-complete");
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  document.body.classList.add("is-page-loading");
  window.setTimeout(dismissLoader, loaderMs);
})();