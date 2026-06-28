/* =========================================================
   illustrations.js - Affiche des images pour le site
   ========================================================= */

// Affiche une image de bâtiment pour le portfolio
function buildingSVG(opts) {
  const uid = opts.uid || "default";
  return `<img src="images/buildings/${uid}.jpg" alt="Bâtiment" loading="eager">`;
}

// Affiche une image pour les articles de blog
function blogThumbSVG(catKey, uid) {
  const id = uid || catKey || "default";
  return `<img src="images/blog/${id}.jpg" alt="Article">`;
}

// Affiche une photo pour l'équipe
function avatarSVG(initials, uid) {
  const id = uid || initials || "default";
  return `<img src="images/team/${id}.jpg" alt="${initials}">`;
}
