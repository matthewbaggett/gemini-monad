// Theme switch. The page has no other script.
(function () {
  var b = document.querySelector(".theme-btn");
  if (!b) return;
  b.addEventListener("click", function () {
    var r = document.documentElement;
    var t = r.getAttribute("data-theme") === "dark" ? "light" : "dark";
    r.setAttribute("data-theme", t);
    try { localStorage.setItem("gemini-theme", t); } catch (e) {}
  });
})();
