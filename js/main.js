(function () {
  "use strict";

  /* Tema claro/oscuro: respeta el del sistema y guarda la elección manual */
  var themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", function () {
    var current =
      document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* Año en el footer */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
