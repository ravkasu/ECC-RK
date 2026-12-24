// Visa rules are for ordinary Indian passports and change often. Update "checked" whenever you re-check them.
TRIPS.push({
  id: "bali",
  name: "Bali, Indonesia",
  short: "Bali",
  country: "Indonesia",
  days: 6,
  nights: 5,
  scene: "gate",
  themes: ["beach", "hills", "heritage"],
  blurb: "Rice terraces and temples around Ubud, a day on Nusa Penida, and a clifftop sunset at Uluwatu.",
  route: "HYD → DPS → Ubud → Nusa Penida",
  mode: "Flight, car and speedboat",
  center: [-8.55, 115.27],
  food: ["Nasi campur and Indian veg", "Ubud and Seminyak have both"],
  gear: ["Passport and return ticket", "Sarong for temples, sunscreen"],
  visa: {
    type: "voa",
    stay: "30 days, extendable once by 30",
    fee: "IDR 500,000",
    feeNote: "Rates seen on 4 November 2026. A rise to IDR 750,000 online and IDR 1,000,000 at the airport was announced in August, with no start date found.",
    need: ["Passport valid 6 months from arrival, with blank pages", "Return or onward ticket", "A card to pay the fee", "Free “All Indonesia” arrival form, within 3 days before landing"],
    tip: "You can buy the same visa online before you fly, at evisa.imigrasi.go.id. Watch for lookalike sites.",
    sources: [{"label": "MEA list for Indian passports", "url": "https://www.mea.gov.in/vffin"}, {"label": "Simply Indonesia, fee checks", "url": "https://simplyindonesia.com/indonesia/entry/visa-on-arrival-indonesia/"}],
    checked: "24 December 2026"
  },
  paths: {"flight": [-8.7482, 115.1672], "ferry": [[-8.676, 115.264], [-8.67, 115.38], [-8.677, 115.487], [-8.67, 115.38], [-8.676, 115.264]]},
  stops: [
    {"id": "hyd", "name": "Hyderabad Airport (HYD)", "sub": "International departure", "dock": "HYD", "day": 1, "cat": "transit", "emoji": "✈️", "lat": 17.2403, "lng": 78.4294, "scene": "airport", "caption": "Hyderabad to Bali", "map": "Rajiv Gandhi International Airport Hyderabad", "links": [{"label": "Check flights", "icon": "airplane-fill", "url": "https://www.google.com/travel/flights?q=Flights+to+DPS+from+HYD"}], "notes": [{"h": "Flight", "badge": "HYD → DPS", "t": "Check live schedules for direct or one-stop options. Keep your return ticket and hotel booking printed, because the airline may ask for them at check-in."}], "photo": "assets/photos/flight.jpg", "stock": true},
    {"id": "dps", "name": "Bali Airport (DPS)", "sub": "Visa on arrival counter", "dock": "DPS", "day": 1, "cat": "transit", "emoji": "🛬", "lat": -8.7482, "lng": 115.1672, "scene": "airport", "caption": "Ngurah Rai International Airport", "map": "Ngurah Rai International Airport Bali", "notes": [{"h": "On landing", "badge": "Visa first", "t": "Pay at the visa on arrival counter, then go to immigration. With an e-VOA you skip the payment counter."}, {"h": "Bali tourist levy", "badge": "IDR 150,000", "t": "A separate charge per person, on top of the visa."}]},
    {"id": "seminyak", "name": "Seminyak Beach", "sub": "First sunset", "dock": "Seminyak", "day": 1, "cat": "places", "emoji": "🏖️", "lat": -8.6913, "lng": 115.1547, "scene": "beach", "caption": "Seminyak Beach", "map": "Seminyak Beach Bali", "notes": [{"h": "Easy first evening", "t": "Close to the airport. Swim only between the flags, as the currents are strong."}]},
    {"id": "tegallalang", "name": "Tegallalang Rice Terrace", "sub": "Carved green valley", "dock": "Rice terraces", "day": 2, "cat": "places", "emoji": "🌾", "lat": -8.4312, "lng": 115.2793, "scene": "terrace", "caption": "Terraces north of Ubud", "map": "Tegallalang Rice Terrace", "notes": [{"h": "Go early", "badge": "Before 9 AM", "t": "It is cooler and quieter. Small donations are often asked for on the paths."}]},
    {"id": "ubud", "name": "Ubud", "sub": "Palace, market and food", "dock": "Ubud", "day": 2, "cat": "food", "emoji": "🍛", "lat": -8.5069, "lng": 115.2625, "scene": "food", "caption": "Food and crafts in central Ubud", "map": "Ubud Palace Bali", "notes": [{"h": "Where to eat", "badge": "Veg friendly", "t": "Ubud has many vegetarian kitchens. Try nasi campur, and ask about shrimp paste if you eat pure veg."}]},
    {"id": "tirta", "name": "Tirta Empul", "sub": "Holy spring temple", "dock": "Tirta Empul", "day": 3, "cat": "places", "emoji": "⛲", "lat": -8.4157, "lng": 115.3153, "scene": "gate", "caption": "Purification pools", "map": "Tirta Empul Temple", "notes": [{"h": "Dress code", "badge": "Sarong needed", "t": "Cover shoulders and knees. Sarongs are available at the gate."}]},
    {"id": "batur", "name": "Kintamani, Mount Batur view", "sub": "Volcano and lake", "dock": "Mount Batur", "day": 3, "cat": "places", "emoji": "🌋", "lat": -8.2808, "lng": 115.3708, "scene": "peaks", "caption": "Mount Batur from the rim road", "map": "Penelokan Kintamani Bali", "notes": [{"h": "Clear mornings", "t": "Cloud often builds by afternoon, so visit here first if the view matters most."}]},
    {"id": "penida", "name": "Kelingking, Nusa Penida", "sub": "Cliff viewpoint by speedboat", "dock": "Nusa Penida", "day": 4, "cat": "places", "emoji": "🦖", "lat": -8.7506, "lng": 115.4746, "scene": "cliff", "caption": "Kelingking headland", "map": "Kelingking Beach Nusa Penida", "by": "ferry", "notes": [{"h": "Day trip", "badge": "Boat from Sanur", "t": "Speedboats cross in the morning and return in the afternoon. Rough seas can cancel them."}, {"h": "The path down", "t": "It is steep and exposed. The view from the top is the main reason to come."}]},
    {"id": "uluwatu", "name": "Uluwatu Temple", "sub": "Clifftop sunset and Kecak dance", "dock": "Uluwatu", "day": 5, "cat": "places", "emoji": "🌅", "lat": -8.8291, "lng": 115.0849, "scene": "cliff", "caption": "Temple above the Indian Ocean", "map": "Uluwatu Temple Bali", "by": "ferry", "notes": [{"h": "Kecak at sunset", "badge": "Book ahead", "t": "Arrive well before sunset. Hold on to glasses and phones, as the monkeys take them."}]}
  ],
  plan: ["Land, get the visa, Seminyak sunset", "Rice terraces and Ubud", "Tirta Empul and Mount Batur", "Boat to Nusa Penida", "Beaches and Uluwatu sunset", "Fly home"],
  budget: [
    {"id": "visa", "label": "Visa on arrival", "rate": null, "per": "person", "note": "IDR 500,000, plus the IDR 150,000 Bali levy. Convert at your card’s rate."},
    {"id": "stay", "label": "Hotel or villa", "rate": null, "per": "room-night"},
    {"id": "car", "label": "Car with driver", "rate": null, "per": "day"},
    {"id": "boat", "label": "Nusa Penida boat and tour", "rate": null, "per": "person"}
  ],
  pack: ["Passport with 6 months validity", "Return ticket and hotel booking, printed", "Travel insurance", "Sarong and modest top", "Reef-safe sunscreen", "Forex card and some rupiah"],
  checks: ["Bali shuts for a full day at Nyepi in March, airport included. Check the date before booking.", "To ride a scooter you need a licence valid for motorcycles in Indonesia, or your insurance may not pay."],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3}, {"day": 5}],
  longer: [
    { after: 5, title: "Tanah Lot and Canggu", stops: [
      {"id": "tanahlot", "name": "Tanah Lot", "sub": "Temple on a sea rock", "dock": "Tanah Lot", "cat": "places", "emoji": "🌊", "lat": -8.6212, "lng": 115.0868, "scene": "cliff", "caption": "Tanah Lot", "map": "Tanah Lot Temple", "notes": [{"h": "Sunset", "t": "Check the tide. At low tide you can walk to the base of the rock."}]} ] },
    { after: 3, title: "Lake temple and Munduk falls", stops: [
      {"id": "ulundanu", "name": "Ulun Danu Beratan", "sub": "Temple on a mountain lake", "dock": "Ulun Danu", "cat": "places", "emoji": "🛕", "lat": -8.2752, "lng": 115.1668, "scene": "gate", "caption": "Ulun Danu Beratan", "map": "Ulun Danu Beratan Temple", "notes": [{"h": "Cool air", "t": "The hills are cooler and often misty. Arrive early for still water."}]},
      {"id": "munduk", "name": "Munduk waterfalls", "sub": "Jungle walk", "dock": "Munduk", "cat": "places", "emoji": "💦", "lat": -8.265, "lng": 115.07, "scene": "waterfall", "caption": "Munduk waterfalls", "map": "Munduk Waterfall Bali", "notes": [{"h": "Good shoes", "t": "Paths are steep and slippery after rain."}]} ] },
    { after: 3, title: "East Bali: Tirta Gangga and Lempuyang", stops: [
      {"id": "gangga", "name": "Tirta Gangga", "sub": "Water palace", "dock": "Tirta Gangga", "cat": "places", "emoji": "🐟", "lat": -8.412, "lng": 115.587, "scene": "palace", "caption": "Tirta Gangga", "map": "Tirta Gangga", "notes": [{"h": "Koi ponds", "t": "Step across the stones in the pools, then drive on to the gates."}]},
      {"id": "lempuyang", "name": "Lempuyang Temple", "sub": "The famous split gate", "dock": "Lempuyang", "cat": "places", "emoji": "⛩️", "lat": -8.391, "lng": 115.631, "scene": "gate", "caption": "Lempuyang Temple", "map": "Lempuyang Temple Bali", "notes": [{"h": "Long photo queue", "t": "The mirror “lake” in photos is a phone trick. Mount Agung behind the gate is real, on a clear morning."}]} ] },
    { after: 4, title: "Stay on Penida: Diamond Beach", stops: [
      {"id": "diamond", "name": "Diamond Beach", "sub": "White cliffs, east coast", "dock": "Diamond Beach", "cat": "places", "emoji": "💎", "lat": -8.774, "lng": 115.618, "scene": "cliff", "caption": "Diamond Beach", "map": "Diamond Beach Nusa Penida", "notes": [{"h": "Night on the island", "t": "The east side is quiet before the day boats arrive. The steps down are steep."}]} ] }
  ]
});
