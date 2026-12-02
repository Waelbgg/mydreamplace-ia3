const forgotForm = document.querySelector('#forgot-form');
forgotForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!forgotForm.reportValidity()) return;
  window.location.href = 'check-inbox.html?source=reset';
});
