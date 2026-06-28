/* =========================================================
   L'ESPACE — blog.js
   Rendu des articles dynamiques depuis l'API + lecture en modal.
   ========================================================= */

(function () {
  "use strict";

  const grids = document.querySelectorAll("[data-blog-grid]");
  if (!grids.length) return;

  const API_URL = 'http://localhost:5000/api/articles';
  let articles = [];

  // Category mapping
  const categoryMap = {
    'architecture': 'Architecture',
    'btp': 'BTP',
    'conseils': 'Conseils',
    'actualites': 'Actualités'
  };

  // Fetch articles from API
  // Commenté pour charger instantanément avec les données statiques (plus rapide)
  // async function fetchArticles() {
  //   try {
  //     const response = await fetch(API_URL);
  //     articles = await response.json();
  //     render();
  //   } catch (error) {
  //     console.error('Error fetching articles:', error);
  //     // Fallback to static data if API fails
  //     renderStatic();
  //   }
  // }

  function cardMarkup(article) {
    const featuredImage = article.featuredImage 
      ? `<img src="http://localhost:5000${article.featuredImage}" alt="${article.title}" style="width:100%; height:200px; object-fit:cover;">`
      : `<div class="blog-thumb">${blogThumbSVG('actualites', article._id)}</div>`;
    
    const date = new Date(article.publishedAt || article.createdAt).toLocaleDateString('fr-FR');
    const category = categoryMap[article.category] || article.category;

    return `
      <article class="blog-card" data-reveal data-post="${article._id}" tabindex="0" role="button" aria-label="${article.title}">
        <div class="blog-thumb">${featuredImage}</div>
        <div class="blog-meta"><span>${category}</span><span>${date}</span></div>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <span class="blog-readmore" data-i18n="common.readmore">Lire l'article →</span>
      </article>`;
  }

  function render() {
    grids.forEach((grid) => {
      const limit = parseInt(grid.getAttribute("data-limit"), 10) || articles.length;
      grid.innerHTML = articles.slice(0, limit).map((p) => cardMarkup(p)).join("");
    });
    attachCardEvents();
    document.querySelectorAll("[data-blog-grid] [data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }

  // Fallback to static data
  function renderStatic() {
    const lang = getLang();
    grids.forEach((grid) => {
      const limit = parseInt(grid.getAttribute("data-limit"), 10) || BLOG_POSTS.length;
      grid.innerHTML = BLOG_POSTS.slice(0, limit).map((p) => `
        <article class="blog-card" data-reveal data-post="${p.id}" tabindex="0" role="button" aria-label="${p.title[lang]}">
          <div class="blog-thumb">${blogThumbSVG(p.catKey, p.id)}</div>
          <div class="blog-meta"><span>${p.category[lang]}</span><span>${p.date[lang]}</span></div>
          <h3>${p.title[lang]}</h3>
          <p>${p.excerpt[lang]}</p>
          <span class="blog-readmore" data-i18n="common.readmore">${DICT["common.readmore"][lang]} →</span>
        </article>
      `).join("");
    });
    attachCardEvents();
    document.querySelectorAll("[data-blog-grid] [data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }

  function attachCardEvents() {
    document.querySelectorAll(".blog-card").forEach((card) => {
      card.addEventListener("click", () => openArticle(card.getAttribute("data-post")));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(card.getAttribute("data-post")); }
      });
    });
  }

  const modal = document.querySelector("[data-article-modal]");

  async function openArticle(id) {
    if (!modal) return;
    
    // Commenté - Utilisation directe des données statiques pour chargement instantané
    // // Try to fetch from API first
    // try {
    //   const response = await fetch(`${API_URL}/${id}`);
    //   const article = await response.json();
    //   
    //   if (article && article._id) {
    //     const date = new Date(article.publishedAt || article.createdAt).toLocaleDateString('fr-FR');
    //     const category = categoryMap[article.category] || article.category;
    //     
    //     modal.querySelector("[data-article-meta]").textContent = `${category} · ${date}`;
    //     modal.querySelector("[data-article-title]").textContent = article.title;
    //     
    //     // Build content with images and videos
    //     let contentHtml = `<p>${article.excerpt}</p>`;
    //     
    //     if (article.featuredImage) {
    //       contentHtml += `<img src="http://localhost:5000${article.featuredImage}" alt="${article.title}" style="max-width:100%; margin: 1rem 0;">`;
    //     }
    //     
    //     contentHtml += `<div style="margin-top: 1rem;">${article.content.replace(/\n/g, '</p><p style="margin-top: 1rem;">')}</p></div>`;
    //     
    //     // Add additional images
    //     if (article.images && article.images.length > 0) {
    //       contentHtml += '<div style="display: flex; gap: 1rem; margin: 1rem 0; flex-wrap: wrap;">';
    //       article.images.forEach(img => {
    //         contentHtml += `<img src="http://localhost:5000${img}" style="max-width: 200px; max-height: 150px; object-fit: cover;">`;
    //       });
    //       contentHtml += '</div>';
    //     }
    //     
    //     // Add videos
    //     if (article.videos && article.videos.length > 0) {
    //       article.videos.forEach(video => {
    //         contentHtml += `<video src="http://localhost:5000${video}" controls style="max-width: 100%; margin: 1rem 0;"></video>`;
    //       });
    //     }
    //     
    //     modal.querySelector("[data-article-body]").innerHTML = contentHtml;
    //     modal.classList.add("is-open");
    //     document.body.style.overflow = "hidden";
    //     return;
    //   }
    // } catch (error) {
    //   console.error('Error fetching article:', error);
    // }
    
    // Utilisation directe des données statiques (chargement instantané)
    const post = BLOG_POSTS.find((p) => p.id === id);
    if (post) {
      const lang = getLang();
      modal.querySelector("[data-article-meta]").textContent = `${post.category[lang]} · ${post.date[lang]}`;
      modal.querySelector("[data-article-title]").textContent = post.title[lang];
      
      // Build content with images
      let contentHtml = post.body[lang].map((p) => `<p>${p}</p>`).join("");
      
      // Add images if they exist
      if (post.images && post.images.length > 0) {
        contentHtml += '<div class="article-images">';
        post.images.forEach(img => {
          contentHtml += `<img src="images/blog/${img}" alt="Image article" style="max-width:100%; margin: 1rem 0;">`;
        });
        contentHtml += '</div>';
      }
      
      modal.querySelector("[data-article-body]").innerHTML = contentHtml;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
  }

  function closeArticle() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (modal) {
    modal.querySelectorAll("[data-article-close]").forEach((el) => el.addEventListener("click", closeArticle));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeArticle(); });
  }

  // Initialize - Utilisation directe des données statiques pour chargement instantané
  renderStatic();
})();
