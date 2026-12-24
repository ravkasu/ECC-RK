TRIPS.push({
  id: 'goa', labelLeft: true, name: 'Goa', days: 4, nights: 3, scene: 'church', themes: ['beach', 'heritage'],
  blurb: 'North Goa beaches, sunset from Chapora Fort, and the old churches on the way home.',
  route: 'HYD → Goa → Baga → Anjuna → Old Goa', mode: 'Flight or train, then scooter or cab', center: [15.5, 73.82],
  food: ['Goan fish and veg', 'Britto’s, Vinayak, Gunpowder'], gear: ['Driving licence', 'For scooter rental, plus sunscreen'],
  paths: { flight: [15.3808, 73.8314], train: { to: [15.272, 73.957], via: [16.65, 76.1], name: 'Madgaon (MAO)' } },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure flight', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport', stock: true,
      photo: 'assets/photos/flight.jpg', caption: 'Hyderabad to Goa', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+GOI+from+HYD' }],
      notes: [{ h: 'Direct flight', badge: '~1 h 15 min', t: 'Non-stop flights go to Dabolim (GOI) or Mopa (GOX). Mopa is the closer one for North Goa.' }] },
    { id: 'goi', name: 'Goa Airport (GOI)', sub: 'Arrival and rental hub', dock: 'GOI', day: 1, cat: 'transit', emoji: '✈️', lat: 15.3808, lng: 73.8314, scene: 'airport', stock: true,
      photo: 'assets/photos/airport.jpg', caption: 'Dabolim Airport', map: 'Goa International Airport Dabolim',
      notes: [{ h: 'Transfer', t: 'Take a prepaid taxi or pre-book a self-drive scooter or car for North Goa.' }] },
    { id: 'baga', name: 'Baga & Calangute Beach', sub: 'North Goa', dock: 'Baga', day: 1, cat: 'places', emoji: '🏖️', lat: 15.5553, lng: 73.7517, scene: 'beach', stock: true,
      photo: 'assets/photos/goa-beach.jpg', caption: 'Baga Beach and Tito’s Lane', map: 'Baga Beach Goa',
      notes: [{ h: 'Water sports and nightlife', badge: 'Days 1 and 2', t: 'Parasailing, jet ski, beach shacks and evening walks along Baga.' }] },
    { id: 'food', name: 'Where to eat, Panaji and Baga', sub: 'Veg and Goan seafood', dock: 'Food', day: 2, cat: 'food', emoji: '🍽️', lat: 15.4909, lng: 73.8278, scene: 'food', stock: true,
      photo: 'assets/photos/seaside-cafe.jpg', caption: 'Goan fish curry thali', map: 'Best restaurants in Panaji Goa',
      notes: [{ h: 'Vinayak or Ritz Classic', badge: 'Fish thali', t: 'Panaji also has good veg coastal fare.' }] },
    { id: 'anjuna', name: 'Anjuna & Chapora Fort', sub: 'Cliffs and sunset', dock: 'Chapora', day: 3, cat: 'places', emoji: '🌅', lat: 15.5937, lng: 73.7448, scene: 'fort', stock: true,
      photo: 'assets/photos/sunset-beach.jpg', caption: 'Sunset viewpoint over Vagator', map: 'Chapora Fort Goa',
      notes: [{ h: 'Sunset point', badge: 'Golden hour', t: 'Watch from Chapora Fort above Vagator Beach.' }] },
    { id: 'oldgoa', name: 'Old Goa churches', sub: 'Basilica of Bom Jesus', dock: 'Old Goa', day: 4, cat: 'places', emoji: '⛪', lat: 15.5009, lng: 73.9116, scene: 'church',
      caption: 'Basilica of Bom Jesus, Old Goa', map: 'Basilica of Bom Jesus Old Goa',
      notes: [{ h: 'Heritage stop before the flight', t: 'The basilica and Se Cathedral face each other across the road. Dress to cover shoulders and knees.' }] }
  ],
  plan: ['Fly in, settle at Baga', 'Water sports, then dinner in Panaji', 'Anjuna and Chapora Fort sunset', 'Old Goa churches, fly home'],
  budget: [
    { id: 'stay', label: 'Hostel or hotel', rate: 900, per: 'room-night', note: 'Baga and Calangute starting rate.' },
    { id: 'scooter', label: 'Scooter rental', rate: null, per: 'day' }, { id: 'sport', label: 'Water sports', rate: null, per: 'person' }],
  pack: ['Driving licence', 'Sunscreen', 'Sunglasses', 'Swimwear'],
  checks: ['Goa has two airports, about 60 km apart by road. Check which one your ticket uses before booking a cab.', 'Beach shacks and water sports mostly stop during the monsoon, June to September.']
});
