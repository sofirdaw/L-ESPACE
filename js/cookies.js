/* =========================================================
   L'ESPACE — cookies.js
   Gestion du consentement cookies conforme RGPD
   ========================================================= */

(function () {
  "use strict";

  const COOKIE_CONSENT_KEY = 'cookie_consent';
  const COOKIE_PREFERENCES_KEY = 'cookie_preferences';

  // Vérifier si l'utilisateur a déjà fait un choix (accepter ou refuser)
  function hasUserChosen() {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    return consent === "accepted" || consent === "rejected";
  }

  function isHomePage() {
    return document.body && document.body.dataset.page === "home";
  }

  // Sauvegarder le consentement
  function saveConsent(consent) {
    localStorage.setItem(COOKIE_CONSENT_KEY, consent);
  }

  // Sauvegarder les préférences
  function savePreferences(preferences) {
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(preferences));
  }

  // Charger les préférences
  function loadPreferences() {
    const prefs = localStorage.getItem(COOKIE_PREFERENCES_KEY);
    return prefs ? JSON.parse(prefs) : { analytics: false, marketing: false };
  }

  // Créer la bannière de cookies
  function createBanner() {
    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.className = 'cookie-banner';
    
    const lang = getLang();
    
    banner.innerHTML = `
      <div class="cookie-banner-content">
        <div class="cookie-banner-text">
          <h3 data-i18n="cookies.title">Nous utilisons des cookies</h3>
          <p data-i18n="cookies.text">Nous utilisons des cookies pour améliorer votre expérience et analyser le trafic du site.</p>
        </div>
        <div class="cookie-banner-buttons">
          <button class="btn btn-outline cookie-settings" data-i18n="cookies.settings">Paramètres</button>
          <button class="btn btn-primary cookie-accept" data-i18n="cookies.accept">Accepter</button>
          <button class="btn cookie-reject" data-i18n="cookies.reject">Refuser</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(banner);
    
    // Appliquer les traductions
    applyLang(lang);
    
    // Attacher les événements
    banner.querySelector('.cookie-accept').addEventListener('click', () => {
      saveConsent('accepted');
      savePreferences({ analytics: true, marketing: false });
      hideBanner();
    });
    
    banner.querySelector('.cookie-reject').addEventListener('click', () => {
      saveConsent('rejected');
      savePreferences({ analytics: false, marketing: false });
      hideBanner();
    });
    
    banner.querySelector('.cookie-settings').addEventListener('click', showSettings);
  }

  // Masquer la bannière
  function hideBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
      banner.classList.add('hidden');
      setTimeout(() => banner.remove(), 300);
    }
  }

  // Afficher les paramètres
  function showSettings() {
    const modal = document.createElement('div');
    modal.id = 'cookie-settings-modal';
    modal.className = 'cookie-modal';
    
    const lang = getLang();
    const prefs = loadPreferences();
    
    modal.innerHTML = `
      <div class="cookie-modal-content">
        <button class="cookie-modal-close">&times;</button>
        <h3 data-i18n="cookies.settings">Paramètres</h3>
        
        <div class="cookie-option">
          <label>
            <input type="checkbox" id="cookie-analytics" ${prefs.analytics ? 'checked' : ''}>
            <span data-i18n="cookies.analytics">Cookies analytiques</span>
          </label>
          <p data-i18n="cookies.analytics.desc">Ces cookies nous aident à comprendre comment les visiteurs utilisent notre site.</p>
        </div>
        
        <div class="cookie-option">
          <label>
            <input type="checkbox" id="cookie-marketing" ${prefs.marketing ? 'checked' : ''}>
            <span data-i18n="cookies.marketing">Cookies marketing</span>
          </label>
          <p data-i18n="cookies.marketing.desc">Ces cookies sont utilisés pour personnaliser les publicités.</p>
        </div>
        
        <button class="btn btn-primary cookie-save" data-i18n="cookies.save">Enregistrer les préférences</button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Appliquer les traductions
    applyLang(lang);
    
    // Attacher les événements
    modal.querySelector('.cookie-modal-close').addEventListener('click', () => {
      modal.classList.add('hidden');
      setTimeout(() => modal.remove(), 300);
    });
    
    modal.querySelector('.cookie-save').addEventListener('click', () => {
      const newPrefs = {
        analytics: modal.querySelector('#cookie-analytics').checked,
        marketing: modal.querySelector('#cookie-marketing').checked
      };
      savePreferences(newPrefs);
      saveConsent('accepted');
      hideBanner();
      modal.classList.add('hidden');
      setTimeout(() => modal.remove(), 300);
    });
  }

  // Initialiser (bannière uniquement sur la page d'accueil)
  function init() {
    if (!isHomePage() || hasUserChosen()) return;
    setTimeout(createBanner, 1000);
  }

  // Lancer au chargement de la page
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
