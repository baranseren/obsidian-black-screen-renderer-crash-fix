(function () {
  "use strict";

  function updateProgress() {
    var doc = document.documentElement;
    var scrollTop = doc.scrollTop || document.body.scrollTop;
    var scrollHeight = doc.scrollHeight - doc.clientHeight;
    var percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    document.getElementById("reading-progress").style.width = percent + "%";
  }

  function copyPageLink(button) {
    navigator.clipboard.writeText(window.location.href).then(function () {
      var original = button.textContent;
      button.textContent = button.dataset.done;
      window.setTimeout(function () { button.textContent = original; }, 1600);
    });
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("load", updateProgress);

  document.querySelectorAll("[data-copy-link]").forEach(function (button) {
    button.addEventListener("click", function () { copyPageLink(button); });
  });

  document.querySelectorAll("[data-print]").forEach(function (button) {
    button.addEventListener("click", function () { window.print(); });
  });
}());
