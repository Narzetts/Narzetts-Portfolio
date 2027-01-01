/* Menu navigasi seluler halaman galeri. */
(function () {
  "use strict";
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  if (!hamburger || !menu) return;

  function setOpen(open) {
    hamburger.classList.toggle("active", open);
    menu.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    hamburger.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    document.documentElement.classList.toggle("menu-open", open);
  }

  hamburger.addEventListener("click", () => setOpen(!menu.classList.contains("active")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("active")) setOpen(false);
  });
})();
