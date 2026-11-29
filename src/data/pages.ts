// Page copy for the home, about, contact and Uzbekistan pages (English).
// Translations: src/data/i18n/<lang>.ts -> `pages`. Strings rendered with set:html may contain <br>.
export const PAGES = {
  home: {
    heroKicker: 'Unforgettable travel awaits',
    heroTitle: 'Discover Central Asia',
    heroText: "Experience the thrill of exploring the world's most fascinating destinations with our expertly curated travel packages.",
    /** labels of the hero search <select>; option values stay in English (they drive the /tours filter) */
    searchDests: ['Samarkand, Uzbekistan', 'Bukhara, Uzbekistan', 'Khiva, Uzbekistan', 'Tashkent, Uzbekistan', 'Fergana, Uzbekistan', 'Kyrgyzstan', 'Tajikistan', 'Kazakhstan'],
    feats: [
      { t: 'Customer Delight', d: 'We deliver the best service<br>and experience for our customer.' },
      { t: 'Authentic Adventure', d: 'We deliver the real adventure<br>experience for our customer.' },
      { t: 'Expert Guides', d: 'We deliver only expert<br>tour guides for our customer.' },
      { t: 'Time Flexibility', d: 'We welcome time flexibility<br>of traveling for our customer.' },
    ],
    introTitle: 'Effortless Travel,<br>Exceptional Service',
    introP1: 'We design journeys that go beyond sightseeing — experiences rooted in culture, authenticity, and seamless comfort. From the ancient cities of the Silk Road to hidden landscapes rarely seen by tourists, every itinerary is thoughtfully crafted to match your interests, pace, and travel style.',
    introP2: "Our local expertise ensures you don't just visit destinations — you truly connect with them.",
    introImgAlt: 'Traveller at a madrasa in Bukhara',
    promo1Title: 'Escape to Paradise',
    promo1Text: 'Book now and save 20% on<br>your tropical getaway!',
    promo2Title: 'Adventure<br>Awaits',
    promo2Text: 'Book a tour today, get FREE<br>hiking excursion!',
    steps: [
      { t: 'Trip Planning', d: 'We plan on what to do<br>during the trip days.' },
      { t: 'Trip Booking', d: 'We book the necessary<br>hotel and travels for your trip.' },
      { t: 'Trip Preparation', d: 'We prepare all accommodation<br>and trip necessities.' },
      { t: 'Trip Experience', d: 'We give you the best travel<br>experience with our tour guide.' },
    ],
    qualityTitle: 'Only the best quality for you',
    qualityText: 'You deserve the ultimate best quality<br>for your memorable experiences.',
    qualityImgAlt: 'Registan Square',
    /** labels under 10+, 100+, 98%, 2000+ */
    stats: ['years of experience', 'destinations covered', 'customer satisfaction', 'clients served'],
    testimonials: [
      { q: 'Everything was perfectly organized — from the guides to the hotels. Samarkand and Bukhara felt like stepping back in time, and our guide made every story come alive. Highly recommended for anyone wanting a deeper cultural experience.', f: 'Client from United Kingdom' },
      { q: 'The entire trip exceeded our expectations. The itinerary was well-paced, the service was excellent, and we discovered places we would never have found on our own. Uzbekistan is stunning, and this team made it effortless.', f: 'Client from New Zealand' },
    ],
    mustSeeTitle: '10 Must-See<br>Attractions<br>in Uzbekistan',
    sideBlogTitles: ["A First-Time<br>Traveler's Guide to<br>the Silk Road", 'Samarkand vs<br>Bukhara: Which to<br>Choose?'],
    newsletterText: "Sign up for our newsletter and receive exclusive travel deals, insider tips, and destination inspiration. Don't miss out on the adventure - join our mailing list today!",
  },
  about: {
    intro: [
      "We are a local travel team passionate about showcasing the true beauty of Uzbekistan. With deep knowledge of our country's history, culture, and hidden gems, we create thoughtfully designed journeys that go beyond standard tourist routes. From the iconic architecture of Samarkand to the quiet charm of ancient cities like Bukhara and Khiva, every experience is carefully curated to give you an authentic and memorable connection with Uzbekistan.",
      "Our goal is simple—to make your travel seamless, personal, and inspiring. We take care of every detail, from planning routes and selecting the best guides to ensuring comfort throughout your trip. Whether you're visiting for the first time or returning to explore deeper, we're here to craft a journey that fits your pace, interests, and expectations.",
    ],
    services: [
      { t: 'Custom Tour Planning', d: 'Handcrafted itineraries matched to your pace, interests, and budget' },
      { t: 'City & Day Tours', d: 'Guided walks and excursions in Samarkand, Bukhara, Khiva, Tashkent' },
      { t: 'Train & Flight Ticketing', d: 'Afrosiyob trains and domestic flights booked and synced with your route' },
      { t: 'Hotel & Yurt Stays', d: 'Central 3-5* hotels, boutique stays, and yurt camps' },
      { t: 'Licensed Local Guides', d: 'Expert storytellers for history, culture and hidden places' },
      { t: '24/7 Trip Assistance', d: 'Help with e-visa/LOI and required WhatsApp/Telegram support' },
    ],
    /** roles of the 4 team members, in order */
    roles: ['CEO', 'Tour Operator', 'Guide', 'Guide'],
    ceoQuote: '"I believe in giving only the best quality travel service for our clients."',
  },
  contact: {
    addressHtml: 'Samarkand,<br>Uzbekistan,<br>140100',
    hoursHtml: 'Mon – Fri 8.00 am to<br>5.00 pm',
  },
  uzbekistan: {
    /** city shown in the hero breadcrumb for each of the 4 slides */
    cities: ['Samarkand', 'Bukhara', 'Khiva', 'Samarkand'],
    paragraphs: [
      "Samarkand is one of the oldest continuously inhabited cities in the world, where history feels alive at every step. Once a key stop on the Silk Road, it blends Persian, Islamic, and Central Asian influences into a unique cultural experience. The iconic Registan Square, with its grand madrasahs covered in intricate blue tilework, creates a sense of scale and beauty that few places can match. Walking through the city, you're surrounded by architectural masterpieces like Shah-i-Zinda and Gur-e-Amir, each telling stories of empires, scholars, and ancient trade routes.",
      "Beyond its monuments, Samarkand offers a warm, authentic atmosphere that makes travel here deeply personal. Local bazaars are filled with spices, fresh bread, and traditional sweets, while the pace of life feels relaxed compared to bigger cities. It's a place where you can explore rich history during the day and enjoy simple, memorable moments in the evening—whether it's sharing plov with locals or watching the sun set over centuries-old domes.",
    ],
  },
};

export type PagesText = typeof PAGES;
