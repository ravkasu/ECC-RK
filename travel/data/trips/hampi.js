// New trip. No prices are listed because none were supplied; add yours in the budget section.
TRIPS.push({
  id: 'hampi', name: 'Hampi', days: 3, nights: 2, scene: 'boulders', themes: ['heritage', 'water'],
  blurb: 'Temple towns among giant boulders, close enough to reach overland for a long weekend.',
  route: 'HYD → Hospet → Hampi', mode: 'Train or road', center: [15.33, 76.468],
  food: ['South Indian veg', 'Cafes around Hampi Bazaar'], gear: ['Hat and water', 'Very little shade at the ruins'],
  paths: { train: { to: [15.2689, 76.3909], via: [16.2, 77.35], name: 'Hosapete Junction (HPT)' } },
  stops: [
    { id: 'sc', name: 'Hyderabad', sub: 'Start by train or road', dock: 'Hyderabad', day: 1, cat: 'transit', emoji: '🚆', lat: 17.4337, lng: 78.5016, scene: 'station',
      caption: 'Overnight train or a day’s drive', map: 'Secunderabad Junction railway station',
      notes: [{ h: 'Getting there', t: 'Hosapete (Hospet) is the railhead for Hampi. Check IRCTC for trains running on your date.' }],
      links: [{ label: 'IRCTC', icon: 'train-front-fill', url: 'https://www.irctc.co.in/' }] },
    { id: 'virupaksha', name: 'Virupaksha Temple', sub: 'Living temple at Hampi Bazaar', dock: 'Virupaksha', day: 1, cat: 'places', emoji: '🛕', lat: 15.335, lng: 76.4601, scene: 'boulders',
      caption: 'The temple tower above the bazaar', map: 'Virupaksha Temple Hampi',
      notes: [{ h: 'Start here', t: 'An active temple at the end of the old bazaar street. Leave shoes outside and dress modestly.' }] },
    { id: 'matanga', name: 'Matanga Hill', sub: 'Sunset or sunrise climb', dock: 'Matanga Hill', day: 1, cat: 'places', emoji: '🌄', lat: 15.3322, lng: 76.4672, scene: 'skyline',
      caption: 'Boulders and ruins from the top', map: 'Matanga Hill Hampi',
      notes: [{ h: 'Best viewpoint', t: 'A short, steep climb on stone steps. Carry a torch if you go before sunrise.' }] },
    { id: 'vittala', name: 'Vittala Temple & Stone Chariot', sub: 'The famous chariot', dock: 'Stone Chariot', day: 2, cat: 'places', emoji: '🛞', lat: 15.3424, lng: 76.4755, scene: 'chariot',
      caption: 'The stone chariot in the temple courtyard', map: 'Vijaya Vittala Temple Hampi',
      notes: [{ h: 'Go early', t: 'Arrive near opening time, before the heat and the groups.' }] },
    { id: 'royal', name: 'Royal Centre & Lotus Mahal', sub: 'Palaces and elephant stables', dock: 'Lotus Mahal', day: 2, cat: 'places', emoji: '🐘', lat: 15.3197, lng: 76.4712, scene: 'palace',
      caption: 'The Zenana enclosure', map: 'Lotus Mahal Hampi',
      notes: [{ h: 'One loop', t: 'Lotus Mahal, the elephant stables and the Hazara Rama temple are close together.' }] },
    { id: 'anegundi', name: 'Anegundi, across the river', sub: 'Villages and coracles', dock: 'Anegundi', day: 3, cat: 'places', emoji: '🛶', lat: 15.3497, lng: 76.4912, scene: 'backwater',
      caption: 'The quieter bank of the Tungabhadra', map: 'Anegundi Karnataka',
      notes: [{ h: 'Slow last morning', t: 'Paddy fields, boulders and the older village. Coracle rides depend on the river level.' }] }
  ],
  plan: ['Arrive, bazaar and sunset climb', 'Stone Chariot and the Royal Centre', 'Across the river, then home'],
  budget: [{ id: 'train', label: 'Train or bus, return', rate: null, per: 'person' }, { id: 'stay', label: 'Guesthouse', rate: null, per: 'room-night' }, { id: 'auto', label: 'Auto for the day', rate: null, per: 'day' }, { id: 'entry', label: 'Monument tickets', rate: null, per: 'person' }],
  pack: ['Hat', 'Two litres of water a day', 'Shoes with grip', 'Torch'],
  checks: ['March to May is very hot. November to February is the comfortable season.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3, "last": "Stone Chariot, Royal Centre, then home"}],
  longer: [
    { after: 2, title: "Daroji bears and the Tungabhadra dam", stops: [
      {"id": "daroji", "name": "Daroji Sloth Bear Sanctuary", "sub": "Bears from a watchtower", "dock": "Daroji", "cat": "places", "emoji": "🐻", "lat": 15.26, "lng": 76.58, "scene": "jungle", "caption": "Daroji Sloth Bear Sanctuary", "map": "Daroji Sloth Bear Sanctuary", "notes": [{"h": "Afternoon visit", "t": "Bears usually come out late in the day. Carry binoculars."}]},
      {"id": "tbdam", "name": "Tungabhadra Dam", "sub": "Reservoir and gardens", "dock": "TB Dam", "cat": "places", "emoji": "🌊", "lat": 15.264, "lng": 76.337, "scene": "backwater", "caption": "Tungabhadra Dam", "map": "Tungabhadra Dam", "notes": [{"h": "Near Hosapete", "t": "Good at sunset, with a garden below the wall."}]} ] },
    { after: 2, title: "Badami caves and Pattadakal", stops: [
      {"id": "badami", "name": "Badami cave temples", "sub": "Red cliffs over a lake", "dock": "Badami", "cat": "places", "emoji": "🪨", "lat": 15.9186, "lng": 75.684, "scene": "boulders", "caption": "Badami cave temples", "map": "Badami Cave Temples", "notes": [{"h": "Stay the night", "badge": "About 3 hours’ drive", "t": "The caves glow late in the day. Keep food hidden from the monkeys."}]},
      {"id": "pattadakal", "name": "Pattadakal", "sub": "World Heritage temples", "dock": "Pattadakal", "cat": "places", "emoji": "🛕", "lat": 15.9483, "lng": 75.816, "scene": "chariot", "caption": "Pattadakal", "map": "Pattadakal", "notes": [{"h": "Close to Badami", "t": "Temples in both northern and southern styles stand side by side."}]} ] },
    { after: 2, title: "Aihole, then back to Hampi", stops: [
      {"id": "aihole", "name": "Aihole", "sub": "Early Chalukya temples", "dock": "Aihole", "cat": "places", "emoji": "🏛️", "lat": 16.0195, "lng": 75.882, "scene": "ruins", "caption": "Aihole", "map": "Durga Temple Aihole", "notes": [{"h": "Best with Badami", "t": "More than a hundred early temples are spread around one village."}]} ] }
  ]
});
