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
  checks: ['Goa has two airports, about 60 km apart by road. Check which one your ticket uses before booking a cab.', 'Beach shacks and water sports mostly stop during the monsoon, June to September.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 2}],
  longer: [
    { after: 3, title: "South Goa: Palolem and Cabo de Rama", stops: [
      {"id": "cabo", "name": "Cabo de Rama Fort", "sub": "Old fort on a headland", "dock": "Cabo de Rama", "cat": "places", "emoji": "🏰", "lat": 15.0885, "lng": 73.919, "scene": "fort", "caption": "Cabo de Rama Fort", "map": "Cabo de Rama Fort Goa", "notes": [{"h": "On the way south", "t": "Quiet walls above the sea. Carry water, as there is little shade."}]},
      {"id": "palolem", "name": "Palolem Beach", "sub": "Calm crescent bay", "dock": "Palolem", "cat": "places", "emoji": "🛶", "lat": 15.01, "lng": 74.0232, "scene": "beach", "caption": "Palolem Beach", "map": "Palolem Beach Goa", "notes": [{"h": "Calmer water", "t": "Kayaks are easy here, and the bay suits children better than Baga."}]} ] },
    { after: 3, title: "Dudhsagar Falls and a spice farm", stops: [
      {"id": "dudhsagar", "name": "Dudhsagar Falls", "sub": "Four-tier waterfall", "dock": "Dudhsagar", "cat": "places", "emoji": "💦", "lat": 15.3144, "lng": 74.3143, "scene": "waterfall", "caption": "Dudhsagar Falls", "map": "Dudhsagar Falls", "notes": [{"h": "By forest jeep", "badge": "Full day", "t": "Jeeps leave from Kulem and usually stop during the monsoon. Book ahead in season."}]},
      {"id": "spice", "name": "Spice farm, Ponda", "sub": "Lunch among the spice trees", "dock": "Spice farm", "cat": "places", "emoji": "🌿", "lat": 15.403, "lng": 74.017, "scene": "jungle", "caption": "Spice farm, Ponda", "map": "Spice plantation Ponda Goa", "notes": [{"h": "On the way back", "t": "Several farms near Ponda run a guided walk with a Goan lunch."}]} ] },
    { after: 3, title: "Fontainhas and Divar Island", stops: [
      {"id": "fontainhas", "name": "Fontainhas, Panaji", "sub": "Latin quarter lanes", "dock": "Fontainhas", "cat": "places", "emoji": "🎨", "lat": 15.4965, "lng": 73.8315, "scene": "stonetown", "caption": "Fontainhas, Panaji", "map": "Fontainhas Panaji", "notes": [{"h": "Morning walk", "t": "Painted houses, bakeries and small galleries. People live here, so ask before taking photos at doorways."}]},
      {"id": "divar", "name": "Divar Island", "sub": "River island by free ferry", "dock": "Divar", "cat": "places", "emoji": "⛴️", "lat": 15.522, "lng": 73.9, "scene": "church", "caption": "Divar Island", "map": "Divar Island Goa", "notes": [{"h": "Village roads", "t": "Cross from Old Goa by the river ferry and ride past fields and old houses."}]} ] },
    { after: 3, title: "North to Arambol and Querim", stops: [
      {"id": "arambol", "name": "Arambol Beach", "sub": "Sweet water lake and cliffs", "dock": "Arambol", "cat": "places", "emoji": "🥁", "lat": 15.6847, "lng": 73.7033, "scene": "beach", "caption": "Arambol Beach", "map": "Arambol Beach Goa", "notes": [{"h": "Evening", "t": "Walk around the headland to the small freshwater lake, then stay for the sunset crowd."}]} ] }
  ]
});
