/* =========================================================
   L'ESPACE — contact.js
   Validation + envoi du formulaire de devis avec gestion des edge cases.

   ⚠️ BRANCHEMENT BACKEND :
   Pour l'instant, la soumission est simulée côté navigateur
   (aucune donnée n'est envoyée nulle part). Pour recevoir
   réellement les demandes par e-mail, deux options simples :
     1) Formspree (https://formspree.io) : remplacer l'action
        du <form> par votre URL Formspree et laisser le form
        se soumettre nativement (enlever preventDefault ici).
     2) EmailJS (https://www.emailjs.com) : appeler emailjs.send()
        dans handleSubmit() ci-dessous avec vos identifiants.
   ========================================================= */

(function () {
  "use strict";

  const form = document.querySelector("[data-quote-form]");
  if (!form) return;

  const successPanel = document.querySelector("[data-form-success]");
  let isSubmitting = false;
  let submitController = null;

  // Vérifier si le formulaire vient d'être soumis avec succès
  // Via sessionStorage ou paramètre URL de Formspree
  const urlParams = new URLSearchParams(window.location.search);
  const formspreeSuccess = urlParams.get('success') === 'true' || 
                          urlParams.get('formspree') === 'success' ||
                          window.location.hash === '#success';
  
  if (sessionStorage.getItem('formSubmitted') === 'true' || formspreeSuccess) {
    form.reset();
    form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
    form.hidden = true;
    if (successPanel) successPanel.classList.add("is-visible");
    sessionStorage.removeItem('formSubmitted');
    
    // Nettoyer l'URL pour enlever les paramètres de succès
    if (formspreeSuccess) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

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

  const validators = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => /^[+0-9\s().-]{7,}$/.test(v.trim()),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v) => v.trim().length >= 10,
  };

  function setError(field, hasError) {
    const wrap = field.closest(".field");
    if (wrap) wrap.classList.toggle("has-error", hasError);
  }

  function validateField(field) {
    const rule = validators[field.name];
    if (!rule) return true;
    const ok = rule(field.value);
    setError(field, !ok);
    return ok;
  }

  form.querySelectorAll("input[name], textarea[name]").forEach((field) => {
    if (!validators[field.name]) return;
    field.addEventListener("blur", () => validateField(field));
  });

  // Confirmation avant navigation si envoi en cours
  window.addEventListener('beforeunload', (e) => {
    if (isSubmitting) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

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
    
    let valid = true;
    form.querySelectorAll("input[name], textarea[name]").forEach((field) => {
      if (validators[field.name] && !validateField(field)) valid = false;
    });
    if (!valid) {
      const firstError = form.querySelector(".has-error input, .has-error textarea");
      if (firstError) firstError.focus();
      return;
    }

    isSubmitting = true;
    submitController = new AbortController();
    const timeoutId = setTimeout(() => submitController.abort(), 30000); // 30 secondes timeout

    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.setAttribute("disabled", "true");
      submitBtn.dataset.originalText = submitBtn.textContent;
      submitBtn.textContent = getLang() === "en" ? "Sending…" : "Envoi en cours…";
    }

    // Marquer que le formulaire est en cours de soumission
    sessionStorage.setItem('formSubmitted', 'true');

    // Envoi via Formspree avec AJAX (version gratuite)
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    fetch(form.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data),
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
        // Succès : vider le formulaire et afficher le message
        form.reset();
        form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
        form.hidden = true;
        if (successPanel) successPanel.classList.add("is-visible");
        sessionStorage.removeItem('formSubmitted');
        showToast(getLang() === "en" ? "Request sent successfully!" : "Demande envoyée avec succès !", 'success');
      } else {
        // Erreur Formspree
        sessionStorage.removeItem('formSubmitted');
        throw new Error(result.error || 'FORMSPREE_ERROR');
      }
    })
    .catch(error => {
      clearTimeout(timeoutId);
      
      console.error('Error:', error);
      
      if (error.name === 'AbortError') {
        sessionStorage.removeItem('formSubmitted');
        showToast(getLang() === "en" ? "Request timeout. Please try again." : "Délai d'attente dépassé. Veuillez réessayer.");
      } else if (error.message === 'TOO_MANY_REQUESTS') {
        sessionStorage.removeItem('formSubmitted');
        showToast(getLang() === "en" ? "Too many requests. Please try again later." : "Trop de requêtes. Veuillez réessayer plus tard.");
      } else if (error.message === 'HTTP_403') {
        // Erreur CORS - fallback vers soumission native
        // NE PAS nettoyer sessionStorage pour afficher le message au retour
        console.log('CORS error - fallback vers soumission native');
        form.submit();
      } else {
        // Autres erreurs - fallback vers soumission native
        // NE PAS nettoyer sessionStorage pour afficher le message au retour
        console.log('Fallback vers soumission native');
        form.submit();
      }
    })
    .finally(() => {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.removeAttribute("disabled");
        submitBtn.textContent = submitBtn.dataset.originalText || (getLang() === "en" ? "Send" : "Envoyer");
      }
    });
  });

  const resetBtn = document.querySelector("[data-form-reset]");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      if (successPanel) successPanel.classList.remove("is-visible");
      form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
    });
  }
})();
