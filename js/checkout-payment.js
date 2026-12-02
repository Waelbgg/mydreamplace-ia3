const paymentQuery = new URLSearchParams(location.search);
const savedBooking = JSON.parse(sessionStorage.getItem('myDreamPlaceBooking') || 'null');
const hotelId = paymentQuery.get('hotel') || savedBooking?.hotelId || 'lakeside-motel-warefront';
const roomType = paymentQuery.get('room') === 'view' ? 'Lake View Room' : savedBooking?.room || 'Classic Double Room';
const hotelInfo = {
  'lakeside-motel-warefront': { name: 'Lakeside Motel Warefront', location: 'Australia · Lakeside', image: '../imagenes/Popular%20Hotels%203/1%20Lakeside.jpg', price: 130 },
  'relax-resort-kyoto': { name: 'Relax Resort', location: 'Japan · Kyoto', image: '../imagenes/Popular%20Hotels%203/2%20Relax%20recce.jpg', price: 180 },
  'fireside-hotel-queenstown': { name: 'Fireside Hotel', location: 'New Zealand · Queenstown', image: '../imagenes/Popular%20Hotels%203/3%20Fireside.jpg', price: 155 },
  'beachfront-hotel-santorini': { name: 'Beachfront Hotel', location: 'Greece · Santorini', image: '../imagenes/Popular%20Hotels%203/4%20Beach.jpg', price: 205 }
};
const hotel = hotelInfo[hotelId] || hotelInfo['lakeside-motel-warefront'];
const price = Number(paymentQuery.get('price')) || savedBooking?.nightly || hotel.price;
const nights = savedBooking?.hotelId === hotelId ? savedBooking.nights : 2;
const base = savedBooking?.hotelId === hotelId ? savedBooking.base : price * nights;
const tax = savedBooking?.hotelId === hotelId ? savedBooking.tax : Math.round(base * .0923);
const total = savedBooking?.hotelId === hotelId ? savedBooking.total : base + tax;
const setText = (selector, text) => document.querySelector(selector).textContent = text;
setText('[data-summary-name]', hotel.name); setText('[data-summary-location]', hotel.location); setText('[data-summary-room]', roomType);
setText('[data-summary-dates]', savedBooking?.hotelId === hotelId ? `${savedBooking.checkIn} — ${savedBooking.checkOut}` : `${nights} nights`);
setText('[data-night-count]', `${nights} ${nights === 1 ? 'night' : 'nights'}`); setText('[data-summary-base]', `$${base}`); setText('[data-summary-tax]', `$${tax}`); setText('[data-summary-total]', `$${total}`);
document.querySelector('[data-summary-image]').src = hotel.image; document.querySelector('[data-summary-image]').alt = hotel.name;
document.querySelector('[data-detail-link]').href = `product-detail.html?id=${encodeURIComponent(hotelId)}`;
document.querySelector('#back-to-details').href = `checkout-details.html?hotel=${encodeURIComponent(hotelId)}&room=${encodeURIComponent(paymentQuery.get('room') || 'standard')}&price=${price}`;
const cardFields = document.querySelector('[data-card-fields]');
const paypalNote = document.querySelector('[data-paypal-note]');
document.querySelectorAll('input[name="paymentMethod"]').forEach((input) => input.addEventListener('change', () => {
  const cardSelected = input.value === 'card' && input.checked;
  cardFields.hidden = !cardSelected; paypalNote.hidden = cardSelected;
  cardFields.querySelectorAll('input').forEach((field) => { field.disabled = !cardSelected; field.required = cardSelected; });
}));
document.querySelector('#same-address').addEventListener('change', (event) => { document.querySelector('#billing-fields').hidden = event.currentTarget.checked; });
document.querySelector('#payment-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const reference = `MDP-${Math.floor(100000 + Math.random() * 900000)}`;
  sessionStorage.setItem('myDreamPlaceConfirmation', JSON.stringify({ reference, hotelId, hotelName: hotel.name, location: hotel.location, image: hotel.image, room: roomType, nights, checkIn: savedBooking?.checkIn || '', checkOut: savedBooking?.checkOut || '', total }));
  location.href = `booking-complete.html?ref=${reference}`;
});
