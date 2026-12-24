TRIPS.push({
  id: 'jaipur', name: 'Jaipur', days: 4, nights: 3, scene: 'palace', themes: ['heritage'],
  blurb: 'Hawa Mahal, the City Palace, Amber Fort and a last sunset from Nahargarh.',
  route: 'HYD → JAI → Hawa Mahal → Amber', mode: 'Flight or train, then cab', center: [26.92, 75.82],
  food: ['Dal baati and kebabs', 'LMB for veg, Spice Court'], gear: ['Cap and walking shoes', 'Sunglasses, power bank'],
  paths: { flight: [26.8242, 75.8122], train: { to: [26.9196, 75.7878], via: [22.8, 76.4], name: 'Jaipur Junction (JP)' } },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure hub', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport', stock: true,
      photo: 'assets/photos/flight.jpg', caption: 'Hyderabad to Jaipur', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+JAI+from+HYD' }],
      notes: [{ h: 'Direct flight', badge: '~2 h', t: 'Hyderabad to Jaipur International Airport (JAI).' }] },
    { id: 'jai', name: 'Jaipur Airport (JAI)', sub: 'Arrival hub', dock: 'JAI', day: 1, cat: 'transit', emoji: '✈️', lat: 26.8242, lng: 75.8122, scene: 'airport', stock: true,
      photo: 'assets/photos/airport.jpg', caption: 'Jaipur International Airport', map: 'Jaipur International Airport',
      notes: [{ h: 'City transfer', badge: '25 to 30 min', t: 'Cab to the heritage hotels around Bani Park and MI Road.' }] },
    { id: 'hawa', name: 'Hawa Mahal', sub: 'Palace of Winds', dock: 'Hawa Mahal', day: 1, cat: 'places', emoji: '🏰', lat: 26.9239, lng: 75.8267, scene: 'palace', stock: true,
      photo: 'assets/photos/hawa-mahal.jpg', caption: '953 small windows on one facade', map: 'Hawa Mahal Jaipur',
      links: [{ label: 'Street View', icon: 'badge-3d-fill', url: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=26.9239,75.8267' }],
      notes: [{ h: 'Entry and timings', badge: '₹100 Indian, ₹600 foreign', t: 'Open 9 AM to 5 PM. A rooftop cafe across the street has the best view of the facade.' }] },
    { id: 'citypalace', name: 'City Palace & Jantar Mantar', sub: 'Royal courtyards', dock: 'City Palace', day: 2, cat: 'places', emoji: '👑', lat: 26.9258, lng: 75.8237, scene: 'palace', stock: true, caption: 'City Palace courtyards', map: 'City Palace Jaipur',
      links: [{ label: 'Jantar Mantar', icon: 'compass', url: 'https://www.google.com/maps/search/?api=1&query=Jantar+Mantar+Jaipur' }],
      notes: [{ h: 'Royal complex', badge: '~₹200 to ₹300+', t: 'Mubarak Mahal, Chandra Mahal, and the UNESCO-listed astronomical instruments next door.' }] },
    { id: 'amber', name: 'Amber Fort', sub: 'Hilltop fort and Sheesh Mahal', dock: 'Amber Fort', day: 3, cat: 'places', emoji: '🏯', lat: 26.9855, lng: 75.8513, scene: 'fort', stock: true,
      photo: 'assets/photos/amber-fort.jpg', caption: 'Amber Fort above Maota Lake', map: 'Amber Fort Jaipur',
      links: [{ label: 'Street View', icon: 'badge-3d-fill', url: 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=26.9855,75.8513' }],
      notes: [{ h: 'Sheesh Mahal and ramparts', badge: '₹200 Indian, ₹1,000 foreign', t: 'Go in the morning for the mirror palace, and come back for the evening sound and light show.' }] },
    { id: 'nahargarh', name: 'Nahargarh Fort', sub: 'Sunset over the city', dock: 'Nahargarh', day: 4, cat: 'places', emoji: '🌄', lat: 26.9373, lng: 75.8155, scene: 'skyline', stock: true, caption: 'Jaipur from Nahargarh', map: 'Nahargarh Fort Jaipur',
      notes: [{ h: 'Golden hour viewpoint', badge: '₹100 Indian, ₹600 foreign', t: 'The whole of Jaipur at sunset. If your flight leaves in the evening, move this to Day 3.' }] }
  ],
  plan: ['Fly in, Hawa Mahal facade', 'City Palace and Jantar Mantar', 'Amber Fort', 'Nahargarh, then the airport'],
  budget: [
    { id: 'stay', label: 'Heritage hotel', rate: 950, per: 'room-night', note: 'Bani Park and MI Road starting rate.' },
    { id: 'hawa', label: 'Hawa Mahal entry', rate: 100, per: 'person' },
    { id: 'city', stop: 'citypalace', label: 'City Palace entry', rate: 200, to: 300, per: 'person' },
    { id: 'amber', stop: 'amber', label: 'Amber Fort entry', rate: 200, per: 'person' },
    { id: 'nahar', stop: 'nahargarh', label: 'Nahargarh entry', rate: 100, per: 'person' }, { id: 'cab', label: 'Local cabs', rate: null, per: 'day' }],
  pack: ['Cap', 'Walking shoes', 'Sunglasses'],
  checks: ['State monument tickets doubled on 1 January 2026. The fees here are the new Indian-visitor rates as reported by Pinkcity Post.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 4, "last": "Amber Fort, then the airport"}, {"day": 2}],
  longer: [
    { after: 3, title: "Jaigarh, Jal Mahal and the bazaars", stops: [
      {"id": "jaigarh", "name": "Jaigarh Fort", "sub": "Giant cannon above Amber", "dock": "Jaigarh", "cat": "places", "emoji": "🏰", "lat": 26.985, "lng": 75.8455, "scene": "fort", "caption": "Jaigarh Fort", "map": "Jaigarh Fort Jaipur", "notes": [{"h": "Pairs with Amber", "t": "It sits on the ridge above Amber Fort and has the best view of it."}]},
      {"id": "albert", "name": "Albert Hall & Bapu Bazaar", "sub": "Museum and shopping", "dock": "Bazaars", "cat": "places", "emoji": "🛍️", "lat": 26.9118, "lng": 75.8195, "scene": "palace", "caption": "Albert Hall & Bapu Bazaar", "map": "Albert Hall Museum Jaipur", "notes": [{"h": "Evening", "t": "The museum is lit up after dark. Bapu Bazaar nearby is good for juttis and block prints."}]} ] },
    { after: 3, title: "Pushkar lake and Ajmer", stops: [
      {"id": "ajmer", "name": "Ajmer Sharif Dargah", "sub": "Sufi shrine", "dock": "Ajmer", "cat": "places", "emoji": "🕌", "lat": 26.4562, "lng": 74.6282, "scene": "monastery", "caption": "Ajmer Sharif Dargah", "map": "Ajmer Sharif Dargah", "notes": [{"h": "On the way", "t": "Cover your head, and leave large bags in the car."}]},
      {"id": "pushkar", "name": "Pushkar Lake", "sub": "Ghats and the Brahma temple", "dock": "Pushkar", "cat": "places", "emoji": "🐪", "lat": 26.4875, "lng": 74.553, "scene": "ghats", "caption": "Pushkar Lake", "map": "Pushkar Lake", "notes": [{"h": "Holy lake", "badge": "About 3 hours each way", "t": "Take shoes off well before the ghats. The camel fair is in October or November."}]} ] },
    { after: 3, title: "Chand Baori and Bhangarh", stops: [
      {"id": "abhaneri", "name": "Chand Baori, Abhaneri", "sub": "Huge stepwell", "dock": "Chand Baori", "cat": "places", "emoji": "🪜", "lat": 27.0072, "lng": 76.6068, "scene": "ruins", "caption": "Chand Baori, Abhaneri", "map": "Chand Baori Abhaneri", "notes": [{"h": "Morning light", "t": "A deep stepwell with thousands of steps. Visitors look from the top level."}]},
      {"id": "bhangarh", "name": "Bhangarh Fort", "sub": "Ruined town in the hills", "dock": "Bhangarh", "cat": "places", "emoji": "👻", "lat": 27.0962, "lng": 76.2857, "scene": "fort", "caption": "Bhangarh Fort", "map": "Bhangarh Fort", "notes": [{"h": "Daylight only", "t": "Entry is not allowed between sunset and sunrise."}]} ] },
    { after: 3, title: "Ranthambore tiger safari", stops: [
      {"id": "ranthambore", "name": "Ranthambore National Park", "sub": "Tigers and a hill fort", "dock": "Ranthambore", "cat": "places", "emoji": "🐅", "lat": 26.0173, "lng": 76.5026, "scene": "jungle", "caption": "Ranthambore National Park", "map": "Ranthambore National Park", "notes": [{"h": "Book the safari first", "badge": "Permits sell out", "t": "The main zones close from July to September. Stay the night before for a morning safari."}]} ] }
  ]
});
