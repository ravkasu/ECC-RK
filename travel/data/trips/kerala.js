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
  checks: ['Day 5 needs a drive of roughly 80 km from Alleppey to the airport. Avoid an early flight.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3}],
  longer: [
    { after: 3, title: "Over the hills to Thekkady", stops: [
      {"id": "thekkady", "name": "Periyar Lake, Thekkady", "sub": "Boat ride and spice gardens", "dock": "Thekkady", "cat": "places", "emoji": "🐘", "lat": 9.58, "lng": 77.175, "scene": "backwater", "caption": "Periyar Lake, Thekkady", "map": "Periyar Tiger Reserve Thekkady", "notes": [{"h": "Forest lake", "badge": "Book boats", "t": "Boat seats on the lake go quickly, so book ahead. Elephants are seen more often in the dry months."}]} ] },
    { after: 4, title: "A beach day at Marari", stops: [
      {"id": "marari", "name": "Marari Beach", "sub": "Quiet fishing beach", "dock": "Marari", "cat": "places", "emoji": "🏖️", "lat": 9.601, "lng": 76.2985, "scene": "beach", "caption": "Marari Beach", "map": "Marari Beach Kerala", "notes": [{"h": "Slow day", "t": "Close to Alleppey and much quieter. Check the flags before swimming."}]} ] },
    { after: 4, title: "Athirappilly Falls, night near Kochi", stops: [
      {"id": "athirappilly", "name": "Athirappilly Falls", "sub": "Kerala’s widest waterfall", "dock": "Athirappilly", "cat": "places", "emoji": "💦", "lat": 10.2851, "lng": 76.5698, "scene": "waterfall", "caption": "Athirappilly Falls", "map": "Athirappilly Water Falls", "notes": [{"h": "Best after rain", "t": "The path to the base is steep and wet. It is a short drive to Kochi airport from here."}]} ] },
    { after: 1, title: "Mattancherry and a Kathakali evening", stops: [
      {"id": "mattancherry", "name": "Mattancherry Palace & Jew Town", "sub": "Murals and spice shops", "dock": "Mattancherry", "cat": "places", "emoji": "🎭", "lat": 9.9583, "lng": 76.2593, "scene": "palace", "caption": "Mattancherry Palace & Jew Town", "map": "Mattancherry Palace Kochi", "notes": [{"h": "Second day in Kochi", "t": "See the palace murals and the synagogue lane, then a Kathakali show in Fort Kochi. The synagogue closes on Saturdays."}]} ] }
  ]
});
