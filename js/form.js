/**
 * form.js — Order form validation + submission
 * Validates required fields inline before submitting.
 * Shows accessible error messages with ARIA live regions.
 */

(function () {
  'use strict';

  const form       = document.getElementById('order-form');
  const submitBtn  = document.getElementById('submit-btn');
  const successEl  = document.getElementById('form-success');

  if (!form) return;

  // ---- Field definitions ----
  const FIELDS = [
    { id: 'f-nome',     errorId: 'f-nome-err',     validate: notEmpty,  message: 'Por favor, introduza o seu nome.' },
    { id: 'f-telefone', errorId: 'f-telefone-err', validate: validPhone, message: 'Introduza um número de telefone válido.' },
    { id: 'f-endereco', errorId: 'f-endereco-err', validate: notEmpty,  message: 'Por favor, indique o endereço de entrega.' },
    { id: 'f-plano',    errorId: 'f-plano-err',    validate: notEmpty,  message: 'Seleccione um plano.' },
  ];

  // ---- Validators ----
  function notEmpty(value) {
    return value.trim().length > 0;
  }

  function validPhone(value) {
    return value.trim().length >= 9;
  }

  // ---- Show / clear inline error ----
  function showError(field) {
    const input = document.getElementById(field.id);
    const errEl = document.getElementById(field.errorId);
    if (!input || !errEl) return;
    input.classList.add('form-input--error');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', field.errorId);
    errEl.textContent = field.message;
    errEl.removeAttribute('hidden');
  }

  function clearError(field) {
    const input = document.getElementById(field.id);
    const errEl = document.getElementById(field.errorId);
    if (!input || !errEl) return;
    input.classList.remove('form-input--error');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    errEl.textContent = '';
    errEl.setAttribute('hidden', '');
  }

  // ---- Validate all ----
  function validateAll() {
    let firstInvalid = null;
    let isValid = true;

    FIELDS.forEach(field => {
      const input = document.getElementById(field.id);
      if (!input) return;
      const value = input.value;
      if (!field.validate(value)) {
        showError(field);
        if (!firstInvalid) firstInvalid = input;
        isValid = false;
      } else {
        clearError(field);
      }
    });

    if (firstInvalid) firstInvalid.focus();
    return isValid;
  }

  // ---- Live validation on blur ----
  FIELDS.forEach(field => {
    const input = document.getElementById(field.id);
    if (!input) return;
    input.addEventListener('blur', () => {
      if (!field.validate(input.value)) {
        showError(field);
      } else {
        clearError(field);
      }
    });
    // Clear error on input
    input.addEventListener('input', () => {
      if (field.validate(input.value)) clearError(field);
    });
  });

  // ---- Submit handler ----
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateAll()) return;

    // Simulate async submission
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      showSuccess();
      form.reset();
    }, 1200);
  });

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading
      ? `<svg class="btn__icon spin" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.2"/><path d="M21 12a9 9 0 01-9 9"/></svg> A enviar...`
      : `<svg class="btn__icon" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg> Enviar Encomenda`;
  }

  function showSuccess() {
    successEl.classList.remove('alert--hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => successEl.classList.add('alert--hidden'), 6000);
  }

  // ---- Inline spin CSS ----
  const style = document.createElement('style');
  style.textContent = `
    .spin { animation: spin-icon 0.8s linear infinite; }
    @keyframes spin-icon { to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(style);

})();
