/* =========================================================
   L'ESPACE — testimonials.js
   Carrousel de témoignages avec rotation automatique.
   ========================================================= */

(function () {
  "use strict";

  const slider = document.querySelector("[data-testimonial-slider]");
  if (!slider) return;

  const slidesWrap = slider.querySelector("[data-testimonial-slides]");
  const dotsWrap = slider.querySelector("[data-testimonial-dots]");
  const prevBtn = slider.querySelector("[data-testimonial-prev]");
  const nextBtn = slider.querySelector("[data-testimonial-next]");

  let active = 0;
  let timer = null;

  function slideMarkup(t, lang) {
    return `
      <div class="testimonial-slide">
        <p class="testimonial-quote">${t.quote[lang]}</p>
        <div class="testimonial-author">
          <span class="testimonial-avatar">${t.initials}</span>
          <div>
            <strong>${t.name[lang]}</strong>
            <span>${t.role[lang]}</span>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const lang = getLang();
    slidesWrap.innerHTML = TESTIMONIALS.map((t) => slideMarkup(t, lang)).join("");
    dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
    show(active, false);
    attachDotEvents();
  }

  function show(index, restart) {
    const slides = slidesWrap.querySelectorAll(".testimonial-slide");
    const dots = dotsWrap.querySelectorAll("button");
    active = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === active));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
    if (restart !== false) restartAutoplay();
  }

  function attachDotEvents() {
    dotsWrap.querySelectorAll("button").forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  }

  function restartAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => show(active + 1), 6000);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => show(active - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => show(active + 1));

  document.addEventListener("langchange", render);
  render();
  restartAutoplay();
})();
