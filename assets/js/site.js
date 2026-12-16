(function () {
  const buttons = document.querySelectorAll("[data-pub-filter]");
  const items = document.querySelectorAll("[data-pub-tags]");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-pub-filter");
      buttons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      items.forEach(function (item) {
        if (filter === "all") {
          item.hidden = false;
          return;
        }
        const tags = item.getAttribute("data-pub-tags") || "";
        item.hidden = !tags.split("|").includes(filter);
      });
    });
  });
})();