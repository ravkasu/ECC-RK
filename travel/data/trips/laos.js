// Visa rules are for ordinary Indian passports and change often. Update "checked" whenever you re-check them.
TRIPS.push({
  id: "laos",
  name: "Laos",
  country: "Laos",
  days: 6,
  nights: 5,
  scene: "wat",
  themes: ["heritage", "hills", "water"],
  blurb: "Temples and morning alms in Luang Prabang, turquoise falls, then the limestone hills of Vang Vieng.",
  route: "HYD → LPQ → Vang Vieng → Vientiane",
  mode: "Flight with a stop, then train",
  center: [19.0, 102.35],
  food: ["Sticky rice, laap and tofu", "Night market stalls"],
  gear: ["Passport photo and US dollars", "Warm layer from December to February"],
  visa: {
    type: "voa",
    strict: true,
    stay: "30 days",
    fee: "About US$40, in cash",
    feeNote: "The fee varies by nationality, roughly US$30 to US$50.",
    need: ["Passport valid 6 months", "One passport photo", "Hotel booking and return ticket", "Proof of about US$1,000, in cash or bank balance", "A guarantee letter from a Lao tour operator may be asked for", "Free digital arrival form at immigration.gov.la, within 3 days before landing"],
    tip: "Indian passports get extra checks here, and the airline may do them before boarding. Applying for the official e-visa at laoevisa.gov.la, about a week ahead, is the safer choice.",
    sources: [{"label": "MEA list for Indian passports", "url": "https://www.mea.gov.in/vffin"}, {"label": "Lao official e-visa site", "url": "https://laoevisa.gov.la/info"}, {"label": "Laos visa guide, checked 23 Dec 2026", "url": "https://laosbustickets.com/laos-visa-guide/"}],
    checked: "24 December 2026"
  },
  paths: {"flight": [19.8973, 102.1608]},
  stops: [
    {"id": "hyd", "name": "Hyderabad Airport (HYD)", "sub": "International departure", "dock": "HYD", "day": 1, "cat": "transit", "emoji": "✈️", "lat": 17.2403, "lng": 78.4294, "scene": "airport", "caption": "Hyderabad to Luang Prabang", "map": "Rajiv Gandhi International Airport Hyderabad", "links": [{"label": "Check flights", "icon": "airplane-fill", "url": "https://www.google.com/travel/flights?q=Flights+to+LPQ+from+HYD"}], "notes": [{"h": "Flight", "badge": "HYD → LPQ", "t": "Check live schedules for direct or one-stop options. Keep your return ticket and hotel booking printed, because the airline may ask for them at check-in."}], "photo": "assets/photos/flight.jpg", "stock": true},
    {"id": "lpq", "name": "Luang Prabang Airport (LPQ)", "sub": "Arrival and visa", "dock": "LPQ", "day": 1, "cat": "transit", "emoji": "🛬", "lat": 19.8973, "lng": 102.1608, "scene": "airport", "caption": "Luang Prabang International Airport", "map": "Luang Prabang International Airport", "notes": [{"h": "On landing", "badge": "Papers ready", "t": "Keep the photo, dollars, hotel booking and return ticket together. An e-visa letter goes straight to immigration."}]},
    {"id": "xieng", "name": "Wat Xieng Thong", "sub": "The city’s finest temple", "dock": "Wat Xieng Thong", "day": 1, "cat": "places", "emoji": "🛕", "lat": 19.8977, "lng": 102.1432, "scene": "wat", "caption": "Sweeping roofs by the Mekong", "map": "Wat Xieng Thong Luang Prabang", "notes": [{"h": "Old town walk", "t": "Walk the peninsula in the late afternoon, ending at the river."}]},
    {"id": "kuangsi", "name": "Kuang Si Falls", "sub": "Turquoise pools", "dock": "Kuang Si", "day": 2, "cat": "places", "emoji": "💦", "lat": 19.7492, "lng": 101.992, "scene": "waterfall", "caption": "Tiered falls south of the city", "map": "Kuang Si Falls", "notes": [{"h": "Half a day", "badge": "Swimwear", "t": "About 30 km from town. Go early, and swim only in the marked pools."}]},
    {"id": "pakou", "name": "Pak Ou Caves", "sub": "Mekong boat trip", "dock": "Pak Ou", "day": 3, "cat": "places", "emoji": "⛵", "lat": 20.0489, "lng": 102.2107, "scene": "karst", "caption": "Buddha caves above the river", "map": "Pak Ou Caves", "notes": [{"h": "Morning boat", "t": "A slow boat upriver from town. The caves are in a cliff, reached by steps."}]},
    {"id": "phousi", "name": "Mount Phousi & night market", "sub": "Sunset, then dinner", "dock": "Mount Phousi", "day": 3, "cat": "food", "emoji": "🍢", "lat": 19.8905, "lng": 102.137, "scene": "food", "caption": "Food stalls below the hill", "map": "Luang Prabang Night Market", "notes": [{"h": "Sunset climb", "badge": "About 300 steps", "t": "Come down to the night market for grilled dishes and vegetable buffets."}]},
    {"id": "vangvieng", "name": "Vang Vieng", "sub": "Limestone hills and lagoons", "dock": "Vang Vieng", "day": 4, "cat": "places", "emoji": "🎈", "lat": 18.9235, "lng": 102.4475, "scene": "karst", "caption": "Hills along the Nam Song", "map": "Vang Vieng Laos", "notes": [{"h": "By train", "badge": "About 1 hour", "t": "The Laos-China Railway links Luang Prabang, Vang Vieng and Vientiane. Tickets sell out, so buy early."}, {"h": "River safety", "t": "Wear a life jacket for tubing and kayaking."}]},
    {"id": "vte", "name": "Pha That Luang, Vientiane", "sub": "Golden stupa before the flight", "dock": "Vientiane", "day": 6, "cat": "places", "emoji": "✨", "lat": 17.9764, "lng": 102.6335, "scene": "stupa", "caption": "The national symbol of Laos", "map": "Pha That Luang Vientiane", "notes": [{"h": "Last stop", "t": "Fly home from Vientiane (VTE), so book an open-jaw ticket."}]}
  ],
  plan: ["Land, visa, old town temples", "Kuang Si Falls", "Mekong boat and the night market", "Train to Vang Vieng", "Lagoons, then evening train to Vientiane", "Pha That Luang, fly home"],
  budget: [
    {"id": "visa", "label": "Visa on arrival or e-visa", "rate": null, "per": "person", "note": "About US$40."},
    {"id": "stay", "label": "Guesthouse", "rate": null, "per": "room-night"},
    {"id": "train", "label": "Trains", "rate": null, "per": "person"},
    {"id": "boat", stop: 'pakou', "label": "Mekong boat", "rate": null, "per": "person"}
  ],
  pack: ["Passport with 6 months validity", "Two passport photos", "US dollars in clean notes", "Return ticket and hotel booking, printed", "Travel insurance", "Clothes that cover knees and shoulders"],
  checks: ["Dress quietly and keep your distance at the morning alms round.", "Avoid drinks offered free at bars. Methanol poisoning killed several tourists in Vang Vieng in 2024."],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3}, {"day": 5, "last": "Train to Vientiane, Pha That Luang, fly home"}],
  longer: [
    { after: 5, title: "Buddha Park and Patuxai", stops: [
      {"id": "buddhapark", "name": "Buddha Park", "sub": "Giant concrete statues", "dock": "Buddha Park", "cat": "places", "emoji": "🗿", "lat": 17.9124, "lng": 102.7653, "scene": "boulders", "caption": "Buddha Park", "map": "Buddha Park Vientiane", "notes": [{"h": "Half a day", "t": "A riverside field of Hindu and Buddhist figures, outside Vientiane."}]},
      {"id": "patuxai", "name": "Patuxai", "sub": "Vientiane’s victory arch", "dock": "Patuxai", "cat": "places", "emoji": "🏛️", "lat": 17.9705, "lng": 102.6186, "scene": "arch", "caption": "Patuxai", "map": "Patuxai Vientiane", "notes": [{"h": "Late afternoon", "t": "Climb for the view down the main avenue."}]} ] },
    { after: 4, title: "Nam Xay viewpoint and kayaking", stops: [
      {"id": "namxay", "name": "Nam Xay viewpoint", "sub": "The Vang Vieng ridge photo", "dock": "Nam Xay", "cat": "places", "emoji": "⛰️", "lat": 18.93, "lng": 102.405, "scene": "karst", "caption": "Nam Xay viewpoint", "map": "Nam Xay Viewpoint", "notes": [{"h": "Short, steep climb", "t": "Go for sunrise or late afternoon. Start down before dark."}]} ] },
    { after: 3, title: "Royal Palace Museum and weaving", stops: [
      {"id": "haw", "name": "Royal Palace Museum", "sub": "Old royal home", "dock": "Royal Palace", "cat": "places", "emoji": "👑", "lat": 19.8925, "lng": 102.1355, "scene": "wat", "caption": "Royal Palace Museum", "map": "Royal Palace Museum Luang Prabang", "notes": [{"h": "Slow day", "t": "It closes over lunch. Spend the afternoon at a weaving or cooking class."}]} ] },
    { after: 3, title: "Nong Khiaw river and viewpoint", stops: [
      {"id": "nongkhiaw", "name": "Nong Khiaw", "sub": "River village under cliffs", "dock": "Nong Khiaw", "cat": "places", "emoji": "🛶", "lat": 20.572, "lng": 102.615, "scene": "karst", "caption": "Nong Khiaw", "map": "Nong Khiaw", "notes": [{"h": "Better overnight", "badge": "About 3 hours each way", "t": "The road is slow. Stay the night if you want the sunrise viewpoint."}]} ] }
  ]
});
