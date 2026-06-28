/* =========================================================
   L'ESPACE — newsletter.js
   Gestion du formulaire d'abonnement à la newsletter avec gestion des edge cases
   ========================================================= */

(function () {
  "use strict";

  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;

  const successMsg = document.querySelector(".newsletter-msg");
  let isSubmitting = false;
  let submitController = null;

  // Fonction pour afficher les notifications toast
  function showToast(message, type = 'error') {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 16px 24px;
      background: ${type === 'error' ? '#dc3545' : '#28a745'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      font-size: 14px;
      max-width: 300px;
      animation: slideIn 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  }

  // Ajouter les animations CSS pour les toasts
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Protection contre double soumission
    if (isSubmitting) {
      showToast(getLang() === "en" ? "Please wait, sending..." : "Veuillez patienter, envoi en cours...");
      return;
    }

    // Vérifier la connexion
    if (!navigator.onLine) {
      showToast(getLang() === "en" ? "No internet connection. Please check your connection." : "Pas de connexion internet. Vérifiez votre connexion.");
      return;
    }

    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    // Validation simple de l'email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.style.borderColor = "var(--red-500)";
      setTimeout(() => {
        emailInput.style.borderColor = "";
      }, 2000);
      return;
    }

    isSubmitting = true;
    submitController = new AbortController();
    const timeoutId = setTimeout(() => submitController.abort(), 30000); // 30 secondes timeout

    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.textContent = getLang() === "en" ? "Sending…" : "Envoi en cours…";
    }

    // Envoi via Formspree
    const formData = new FormData();
    formData.append('email', email);
    formData.append('language', getLang());
    formData.append('_subject', getLang() === 'en' ? 'Newsletter Subscription' : 'Abonnement Newsletter');

    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      },
      signal: submitController.signal
    })
    .then(response => {
      clearTimeout(timeoutId);
      
      // Gérer erreur 429 (limite Formspree)
      if (response.status === 429) {
        throw new Error('TOO_MANY_REQUESTS');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP_${response.status}`);
      }
      
      return response.json();
    })
    .then(result => {
      if (result.ok) {
        form.style.display = "none";
        if (successMsg) {
          successMsg.style.display = "block";
          successMsg.style.color = "var(--green-700)";
        }
        showToast(getLang() === "en" ? "Successfully subscribed!" : "Abonnement réussi !", 'success');
      } else {
        emailInput.style.borderColor = "var(--red-500)";
        setTimeout(() => {
          emailInput.style.borderColor = "";
        }, 2000);
        throw new Error(result.error || 'FORMSPREE_ERROR');
      }
    })
    .catch(error => {
      clearTimeout(timeoutId);
      
      console.error('Error:', error);
      
      if (error.name === 'AbortError') {
        showToast(getLang() === "en" ? "Request timeout. Please try again." : "Délai d'attente dépassé. Veuillez réessayer.");
      } else if (error.message === 'TOO_MANY_REQUESTS') {
        showToast(getLang() === "en" ? "Too many requests. Please try again later." : "Trop de requêtes. Veuillez réessayer plus tard.");
      } else if (error.message === 'HTTP_403') {
        // Erreur CORS - fallback vers soumission native
        console.log('CORS error - fallback vers soumission native');
        form.submit();
      } else {
        // Autres erreurs - fallback vers soumission native
        console.log('Fallback vers soumission native');
        form.submit();
      }
    })
    .finally(() => {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.originalText || (getLang() === "en" ? "Subscribe" : "S'abonner");
      }
    });
  });
})();
