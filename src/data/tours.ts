// Tour packages. Edit here — every tour page, card and menu updates automatically.
export interface ItineraryStop { time: string; title: string; text: string; img: string }
export interface Tour {
  slug: string; title: string; location: string; region: string; category: string; months: string[];
  price: number; duration: string; group: string; img: string; hero: string; teaser: string; overview: string;
  gallery: string[]; itinerary: ItineraryStop[]; included: string[]; not_included: string[];
}

export const ALL_MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec"
];

export const TOURS: Tour[] = [
  {
    "slug": "samarkand-in-one-day",
    "title": "Samarkand in One Day – Timeless Wonders Tour",
    "location": "Samarkand",
    "region": "samarkand",
    "category": "cultural",
    "months": [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec"
    ],
    "price": 350,
    "duration": "1 Day",
    "group": "Up to 12 people",
    "img": "tour-samarkand-day.jpg",
    "hero": "hero-single-tour.jpg",
    "teaser": "See Registan, Gur-e-Amir, Bibi-Khanym and Shah-i-Zinda in a single, perfectly paced day.",
    "overview": "Discover the timeless beauty of Samarkand in one unforgettable day. This carefully designed tour takes you through the city's most iconic landmarks—from the majestic Registan Square to the sacred Shah-i-Zinda necropolis. Walk through centuries of history, admire breathtaking Islamic architecture, and experience local life at the vibrant Siab Bazaar.",
    "gallery": [
      "tour-samarkand-day.jpg",
      "tour-g-birds.jpg",
      "promo-registan.jpg",
      "tour-g-ceiling.jpg",
      "tour-g-dark.jpg"
    ],
    "itinerary": [
      {
        "time": "09:00",
        "title": "Hotel Pickup & Tour Introduction",
        "text": "Meet your guide at the hotel and begin your journey into Samarkand's rich history. On the way, get a short introduction to the city, its role in the Silk Road, and the legacy of Amir Timur.",
        "img": "tour-itin-shahizinda.jpg"
      },
      {
        "time": "10:00",
        "title": "Registan Square",
        "text": "Stand at the heart of Timurid Samarkand, framed by the Ulugbek, Sher-Dor and Tilla-Kari madrasahs. Your guide explains the astronomy, calligraphy and tile-work hidden in every façade, with time to explore the courtyards and artisan workshops.",
        "img": "promo-registan.jpg"
      },
      {
        "time": "11:00",
        "title": "Gur-e-Amir Mausoleum",
        "text": "Visit the ribbed turquoise dome that shelters the tomb of Amir Timur and his descendants. Inside, the gilded papier-mâché ceiling and the dark-green jade tombstone are among the most striking interiors in Central Asia.",
        "img": "tour-samarkand-day.jpg"
      },
      {
        "time": "12:00",
        "title": "Bibi-Khanym Mosque",
        "text": "Once one of the largest mosques in the Islamic world, Bibi-Khanym still overwhelms with its scale. After the visit, cross the street to Siab Bazaar for dried fruit, fresh non bread and a relaxed lunch break.",
        "img": "tour-g-birds.jpg"
      },
      {
        "time": "15:00",
        "title": "Shah-i-Zinda Necropolis",
        "text": "Finish on the 'Avenue of Mausoleums', a narrow street of shrines covered in the finest majolica and carved terracotta in Samarkand. Late-afternoon light makes the blues glow—an unforgettable end to the day before your hotel drop-off.",
        "img": "tour-itin-shahizinda.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "bukhara-heritage-escape",
    "title": "Bukhara Heritage Escape",
    "location": "Bukhara",
    "region": "bukhara",
    "category": "cultural",
    "months": [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec"
    ],
    "price": 350,
    "duration": "1 Day",
    "group": "Up to 12 people",
    "img": "blog-kalyan.jpg",
    "hero": "hero-destinations.jpg",
    "teaser": "Walk through ancient streets, explore iconic landmarks, and experience the timeless spirit of Bukhara in a perfectly curated short escape.",
    "overview": "Bukhara is a living museum of more than 140 protected monuments, and almost all of them sit within walking distance of each other. This one-day escape follows the old caravan routes through trading domes, madrasahs and quiet residential lanes, ending at sunset beside the Lyabi-Hauz pond with a cup of green tea.",
    "gallery": [
      "blog-kalyan.jpg",
      "blog-poi-kalyan.jpg",
      "blog-bukhara-sunset.jpg",
      "blog-ceramics.jpg",
      "blog-samarkand-vs-bukhara.jpg"
    ],
    "itinerary": [
      {
        "time": "09:00",
        "title": "Hotel Pickup & Ark Fortress",
        "text": "Start at the Ark, the royal citadel that housed Bukhara's emirs for over a millennium. Walk its ramparts and throne room while your guide sets the scene for the day.",
        "img": "blog-bukhara-sunset.jpg"
      },
      {
        "time": "10:30",
        "title": "Bolo-Hauz Mosque & Ismail Samani Mausoleum",
        "text": "See the twenty slender wooden columns of Bolo-Hauz reflected in its pool, then the 10th-century Samanid mausoleum—an early masterpiece of decorative brickwork.",
        "img": "blog-samarkand-vs-bukhara.jpg"
      },
      {
        "time": "12:00",
        "title": "Po-i-Kalyan Complex",
        "text": "Stand beneath the 47-metre Kalyan Minaret, which even Genghis Khan chose to spare, flanked by the Kalyan Mosque and the active Mir-i-Arab Madrasah.",
        "img": "blog-kalyan.jpg"
      },
      {
        "time": "14:00",
        "title": "Trading Domes & Craft Workshops",
        "text": "Browse the 16th-century covered bazaars for suzani embroidery, hand-forged scissors and miniature paintings, and meet the craftsmen who still work there.",
        "img": "blog-ceramics.jpg"
      },
      {
        "time": "17:30",
        "title": "Lyabi-Hauz at Sunset",
        "text": "Wind down at Bukhara's favourite gathering place beside the Nadir Divan-Begi Madrasah, then transfer back to your hotel.",
        "img": "blog-poi-kalyan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "khiva-ancient-city-discovery",
    "title": "Khiva Ancient City Discovery",
    "location": "Khiva",
    "region": "khiva",
    "category": "cultural",
    "months": [
      "mar",
      "apr",
      "may",
      "jun",
      "sep",
      "oct",
      "nov"
    ],
    "price": 275,
    "duration": "2 Days",
    "group": "Up to 10 people",
    "img": "tour-khiva.jpg",
    "hero": "hero-contact.jpg",
    "teaser": "Two days inside Itchan Kala, the walled inner city that feels frozen in the 19th century.",
    "overview": "Khiva's Itchan Kala is a complete walled city—minarets, palaces, mosques and caravanserais all enclosed within mud-brick ramparts. Over two unhurried days you will explore it at golden hour and at night, when the crowds leave and the city is lit only by lanterns.",
    "gallery": [
      "tour-khiva.jpg",
      "blog-khiva-aerial.jpg",
      "blog-kalta-minor.jpg",
      "tour-samarkand-bukhara.jpg",
      "dest-combined.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Arrival & West Gate Walk",
        "text": "Arrive from Urgench and enter the old city through Ata Darvoza. Visit the Kalta Minor minaret, Kunya Ark fortress and Mohammed Amin Khan Madrasah, then climb the watchtower for sunset over the walls.",
        "img": "blog-kalta-minor.jpg"
      },
      {
        "time": "Day 1",
        "title": "Evening in Itchan Kala",
        "text": "Dinner in a restored madrasah courtyard followed by a lantern-lit walk through empty lanes.",
        "img": "blog-khiva-aerial.jpg"
      },
      {
        "time": "Day 2",
        "title": "Juma Mosque & Tash-Hauli Palace",
        "text": "Wander through the forest of 218 carved wooden columns in the Juma Mosque, then the tiled harem courtyards of Tash-Hauli.",
        "img": "tour-khiva.jpg"
      },
      {
        "time": "Day 2",
        "title": "Islam Khoja Minaret & Departure",
        "text": "Climb the tallest minaret in Khiva for a 360° panorama, enjoy a farewell lunch, and transfer to Urgench.",
        "img": "tour-samarkand-bukhara.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "tashkent-city-highlights",
    "title": "Tashkent City Highlights",
    "location": "Tashkent",
    "region": "tashkent",
    "category": "city",
    "months": [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec"
    ],
    "price": 290,
    "duration": "2 Days",
    "group": "Up to 12 people",
    "img": "tour-tashkent.jpg",
    "hero": "tour-tashkent.jpg",
    "teaser": "Soviet mosaics, ornate metro stations, Chorsu Bazaar and the new face of a modern capital.",
    "overview": "Tashkent is where Uzbekistan's past and future meet. This two-day tour mixes the old town around Khast Imam—home to one of the world's oldest Qurans—with Soviet modernist architecture, the famously decorated metro, and the modern boulevards of Tashkent City Park.",
    "gallery": [
      "tour-tashkent.jpg",
      "blog-silk-road.jpg",
      "blog-ceramics.jpg",
      "quality-registan.jpg",
      "dest-uzbekistan.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Old Town & Khast Imam",
        "text": "Visit the Khast Imam complex and the Uthman Quran, then dive into the domed Chorsu Bazaar for spices, dried fruit and fresh bread.",
        "img": "blog-silk-road.jpg"
      },
      {
        "time": "Day 1",
        "title": "Metro Art Tour",
        "text": "Ride between the chandeliered Kosmonavtlar, Alisher Navoi and Tashkent stations—each one a different artistic statement.",
        "img": "blog-ceramics.jpg"
      },
      {
        "time": "Day 2",
        "title": "Independence Square & Amir Timur Square",
        "text": "Walk the green heart of the city, from the Senate buildings to the equestrian statue of Amir Timur.",
        "img": "tour-tashkent.jpg"
      },
      {
        "time": "Day 2",
        "title": "Tashkent City & Plov Center",
        "text": "Finish with lunch at the Central Asian Plov Center, where plov is cooked in giant cauldrons, then stroll Tashkent City Park.",
        "img": "dest-uzbekistan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "shahrisabz-mountains-history-tour",
    "title": "Shahrisabz Mountains & History Tour",
    "location": "Shakhrisabz",
    "region": "kashkadarya",
    "category": "adventure",
    "months": [
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "apr",
      "oct"
    ],
    "price": 410,
    "duration": "2 Days",
    "group": "Up to 10 people",
    "img": "tour-shahrisabz.jpg",
    "hero": "tour-shahrisabz.jpg",
    "teaser": "Cross the Takhtakaracha Pass to Amir Timur's birthplace and its colossal Ak-Saray Palace.",
    "overview": "Leave Samarkand over the dramatic Takhtakaracha Pass to reach Shakhrisabz, the 'Green City' where Amir Timur was born. Combine the ruins of his White Palace with a night in a mountain guesthouse and an easy hike in the Hissar foothills.",
    "gallery": [
      "tour-shahrisabz.jpg",
      "blog-mountains.jpg",
      "dest-kyrgyzstan.jpg",
      "about-woman-madrasa.jpg",
      "dest-tajikistan.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Takhtakaracha Pass",
        "text": "Drive south from Samarkand with photo stops at 1,700 m and fresh fruit from roadside stalls.",
        "img": "blog-mountains.jpg"
      },
      {
        "time": "Day 1",
        "title": "Ak-Saray & Dorut Tilavat",
        "text": "Explore the 65-metre portal of the White Palace and the Kok Gumbaz Mosque, then check in to a family guesthouse.",
        "img": "tour-shahrisabz.jpg"
      },
      {
        "time": "Day 2",
        "title": "Foothill Hike",
        "text": "A 3–4 hour guided walk through walnut groves and shepherd trails, with a picnic lunch by a mountain stream.",
        "img": "dest-kyrgyzstan.jpg"
      },
      {
        "time": "Day 2",
        "title": "Return to Samarkand",
        "text": "Drive back over the pass in the late afternoon light and arrive in Samarkand for dinner.",
        "img": "dest-tajikistan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "desert-yurt-experience-kyzylkum",
    "title": "Desert & Yurt Experience – Kyzylkum Adventure",
    "location": "Navoi",
    "region": "navoi",
    "category": "adventure",
    "months": [
      "mar",
      "apr",
      "may",
      "jun",
      "sep",
      "oct",
      "nov"
    ],
    "price": 590,
    "duration": "3 Days",
    "group": "Up to 14 people",
    "img": "tour-kyzylkum.jpg",
    "hero": "tour-kyzylkum.jpg",
    "teaser": "Camel rides, a night under the stars in a felt yurt, and a swim in Aydarkul Lake.",
    "overview": "Trade cities for silence in the Kyzylkum, the 'Red Sands' desert. You will sleep in a traditional felt yurt camp, ride camels across the dunes, share stories around a campfire with a Kazakh akyn singer, and cool off in the vast Aydarkul Lake.",
    "gallery": [
      "tour-kyzylkum.jpg",
      "tour-nurata.jpg",
      "dest-combined.jpg",
      "dest-kazakhstan.jpg",
      "tour-samarkand-bukhara.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Drive to Nurata",
        "text": "Visit the fortress of Alexander the Great and the sacred Chashma spring before continuing into the desert.",
        "img": "tour-nurata.jpg"
      },
      {
        "time": "Day 1",
        "title": "Yurt Camp & Campfire",
        "text": "Check in to the yurt camp, enjoy dinner and folk songs by the fire, and stargaze far from any city lights.",
        "img": "tour-kyzylkum.jpg"
      },
      {
        "time": "Day 2",
        "title": "Camel Ride & Aydarkul Lake",
        "text": "A sunrise camel ride across the dunes, then a drive to Aydarkul Lake for swimming and a fish-barbecue lunch.",
        "img": "dest-kazakhstan.jpg"
      },
      {
        "time": "Day 3",
        "title": "Sentob Village & Return",
        "text": "Hike through the mountain village of Sentob and transfer to Samarkand or Bukhara.",
        "img": "tour-samarkand-bukhara.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "samarkand-bukhara-express-journey",
    "title": "Samarkand & Bukhara Express Journey",
    "location": "Samarkand",
    "region": "samarkand",
    "category": "cultural",
    "months": [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec"
    ],
    "price": 670,
    "duration": "3 Days",
    "group": "Up to 12 people",
    "img": "tour-samarkand-bukhara.jpg",
    "hero": "hero-tours.jpg",
    "teaser": "Two legendary Silk Road cities linked by the high-speed Afrosiyob train.",
    "overview": "The essential Uzbekistan pairing in just three days. Explore Samarkand's monumental Timurid architecture, ride the Afrosiyob high-speed train, and spend a full day in Bukhara's car-free historic centre. Hotels, train tickets and guides are all arranged for you.",
    "gallery": [
      "tour-samarkand-bukhara.jpg",
      "promo-registan.jpg",
      "blog-kalyan.jpg",
      "blog-shahizinda-up.jpg",
      "blog-bukhara-sunset.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Samarkand Highlights",
        "text": "Registan Square, Gur-e-Amir and Bibi-Khanym with a local guide, then dinner with a view of the illuminated Registan.",
        "img": "promo-registan.jpg"
      },
      {
        "time": "Day 2",
        "title": "Shah-i-Zinda & Afrosiyob Train",
        "text": "Morning at Shah-i-Zinda and the Ulugbek Observatory, then the 90-minute high-speed train to Bukhara.",
        "img": "blog-shahizinda-up.jpg"
      },
      {
        "time": "Day 3",
        "title": "Bukhara Full Day",
        "text": "The Ark, Po-i-Kalyan, trading domes and Lyabi-Hauz, finishing with a farewell dinner.",
        "img": "blog-kalyan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "fergana-valley-cultural-discovery",
    "title": "Fergana Valley Cultural Discovery",
    "location": "Fergana",
    "region": "fergana",
    "category": "nature",
    "months": [
      "mar",
      "apr",
      "may",
      "jun",
      "sep",
      "oct",
      "nov"
    ],
    "price": 375,
    "duration": "2 Days",
    "group": "Up to 10 people",
    "img": "tour-fergana.jpg",
    "hero": "tour-fergana.jpg",
    "teaser": "Silk weaving in Margilan, ceramics in Rishtan and the green heart of Uzbekistan.",
    "overview": "The Fergana Valley is Uzbekistan's craft capital. Meet the families who have woven ikat silk in Margilan for generations, try your hand at the potter's wheel in Rishtan, and taste the valley's legendary fruit and bread.",
    "gallery": [
      "tour-fergana.jpg",
      "blog-ceramics.jpg",
      "dest-kyrgyzstan.jpg",
      "blog-woman-madrasa.jpg",
      "blog-silk-road.jpg"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "title": "Kamchik Pass to Kokand",
        "text": "Scenic drive from Tashkent over the Kamchik Pass, then the Khudayar Khan Palace in Kokand.",
        "img": "tour-fergana.jpg"
      },
      {
        "time": "Day 1",
        "title": "Yodgorlik Silk Factory",
        "text": "See every step of ikat production in Margilan, from silkworm cocoon to hand-dyed fabric.",
        "img": "blog-silk-road.jpg"
      },
      {
        "time": "Day 2",
        "title": "Rishtan Ceramics",
        "text": "Visit a master potter's workshop famed for its turquoise 'ishkor' glaze and paint your own plate.",
        "img": "blog-ceramics.jpg"
      },
      {
        "time": "Day 2",
        "title": "Kumtepa Bazaar & Return",
        "text": "A morning at the traditional Thursday-Sunday bazaar before returning to Tashkent.",
        "img": "dest-kyrgyzstan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  },
  {
    "slug": "nurata-mountains-aydarkul-lake",
    "title": "Nurata Mountains & Aydarkul Lake Retreat",
    "location": "Jizzakh",
    "region": "jizzakh",
    "category": "nature",
    "months": [
      "may",
      "jun",
      "jul",
      "aug",
      "sep"
    ],
    "price": 290,
    "duration": "1 Day",
    "group": "Up to 12 people",
    "img": "tour-nurata.jpg",
    "hero": "tour-nurata.jpg",
    "teaser": "A day of mountain villages, petroglyphs and a swim in a desert lake.",
    "overview": "A refreshing day trip from Samarkand to the Nurata range and Aydarkul Lake. See ancient petroglyphs, lunch with a village family, and swim in a turquoise lake surrounded by desert.",
    "gallery": [
      "tour-nurata.jpg",
      "tour-kyzylkum.jpg",
      "dest-kazakhstan.jpg",
      "blog-mountains.jpg",
      "dest-tajikistan.jpg"
    ],
    "itinerary": [
      {
        "time": "08:00",
        "title": "Departure from Samarkand",
        "text": "Drive north through cotton fields and the Jizzakh steppe.",
        "img": "blog-mountains.jpg"
      },
      {
        "time": "10:30",
        "title": "Sarmishsay Petroglyphs",
        "text": "Walk a gorge holding more than 4,000 rock carvings dating back up to 5,000 years.",
        "img": "dest-tajikistan.jpg"
      },
      {
        "time": "13:00",
        "title": "Village Lunch",
        "text": "Home-cooked lunch with a local family in the Nurata foothills.",
        "img": "tour-nurata.jpg"
      },
      {
        "time": "15:00",
        "title": "Aydarkul Lake",
        "text": "Free time to swim and relax on the shore before returning to Samarkand by evening.",
        "img": "dest-kazakhstan.jpg"
      }
    ],
    "included": [
      "Professional guide",
      "Private transportation",
      "Hotel pickup & drop-off",
      "Entrance tickets to all monuments",
      "Bottled water"
    ],
    "not_included": [
      "International flights airfare",
      "Visa fees from home country",
      "International travel insurance",
      "Tips for tour guide & driver",
      "Personal meal & expenses"
    ]
  }
];
