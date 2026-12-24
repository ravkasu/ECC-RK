TRIPS.push({
  id: 'kerala', name: 'Kerala', days: 5, nights: 4, scene: 'backwater', themes: ['hills', 'water', 'heritage'],
  blurb: 'Fort Kochi’s fishing nets, two days in Munnar’s tea hills, then a boat through the backwaters.',
  route: 'HYD → Kochi → Munnar → Alleppey', mode: 'Flight or train, then a road trip', center: [9.85, 76.65],
  food: ['Sadya and seafood', 'Fort Kochi cafes and Malabar food'], gear: ['Light jacket', 'Munnar mist, umbrella, power bank'],
  paths: { flight: [10.152, 76.4019], train: { to: [9.9699, 76.2913], via: [13.8, 77.6], name: 'Ernakulam Junction (ERS)' } },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure flight', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport', stock: true,
      photo: 'assets/photos/flight.jpg', caption: 'Hyderabad to Kochi', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+COK+from+HYD' }],
      notes: [{ h: 'Direct flight', badge: '~1 h 35 min', t: 'Hyderabad to Cochin International Airport (COK).' }] },
    { id: 'cok', name: 'Kochi Airport (COK)', sub: 'Arrival hub', dock: 'COK', day: 1, cat: 'transit', emoji: '✈️', lat: 10.152, lng: 76.4019, scene: 'airport', stock: true,
      photo: 'assets/photos/airport.jpg', caption: 'Cochin International Airport', map: 'Cochin International Airport',
      notes: [{ h: 'Start the road trip', t: 'Drive to Fort Kochi first, then up to the Munnar tea gardens.' }] },
    { id: 'kochi', name: 'Fort Kochi', sub: 'Fishing nets and cafes', dock: 'Fort Kochi', day: 1, cat: 'places', emoji: '⛵', lat: 9.9658, lng: 76.2421, scene: 'nets',
      caption: 'Chinese fishing nets at Fort Kochi', map: 'Fort Kochi Kerala',
      notes: [{ h: 'Highlights', t: 'Chinese fishing nets, Jew Town, Mattancherry Palace and the sunset cafes.' }] },
    { id: 'munnar', name: 'Munnar tea gardens', sub: 'Hill station', dock: 'Munnar', day: 2, cat: 'places', emoji: '⛰️', lat: 10.0889, lng: 77.0595, scene: 'tea', stock: true, caption: 'Tea hills and viewpoints', map: 'Munnar Kerala',
      notes: [{ h: 'Arrive and slow down', t: 'The ghat road takes most of the morning. Tea Museum in the afternoon.' }] },
    { id: 'eravikulam', name: 'Eravikulam National Park', sub: 'High grassland above Munnar', dock: 'Eravikulam', day: 3, cat: 'places', emoji: '🐐', lat: 10.1556, lng: 77.0589, scene: 'tea',
      caption: 'Rolling hills above Munnar', map: 'Eravikulam National Park Munnar',
      notes: [{ h: 'Full day around Munnar', t: 'The park in the morning, then Mattupetty Dam and Echo Point.' }, { h: 'Seasonal closure', t: 'The park usually closes for some weeks around February and March for the Nilgiri tahr calving season.' }] },
    { id: 'alleppey', name: 'Alleppey backwaters', sub: 'Houseboat and canals', dock: 'Alleppey', day: 4, cat: 'places', emoji: '🛶', lat: 9.4981, lng: 76.3388, scene: 'backwater', stock: true,
      photo: 'assets/photos/backwaters.jpg', caption: 'Alappuzha backwaters', map: 'Alleppey Backwaters Kerala',
      notes: [{ h: 'Shikara or houseboat', t: 'A slow cruise through palm-lined canals. A shikara suits a few hours, a houseboat an overnight.' }] }
  ],
  plan: ['Fly in, evening at Fort Kochi', 'Drive up to Munnar', 'Eravikulam and the viewpoints', 'Down to Alleppey for the boats', 'Drive to Kochi airport, fly home'],
  budget: [
    { id: 'stay', label: 'Homestay', rate: 1000, per: 'room-night', note: 'Kochi and Munnar starting rate. A houseboat night costs more.' },
    { id: 'cab', label: 'Car with driver', rate: null, per: 'day' }, { id: 'boat', label: 'Shikara or houseboat', rate: null, per: 'group' }],
  pack: ['Light jacket', 'Umbrella', 'Motion-sickness tablets for the ghat road'],
  checks: ['Day 5 needs a drive of roughly 80 km from Alleppey to the airport. Avoid an early flight.']
});
