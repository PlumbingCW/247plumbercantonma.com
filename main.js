(function () {
  "use strict";
  var BP = 768;
  var btn = document.querySelector(".hamburger");
  var drawer = document.getElementById("mob-drawer");
  var root = document.documentElement;
  if (!btn || !drawer) { return; }
  var closeBtn = drawer.querySelector(".mob-drawer-close");
  function setOpen(open) {
    drawer.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    root.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) { closeBtn.focus(); } else if (!open) { btn.focus({ preventScroll: true }); }
  }
  btn.addEventListener("click", function () { setOpen(!drawer.classList.contains("open")); });
  if (closeBtn) { closeBtn.addEventListener("click", function () { setOpen(false); }); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) { setOpen(false); }
  });
  drawer.addEventListener("click", function (e) {
    if (e.target.closest("a")) { root.style.overflow = ""; }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BP && drawer.classList.contains("open")) { setOpen(false); }
  });
})();
