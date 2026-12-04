const query = new URLSearchParams(location.search);
const hotels = {
  'lakeside-motel-warefront': { name: 'Lakeside Motel Warefront', location: 'Australia · Lakeside', rating: '4.5', image: '../imagenes/lakeside.jpg', price: 130 },
  'relax-resort-kyoto': { name: 'Relax Resort', location: 'Japan · Kyoto', rating: '4.8', image: '../imagenes/relax.jpg', price: 180 },
  'fireside-hotel-queenstown': { name: 'Fireside Hotel', location: 'New Zealand · Queenstown', rating: '4.7', image: '../imagenes/fireside.jpg', price: 155 },
  'beachfront-hotel-santorini': { name: 'Beachfront Hotel', location: 'Greece · Santorini', rating: '4.6', image: '../imagenes/beach.jpg', price: 205 }
};
const hotelId = query.get('hotel') || 'lakeside-motel-warefront';
const hotel = hotels[hotelId] || hotels['lakeside-motel-warefront'];
const room = query.get('room') === 'view' ? 'Lake View Room' : 'Classic Double Room';
const nightly = Number(query.get('price')) || hotel.price;
const summary = (selector, value) => document.querySelector(selector).textContent = value;
document.querySelector('[data-summary-name]').textContent = hotel.name;
document.querySelector('[data-summary-location]').textContent = hotel.location;
document.querySelector('[data-summary-rating]').textContent = hotel.rating;
document.querySelector('[data-summary-image]').src = hotel.image;
document.querySelector('[data-summary-image]').alt = hotel.name;
summary('[data-summary-room]', room);
document.querySelector('[data-detail-link]').href = `product-detail.html?id=${encodeURIComponent(hotelId)}`;
const addDays = (date, days) => { const result = new Date(date); result.setDate(result.getDate() + days); return result; };
const toISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const checkIn = document.querySelector('#check-in');
const checkOut = document.querySelector('#check-out');
const now = new Date();
const session = JSON.parse(sessionStorage.getItem('myDreamPlaceBooking') || '{}');
checkIn.min = toISO(addDays(now, 1)); checkOut.min = toISO(addDays(now, 2));
checkIn.value = session.hotelId === hotelId && session.checkIn ? session.checkIn : toISO(addDays(now, 14));
checkOut.value = session.hotelId === hotelId && session.checkOut ? session.checkOut : toISO(addDays(now, 16));
const chosenArrival = query.get('check-in');
const chosenDeparture = query.get('check-out');
if (/^\d{4}-\d{2}-\d{2}$/.test(chosenArrival || '') && chosenArrival >= checkIn.min) checkIn.value = chosenArrival;
if (/^\d{4}-\d{2}-\d{2}$/.test(chosenDeparture || '') && chosenDeparture > checkIn.value) checkOut.value = chosenDeparture;
if (checkOut.value <= checkIn.value) checkOut.value = toISO(addDays(new Date(checkIn.value + 'T00:00:00'), 1));
const selectedGuests = query.get('guests');
if (['1', '2', '3', '4'].includes(selectedGuests)) document.querySelector('#guests').value = selectedGuests;

const updateSummary = () => {
  if (checkOut.value) checkIn.max = checkOut.value;
  if (checkIn.value) checkOut.min = toISO(addDays(new Date(`${checkIn.value}T00:00:00`), 1));
  const nights = Math.max(1, Math.ceil((new Date(`${checkOut.value}T00:00:00`) - new Date(`${checkIn.value}T00:00:00`)) / 86400000) || 2);
  const base = nightly * nights;
  const tax = Math.round(base * .0923);
  summary('[data-night-count]', `${nights} ${nights === 1 ? 'night' : 'nights'}`);
  summary('[data-summary-dates]', `${checkIn.value} — ${checkOut.value}`);
  summary('[data-summary-base]', `$${base}`); summary('[data-summary-tax]', `$${tax}`); summary('[data-summary-total]', `$${base + tax}`);
  return { nights, base, tax, total: base + tax };
};
checkIn.addEventListener('change', updateSummary); checkOut.addEventListener('change', updateSummary); updateSummary();
document.querySelector('#guest-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity() || new Date(checkOut.value) <= new Date(checkIn.value)) { checkOut.setCustomValidity('Check out must be after check in.'); checkOut.reportValidity(); checkOut.setCustomValidity(''); return; }
  const totals = updateSummary();
  const guest = { firstName: form.elements.firstName.value, lastName: form.elements.lastName.value, email: form.elements.email.value, phone: form.elements.phone.value, guests: form.elements.guests.value };
  sessionStorage.setItem('myDreamPlaceBooking', JSON.stringify({ hotelId, hotelName: hotel.name, location: hotel.location, image: hotel.image, room, nightly, checkIn: checkIn.value, checkOut: checkOut.value, ...totals, guest }));
  location.href = `checkout-payment.html?hotel=${encodeURIComponent(hotelId)}&room=${encodeURIComponent(query.get('room') || 'standard')}&price=${nightly}`;
});
