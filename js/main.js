(function () {
  // Project filters
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".project");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      cards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat").split(" ").indexOf(f) !== -1;
        card.hidden = !show;
      });
    });
  });
})();
