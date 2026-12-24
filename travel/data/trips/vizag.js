TRIPS.push({
  id: 'vizag', name: 'Visakhapatnam', short: 'Vizag', days: 4, nights: 3, scene: 'coast', themes: ['beach', 'hills'],
  blurb: 'A city beach with a submarine on it, the hill above, and a day in Araku’s coffee country.',
  route: 'HYD → VTZ → RK Beach → Araku', mode: 'Flight or train, then road', center: [17.95, 83.2],
  food: ['Andhra and seafood', 'Bamboo chicken, coastal thalis'], gear: ['Airtel or Jio SIM', 'Sunglasses, jacket for Araku'],
  paths: { flight: [18.03, 83.5], train: { to: [17.7224, 83.2896], via: [17.15, 81.2], name: 'Visakhapatnam Junction (VSKP)' } },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure hub', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport', stock: true,
      photo: 'assets/photos/flight.jpg', caption: 'Hyderabad to Vizag', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+VTZ+from+HYD' }],
      notes: [{ h: 'Flight, Vande Bharat or overnight train', badge: '~1 h 10 min flight', t: 'The train arrives in the city centre, while the new airport is well outside it, so compare door to door.' }] },
    { id: 'vtz', name: 'Vizag Airport, Bhogapuram (VTZ)', sub: 'New airport since August 2026', dock: 'VTZ', day: 1, cat: 'transit', emoji: '✈️', lat: 18.03, lng: 83.5, scene: 'airport', stock: true,
      photo: 'assets/photos/airport.jpg', caption: 'Alluri Sitarama Raju International Airport (pin is approximate)', map: 'Alluri Sitarama Raju International Airport Bhogapuram',
      notes: [{ h: 'The airport has moved', badge: 'About 44 km out', t: 'Scheduled flights moved from the old city airport to Bhogapuram on 17 August 2026 and kept the code VTZ. Allow well over an hour to RK Beach.' }] },
    { id: 'rk', name: 'RK Beach & Submarine Museum', sub: 'City seafront', dock: 'RK Beach', day: 1, cat: 'places', emoji: '🏖️', lat: 17.7143, lng: 83.3236, scene: 'submarine',
      caption: 'INS Kursura on Ramakrishna Beach', map: 'INS Kursura Submarine Museum Visakhapatnam',
      notes: [{ h: 'Attractions', t: 'INS Kursura Submarine Museum, an evening beach walk and street snacks.' }] },
    { id: 'kailasagiri', name: 'Kailasagiri hilltop', sub: 'View over the bay', dock: 'Kailasagiri', day: 2, cat: 'places', emoji: '⛰️', lat: 17.7492, lng: 83.3423, scene: 'coast',
      caption: 'The shoreline from Kailasagiri', map: 'Kailasagiri Visakhapatnam',
      notes: [{ h: 'Ropeway and views', t: 'Ride up for the long view of the Vizag shoreline and the Bay of Bengal.' }] },
    { id: 'araku', name: 'Araku Valley & Borra Caves', sub: 'Coffee hills', dock: 'Araku', day: 3, cat: 'places', emoji: '☕', lat: 18.3273, lng: 82.8775, scene: 'tea',
      caption: 'Coffee and hills around Araku', map: 'Araku Valley Andhra Pradesh',
      notes: [{ h: 'Day trip', badge: 'Full day', t: 'Ghat drive, Borra Caves, Tribal Museum and bamboo chicken.' }] },
    { id: 'rushikonda', name: 'Rushikonda Beach', sub: 'Last swim, on the airport side', dock: 'Rushikonda', day: 4, cat: 'places', emoji: '🌊', lat: 17.782, lng: 83.385, scene: 'beach',
      caption: 'Rushikonda, north of the city', map: 'Rushikonda Beach Visakhapatnam',
      notes: [{ h: 'On the way out', t: 'The beach sits north of the city, in the direction of the new airport.' }] }
  ],
  plan: ['Arrive, RK Beach and the submarine', 'Kailasagiri and the ropeway', 'Araku Valley and Borra Caves', 'Rushikonda, then the airport'],
  budget: [
    { id: 'stay', label: 'Hotel', rate: 850, per: 'room-night', note: 'RK Beach and MVP Colony starting rate.' },
    { id: 'araku', label: 'Araku day trip', rate: null, per: 'group' }],
  pack: ['Jacket for Araku', 'Sunglasses', 'Shoes with grip for the caves'],
  checks: ['Older guides still show the city airport. All scheduled flights now use Bhogapuram.']
});
