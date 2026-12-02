const propertyData = {
  'lakeside-motel-warefront': { name: 'Lakeside Motel Warefront', location: 'Australia · Lakeside', city: 'Lakeside, Australia', rating: '4.5', reviews: '1,200', price: 130, viewPrice: 158, images: ['../imagenes/Popular%20Hotels%203/1%20Lakeside.jpg', '../imagenes/Inspiration%201/2.jpg', '../imagenes/Popular%20Hotels%203/3%20Fireside.jpg', '../imagenes/Popular%20Hotels%203/4%20Beach.jpg'], description: 'Enjoy a calm waterfront escape with bright rooms, thoughtful service and easy access to local cafés and walking paths. Settle in, slow down and make the most of your time away.', map: 'Close to the waterfront and local dining.' },
  'relax-resort-kyoto': { name: 'Relax Resort', location: 'Japan · Kyoto', city: 'Kyoto, Japan', rating: '4.8', reviews: '860', price: 180, viewPrice: 215, images: ['../imagenes/Popular%20Hotels%203/2%20Relax%20recce.jpg', '../imagenes/Inspiration%201/1.jpg', '../imagenes/Inspiration%201/2.jpg', '../imagenes/Popular%20Hotels%203/1%20Lakeside.jpg'], description: 'A serene retreat surrounded by greenery, with warm hospitality and a peaceful garden. Explore Kyoto by day, then return to a restful room and a slower pace.', map: 'In a quiet neighbourhood with easy access to central Kyoto.' },
  'fireside-hotel-queenstown': { name: 'Fireside Hotel', location: 'New Zealand · Queenstown', city: 'Queenstown, New Zealand', rating: '4.7', reviews: '540', price: 155, viewPrice: 188, images: ['../imagenes/Popular%20Hotels%203/3%20Fireside.jpg', '../imagenes/Inspiration%201/3.jpg', '../imagenes/Popular%20Hotels%203/1%20Lakeside.jpg', '../imagenes/Popular%20Hotels%203/2%20Relax%20recce.jpg'], description: 'A cosy base for mountain days and lakeside evenings. Warm up in the inviting lounge, enjoy thoughtful amenities and set out for Queenstown’s nearby trails.', map: 'Near the lakefront, local restaurants and mountain trails.' },
  'beachfront-hotel-santorini': { name: 'Beachfront Hotel', location: 'Greece · Santorini', city: 'Santorini, Greece', rating: '4.6', reviews: '730', price: 205, viewPrice: 240, images: ['../imagenes/Popular%20Hotels%203/4%20Beach.jpg', '../imagenes/Inspiration%201/1.jpg', '../imagenes/Inspiration%201/3.jpg', '../imagenes/Popular%20Hotels%203/2%20Relax%20recce.jpg'], description: 'A bright coastal hideaway steps from the Aegean Sea. Spend the day by the water, take in the island views and return to a comfortable room made for unwinding.', map: 'Along the coast, close to the beach and island dining.' }
};
const params = new URLSearchParams(location.search);
const hotelId = params.get('id') || params.get('hotel') || 'lakeside-motel-warefront';
const hotel = propertyData[hotelId] || propertyData['lakeside-motel-warefront'];
document.querySelectorAll('[data-hotel-name]').forEach((el) => { el.textContent = hotel.name; });
document.querySelectorAll('[data-hotel-location]').forEach((el) => { el.textContent = hotel.location; });
document.querySelectorAll('[data-hotel-rating]').forEach((el) => { el.textContent = hotel.rating; });
document.querySelectorAll('[data-hotel-reviews]').forEach((el) => { el.textContent = `${hotel.reviews} guest reviews`; });
document.querySelectorAll('[data-hotel-description]').forEach((el) => { el.textContent = hotel.description; });
document.querySelectorAll('[data-map-name]').forEach((el) => { el.textContent = hotel.city; });
document.querySelectorAll('[data-map-copy]').forEach((el) => { el.textContent = hotel.map; });
document.querySelectorAll('[data-hotel-price]').forEach((el) => { el.textContent = `$${hotel.price}`; });
document.querySelectorAll('[data-room-price="standard"]').forEach((el) => { el.textContent = `$${hotel.price}`; });
document.querySelectorAll('[data-room-price="view"]').forEach((el) => { el.textContent = `$${hotel.viewPrice}`; });
document.querySelectorAll('[data-hotel-image]').forEach((img) => { const index = Number(img.dataset.hotelImage); img.src = hotel.images[index] || hotel.images[0]; img.alt = `${hotel.name} — photo ${index + 1}`; img.parentElement.href = img.src; });
document.querySelectorAll('[data-reserve-room]').forEach((link) => {
  const room = link.dataset.reserveRoom;
  const price = room === 'view' ? hotel.viewPrice : hotel.price;
  link.href = `checkout-details.html?hotel=${encodeURIComponent(hotelId)}&room=${encodeURIComponent(room)}&price=${price}`;
});
document.title = `${hotel.name} — myDreamPlace`;
