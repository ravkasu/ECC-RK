// Visa rules are for ordinary Indian passports and change often. Update "checked" whenever you re-check them.
TRIPS.push({
  id: "maldives",
  name: "Maldives",
  country: "Maldives",
  days: 4,
  nights: 3,
  scene: "villas",
  themes: ["beach", "water"],
  blurb: "A local-island trip: a guesthouse on Maafushi, a reef and sandbank day, and a walk around Malé.",
  route: "HYD → MLE → Maafushi → Malé",
  mode: "Flight, then speedboat",
  center: [4.06, 73.5],
  food: ["Tuna mas huni and roshi", "Veg curry at most guesthouses"],
  gear: ["Passport and return ticket", "Reef shoes, sunscreen"],
  visa: {
    type: "voa",
    stay: "30 days, extendable to 90",
    fee: "Free",
    feeNote: "Every tourist gets this visa on landing. India’s own list files the Maldives under visa-free.",
    need: ["Machine-readable passport, valid at least 1 month", "Confirmed return ticket", "Prepaid booking at a registered hotel or guesthouse", "Enough money for the stay", "Free IMUGA traveller declaration, within 96 hours before arrival"],
    tip: "Fill in the declaration only at imuga.immigration.gov.mv. It costs nothing.",
    sources: [{"label": "Maldives mission, visa information", "url": "https://2026.mdvmission.gov.mv/uk/articles/visa-and-passport-information-17"}, {"label": "MEA list for Indian passports", "url": "https://www.mea.gov.in/vffin"}],
    checked: "24 December 2026"
  },
  paths: {"flight": [4.1918, 73.529], "ferry": [[4.188, 73.525], [4.1, 73.53], [3.945, 73.492], [4.1, 73.53], [4.188, 73.525]]},
  stops: [
    {"id": "hyd", "name": "Hyderabad Airport (HYD)", "sub": "International departure", "dock": "HYD", "day": 1, "cat": "transit", "emoji": "✈️", "lat": 17.2403, "lng": 78.4294, "scene": "airport", "caption": "Hyderabad to Malé", "map": "Rajiv Gandhi International Airport Hyderabad", "links": [{"label": "Check flights", "icon": "airplane-fill", "url": "https://www.google.com/travel/flights?q=Flights+to+MLE+from+HYD"}], "notes": [{"h": "Flight", "badge": "HYD → MLE", "t": "Check live schedules for direct or one-stop options. Keep your return ticket and hotel booking printed, because the airline may ask for them at check-in."}], "photo": "assets/photos/flight.jpg", "stock": true},
    {"id": "mle", "name": "Velana Airport (MLE)", "sub": "Visa on arrival, free", "dock": "MLE", "day": 1, "cat": "transit", "emoji": "🛬", "lat": 4.1918, "lng": 73.529, "scene": "airport", "caption": "The airport has its own island", "map": "Velana International Airport", "notes": [{"h": "On landing", "badge": "Free visa", "t": "Show the IMUGA code, booking and return ticket. Speedboats leave from the jetty outside."}]},
    {"id": "maafushi", "name": "Maafushi", "sub": "Guesthouse island", "dock": "Maafushi", "day": 1, "cat": "hotels", "emoji": "🏨", "lat": 3.9417, "lng": 73.49, "scene": "villas", "caption": "A local island with guesthouses", "map": "Maafushi Maldives", "by": "ferry", "notes": [{"h": "Cheaper than a resort", "t": "Guesthouses here cost far less than resort islands. Book the speedboat with your stay."}, {"h": "Local island rules", "badge": "No alcohol", "t": "Swimwear is only for the marked “bikini beach”. Dress modestly elsewhere."}]},
    {"id": "bikini", "name": "Bikini Beach", "sub": "Swimming and sunset", "dock": "Bikini Beach", "day": 2, "cat": "places", "emoji": "🏖️", "lat": 3.9443, "lng": 73.4886, "scene": "beach", "caption": "The swimming beach on Maafushi", "map": "Bikini Beach Maafushi", "notes": [{"h": "Easy day", "t": "Rent a mask and paddle out to the house reef."}]},
    {"id": "reef", "name": "Reef and sandbank trip", "sub": "Snorkelling by boat", "dock": "Reef trip", "day": 3, "cat": "places", "emoji": "🐠", "lat": 3.985, "lng": 73.455, "scene": "reef", "caption": "South Malé Atoll (pin is approximate)", "map": "Maafushi snorkeling sandbank", "notes": [{"h": "Full-day boat", "t": "Trips usually combine a reef, a sandbank lunch and dolphins. Do not stand on coral."}]},
    {"id": "male", "name": "Malé old town", "sub": "Fish market and mosque", "dock": "Malé", "day": 4, "cat": "places", "emoji": "🕌", "lat": 4.1755, "lng": 73.5093, "scene": "stonetown", "caption": "Old Friday Mosque", "map": "Malé Friday Mosque", "by": "ferry", "notes": [{"h": "Before the flight", "t": "Two hours is enough for the fish market and the coral-stone mosque."}]}
  ],
  plan: ["Land, free visa, boat to Maafushi", "Beach day", "Reef and sandbank by boat", "Malé walk, fly home"],
  budget: [
    {"id": "visa", "label": "Visa on arrival", "rate": 0, "per": "person", "note": "Free."},
    {"id": "stay", "label": "Guesthouse", "rate": null, "per": "room-night"},
    {"id": "boat", "label": "Speedboat, return", "rate": null, "per": "person"},
    {"id": "trip", "label": "Reef and sandbank trip", "rate": null, "per": "person"}
  ],
  pack: ["Passport", "Return ticket and hotel booking, printed", "Travel insurance", "Reef-safe sunscreen", "Reef shoes", "Cover-up for local islands"],
  checks: ["Bringing in alcohol, pork products or vapes is not allowed.", "Outside Hulhumalé and Malé there are few road or ferry links, so plan boats before you book flights."],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 2}],
  longer: [
    { after: 3, title: "Island hop to Gulhi", stops: [
      {"id": "gulhi", "name": "Gulhi", "sub": "Small quiet island", "dock": "Gulhi", "cat": "places", "emoji": "🏝️", "lat": 3.9903, "lng": 73.509, "scene": "beach", "caption": "Gulhi", "map": "Gulhi Island Maldives", "notes": [{"h": "Easy half day", "t": "A short boat ride from Maafushi, with its own swimming beach."}]} ] },
    { after: 3, title: "Fulidhoo and the Vaavu reefs", stops: [
      {"id": "fulidhoo", "name": "Fulidhoo", "sub": "Rays, sharks and drumming", "dock": "Fulidhoo", "cat": "places", "emoji": "🦈", "lat": 3.681, "lng": 73.415, "scene": "reef", "caption": "Fulidhoo", "map": "Fulidhoo Vaavu Atoll", "notes": [{"h": "Stay the night", "badge": "Check boat days", "t": "Vaavu Atoll is known for its rays and nurse sharks. Do not touch or feed them."}]} ] },
    { after: 3, title: "Hulhumalé beach near the airport", stops: [
      {"id": "hulhumale", "name": "Hulhumalé", "sub": "City beach", "dock": "Hulhumalé", "cat": "places", "emoji": "🏙️", "lat": 4.214, "lng": 73.543, "scene": "beach", "caption": "Hulhumalé", "map": "Hulhumale Beach", "notes": [{"h": "Good last night", "t": "It is linked to the airport and Malé by road, so there is no boat to catch on the last morning."}]} ] }
  ]
});
