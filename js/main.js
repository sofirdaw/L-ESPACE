/* =========================================================
   L'ESPACE — main.js
   Comportements transverses à toutes les pages.
   ========================================================= */

(function () {
  "use strict";

  /* ---- Header : ombre + compression au scroll ---- */
  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- Navigation mobile ---- */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.classList.toggle("is-open");
      navLinks.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navToggle.classList.remove("is-open");
        navLinks.classList.remove("is-open");
        document.body.style.overflow = "";
      })
    );
  }

  /* ---- Lien de nav actif selon la page courante ---- */
  const page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll(`.nav-links a[data-page="${page}"]`).forEach((a) =>
      a.classList.add("is-active")
    );
  }

  /* ---- Révélation au scroll (IntersectionObserver) ---- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---- Année courante dans le footer ---- */
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Newsletter (démo front-end uniquement) ---- */
  const newsletterForm = document.querySelector("[data-newsletter-form]");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = newsletterForm.querySelector(".newsletter-msg");
      const input = newsletterForm.querySelector("input[type='email']");
      if (input) input.value = "";
      if (msg) msg.classList.add("is-visible");
      // NOTE : pour une vraie inscription, brancher ici un service comme
      // Mailchimp, Brevo (Sendinblue) ou un endpoint backend maison.
    });
  }
})();
