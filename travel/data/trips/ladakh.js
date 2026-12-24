// New trip. No prices are listed because none were supplied; add yours in the budget section.
TRIPS.push({
  id: 'ladakh', name: 'Ladakh', days: 7, nights: 6, scene: 'monastery', themes: ['hills', 'heritage'],
  blurb: 'Two easy days to get used to the altitude in Leh, then monasteries, Khardung La and Pangong.',
  route: 'HYD → Delhi → Leh → Pangong', mode: 'Flight with one stop, then car', center: [34.05, 77.95],
  food: ['Thukpa and momos', 'Cafes on Leh Main Bazaar'], gear: ['Warm layers', 'Postpaid SIM, cash, lip balm'],
  paths: { flight: [34.1359, 77.5465], via: [28.5562, 77.1] },
  stops: [
    { id: 'hyd', name: 'Hyderabad Airport (HYD)', sub: 'Departure flight', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: 17.2403, lng: 78.4294, scene: 'airport',
      caption: 'Hyderabad to Leh, usually via Delhi', map: 'Rajiv Gandhi International Airport Hyderabad',
      links: [{ label: 'Check flights', icon: 'airplane-fill', url: 'https://www.google.com/travel/flights?q=Flights+to+IXL+from+HYD' }],
      notes: [{ h: 'Connection', badge: 'HYD → DEL → IXL', t: 'Leh flights leave Delhi in the morning, so you may need a night or a long wait there.' }] },
    { id: 'leh', name: 'Leh town', sub: 'Rest and acclimatise', dock: 'Leh', day: 1, cat: 'hotels', emoji: '🏔️', lat: 34.1642, lng: 77.5848, scene: 'monastery',
      caption: 'Leh, about 3,500 m', map: 'Leh Main Bazaar',
      notes: [{ h: 'Do very little on Day 1', badge: '~3,500 m', t: 'Rest, drink water and avoid alcohol. Ask your doctor about altitude before you travel.' }] },
    { id: 'shanti', name: 'Shanti Stupa', sub: 'Gentle first outing', dock: 'Shanti Stupa', day: 2, cat: 'places', emoji: '🕊️', lat: 34.1736, lng: 77.5746, scene: 'monastery',
      caption: 'White stupa above Leh', map: 'Shanti Stupa Leh',
      notes: [{ h: 'Still acclimatising', t: 'Drive up for the view instead of taking the steps.' }] },
    { id: 'thiksey', name: 'Thiksey Monastery', sub: 'Indus valley', dock: 'Thiksey', day: 3, cat: 'places', emoji: '🛕', lat: 34.0566, lng: 77.6668, scene: 'monastery',
      caption: 'Monastery stacked down a hill', map: 'Thiksey Monastery Ladakh',
      notes: [{ h: 'Morning prayers', t: 'Arrive early for prayers, then add Shey Palace or Hemis on the same road.' }] },
    { id: 'khardung', name: 'Khardung La', sub: 'High mountain pass', dock: 'Khardung La', day: 4, cat: 'places', emoji: '🏍️', lat: 34.2787, lng: 77.6047, scene: 'peaks',
      caption: 'The road north of Leh', map: 'Khardung La',
      notes: [{ h: 'Keep the stop short', badge: 'Over 5,300 m', t: 'Fifteen to twenty minutes is enough at this height. The road can close for snow.' }] },
    { id: 'pangong', name: 'Pangong Lake', sub: 'Overnight by the water', dock: 'Pangong', day: 5, cat: 'places', emoji: '💧', lat: 33.905, lng: 78.44, scene: 'peaks',
      caption: 'Pangong near Spangmik (pin is approximate)', map: 'Pangong Lake Spangmik',
      notes: [{ h: 'Permits', t: 'Indian visitors need the Ladakh environment fee and Inner Line Permit paperwork for this road. Your hotel or the official portal can confirm the current rule.' }] }
  ],
  plan: ['Fly to Leh and rest', 'Shanti Stupa and the bazaar', 'Thiksey and the Indus valley', 'Khardung La', 'Drive to Pangong, stay the night', 'Drive back to Leh', 'Morning flight home'],
  budget: [{ id: 'stay', label: 'Guesthouse or camp', rate: null, per: 'room-night' }, { id: 'cab', label: 'Car with driver', rate: null, per: 'day' }, { id: 'permit', label: 'Permits and fees', rate: null, per: 'person' }],
  pack: ['Down jacket and thermals', 'High-SPF sunscreen and lip balm', 'Copies of photo ID for permits', 'Reusable water bottle'],
  checks: ['Flights leave Leh in the morning, so Day 6 brings you back to Leh the night before.', 'Road access is best from about June to September.', 'Prepaid SIMs from other states usually do not work in Ladakh. Carry a postpaid one.'],
  // Fewer days drop these days in order. More days add these in order, each placed after the numbered day.
  shorter: [{"day": 4}],
  longer: [
    { after: 4, title: "Nubra Valley: Diskit and Hunder", stops: [
      {"id": "diskit", "name": "Diskit Monastery", "sub": "Giant Maitreya Buddha", "dock": "Diskit", "cat": "places", "emoji": "🙏", "lat": 34.5415, "lng": 77.561, "scene": "monastery", "caption": "Diskit Monastery", "map": "Diskit Monastery", "notes": [{"h": "Over Khardung La", "t": "Continue down from the pass and stay in Nubra. A direct road leads on to Pangong."}]},
      {"id": "hunder", "name": "Hunder sand dunes", "sub": "Cold desert and camels", "dock": "Hunder", "cat": "places", "emoji": "🐫", "lat": 34.583, "lng": 77.48, "scene": "peaks", "caption": "Hunder sand dunes", "map": "Hunder Sand Dunes Nubra", "notes": [{"h": "Sunset", "badge": "Permit needed", "t": "White sand below snowy ridges. Permits cover this area too."}]} ] },
    { after: 3, title: "Sham Valley: Sangam and Alchi", stops: [
      {"id": "sangamleh", "name": "Indus and Zanskar confluence", "sub": "Two colours of water", "dock": "Sangam", "cat": "places", "emoji": "🏞️", "lat": 34.165, "lng": 77.332, "scene": "backwater", "caption": "Indus and Zanskar confluence", "map": "Sangam Point Nimmu Ladakh", "notes": [{"h": "On the Srinagar road", "t": "Magnetic Hill and Gurudwara Pathar Sahib are on the same drive."}]},
      {"id": "alchi", "name": "Alchi Monastery", "sub": "Thousand-year-old murals", "dock": "Alchi", "cat": "places", "emoji": "🖼️", "lat": 34.2235, "lng": 77.1755, "scene": "monastery", "caption": "Alchi Monastery", "map": "Alchi Monastery", "notes": [{"h": "No photos inside", "t": "The paintings are fragile, so keep to the marked rooms."}]} ] },
    { after: 4, title: "Turtuk, back to Hunder", stops: [
      {"id": "turtuk", "name": "Turtuk", "sub": "Balti village near the border", "dock": "Turtuk", "cat": "places", "emoji": "🍑", "lat": 34.847, "lng": 76.827, "scene": "terrace", "caption": "Turtuk", "map": "Turtuk Village", "notes": [{"h": "Apricots in summer", "badge": "Permit needed", "t": "A long drive along the Shyok. Carry original ID for the checkposts."}]} ] },
    { after: 3, title: "Lamayuru and the moonland", stops: [
      {"id": "lamayuru", "name": "Lamayuru Monastery", "sub": "Eroded yellow hills", "dock": "Lamayuru", "cat": "places", "emoji": "🌕", "lat": 34.283, "lng": 76.774, "scene": "monastery", "caption": "Lamayuru Monastery", "map": "Lamayuru Monastery", "notes": [{"h": "Long day from Leh", "badge": "About 3 hours each way", "t": "Stop for photos of the moonland from the road just before the village."}]} ] }
  ]
});
