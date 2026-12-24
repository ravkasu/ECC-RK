// Visa rules are for ordinary Indian passports and change often. Update "checked" whenever you re-check them.
TRIPS.push({
  id: "zanzibar",
  name: "Zanzibar, Tanzania",
  short: "Zanzibar",
  country: "Tanzania",
  days: 6,
  nights: 5,
  scene: "dhow",
  themes: ["beach", "heritage"],
  blurb: "Carved doors and spice stalls in Stone Town, red colobus monkeys, and white sand at Paje and Nungwi.",
  route: "HYD → ZNZ → Paje → Nungwi",
  mode: "Flight with a stop, then car",
  center: [-6.05, 39.33],
  food: ["Biryani, pilau and seafood", "Forodhani night stalls"],
  gear: ["US$50 or US$100 notes", "Modest clothes for Stone Town"],
  visa: {
    type: "voa",
    stay: "Up to 90 days",
    fee: "US$50",
    feeNote: "Pay by card, or in cash using US$50 or US$100 notes.",
    need: ["Passport valid 6 months", "Return ticket and hotel booking", "Compulsory Zanzibar travel insurance, US$44 per adult", "Yellow fever certificate if you arrive from, or spend over 12 hours in, a country with yellow fever"],
    tip: "An e-visa is also available at visa.immigration.go.tz. Apply at least two weeks ahead.",
    sources: [{"label": "MEA list for Indian passports", "url": "https://www.mea.gov.in/vffin"}, {"label": "Zanzibar entry guide, checked Oct 2026", "url": "https://wildtosea.com/en/zanzibar/entry-requirements/"}],
    checked: "24 December 2026"
  },
  paths: {"flight": [-6.222, 39.2249]},
  stops: [
    {"id": "hyd", "name": "Hyderabad Airport (HYD)", "sub": "International departure", "dock": "HYD", "day": 1, "cat": "transit", "emoji": "✈️", "lat": 17.2403, "lng": 78.4294, "scene": "airport", "caption": "Hyderabad to Zanzibar", "map": "Rajiv Gandhi International Airport Hyderabad", "links": [{"label": "Check flights", "icon": "airplane-fill", "url": "https://www.google.com/travel/flights?q=Flights+to+ZNZ+from+HYD"}], "notes": [{"h": "Flight", "badge": "HYD → ZNZ", "t": "Check live schedules for direct or one-stop options. Keep your return ticket and hotel booking printed, because the airline may ask for them at check-in."}], "photo": "assets/photos/flight.jpg", "stock": true},
    {"id": "znz", "name": "Zanzibar Airport (ZNZ)", "sub": "Arrival and visa", "dock": "ZNZ", "day": 1, "cat": "transit", "emoji": "🛬", "lat": -6.222, "lng": 39.2249, "scene": "airport", "caption": "Abeid Amani Karume International Airport", "map": "Zanzibar International Airport", "notes": [{"h": "On landing", "badge": "Visa, then insurance check", "t": "Flights often connect in Ethiopia or Kenya. A long stop there can mean you need the yellow fever certificate."}]},
    {"id": "stonetown", "name": "Stone Town", "sub": "Old quarter and Forodhani food", "dock": "Stone Town", "day": 1, "cat": "food", "emoji": "🚪", "lat": -6.1617, "lng": 39.1877, "scene": "stonetown", "caption": "Balconies and carved doors", "map": "Forodhani Gardens Zanzibar", "notes": [{"h": "Evening food stalls", "badge": "Urojo", "t": "Try the tangy Zanzibar mix soup, with bhajia and potato. Ask prices before ordering."}]},
    {"id": "prison", "name": "Prison Island", "sub": "Giant tortoises", "dock": "Prison Island", "day": 2, "cat": "places", "emoji": "🐢", "lat": -6.1199, "lng": 39.1668, "scene": "arch", "caption": "A short boat ride from town", "map": "Prison Island Zanzibar", "notes": [{"h": "Morning trip", "t": "Boats leave from the Stone Town waterfront. Pair it with a spice farm in the afternoon."}]},
    {"id": "jozani", "name": "Jozani Forest", "sub": "Red colobus monkeys", "dock": "Jozani", "day": 3, "cat": "places", "emoji": "🐒", "lat": -6.27, "lng": 39.418, "scene": "jungle", "caption": "Red colobus in the trees", "map": "Jozani Chwaka Bay National Park", "notes": [{"h": "On the way east", "t": "Go with a park guide, and do not feed or touch the monkeys."}]},
    {"id": "paje", "name": "Paje Beach", "sub": "Lagoon and kites", "dock": "Paje", "day": 3, "cat": "places", "emoji": "🪁", "lat": -6.2667, "lng": 39.5333, "scene": "beach", "caption": "East coast lagoon", "map": "Paje Beach Zanzibar", "notes": [{"h": "Watch the tide", "t": "The sea goes far out at low tide. Check tide times for swimming."}]},
    {"id": "nungwi", "name": "Nungwi", "sub": "Swim at any tide", "dock": "Nungwi", "day": 4, "cat": "places", "emoji": "🏝️", "lat": -5.7266, "lng": 39.2958, "scene": "dhow", "caption": "Dhows on the north coast", "map": "Nungwi Beach Zanzibar", "notes": [{"h": "Two nights", "t": "The north coast has less tidal change, so it suits swimming all day."}]},
    {"id": "mnemba", "name": "Mnemba reef", "sub": "Snorkelling by boat", "dock": "Mnemba", "day": 5, "cat": "places", "emoji": "🤿", "lat": -5.82, "lng": 39.383, "scene": "reef", "caption": "Reef off the north-east coast", "map": "Mnemba Island Zanzibar", "notes": [{"h": "Snorkel trip", "t": "Pick a boat that keeps its distance from dolphins."}]}
  ],
  plan: ["Land, visa, Stone Town by evening", "Prison Island and a spice farm", "Jozani Forest, then Paje", "North to Nungwi", "Snorkelling at Mnemba", "Fly home"],
  budget: [
    {"id": "visa", "label": "Visa on arrival", "rate": null, "per": "person", "note": "US$50."},
    {"id": "ins", "label": "Zanzibar insurance", "rate": null, "per": "person", "note": "US$44 per adult."},
    {"id": "stay", "label": "Hotel", "rate": null, "per": "room-night"},
    {"id": "car", "label": "Transfers", "rate": null, "per": "group"},
    {"id": "snorkel", stop: 'mnemba', "label": "Mnemba snorkelling", "rate": null, "per": "person"}
  ],
  pack: ["Passport with 6 months validity", "US$50 and US$100 notes", "Return ticket and hotel booking, printed", "Yellow fever certificate, if your route needs it", "Clothes that cover shoulders and knees", "Mosquito repellent"],
  checks: ["Ask a travel clinic about malaria tablets before you go.", "Some guides disagree on visa details for Indian passports. Confirm with the Tanzania High Commission in New Delhi, or use the e-visa."],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 2}, {"day": 5}],
  longer: [
    { after: 3, title: "Michamvi and the east coast", stops: [
      {"id": "michamvi", "name": "Pingwe & Michamvi", "sub": "Rock restaurant and lagoon", "dock": "Michamvi", "cat": "places", "emoji": "🪨", "lat": -6.145, "lng": 39.525, "scene": "beach", "caption": "Pingwe & Michamvi", "map": "The Rock Restaurant Zanzibar", "notes": [{"h": "Two sides", "t": "See the restaurant on a rock at Pingwe, then cross to the west side for sunset."}]} ] },
    { after: 5, title: "Kendwa beach day", stops: [
      {"id": "kendwa", "name": "Kendwa Beach", "sub": "Wide sand and sunset", "dock": "Kendwa", "cat": "places", "emoji": "🌅", "lat": -5.752, "lng": 39.291, "scene": "dhow", "caption": "Kendwa Beach", "map": "Kendwa Beach Zanzibar", "notes": [{"h": "Next to Nungwi", "t": "You can walk between the two at low tide. A sunset dhow trip starts from here."}]} ] },
    { after: 3, title: "Kizimkazi and the south", stops: [
      {"id": "kizimkazi", "name": "Kizimkazi", "sub": "Old mosque and fishing bay", "dock": "Kizimkazi", "cat": "places", "emoji": "🐬", "lat": -6.44, "lng": 39.465, "scene": "dhow", "caption": "Kizimkazi", "map": "Kizimkazi Zanzibar", "notes": [{"h": "Watch, don’t chase", "t": "Dolphin boats often crowd the animals. Choose one that keeps back, or see the old mosque instead."}]} ] },
    { after: 2, title: "Chumbe Island coral park", stops: [
      {"id": "chumbe", "name": "Chumbe Island", "sub": "Protected reef and forest", "dock": "Chumbe", "cat": "places", "emoji": "🐚", "lat": -6.279, "lng": 39.176, "scene": "reef", "caption": "Chumbe Island", "map": "Chumbe Island Coral Park", "notes": [{"h": "Limited places", "badge": "Book ahead", "t": "A private reserve that takes few day visitors. Book ahead."}]} ] }
  ]
});
