const tabs = [...document.querySelectorAll('[role="tab"]')];
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    selectTab(tabs[next]); tabs[next].focus();
  });
});
function selectTab(selected) {
  tabs.forEach((tab) => {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
const booking = JSON.parse(sessionStorage.getItem('myDreamPlaceConfirmation') || 'null');
if (booking) {
  document.querySelector('[data-trip-name]').textContent = booking.hotelName;
  document.querySelector('[data-trip-location]').textContent = booking.location;
  document.querySelector('[data-trip-room]').textContent = booking.room;
  document.querySelector('[data-trip-reference]').textContent = booking.reference;
  document.querySelector('[data-trip-image]').src = booking.image;
  document.querySelector('[data-trip-image]').alt = booking.hotelName;
  document.querySelector('[data-trip-dates]').textContent = booking.checkIn && booking.checkOut ? `${booking.checkIn} — ${booking.checkOut}` : `${booking.nights} nights · Dates selected in checkout`;
  document.querySelector('[data-current-count]').textContent = '(1)';
  document.querySelector('[data-current-trip] .button').href = `product-detail.html?id=${encodeURIComponent(booking.hotelId)}`;
}
