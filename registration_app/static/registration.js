const form = document.querySelector('[data-testid="registration-form"]');
const message = document.querySelector('[data-testid="form-message"]');
const button = document.querySelector('[data-testid="register-button"]');
const spinner = document.querySelector('[data-testid="register-loading"]');
const errorIds = {
  full_name:'full-name-error', email:'email-error', phone:'phone-error', dob:'dob-error',
  gender:'gender-error', password:'password-error', confirm_password:'confirm-password-error', terms:'terms-error'
};
function clearErrors() {
  Object.values(errorIds).forEach(id => {
    const el = document.getElementById(id); el.textContent = ''; el.hidden = true;
  });
  message.textContent = ''; message.hidden = true; message.className = 'message';
}
function showErrors(errors) {
  Object.entries(errors || {}).forEach(([key, value]) => {
    const id = errorIds[key]; if (!id) return;
    const el = document.getElementById(id); el.textContent = value; el.hidden = false;
  });
}
form.addEventListener('submit', async event => {
  event.preventDefault(); clearErrors();
  const fd = new FormData(form);
  const payload = {
    full_name: fd.get('full_name') || '', email: fd.get('email') || '',
    phone: fd.get('phone') || '', dob: fd.get('dob') || '',
    gender: fd.get('gender') || '', password: fd.get('password') || '',
    confirm_password: fd.get('confirm_password') || '', terms: fd.get('terms') === 'on'
  };
  button.disabled = true; button.setAttribute('aria-busy','true'); spinner.hidden = false;
  try {
    const response = await fetch('/api/register', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) {
      showErrors(result.errors);
      message.textContent = result.message || 'Registration failed. Please try again.';
      message.classList.add('message-error'); message.hidden = false; return;
    }
    message.textContent = result.message;
    message.classList.add('message-success'); message.hidden = false; form.reset();
  } catch (_) {
    message.textContent = 'Unable to connect to the server. Please try again.';
    message.classList.add('message-error'); message.hidden = false;
  } finally {
    button.disabled = false; button.removeAttribute('aria-busy'); spinner.hidden = true;
  }
});
