// New trip. No prices are listed because none were supplied; add yours in the budget section.
TRIPS.push({
  id: 'varanasi', name: 'Varanasi', days: 3, nights: 2, scene: 'ghats', themes: ['heritage', 'water'],
  blurb: 'A dawn boat along the ghats, the evening aarti, and the Buddhist ruins at Sarnath.',
  route: 'HYD → VNS → the ghats → Sarnath', mode: 'Flight or train, then auto and boat', center: [25.345, 83.0],
  food: ['Kachori, chaat and lassi', 'Lanes around Godowlia'], gear: ['Slip-on shoes', 'Off and on at every temple'],
  paths: { flight: [25.4524, 82.8593], train: { to: [25.3269, 82.9866], via: [21.3, 79.6], name: 'Varanasi Junction (BSB)' } },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure flight', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport',
      caption: 'Hyderabad to Varanasi', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+VNS+from+HYD' }],
      notes: [{ h: 'Flight', badge: 'HYD → VNS', t: 'Check live schedules for non-stop options on your date.' }] },
    { id: 'vns', name: 'Varanasi Airport (VNS)', sub: 'Arrival hub', dock: 'VNS', day: 1, cat: 'transit', emoji: '✈️', lat: 25.4524, lng: 82.8593, scene: 'airport',
      caption: 'Lal Bahadur Shastri International Airport', map: 'Lal Bahadur Shastri International Airport Varanasi',
      notes: [{ h: 'Transfer', t: 'The airport is about 25 km from the ghats. Cars cannot enter the old lanes, so expect a short walk to a riverside hotel.' }] },
    { id: 'dash', name: 'Dashashwamedh Ghat', sub: 'Evening Ganga Aarti', dock: 'Ganga Aarti', day: 1, cat: 'places', emoji: '🪔', lat: 25.3069, lng: 83.0105, scene: 'ghats',
      caption: 'Lamps on the river at dusk', map: 'Dashashwamedh Ghat Varanasi',
      notes: [{ h: 'Ganga Aarti', badge: 'After sunset', t: 'Held every evening. Come about an hour early for a place on the steps, or watch from a boat.' }] },
    { id: 'assi', name: 'Assi Ghat & sunrise boat', sub: 'Dawn on the river', dock: 'Sunrise boat', day: 2, cat: 'places', emoji: '🚣', lat: 25.289, lng: 83.0068, scene: 'ghats',
      caption: 'South end of the ghats', map: 'Assi Ghat Varanasi',
      notes: [{ h: 'Dawn boat', t: 'Row north from Assi past the ghats. Agree the fare and the turning point before boarding. Do not photograph the cremation ghats.' }] },
    { id: 'kashi', name: 'Kashi Vishwanath Temple', sub: 'Old city', dock: 'Kashi Vishwanath', day: 2, cat: 'places', emoji: '🛕', lat: 25.3109, lng: 83.0107, scene: 'boulders',
      caption: 'The temple and its corridor to the river', map: 'Kashi Vishwanath Temple Varanasi',
      notes: [{ h: 'Before you queue', t: 'Phones and bags are not allowed inside. Use a locker or leave them at the hotel, and carry photo ID.' }] },
    { id: 'food', name: 'Old-city food walk', sub: 'Godowlia and Thatheri Bazaar', dock: 'Food', day: 2, cat: 'food', emoji: '🍽️', lat: 25.3105, lng: 83.0075, scene: 'food',
      caption: 'Kachori-sabzi, tamatar chaat, lassi', map: 'Godowlia Chowk Varanasi street food',
      notes: [{ h: 'What to try', badge: 'Veg', t: 'Kachori-sabzi in the morning, tamatar chaat in the evening, and malaiyo in winter.' }] },
    { id: 'sarnath', name: 'Sarnath', sub: 'Where the Buddha first taught', dock: 'Sarnath', day: 3, cat: 'places', emoji: '☸️', lat: 25.3808, lng: 83.0245, scene: 'stupa',
      caption: 'Dhamek Stupa', map: 'Dhamek Stupa Sarnath',
      notes: [{ h: 'Half a day', t: 'Dhamek Stupa, the monastery ruins and the museum with the Ashokan lion capital. The museum has a weekly closing day, so check first.' }] }
  ],
  plan: ['Fly in, evening aarti', 'Sunrise boat, temple and food walk', 'Sarnath, then the airport'],
  budget: [{ id: 'stay', label: 'Hotel', rate: null, per: 'room-night' }, { id: 'boat', label: 'Sunrise boat', rate: null, per: 'group' }, { id: 'auto', label: 'Autos and cabs', rate: null, per: 'day' }],
  pack: ['Slip-on shoes', 'Modest clothes for temples', 'Warm layer from December to January'],
  checks: ['Winter fog can delay flights and trains in December and January.', 'During high river levels in the monsoon, boats stop and the lower steps are under water.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3, "last": "Sunrise boat and temple, then the airport"}],
  longer: [
    { after: 2, title: "Ramnagar Fort and BHU", stops: [
      {"id": "ramnagar", "name": "Ramnagar Fort", "sub": "Fort across the river", "dock": "Ramnagar", "cat": "places", "emoji": "🏰", "lat": 25.269, "lng": 83.022, "scene": "fort", "caption": "Ramnagar Fort", "map": "Ramnagar Fort Varanasi", "notes": [{"h": "Museum inside", "t": "Old cars, arms and an unusual clock. Try the lassi outside."}]},
      {"id": "bhu", "name": "New Vishwanath Temple, BHU", "sub": "Temple in a green campus", "dock": "BHU", "cat": "places", "emoji": "🛕", "lat": 25.266, "lng": 82.988, "scene": "chariot", "caption": "New Vishwanath Temple, BHU", "map": "New Vishwanath Temple BHU", "notes": [{"h": "Afternoon", "t": "Quieter than the old city, and close to Assi Ghat."}]} ] },
    { after: 2, title: "Ayodhya Ram Mandir", stops: [
      {"id": "ayodhya", "name": "Ram Mandir, Ayodhya", "sub": "Temple and Saryu ghats", "dock": "Ayodhya", "cat": "places", "emoji": "🛕", "lat": 26.7956, "lng": 82.1943, "scene": "chariot", "caption": "Ram Mandir, Ayodhya", "map": "Shri Ram Janmabhoomi Mandir Ayodhya", "notes": [{"h": "Leave before dawn", "badge": "Long day", "t": "Phones and bags go in lockers. Stay the night if you want the evening aarti at the Saryu."}]} ] },
    { after: 2, title: "Prayagraj and the Sangam", stops: [
      {"id": "sangam", "name": "Triveni Sangam, Prayagraj", "sub": "Where the rivers meet", "dock": "Sangam", "cat": "places", "emoji": "🚣", "lat": 25.428, "lng": 81.885, "scene": "ghats", "caption": "Triveni Sangam, Prayagraj", "map": "Triveni Sangam Prayagraj", "notes": [{"h": "Boat to the Sangam", "badge": "About 2 to 3 hours each way", "t": "Agree the boat fare before you get in. Anand Bhavan is a good second stop."}]} ] },
    { after: 2, title: "Chunar Fort and Vindhyachal", stops: [
      {"id": "chunar", "name": "Chunar Fort", "sub": "Cliff fort on the Ganga", "dock": "Chunar", "cat": "places", "emoji": "🏯", "lat": 25.126, "lng": 82.878, "scene": "cliff", "caption": "Chunar Fort", "map": "Chunar Fort", "notes": [{"h": "On the way", "t": "Wide river views from the walls."}]},
      {"id": "vindhyachal", "name": "Vindhyavasini Temple", "sub": "Hill-town shrine", "dock": "Vindhyachal", "cat": "places", "emoji": "🪔", "lat": 25.163, "lng": 82.507, "scene": "chariot", "caption": "Vindhyavasini Temple", "map": "Vindhyavasini Temple Vindhyachal", "notes": [{"h": "Avoid Navratri crowds", "t": "Very busy during both Navratri festivals."}]} ] }
  ]
});
