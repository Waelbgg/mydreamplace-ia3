const inboxTitle = document.querySelector('[data-inbox-title]');
const inboxCopy = document.querySelector('[data-inbox-copy]');
if (new URLSearchParams(window.location.search).get('source') === 'register') {
  inboxTitle.textContent = 'Check your inbox';
  inboxCopy.textContent = 'If the address can be registered, you’ll receive a message to verify your email.';
} else {
  inboxTitle.textContent = 'Check your inbox';
  inboxCopy.textContent = 'If an account matches the address, you’ll receive a message with password reset instructions.';
}
