const el = (sel) => document.querySelector(sel);

const form = el('#contactForm');
const nameInput = el('#name');
const emailInput = el('#email');
const messageInput = el('#message');
const feedback = el('#form-feedback');
const successMsg = el('#successMessage');
const errName = el('#error-name');
const errEmail = el('#error-email');
const errMessage = el('#error-message');
const submitBtn = el('#submitBtn');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clearErrors() {
  [errName, errEmail, errMessage].forEach(e => e.textContent = '');
  feedback.textContent = '';
  feedback.className = '';
  successMsg.classList.add('hidden');
}

function validate() {
  clearErrors();
  let valid = true;

  if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
    errName.textContent = 'Name must be at least 2 characters.';
    valid = false;
  }
  if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
    errEmail.textContent = 'Enter a valid email.';
    valid = false;
  }
  if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
    errMessage.textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  return valid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.disabled = true;

  if (!validate()) {
    submitBtn.disabled = false;
    return;
  }

  const token = grecaptcha.getResponse();
  if (!token) {
    feedback.textContent = 'Please verify reCAPTCHA.';
    feedback.className = 'feedback-error';
    submitBtn.disabled = false;
    return;
  }

  fetch('http://localhost:5000/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: nameInput.value,
      email: emailInput.value,
      message: messageInput.value,
      token: token
    })
  })
  .then(res => res.json())
  .then(data => {
    submitBtn.disabled = false;
    if (data.success) {
      successMsg.classList.remove('hidden');
      form.reset();
      grecaptcha.reset();
    } else {
      feedback.textContent = '❌ ' + data.error;
      feedback.className = 'feedback-error';
    }
  })
  .catch(err => {
    submitBtn.disabled = false;
    feedback.textContent = '⚠ Network/Server Error: ' + err;
    feedback.className = 'feedback-error';
  });
});
