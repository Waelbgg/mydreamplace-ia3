// Presentation-only interactions: this prototype has no authentication backend.
document.querySelectorAll('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.parentElement.querySelector('[data-form-message]');
    if (message) message.textContent = 'This is a visual prototype. Account access is not connected yet.';
  });
});

document.querySelectorAll('[data-social-preview]').forEach((button) => {
  button.addEventListener('click', () => {
    const message = button.closest('.auth-content')?.querySelector('[data-form-message]');
    if (message) message.textContent = 'Social sign-in is not connected in this prototype.';
  });
});
