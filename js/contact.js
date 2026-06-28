/* =========================================================
   L'ESPACE — contact.js
   Validation + envoi du formulaire de devis.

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

  // Vérifier si le formulaire vient d'être soumis avec succès
  if (sessionStorage.getItem('formSubmitted') === 'true') {
    form.reset();
    form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
    form.hidden = true;
    if (successPanel) successPanel.classList.add("is-visible");
    sessionStorage.removeItem('formSubmitted');
  }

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

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    let valid = true;
    form.querySelectorAll("input[name], textarea[name]").forEach((field) => {
      if (validators[field.name] && !validateField(field)) valid = false;
    });
    if (!valid) {
      const firstError = form.querySelector(".has-error input, .has-error textarea");
      if (firstError) firstError.focus();
      return;
    }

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
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
      if (result.ok) {
        // Succès : vider le formulaire et afficher le message
        form.reset();
        form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
        form.hidden = true;
        if (successPanel) successPanel.classList.add("is-visible");
        sessionStorage.removeItem('formSubmitted');
      } else {
        // Erreur Formspree
        sessionStorage.removeItem('formSubmitted');
        throw new Error(result.error || 'Erreur Formspree');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      sessionStorage.removeItem('formSubmitted');
      // En cas d'erreur AJAX, fallback vers soumission native
      console.log('Fallback vers soumission native');
      form.submit();
    })
    .finally(() => {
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
