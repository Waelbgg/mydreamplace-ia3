import { getDestinations, getOffers, getPopularHotels } from './api.js';

function createText(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function createImage(source, cssClass) {
  const image = document.createElement('img');
  image.src = source;
  image.alt = '';
  image.loading = 'lazy';
  image.className = cssClass;
  return image;
}

function destinationCard(destination) {
  const link = document.createElement('a');
  link.className = 'cardsect2';
  link.href = 'pages/search.html?destination=' + encodeURIComponent(destination.id);
  link.append(createImage(destination.image, 'imgsect2'), createText('h3', destination.name),
    createText('p', destination.propertyCount + ' properties'));
  return link;
}

function offerCard(offer) {
  const article = document.createElement('article');
  article.className = 'inspiration-card';
  const copy = document.createElement('div');
  copy.className = 'textoCard';
  copy.append(createText('h3', offer.title), createText('p', offer.description));
  article.append(createImage(offer.image, 'inspiration-image'), copy);
  return article;
}

function hotelCard(hotel) {
  const link = document.createElement('a');
  link.href = 'pages/product-detail.html?id=' + encodeURIComponent(hotel.id);
  link.append(createImage(hotel.image, 'imgsect4'), createText('h3', hotel.name),
    createText('p', '$' + hotel.nightlyPrice + ' / night'));
  return link;
}

async function renderSection(id, load, createCard) {
  const container = document.getElementById(id);
  try {
    const records = await load();
    container.replaceChildren(...records.map(createCard));
  } catch (error) {
    console.error(error);
    container.replaceChildren(createText('p', 'This section is unavailable. Try reloading the page.'));
  }
}

renderSection('destinations', getDestinations, destinationCard);
renderSection('offers', getOffers, offerCard);
renderSection('popular-hotels', getPopularHotels, hotelCard);

const form = document.querySelector('.filtrosect1');
const checkIn = form.elements.namedItem('check-in');
const checkOut = form.elements.namedItem('check-out');

function validateDates() {
  const invalidRange = checkIn.value && checkOut.value && checkOut.value <= checkIn.value;
  checkOut.setCustomValidity(invalidRange ? 'Check out must be after check in.' : '');
}

checkIn.addEventListener('change', validateDates);
checkOut.addEventListener('change', validateDates);
