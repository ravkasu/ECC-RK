// Visa page data, for ordinary Indian passports. Re-check and update "checked" together.
window.VISA = {
  checked: '24 December 2026',
  list: { label: 'Ministry of External Affairs list', url: 'https://www.mea.gov.in/vffin', updated: '14 December 2026' },
  // Other entries in MEA's visa on arrival table. No trips on this site yet.
  more: ['Angola', 'Antigua & Barbuda', 'Armenia', 'Bahrain', 'Cabo Verde', 'Central African Republic', 'Comoros', 'Cook Islands', 'Djibouti', 'DR Congo', 'Egypt (organised groups only)', 'Eritrea', 'Ethiopia (Addis Ababa airport)', 'Fiji', 'Gabon', 'Ghana', 'Guinea-Bissau', 'Haiti', 'Jamaica', 'Jordan', 'Kiribati', 'Macau', 'Madagascar', 'Marshall Islands', 'Mauritius', 'Mongolia', 'Myanmar (listed only until 29 August 2026)', 'Oman', 'Paraguay (exceptional cases)', 'Qatar', 'Réunion', 'Saint Lucia', 'Samoa', 'Saudi Arabia', 'Sierra Leone', 'South Sudan', 'St Kitts & Nevis', 'Tajikistan', 'Timor-Leste', 'Tuvalu', 'UAE', 'Zimbabwe'],
  // Popular places that people often assume are visa on arrival.
  other: [
    { name: 'Thailand', kind: 'Visa-free', t: '30 days for tourism since 15 September 2026, down from 60. Fill in the Thai digital arrival card first.', label: 'Business Standard', url: 'https://www.business-standard.com/immigration/thailand-changes-visa-free-rules-what-the-30-day-limit-means-for-indians-126092100653_1.html' },
    { name: 'Sri Lanka', kind: 'Online approval', t: 'The 30-day ETA is free for Indians, but you must get it online before you fly.', label: 'Zurich Kotak, Sept 2026', url: 'https://www.zurichkotak.com/knowledge-center/travel-insurance/sri-lanka-eta-for-indians' },
    { name: 'Malaysia', kind: 'Visa-free, ending', t: 'Visa-free only until 31 December 2026. You need a visa from 1 January 2027.', label: 'Outlook Traveller', url: 'https://www.outlooktraveller.com/News/malaysia-to-end-visa-free-entry-for-indians-from-january-2027-what-travellers-need-to-know' },
    { name: 'Vietnam', kind: 'E-visa', t: 'Apply online before travel. MEA does not list a visa on arrival.', label: 'MEA list', url: 'https://www.mea.gov.in/vffin' },
    { name: 'Nepal', kind: 'No visa', t: 'Indian citizens can enter with a passport or a voter ID that has a photo.', label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Visa_requirements_for_Indian_citizens' }
  ]
};
