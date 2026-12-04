export async function getDestinations() {
  const response = await fetch('/data/destinations.json');
  if (!response.ok) throw new Error('Could not load destinations.');
  return response.json();
}

export async function getOffers() {
  const response = await fetch('/data/offers.json');
  if (!response.ok) throw new Error('Could not load inspiration.');
  return response.json();
}

export async function getPopularHotels() {
  const response = await fetch('/data/hotels.json');
  if (!response.ok) throw new Error('Could not load popular hotels.');
  return response.json();
}
