// Prices, timings and picks here come from the original itinerary page unless a note says otherwise.
TRIPS.push({
  id: 'andaman', labelLeft: true, name: 'Andaman & Nicobar', short: 'Andaman', days: 5, nights: 4, scene: 'beach', themes: ['beach', 'heritage', 'water'],
  blurb: 'Colonial history in Port Blair, two island hops by catamaran, and the sunset at Radhanagar.',
  route: 'HYD → IXZ → Havelock → Neil', mode: 'Flight, road and catamaran', center: [11.86, 92.88],
  food: ['Veg and seafood', 'Annapurna, Anju Coco, Full Moon'], gear: ['Airtel or Jio SIM', 'IDs, dry bag, power bank'],
  paths: {
    flight: [11.641, 92.7297],
    ferry: [[11.6735, 92.7375], [11.69, 92.775], [11.85, 92.855], [11.97, 92.895], [12.035, 92.925], [12.055, 92.965], [12.037, 92.985], [12.05, 92.96], [12.03, 92.92], [11.97, 92.91], [11.89, 92.96], [11.845, 93.03], [11.845, 92.97], [11.69, 92.775], [11.6735, 92.7375]]
  },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure flight', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport',
      photo: 'assets/photos/flight.jpg', stock: true,
      caption: 'Rajiv Gandhi International Airport to Port Blair', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check Google Flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+IXZ+from+HYD' }],
      notes: [
        { h: 'Departure route', badge: 'HYD → IXZ', t: 'IndiGo was listed with non-stop flights of about 2 h 35 min (schedule seen August 2026). One-stop routes go via Chennai, Bengaluru or Kolkata.' },
        { h: 'Booking tip', badge: '6 to 10+ weeks early', t: 'Book early for the lowest economy return fares.' }] },
    { id: 'ixz', name: 'Port Blair Airport (IXZ)', sub: 'Arrival and return hub', dock: 'IXZ', day: 1, cat: 'transit', emoji: '✈️', lat: 11.641, lng: 92.7297, scene: 'airport',
      photo: 'assets/photos/airport.jpg', stock: true,
      caption: 'Veer Savarkar International Airport', map: 'Veer Savarkar International Airport Port Blair',
      links: [{ label: 'Makruzz ferry portal', icon: 'tsunami', url: 'https://www.makruzz.com/' }],
      notes: [
        { h: 'Arrival and cab transfer', badge: '15 to 20 min', t: 'Take a prepaid taxi or auto from the airport to your Port Blair hotel or Haddo Jetty.' },
        { h: 'Return flight buffer', badge: '3 to 4 hours', t: 'Keep at least this much time after the Day 5 morning ferry back from Neil Island.' }] },
    { id: 'pb-hotels', name: 'Budget hotels, Port Blair', sub: 'Aberdeen and Phoenix Bay', dock: 'Hotels', day: 1, cat: 'hotels', emoji: '🏨', lat: 11.6683, lng: 92.7378, scene: 'hotel', stock: true,
      caption: 'Budget stays near the jetty and bazaar', map: 'Budget hotels in Port Blair Andaman',
      links: [{ label: 'Google Hotels, Port Blair', icon: 'building', url: 'https://www.google.com/travel/hotels/Port%20Blair' }],
      notes: [
        { h: 'Malar Inn', badge: '~₹840 a night', t: 'Budget-friendly Port Blair stay.' },
        { h: 'Park Inn Port Blair', badge: '~₹980 a night', t: 'Clean, accessible town stay.' },
        { h: 'Punjab Residency', badge: '~₹1,047 a night', t: 'Convenient budget residency.' },
        { h: 'Aqua Horizon', badge: '~₹1,060 a night', t: 'Comfortable budget stay.' },
        { h: 'Aashiaanaa Residency Inn', badge: '~₹1,095 a night', t: 'Popular budget inn.' }] },
    { id: 'jail', name: 'Cellular Jail & Corbyn’s Cove', sub: 'History and an evening beach', dock: 'Cellular Jail', day: 1, cat: 'places', emoji: '🏛️', lat: 11.6741, lng: 92.746, scene: 'jail',
      caption: 'Cellular Jail National Memorial', map: 'Cellular Jail Port Blair Andaman',
      links: [{ label: 'History and guide', icon: 'info-circle-fill', url: 'https://en.wikipedia.org/wiki/Cellular_Jail' }],
      notes: [
        { h: 'Cellular Jail', badge: '~₹30 to ₹50 entry', t: 'Open 9 AM to 5 PM. See the memorial wings in the afternoon.' },
        { h: 'Light and Sound show', badge: 'Book early', t: 'Hindi at 5:50 PM daily, English at 6:50 PM on Monday, Wednesday and Friday, as listed by Incredible India.' },
        { h: 'Corbyn’s Cove and Gandhi Park', t: 'An evening drive along the coast for sea breeze and local snacks.' }] },
    { id: 'pb-food', name: 'Where to eat, Port Blair', sub: 'Annapurna and Anju Coco', dock: 'PB food', day: 1, cat: 'food', emoji: '🍽️', lat: 11.6645, lng: 92.7412, scene: 'food',
      photo: 'assets/photos/restaurant.jpg', stock: true,
      caption: 'South Indian thalis and Andaman seafood', map: 'Annapurna Cafeteria Port Blair',
      links: [{ label: 'Anju Coco Resto', icon: 'cup-hot-fill', url: 'https://www.google.com/maps/search/?api=1&query=Anju+Coco+Resto+Port+Blair' }],
      notes: [
        { h: 'Annapurna Cafeteria', badge: 'Veg', t: 'Budget pure-veg thalis, dosas and South Indian meals in Aberdeen Bazaar.' },
        { h: 'Anju Coco Resto', badge: 'Non-veg', t: 'Grilled fish, prawn curries and seafood platters.' }] },
    { id: 'gear', name: 'SIM & packing essentials', sub: 'Airtel or Jio, IDs, gear', dock: 'Gear', day: 1, cat: 'essentials', emoji: '🎒', lat: 11.6695, lng: 92.7425, scene: 'gear',
      photo: 'assets/photos/backpack.jpg', stock: true,
      caption: 'Sort the SIM and offline maps before the islands', map: 'Aberdeen Bazaar Port Blair',
      links: [{ label: 'Andaman travel tips', icon: 'info-circle-fill', url: 'https://www.andamantourism.org/' }],
      notes: [
        { h: 'SIM and network', t: 'Airtel and Jio have the strongest coverage. Download offline maps and ferry QR codes beforehand.' },
        { h: 'Accessories and gear', t: 'Reef-safe sunscreen, sunglasses, quick-dry shorts, water shoes, dry bag, power bank, motion-sickness tablets and some cash.' }] },
    { id: 'radhanagar', name: 'Radhanagar Beach, Havelock', sub: 'Beach No. 7 at sunset', dock: 'Radhanagar', day: 2, cat: 'places', emoji: '🏖️', lat: 11.9845, lng: 92.9504, by: 'ferry', scene: 'beach',
      caption: 'Radhanagar Beach, Swaraj Dweep', map: 'Radhanagar Beach Havelock Island Andaman',
      links: [{ label: 'Book the ferry', icon: 'tsunami', url: 'https://www.makruzz.com/' }],
      notes: [
        { h: 'Morning ferry to Swaraj Dweep', badge: '~₹1,050 to ₹1,800', t: 'Makruzz, Nautika or Green Ocean, 1.5 to 2.5 hours, economy, per person.' },
        { h: 'Radhanagar Beach', badge: 'Free entry', t: 'Swim only between the safety flags, then stay for sunset.' }] },
    { id: 'elephant', name: 'Elephant Beach', sub: 'Snorkelling and scuba', dock: 'Elephant Beach', day: 3, cat: 'places', emoji: '🤿', lat: 12.0125, lng: 92.9465, scene: 'reef',
      photo: 'assets/photos/scuba.jpg', stock: true,
      caption: 'Coral reef snorkelling and scuba', map: 'Elephant Beach Havelock Island Andaman',
      links: [{ label: 'Swaraj Dweep guide', icon: 'info-circle-fill', url: 'https://en.wikipedia.org/wiki/Swaraj_Dweep' }],
      notes: [
        { h: 'Speedboat transfer', badge: '~₹800 to ₹1,200 return', t: 'Per person from Havelock Jetty.' },
        { h: 'Snorkelling', badge: '~₹1,000+', t: 'Guided session over shallow coral.' },
        { h: 'Intro scuba dive', badge: '~₹3,500 to ₹6,500', t: 'Allow a gap between diving and flying; ask your dive centre how long.' }] },
    { id: 'hl-food', name: 'Where to eat, Havelock', sub: 'Full Moon Cafe and Shakahaar', dock: 'Havelock food', day: 3, cat: 'food', emoji: '🦞', lat: 12.0335, lng: 93.0052, scene: 'food',
      photo: 'assets/photos/seaside-cafe.jpg', stock: true,
      caption: 'Seafood platters and beachside cafes', map: 'Full Moon Cafe Havelock Island',
      links: [{ label: 'Shakahaar Pure Veg', icon: 'cup-hot-fill', url: 'https://www.google.com/maps/search/?api=1&query=Shakahaar+Pure+Veg+Restaurant+Havelock' }],
      notes: [
        { h: 'Shakahaar and Aao Ji Khao Ji', badge: 'Veg', t: 'North and South Indian veg meals.' },
        { h: 'Full Moon Cafe', badge: 'Non-veg', t: 'Grilled seafood platters, along with the beachfront shacks.' }] },
    { id: 'neil', name: 'Neil Island & Natural Bridge', sub: 'Shaheed Dweep', dock: 'Neil Island', day: 4, cat: 'places', emoji: '🪨', lat: 11.8312, lng: 93.0518, by: 'ferry', scene: 'arch',
      caption: 'Natural Bridge coral arch, Shaheed Dweep', map: 'Natural Bridge Neil Island Andaman',
      links: [{ label: 'Bharatpur Beach', icon: 'water', url: 'https://www.google.com/maps/search/?api=1&query=Bharatpur+Beach+Neil+Island' }],
      notes: [
        { h: 'Morning ferry to Neil', badge: '1 to 1.5 hours', t: 'Catamaran from Havelock.' },
        { h: 'Bharatpur and Laxmanpur', t: 'Bharatpur for a morning swim, Laxmanpur for sunset.' },
        { h: 'Natural Bridge', badge: 'Low tide only', t: 'Walk out to the coral arch when the tide is down.' }] },
    { id: 'ross', name: 'Ross Island ruins', sub: 'Netaji Subhas Chandra Bose Island', dock: 'Ross Island', day: 5, cat: 'places', emoji: '🦌', lat: 11.6762, lng: 92.7623, by: 'ferry', scene: 'ruins',
      caption: 'Colonial ruins on Ross Island', map: 'Netaji Subhas Chandra Bose Island Ross Island Andaman',
      links: [{ label: 'Island info', icon: 'info-circle-fill', url: 'https://en.wikipedia.org/wiki/Netaji_Subhas_Chandra_Bose_Island' }],
      notes: [
        { h: 'Ross Island tour', t: 'Ruins and spotted deer, only if the flight time allows.' },
        { h: 'Aberdeen Bazaar and flight home', t: 'Pick up souvenirs before returning to the airport.' }] }
  ],
  plan: ['Land, jail and evening beach', 'Ferry to Havelock and Radhanagar sunset', 'Reef morning at Elephant Beach', 'Ferry to Neil Island', 'Ferry back, Ross Island, fly home'],
  budget: [
    { id: 'stay', label: 'Hotel', rate: 840, to: 1095, per: 'room-night', note: 'Port Blair sample rates, used for all 4 nights. Havelock and Neil may cost more.' },
    { id: 'ferry1', label: 'Ferry, Port Blair to Havelock', rate: 1050, to: 1800, per: 'person' },
    { id: 'ferry2', label: 'Ferries, Havelock to Neil to Port Blair', rate: null, per: 'person' },
    { id: 'jail', label: 'Cellular Jail entry', rate: 30, to: 50, per: 'person' },
    { id: 'boat', stop: 'elephant', label: 'Elephant Beach speedboat', rate: 800, to: 1200, per: 'person' },
    { id: 'snorkel', stop: 'elephant', label: 'Guided snorkelling', rate: 1000, per: 'person' },
    { id: 'scuba', label: 'Intro scuba (3,500 to 6,500)', rate: null, per: 'person' }
  ],
  pack: ['Ferry QR passes saved offline', 'Reef-safe sunscreen', 'Water shoes', 'Dry bag for boat transfers', 'Motion-sickness tablets', 'Quick-dry shorts'],
  checks: ['Nights 2 to 4 are on Havelock and Neil, but only Port Blair hotels are listed. Pick those stays before you book.', 'Port Blair was renamed Sri Vijaya Puram in 2024, so tickets may use either name.', 'Ferries can be cancelled in rough weather. Avoid a tight connection on Day 5.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 3}],
  longer: [
    { after: 3, title: "Kalapathar sunrise and a dive", stops: [
      {"id": "kalapathar", "name": "Kalapathar Beach", "sub": "Black rocks and sunrise", "dock": "Kalapathar", "cat": "places", "emoji": "🌄", "lat": 11.974, "lng": 93.012, "scene": "beach", "caption": "Kalapathar Beach", "map": "Kalapathar Beach Havelock", "notes": [{"h": "Sunrise side", "badge": "Go early", "t": "Havelock’s east coast faces the sunrise. First-time scuba sessions also run on this island, so keep the late morning for one."}]} ] },
    { after: 4, title: "Slow day on Neil Island", stops: [
      {"id": "laxmanpur", "name": "Laxmanpur & Bharatpur beaches", "sub": "Sunset and shallow reef", "dock": "Laxmanpur", "cat": "places", "emoji": "🏝️", "lat": 11.8475, "lng": 93.016, "scene": "reef", "caption": "Laxmanpur & Bharatpur beaches", "map": "Laxmanpur Beach Neil Island", "notes": [{"h": "Two beaches", "t": "Bharatpur is good for shallow snorkelling in the morning. Laxmanpur faces the sunset."}]} ] },
    { after: 1, title: "Baratang limestone caves", stops: [
      {"id": "baratang", "name": "Baratang limestone caves", "sub": "Mangrove boat and caves", "dock": "Baratang", "cat": "places", "emoji": "🦇", "lat": 12.09, "lng": 92.745, "scene": "backwater", "caption": "Baratang limestone caves", "map": "Baratang Island Limestone Caves", "notes": [{"h": "Very early start", "badge": "Full day", "t": "The road passes the Jarawa tribal reserve in a guarded convoy. Photos, stopping and any contact are illegal."}]} ] },
    { after: 1, title: "Wandoor and Chidiya Tapu sunset", stops: [
      {"id": "wandoor", "name": "Wandoor Beach", "sub": "Gate to the marine park", "dock": "Wandoor", "cat": "places", "emoji": "🐠", "lat": 11.595, "lng": 92.608, "scene": "reef", "caption": "Wandoor Beach", "map": "Wandoor Beach Andaman", "notes": [{"h": "Marine park boats", "t": "Boats to the Mahatma Gandhi Marine National Park islands leave from here. It is closed one day a week, so check first."}]},
      {"id": "chidiya", "name": "Chidiya Tapu", "sub": "Birds and sunset point", "dock": "Chidiya Tapu", "cat": "places", "emoji": "🌅", "lat": 11.503, "lng": 92.703, "scene": "jungle", "caption": "Chidiya Tapu", "map": "Chidiya Tapu sunset point", "notes": [{"h": "Sunset", "t": "The southern tip of the main island, about an hour from Port Blair."}]} ] }
  ]
});
