// Destinations, FAQ and other shared site content.
export interface Destination { key: string; name: string; tours: number; img: string; sm: string; href: string }

export const DESTINATIONS: Destination[] = [
  {
    "key": "uzbekistan",
    "name": "Uzbekistan",
    "tours": 20,
    "img": "dest-uzbekistan.jpg",
    "sm": "dest-uzbekistan-sm.jpg",
    "href": "/destinations/uzbekistan"
  },
  {
    "key": "tajikistan",
    "name": "Tajikistan",
    "tours": 15,
    "img": "dest-tajikistan.jpg",
    "sm": "dest-tajikistan-sm.jpg",
    "href": "/contact?destination=Tajikistan"
  },
  {
    "key": "kyrgyzstan",
    "name": "Kyrgyzstan",
    "tours": 17,
    "img": "dest-kyrgyzstan.jpg",
    "sm": "dest-kyrgyzstan-sm.jpg",
    "href": "/contact?destination=Kyrgyzstan"
  },
  {
    "key": "kazakhstan",
    "name": "Kazakhstan",
    "tours": 16,
    "img": "dest-kazakhstan.jpg",
    "sm": "dest-kazakhstan-sm.jpg",
    "href": "/contact?destination=Kazakhstan"
  },
  {
    "key": "turkmenistan",
    "name": "Turkmenistan",
    "tours": 8,
    "img": "dest-turkmenistan.jpg",
    "sm": "dest-turkmenistan.jpg",
    "href": "/contact?destination=Turkmenistan"
  },
  {
    "key": "combined",
    "name": "Combined Tours",
    "tours": 12,
    "img": "dest-combined.jpg",
    "sm": "dest-combined.jpg",
    "href": "/tours"
  }
];

export const FAQ = [
  {
    "q": "Do I need a visa to visit Uzbekistan?",
    "a": "Many nationalities can enter visa-free or get an e-visa. We'll guide you based on your passport before booking."
  },
  {
    "q": "What is the best time to travel to Uzbekistan?",
    "a": "Spring (April–May) and autumn (September–October) offer warm days and cool evenings—ideal for sightseeing. Summer is great for mountains and lakes."
  },
  {
    "q": "Are your tours private or group-based?",
    "a": "Both. Every tour can be booked privately, and we also run small-group departures of up to 12 people on fixed dates."
  },
  {
    "q": "Can I customize my itinerary?",
    "a": "Absolutely. Tell us your dates, interests and budget, and we'll tailor routes, hotels and guides to suit you."
  }
];
