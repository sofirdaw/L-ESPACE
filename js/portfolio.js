/* =========================================================
   L'ESPACE — portfolio.js
   Rendu des projets, filtrage par catégorie, lightbox détail.
   ========================================================= */

(function () {
  "use strict";

  const grids = document.querySelectorAll("[data-portfolio-grid]");
  if (!grids.length) return;

  function cardMarkup(project, lang) {
    const svg = buildingSVG({ uid: project.id, category: project.category, seed: hashId(project.id) });
    return `
      <article class="portfolio-card" data-reveal data-category="${project.category}" data-project="${project.id}" tabindex="0" role="button" aria-label="${project.title[lang]}">
        ${svg}
        <div class="overlay">
          <span class="cat">${catLabel(project.category, lang)}</span>
          <h3>${project.title[lang]}</h3>
        </div>
      </article>`;
  }

  function hashId(id) {
    return id.split("").reduce((a, c) => a + c.charCodeAt(0) * 7, 0);
  }

  function catLabel(cat, lang) {
    const map = {
      residential: { fr: "Résidentiel", en: "Residential" },
      commercial: { fr: "Commercial", en: "Commercial" },
      institutional: { fr: "Institutionnel", en: "Institutional" },
      renovation: { fr: "Rénovation", en: "Renovation" },
    };
    return (map[cat] && map[cat][lang]) || cat;
  }

  function render() {
    const lang = getLang();
    grids.forEach((grid) => {
      const limit = parseInt(grid.getAttribute("data-limit"), 10) || PROJECTS.length;
      const items = PROJECTS.slice(0, limit);
      grid.innerHTML = items.map((p) => cardMarkup(p, lang)).join("");
    });
    attachCardEvents();
    /* Permet au reveal-on-scroll de re-détecter les nouveaux nœuds */
    document.dispatchEvent(new CustomEvent("contentRendered"));
    document.querySelectorAll("[data-portfolio-grid] [data-reveal]").forEach((el) => {
      if (!("IntersectionObserver" in window)) { el.classList.add("is-visible"); return; }
      el.classList.add("is-visible");
    });
  }

  function attachCardEvents() {
    document.querySelectorAll(".portfolio-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(card.getAttribute("data-project")));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(card.getAttribute("data-project"));
        }
      });
    });
  }

  /* ---- Filtres (présents uniquement sur la page Réalisations) ---- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (filterButtons.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const filter = btn.getAttribute("data-filter");
        document.querySelectorAll(".portfolio-card").forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* ---- Lightbox ---- */
  const lightbox = document.querySelector("[data-lightbox]");

  function openLightbox(id) {
    if (!lightbox) return;
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    const lang = getLang();
    lightbox.querySelector("[data-lightbox-visual]").innerHTML = buildingSVG({ uid: "lb-" + project.id, category: project.category, seed: hashId(project.id) });
    lightbox.querySelector("[data-lightbox-cat]").textContent = catLabel(project.category, lang);
    lightbox.querySelector("[data-lightbox-title]").textContent = project.title[lang];
    lightbox.querySelector("[data-lightbox-excerpt]").textContent = project.excerpt[lang];
    lightbox.querySelector("[data-lightbox-location]").textContent = project.location[lang];
    lightbox.querySelector("[data-lightbox-year]").textContent = project.year;
    lightbox.querySelector("[data-lightbox-surface]").textContent = project.surface;
    lightbox.querySelector("[data-lightbox-category]").textContent = catLabel(project.category, lang);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => el.addEventListener("click", closeLightbox));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }

  document.addEventListener("langchange", render);
  render();
})();
