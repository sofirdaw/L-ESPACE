/* =========================================================
   L'ESPACE — contact.js
   Validation + envoi natif Formspree (compatible reCAPTCHA).
   ========================================================= */

(function () {
  "use strict";

  const form = document.querySelector("[data-quote-form]");
  if (!form) return;

  const successPanel = document.querySelector("[data-form-success]");
  const submitBtn = form.querySelector("button[type='submit']");
  const defaultSubmitLabel = submitBtn ? submitBtn.textContent : "";
  const STORAGE = {
    pending: "lespace_quote_pending",
  };

  function getReturnUrl() {
    const path = window.location.pathname || "/contact.html";
    return `${window.location.origin}${path}?formspree=success`;
  }

  function updateNextUrl() {
    const nextField = form.querySelector('[name="_next"]');
    if (nextField) nextField.value = getReturnUrl();
  }

  function isUrlSuccess() {
    const params = new URLSearchParams(window.location.search);
    return (
      params.get("formspree") === "success" ||
      params.get("sent") === "1" ||
      window.location.hash === "#success"
    );
  }

  function applySuccessState() {
    const urlSuccess = isUrlSuccess();
    const wasPending = localStorage.getItem(STORAGE.pending) === "1";

    if (!urlSuccess && !wasPending) return;

    document.documentElement.classList.add("quote-form-success");
    form.reset();
    form.hidden = true;
    form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
    if (successPanel) successPanel.classList.add("is-visible");

    localStorage.removeItem(STORAGE.pending);

    if (urlSuccess) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  function showToast(message, type = "error") {
    const toast = document.createElement("div");
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 16px 24px;
      background: ${type === "error" ? "#dc3545" : "#28a745"};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      font-size: 14px;
      max-width: 300px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  updateNextUrl();
  applySuccessState();
  window.addEventListener("pageshow", applySuccessState);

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
    if (!navigator.onLine) {
      e.preventDefault();
      showToast(
        getLang() === "en"
          ? "No internet connection. Please check your connection."
          : "Pas de connexion internet. Vérifiez votre connexion."
      );
      return;
    }

    let valid = true;
    form.querySelectorAll("input[name], textarea[name]").forEach((field) => {
      if (validators[field.name] && !validateField(field)) valid = false;
    });

    if (!valid) {
      e.preventDefault();
      const firstError = form.querySelector(".has-error input, .has-error textarea");
      if (firstError) firstError.focus();
      return;
    }

    updateNextUrl();
    localStorage.setItem(STORAGE.pending, "1");

    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = getLang() === "en" ? "Sending…" : "Envoi en cours…";
    }
  });

  const resetBtn = document.querySelector("[data-form-reset]");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      document.documentElement.classList.remove("quote-form-success");
      if (successPanel) successPanel.classList.remove("is-visible");
      form.querySelectorAll(".field.has-error").forEach((f) => f.classList.remove("has-error"));
      localStorage.removeItem(STORAGE.pending);
      updateNextUrl();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultSubmitLabel;
      }
    });
  }
})();
