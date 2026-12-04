const confirmation = JSON.parse(sessionStorage.getItem('myDreamPlaceConfirmation') || 'null');
const reference = new URLSearchParams(location.search).get('ref');
if (confirmation) {
  document.querySelector('[data-reference]').textContent = confirmation.reference;
  document.querySelector('[data-confirm-name]').textContent = confirmation.hotelName;
  document.querySelector('[data-confirm-location]').textContent = confirmation.location;
  document.querySelector('[data-confirm-room]').textContent = confirmation.room;
  document.querySelector('[data-confirm-dates]').textContent = confirmation.checkIn && confirmation.checkOut ? `${confirmation.checkIn} — ${confirmation.checkOut} (${confirmation.nights} nights)` : `${confirmation.nights} nights`;
  document.querySelector('[data-confirm-total]').textContent = `$${confirmation.total}`;
  const image = document.querySelector('[data-confirm-image]'); image.src = confirmation.image; image.alt = confirmation.hotelName;
} else if (reference) {
  document.querySelector('[data-reference]').textContent = reference;
}
