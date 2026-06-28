/* =========================================================
   L'ESPACE — team.js
   Rendu de la grille équipe à partir de TEAM (data.js).
   ========================================================= */

(function () {
  "use strict";

  const grid = document.querySelector("[data-team-grid]");
  if (!grid) return;

  function cardMarkup(member, lang, i) {
    return `
      <div class="team-card" data-reveal data-reveal-delay="${i % 3}">
        <div class="team-avatar">${avatarSVG(member.initials, member.initials)}</div>
        <h4>${member.name[lang]}</h4>
        <span>${member.role[lang]}</span>
        <p>${member.bio[lang]}</p>
      </div>`;
  }

  function render() {
    const lang = getLang();
    grid.innerHTML = TEAM.map((m, i) => cardMarkup(m, lang, i)).join("");
    grid.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }

  document.addEventListener("langchange", render);
  render();
})();
