const form = document.querySelector('#signup-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const submit = form.querySelector('button[type="submit"]');
const success = document.querySelector('#signup-success');
window.dataLayer = window.dataLayer || [];

function showError(input, message) {
  document.querySelector('#' + input.id + '-error').textContent = message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const missingName = nameInput.value.trim() === '';
  const email = emailInput.value.trim();
  // Native email validation allows single-label domains; require a public-style address.
  const invalidEmail = !emailInput.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  showError(nameInput, missingName ? 'Please enter your name.' : '');
  showError(emailInput, invalidEmail ? 'Please enter a valid email address.' : '');
  if (missingName || invalidEmail) {
    (missingName ? nameInput : emailInput).focus();
    return;
  }
  submit.disabled = true;
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  success.hidden = false;
});

for (const input of [nameInput, emailInput]) {
  input.addEventListener('input', () => showError(input, ''));
}
