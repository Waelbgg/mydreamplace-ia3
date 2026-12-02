const registerForm = document.querySelector('#register-form');
if (registerForm) {
  const panels = [...registerForm.querySelectorAll('[data-step-panel]')];
  const progress = [...document.querySelectorAll('[data-progress]')];
  const error = document.querySelector('#register-error');
  const showStep = (step) => {
    panels.forEach((panel) => { panel.hidden = Number(panel.dataset.stepPanel) !== step; });
    progress.forEach((item) => {
      const current = Number(item.dataset.progress);
      item.classList.toggle('is-current', current === step);
      item.classList.toggle('is-complete', current < step);
    });
    (step === 2 ? document.querySelector('#secure-title') : document.querySelector('#page-title'))?.focus({ preventScroll: true });
  };
  registerForm.querySelector('[data-next]').addEventListener('click', () => {
    const details = panels[0].querySelectorAll('input[required]');
    if ([...details].every((field) => field.reportValidity())) showStep(2);
  });
  registerForm.querySelector('[data-back]').addEventListener('click', () => showStep(1));
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const password = registerForm.elements.password.value;
    const confirmation = registerForm.elements.confirmPassword.value;
    if (password !== confirmation) {
      error.textContent = 'The passwords do not match.';
      registerForm.elements.confirmPassword.focus();
      return;
    }
    if (!registerForm.reportValidity()) return;
    window.location.href = 'check-inbox.html?source=register';
  });
}

