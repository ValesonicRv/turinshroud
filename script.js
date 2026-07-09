document.addEventListener("DOMContentLoaded", () => {
  // Toggle del menu su mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".topnav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Segna la pagina corrente nel menu
  const current = document.body.dataset.page;
  if (current) {
    document.querySelectorAll(`.topnav a[data-page="${current}"]`).forEach((link) => {
      link.setAttribute("aria-current", "page");
    });
  }
});
