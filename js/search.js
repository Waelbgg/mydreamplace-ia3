const cards = [...document.querySelectorAll('[data-hotel-card]')];
const priceFilter = document.querySelector('#price-filter');
const priceValue = document.querySelector('#price-value');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#no-results');
const results = document.querySelector('#hotel-results');
const searchInput = document.querySelector('#destination');
const destination = new URLSearchParams(location.search).get('destination');
const destinationNames = { australia: 'Australia', japan: 'Japan', greece: 'Greece', 'new-zealand': 'New Zealand' };
if (destination && searchInput) searchInput.value = destinationNames[destination.toLowerCase()] || destination.replaceAll('-', ' ');
if (destination) document.querySelector('#results-title').textContent = `Stays in ${destinationNames[destination.toLowerCase()] || destination.replaceAll('-', ' ')}`;

function applyFilters() {
  const minimumRating = Math.max(0, ...[...document.querySelectorAll('[data-rating-filter]:checked')].map((input) => Number(input.value)));
  const types = [...document.querySelectorAll('[data-type-filter]:checked')].map((input) => input.value);
  const freeCancellation = document.querySelector('[data-cancel-filter]').checked;
  const breakfast = document.querySelector('[data-breakfast-filter]').checked;
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matches = Number(card.dataset.price) <= Number(priceFilter.value)
      && Number(card.dataset.rating) >= minimumRating
      && (!types.length || types.includes(card.dataset.type))
      && (!freeCancellation || card.dataset.cancel === 'yes')
      && (!breakfast || card.dataset.breakfast === 'yes')
      && (!query || `${card.dataset.destination} ${card.textContent}`.toLowerCase().includes(query));
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  count.textContent = `${visible} ${visible === 1 ? 'stay' : 'stays'} found`;
  empty.hidden = visible > 0;
}

priceFilter.addEventListener('input', () => { priceValue.textContent = `$${priceFilter.value}`; applyFilters(); });
document.querySelectorAll('[data-rating-filter], [data-type-filter], [data-cancel-filter], [data-breakfast-filter]').forEach((input) => input.addEventListener('change', applyFilters));
searchInput.addEventListener('input', applyFilters);
document.querySelector('#clear-filters').addEventListener('click', () => {
  document.querySelectorAll('[data-rating-filter], [data-type-filter], [data-cancel-filter], [data-breakfast-filter]').forEach((input) => { input.checked = false; });
  priceFilter.value = '300'; priceValue.textContent = '$300'; searchInput.value = '';
  document.querySelector('#results-title').textContent = 'Stays for your next trip';
  applyFilters();
});
document.querySelector('#sort-results').addEventListener('change', (event) => {
  const mode = event.target.value;
  const sorted = [...cards].sort((a, b) => mode === 'price-asc' ? Number(a.dataset.price) - Number(b.dataset.price) : mode === 'rating-desc' ? Number(b.dataset.rating) - Number(a.dataset.rating) : 0);
  sorted.forEach((card) => results.append(card));
});
applyFilters();
