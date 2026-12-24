// Site-wide settings. Trips live in data/trips/, one file each.
window.TRIPS = [];
window.SITE = {
  origin: { name: 'Hyderabad', code: 'HYD', air: [17.2403, 78.4294], rail: [17.4337, 78.5016], railName: 'Secunderabad Junction (SC)' },
  categories: {
    transit: { label: 'Flights & ferries', color: '#1a73e8', icon: 'airplane-fill', emoji: '✈️' },
    places: { label: 'Places', color: '#ea4335', icon: 'geo-alt-fill', emoji: '📍' },
    hotels: { label: 'Hotels', color: '#8430ce', icon: 'building', emoji: '🏨' },
    food: { label: 'Food', color: '#f9ab00', icon: 'cup-hot-fill', emoji: '🍽️' },
    essentials: { label: 'SIM & gear', color: '#00897b', icon: 'backpack-fill', emoji: '🎒' }
  },
  themes: { beach: 'Beaches', hills: 'Hills', heritage: 'Heritage', water: 'Rivers & boats' },
  // Used by the planner when the online place search is not reachable.
  cities: {
    Agra: [27.1767, 78.0081], Ahmedabad: [23.0225, 72.5714], Alibaug: [18.6414, 72.8722], Amritsar: [31.634, 74.8723], Aurangabad: [19.8762, 75.3433], Bengaluru: [12.9716, 77.5946], Bhopal: [23.2599, 77.4126], Bhubaneswar: [20.2961, 85.8245], Chandigarh: [30.7333, 76.7794], Chennai: [13.0827, 80.2707], Colombo: [6.9271, 79.8612], Bangkok: [13.7563, 100.5018], Singapore: [1.3521, 103.8198], Jakarta: [-6.2088, 106.8456], Nairobi: [-1.2921, 36.8219], Dubai: [25.2048, 55.2708], Coorg: [12.4244, 75.7382], Darjeeling: [27.041, 88.2663], Dehradun: [30.3165, 78.0322], Delhi: [28.6139, 77.209], Gangtok: [27.3389, 88.6065], Goa: [15.4909, 73.8278], Gokarna: [14.5479, 74.3188], Guwahati: [26.1445, 91.7362], Hampi: [15.335, 76.46], Indore: [22.7196, 75.8577], Jaipur: [26.9124, 75.7873], Jaisalmer: [26.9157, 70.9083], Jodhpur: [26.2389, 73.0243], Kanyakumari: [8.0883, 77.5385], Kochi: [9.9312, 76.2673], Kodaikanal: [10.2381, 77.4892], Kolkata: [22.5726, 88.3639], Leh: [34.1526, 77.5771], Lonavala: [18.7546, 73.4062], Lucknow: [26.8467, 80.9462], Madurai: [9.9252, 78.1198], Manali: [32.2432, 77.1892], Mumbai: [19.076, 72.8777], Munnar: [10.0889, 77.0595], Mysuru: [12.2958, 76.6394], Nagpur: [21.1458, 79.0882], Ooty: [11.4102, 76.695], 'Port Blair': [11.6234, 92.7265], Puducherry: [11.9416, 79.8083], Pune: [18.5204, 73.8567], Puri: [19.8135, 85.8312], Rameswaram: [9.2876, 79.3129], Rishikesh: [30.0869, 78.2676], Shillong: [25.5788, 91.8933], Shimla: [31.1048, 77.1734], Srinagar: [34.0837, 74.7973], Srisailam: [16.074, 78.868], Tirupati: [13.6288, 79.4192], Udaipur: [24.5854, 73.7125], Varanasi: [25.3176, 82.9739], Vijayawada: [16.5062, 80.648], Visakhapatnam: [17.6868, 83.2185], Warangal: [17.9689, 79.5941]
  },
  packing: ['Original photo ID for each traveller', 'Tickets and passes saved offline', 'Offline map downloaded', 'Power bank and charging cable', 'Some cash for small towns', 'Any regular medicines']
};
