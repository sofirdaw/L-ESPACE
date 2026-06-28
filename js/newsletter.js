/* =========================================================
   L'ESPACE — newsletter.js
   Gestion du formulaire d'abonnement à la newsletter
   ========================================================= */

(function () {
  "use strict";

  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;

  const successMsg = document.querySelector(".newsletter-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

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

    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.disabled = true;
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
      }
    })
    .then(response => {
      if (response.ok) {
        form.style.display = "none";
        if (successMsg) {
          successMsg.style.display = "block";
          successMsg.style.color = "var(--green-700)";
        }
      } else {
        emailInput.style.borderColor = "var(--red-500)";
        setTimeout(() => {
          emailInput.style.borderColor = "";
        }, 2000);
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = getLang() === "en" ? "Subscribe" : "S'abonner";
      }
    })
    .catch(error => {
      console.error('Error:', error);
      emailInput.style.borderColor = "var(--red-500)";
      setTimeout(() => {
        emailInput.style.borderColor = "";
      }, 2000);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = getLang() === "en" ? "Subscribe" : "S'abonner";
      }
    });
  });
})();
