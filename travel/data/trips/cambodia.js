// Visa rules are for ordinary Indian passports and change often. Update "checked" whenever you re-check them.
TRIPS.push({
  id: "cambodia",
  name: "Siem Reap, Cambodia",
  short: "Cambodia",
  country: "Cambodia",
  days: 4,
  nights: 3,
  scene: "angkor",
  themes: ["heritage", "water"],
  blurb: "Sunrise at Angkor Wat, the faces of Bayon, tree roots at Ta Prohm, and a village on stilts.",
  route: "HYD → SAI → Angkor → Tonle Sap",
  mode: "Flight with a stop, then tuk-tuk",
  center: [13.42, 103.95],
  food: ["Khmer curry and Indian veg", "Around Pub Street"],
  gear: ["Passport photo and US dollars", "Covered shoulders and knees"],
  visa: {
    type: "voa",
    stay: "1 month, extendable once",
    fee: "About US$30, in cash",
    feeNote: "No fee is published on the official sites. US$30 is what 2026 travellers report.",
    need: ["Passport valid 6 months", "One passport photo", "Confirmed hotel booking and return ticket", "At least US$500 in cash may be asked for, per MEA", "Free e-Arrival form at arrival.gov.kh, within 7 days before landing"],
    tip: "The official e-visa at evisa.gov.kh costs a little more and saves the queue.",
    sources: [{"label": "MEA list for Indian passports", "url": "https://www.mea.gov.in/vffin"}, {"label": "Cambodia Transport Guide, checked 23 Dec 2026", "url": "https://cambodiatransportguide.com/cambodia-visa/"}],
    checked: "24 December 2026"
  },
  paths: {"flight": [13.3692, 104.223]},
  stops: [
    {"id": "hyd", "name": "Hyderabad Airport (HYD)", "sub": "International departure", "dock": "HYD", "day": 1, "cat": "transit", "emoji": "✈️", "lat": 17.2403, "lng": 78.4294, "scene": "airport", "caption": "Hyderabad to Siem Reap", "map": "Rajiv Gandhi International Airport Hyderabad", "links": [{"label": "Check flights", "icon": "airplane-fill", "url": "https://www.google.com/travel/flights?q=Flights+to+SAI+from+HYD"}], "notes": [{"h": "Flight", "badge": "HYD → SAI", "t": "Check live schedules for direct or one-stop options. Keep your return ticket and hotel booking printed, because the airline may ask for them at check-in."}], "photo": "assets/photos/flight.jpg", "stock": true},
    {"id": "sai", "name": "Siem Reap Angkor Airport (SAI)", "sub": "Visa on arrival counter", "dock": "SAI", "day": 1, "cat": "transit", "emoji": "🛬", "lat": 13.3692, "lng": 104.223, "scene": "airport", "caption": "The newer airport, east of town", "map": "Siem Reap Angkor International Airport", "notes": [{"h": "On landing", "badge": "US dollars, cash", "t": "Have a photo and clean notes ready for the visa counter."}, {"h": "Transfer", "badge": "Allow an hour", "t": "This airport is well outside town. Book a hotel pickup or take the shuttle."}]},
    {"id": "pub", "name": "Old Market & Pub Street", "sub": "Dinner in town", "dock": "Pub Street", "day": 1, "cat": "food", "emoji": "🍜", "lat": 13.3546, "lng": 103.8548, "scene": "food", "caption": "Khmer and Indian kitchens", "map": "Pub Street Siem Reap", "notes": [{"h": "What to try", "t": "Fish amok, or the vegetable version of Khmer curry. Several Indian restaurants are nearby."}]},
    {"id": "angkorwat", "name": "Angkor Wat", "sub": "Sunrise over the towers", "dock": "Angkor Wat", "day": 2, "cat": "places", "emoji": "🛕", "lat": 13.4125, "lng": 103.867, "scene": "angkor", "caption": "The five towers at dawn", "map": "Angkor Wat", "notes": [{"h": "Sunrise", "badge": "Reach by 5 AM", "t": "Buy the Angkor pass the evening before, from Angkor Enterprise only."}, {"h": "Dress code", "t": "Knees and shoulders must be covered for the upper level."}]},
    {"id": "bayon", "name": "Bayon", "sub": "Temple of stone faces", "dock": "Bayon", "day": 2, "cat": "places", "emoji": "🗿", "lat": 13.4413, "lng": 103.859, "scene": "boulders", "caption": "Inside Angkor Thom", "map": "Bayon Temple", "notes": [{"h": "Late morning", "t": "The faces catch the light well when the sun is high."}]},
    {"id": "taprohm", "name": "Ta Prohm", "sub": "Tree roots over ruins", "dock": "Ta Prohm", "day": 2, "cat": "places", "emoji": "🌳", "lat": 13.435, "lng": 103.8893, "scene": "ruins", "caption": "Trees growing through the galleries", "map": "Ta Prohm", "notes": [{"h": "Quietest late", "t": "Come in the last two hours before closing to avoid the groups."}]},
    {"id": "srei", "name": "Banteay Srei", "sub": "Fine pink carvings", "dock": "Banteay Srei", "day": 3, "cat": "places", "emoji": "🏛️", "lat": 13.5989, "lng": 103.9628, "scene": "chariot", "caption": "Small temple, finest detail", "map": "Banteay Srei", "notes": [{"h": "Morning drive", "t": "About an hour from town by tuk-tuk or car."}]},
    {"id": "phluk", "name": "Kampong Phluk", "sub": "Stilt village on Tonle Sap", "dock": "Kampong Phluk", "day": 3, "cat": "places", "emoji": "🛶", "lat": 13.208, "lng": 103.974, "scene": "backwater", "caption": "Houses on tall stilts", "map": "Kampong Phluk", "notes": [{"h": "Best with water", "badge": "July to January", "t": "In the dry months the lake falls and boats may not reach the village."}]}
  ],
  plan: ["Land, get the visa, dinner in town", "Angkor Wat sunrise, Bayon and Ta Prohm", "Banteay Srei and the stilt village", "Slow morning, fly home"],
  budget: [
    {"id": "visa", "label": "Visa on arrival", "rate": null, "per": "person", "note": "About US$30."},
    {"id": "stay", "label": "Hotel", "rate": null, "per": "room-night"},
    {"id": "pass", "label": "Angkor pass", "rate": null, "per": "person"},
    {"id": "tuk", "label": "Tuk-tuk for the day", "rate": null, "per": "day"},
    {"id": "boat", stop: 'phluk', "label": "Stilt village boat", "rate": null, "per": "person"}
  ],
  pack: ["Passport with 6 months validity", "Two passport photos", "US dollars in clean, small notes", "Return ticket and hotel booking, printed", "Travel insurance", "Light clothes that cover knees and shoulders"],
  checks: ["The land border with Thailand is closed to travellers, so fly in and out. India has advised its citizens to avoid the border areas. Read the latest MEA advice before booking.", "April and May are very hot."],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3, "route": "HYD → SAI → Angkor"}],
  longer: [
    { after: 3, title: "Beng Mealea and Roluos", stops: [
      {"id": "bengmealea", "name": "Beng Mealea", "sub": "Jungle-covered temple", "dock": "Beng Mealea", "cat": "places", "emoji": "🌿", "lat": 13.476, "lng": 104.238, "scene": "jungle", "caption": "Beng Mealea", "map": "Beng Mealea Temple", "notes": [{"h": "Quiet ruins", "badge": "About 90 minutes each way", "t": "Stay on the wooden walkways, and do not leave marked paths."}]},
      {"id": "bakong", "name": "Bakong, Roluos", "sub": "Early temple mountain", "dock": "Bakong", "cat": "places", "emoji": "🛕", "lat": 13.336, "lng": 103.974, "scene": "angkor", "caption": "Bakong, Roluos", "map": "Bakong Temple", "notes": [{"h": "On the way back", "t": "Older than Angkor Wat, with far fewer people."}]} ] },
    { after: 3, title: "Phnom Kulen waterfall", stops: [
      {"id": "kulen", "name": "Phnom Kulen", "sub": "Sacred hill and falls", "dock": "Phnom Kulen", "cat": "places", "emoji": "💦", "lat": 13.568, "lng": 104.112, "scene": "waterfall", "caption": "Phnom Kulen", "map": "Phnom Kulen National Park", "notes": [{"h": "One-way road", "t": "Traffic goes up in the morning and down in the afternoon. It has its own ticket."}]} ] },
    { after: 3, title: "Bus to Phnom Penh, Royal Palace", stops: [
      {"id": "royalpalace", "name": "Royal Palace, Phnom Penh", "sub": "Silver Pagoda and riverside", "dock": "Phnom Penh", "cat": "places", "emoji": "👑", "lat": 11.5637, "lng": 104.931, "scene": "wat", "caption": "Royal Palace, Phnom Penh", "map": "Royal Palace Phnom Penh", "notes": [{"h": "Stay two days", "t": "The trip takes about six hours by road. Cover shoulders and knees at the palace."}]} ] },
    { after: 3, title: "Phnom Penh memorials, back to Siem Reap", stops: [
      {"id": "tuolsleng", "name": "Tuol Sleng Genocide Museum", "sub": "Khmer Rouge history", "dock": "Tuol Sleng", "cat": "places", "emoji": "🕯️", "lat": 11.5494, "lng": 104.9176, "scene": "jail", "caption": "Tuol Sleng Genocide Museum", "map": "Tuol Sleng Genocide Museum", "notes": [{"h": "Difficult but important", "t": "Take the audio guide and allow two hours. It is not suited to young children."}]} ] }
  ]
});
