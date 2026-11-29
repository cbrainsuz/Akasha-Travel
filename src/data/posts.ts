// Blog posts. Edit here — blog index, sidebar and article pages update automatically.
export interface PostSection { heading: string; paragraphs: string[]; img: string | null }
export interface Post {
  slug: string; title: string; category: string; date: string; img: string; thumb: string; hero: string;
  excerpt: string; intro: string; sections: PostSection[]; quote: string; outro: string;
}

export const POSTS: Post[] = [
  {
    "slug": "5-essential-tips-for-traveling-uzbekistan",
    "title": "5 Essential Tips for Traveling Uzbekistan Like a Pro",
    "category": "Tips & Trick",
    "date": "April 2, 2026",
    "img": "promo-registan.jpg",
    "thumb": "promo-registan.jpg",
    "hero": "hero-blog-post.jpg",
    "excerpt": "Plan your route, ride the fast trains and pack the right clothes—five tips to travel smarter.",
    "intro": "Traveling to Uzbekistan is an unforgettable experience—rich history, stunning architecture, and warm hospitality. But to truly enjoy your trip and avoid common mistakes, you need a bit of local insight. Here are 5 essential tips to help you travel smarter and get the most out of your journey.",
    "sections": [
      {
        "heading": "1. Plan Your Route Around the Main Cities",
        "paragraphs": [
          "Uzbekistan's highlights are spread across several cities, so your route matters. The classic itinerary includes Tashkent → Samarkand → Bukhara → Khiva. This flow saves time and keeps travel efficient.",
          "If you're short on time, focus on Samarkand and Bukhara—they offer the richest cultural experience."
        ],
        "img": "promo-registan.jpg"
      },
      {
        "heading": "2. Use High-Speed Trains Instead of Flights",
        "paragraphs": [
          "The Afrosiyob high-speed train is one of the best ways to travel between cities. It's comfortable, fast, and reliable.",
          "Flights exist, but trains are usually more convenient and give you a chance to enjoy the scenery."
        ],
        "img": "blog-bukhara-sunset.jpg"
      },
      {
        "heading": "3. Dress Smart and Respect Local Culture",
        "paragraphs": [
          "Uzbekistan is modern but still values tradition. You don't need strict dress codes, but modest clothing is recommended, especially when visiting religious sites.",
          "Light, breathable clothes are ideal due to the warm climate, but carry a layer for evenings."
        ],
        "img": "blog-shahizinda-up.jpg"
      },
      {
        "heading": "4. Carry Some Cash in Uzbek Som",
        "paragraphs": [
          "Cards work in hotels and larger restaurants, but bazaars, taxis and small cafés still prefer cash. ATMs are easy to find in all main cities—just withdraw in som rather than dollars for the best rate."
        ],
        "img": null
      },
      {
        "heading": "5. Get a Local SIM Card on Arrival",
        "paragraphs": [
          "Mobile data is cheap and fast. A local SIM makes Yandex Go taxis, translation apps and maps effortless. Bring your passport—registration takes about ten minutes at any Beeline, Ucell or Mobiuz shop."
        ],
        "img": null
      }
    ],
    "quote": "Uzbekistan is still an underrated destination, which makes it even more special. With the right preparation, you'll enjoy a smooth, authentic, and deeply memorable trip.",
    "outro": "If you want a stress-free experience, consider booking a guided tour that handles everything—from transport to itinerary—so you can focus on enjoying the journey."
  },
  {
    "slug": "10-reasons-uzbekistan-next-destination",
    "title": "10 Reasons Why Uzbekistan Should Be Your Next Travel Destination",
    "category": "Travel",
    "date": "March 28, 2026",
    "img": "blog-kalyan.jpg",
    "thumb": "blog-kalyan.jpg",
    "hero": "hero-home.jpg",
    "excerpt": "From visa-free entry to the friendliest people on the Silk Road—why now is the time to go.",
    "intro": "Uzbekistan has quietly become one of the most rewarding destinations in Asia. Here are ten reasons it deserves the top spot on your list.",
    "sections": [
      {
        "heading": "1–3. Architecture, History and Easy Entry",
        "paragraphs": [
          "Few places pack so much world-class architecture into such compact cities. Samarkand, Bukhara and Khiva are all UNESCO World Heritage sites, and citizens of more than 90 countries can now visit visa-free or with a simple e-visa."
        ],
        "img": "blog-kalyan.jpg"
      },
      {
        "heading": "4–6. Food, Hospitality and Safety",
        "paragraphs": [
          "Plov, samsa and fresh tandoor bread are reason enough to visit. Uzbeks are famously hospitable—expect invitations to tea—and the country is consistently ranked among the safest in the region."
        ],
        "img": "blog-ceramics.jpg"
      },
      {
        "heading": "7–10. Trains, Crafts, Nature and Value",
        "paragraphs": [
          "Modern high-speed trains connect the main cities, master craftsmen still work in silk, ceramics and wood, mountains and deserts are only a short drive away, and your budget goes remarkably far."
        ],
        "img": "tour-nurata.jpg"
      }
    ],
    "quote": "The Silk Road isn't a museum here—it's a living, welcoming country waiting to be explored.",
    "outro": "Ready to see it for yourself? Browse our tour packages or send us a request and we'll tailor a trip around you."
  },
  {
    "slug": "ultimate-uzbekistan-travel-guide-2026",
    "title": "Ultimate Uzbekistan Travel Guide: Cities, Routes & Tips (2026 Edition)",
    "category": "Destination",
    "date": "March 20, 2026",
    "img": "tour-samarkand-bukhara.jpg",
    "thumb": "tour-samarkand-bukhara.jpg",
    "hero": "hero-tours.jpg",
    "excerpt": "Everything you need to plan a first trip—cities, routes, budgets and practical tips.",
    "intro": "Planning your first trip to Uzbekistan? This guide gathers everything you need: where to go, how to move between cities, how long to stay and what it costs.",
    "sections": [
      {
        "heading": "Where to Go",
        "paragraphs": [
          "Tashkent for modern life and the metro; Samarkand for monumental Timurid architecture; Bukhara for a walkable medieval centre; Khiva for a perfectly preserved walled city. Add the Fergana Valley for crafts or the Kyzylkum for desert nights."
        ],
        "img": "tour-samarkand-bukhara.jpg"
      },
      {
        "heading": "Suggested Routes",
        "paragraphs": [
          "7 days: Tashkent – Samarkand – Bukhara. 10 days: add Khiva by train or flight. 14 days: add the Fergana Valley and a yurt night in the Kyzylkum."
        ],
        "img": null
      },
      {
        "heading": "Budget & Practicalities",
        "paragraphs": [
          "Mid-range travellers spend roughly $70–120 per day including boutique hotels, trains, guides and great food. Book Afrosiyob train tickets a few weeks ahead in high season."
        ],
        "img": "blog-woman-madrasa.jpg"
      }
    ],
    "quote": "Take it slow—Uzbekistan rewards travellers who linger over tea and conversation.",
    "outro": "Want us to put the route together for you? Our team plans every detail from arrival to departure."
  },
  {
    "slug": "samarkand-in-one-day-itinerary",
    "title": "Samarkand in One Day: Perfect Itinerary for First-Time Visitors",
    "category": "Inspiration",
    "date": "March 15, 2026",
    "img": "tour-khiva.jpg",
    "thumb": "tour-khiva.jpg",
    "hero": "hero-samarkand.jpg",
    "excerpt": "A step-by-step plan to see Samarkand's greatest monuments in a single day.",
    "intro": "Only have one day in Samarkand? With an early start and a smart route you can see all the essential sights without rushing.",
    "sections": [
      {
        "heading": "Morning: Registan & Gur-e-Amir",
        "paragraphs": [
          "Arrive at Registan before 9 am for soft light and few crowds, then walk ten minutes to the Gur-e-Amir Mausoleum, Amir Timur's resting place."
        ],
        "img": "promo-registan.jpg"
      },
      {
        "heading": "Midday: Bibi-Khanym & Siab Bazaar",
        "paragraphs": [
          "Take the pedestrian street to the colossal Bibi-Khanym Mosque and have lunch among the stalls of Siab Bazaar."
        ],
        "img": "tour-g-birds.jpg"
      },
      {
        "heading": "Afternoon: Shah-i-Zinda",
        "paragraphs": [
          "End at the Shah-i-Zinda necropolis, where late-afternoon sun makes the tilework glow. Return to Registan after dark for the light show."
        ],
        "img": "blog-shahizinda-up.jpg"
      }
    ],
    "quote": "Samarkand at sunset, watching the Registan light up, is a moment you won't forget.",
    "outro": "Prefer a guide? Our Samarkand in One Day tour covers this exact route with hotel pickup."
  },
  {
    "slug": "bukhara-travel-guide",
    "title": "Bukhara Travel Guide: What to See, Eat & Experience",
    "category": "Tips & Trick",
    "date": "March 10, 2026",
    "img": "blog-woman-madrasa.jpg",
    "thumb": "blog-woman-madrasa.jpg",
    "hero": "hero-destinations.jpg",
    "excerpt": "Monuments, hammams, trading domes and the best plov in town.",
    "intro": "Bukhara is the most atmospheric city in Uzbekistan—a place to wander, get lost and slow down.",
    "sections": [
      {
        "heading": "What to See",
        "paragraphs": [
          "The Ark Fortress, Po-i-Kalyan complex, Chor-Minor, Bolo-Hauz Mosque and the Samanid Mausoleum are the essentials. Most are within a 20-minute walk."
        ],
        "img": "blog-poi-kalyan.jpg"
      },
      {
        "heading": "What to Eat",
        "paragraphs": [
          "Try Bukharan plov with chickpeas and raisins, oshi sabzi, and fresh samsa from a clay oven. End the day with green tea at Lyabi-Hauz."
        ],
        "img": "blog-ceramics.jpg"
      },
      {
        "heading": "What to Experience",
        "paragraphs": [
          "Book a traditional hammam, watch a folk show at the Nadir Divan-Begi Madrasah and shop for hand-embroidered suzani in the trading domes."
        ],
        "img": "blog-bukhara-sunset.jpg"
      }
    ],
    "quote": "In Bukhara, the best plan is no plan—just walk and let the city reveal itself.",
    "outro": "Join our Bukhara Heritage Escape for a guided introduction to the city."
  },
  {
    "slug": "khiva-old-town-walking-guide",
    "title": "Khiva Old Town: A Complete Walking Guide Through History",
    "category": "Food",
    "date": "March 5, 2026",
    "img": "blog-khiva-aerial.jpg",
    "thumb": "blog-khiva-aerial.jpg",
    "hero": "hero-blog.jpg",
    "excerpt": "A self-guided route through every lane of Itchan Kala.",
    "intro": "Khiva's Itchan Kala is small enough to walk end to end in fifteen minutes—but rich enough to fill two full days.",
    "sections": [
      {
        "heading": "Start at the West Gate",
        "paragraphs": [
          "Buy your combined ticket at Ata Darvoza, then head straight to the unfinished Kalta Minor minaret and the Kunya Ark fortress."
        ],
        "img": "blog-kalta-minor.jpg"
      },
      {
        "heading": "The Heart of the Old Town",
        "paragraphs": [
          "Continue to the Juma Mosque with its 218 wooden columns, then climb the Islam Khoja Minaret for a view across the rooftops."
        ],
        "img": "tour-khiva.jpg"
      },
      {
        "heading": "Where to Eat",
        "paragraphs": [
          "Try shivit oshi, Khiva's green dill noodles, and tuxum barak egg dumplings at a terrace café overlooking the walls."
        ],
        "img": null
      }
    ],
    "quote": "Stay overnight inside the walls—Khiva after dark is pure magic.",
    "outro": "Our Khiva Ancient City Discovery tour includes a guided evening walk."
  },
  {
    "slug": "top-7-hidden-gems-uzbekistan",
    "title": "Top 7 Hidden Gems in Uzbekistan Most Tourists Miss",
    "category": "Tips & Trick",
    "date": "February 26, 2026",
    "img": "blog-ceramics.jpg",
    "thumb": "blog-ceramics.jpg",
    "hero": "hero-about.jpg",
    "excerpt": "Seven places off the classic route that are worth the detour.",
    "intro": "Beyond the famous Silk Road cities lie places few travellers ever see. Here are seven of our favourites.",
    "sections": [
      {
        "heading": "Mountains and Villages",
        "paragraphs": [
          "1. Sentob village in the Nurata mountains. 2. The petroglyphs of Sarmishsay. 3. Zaamin National Park, the 'Uzbek Switzerland'."
        ],
        "img": "blog-mountains.jpg"
      },
      {
        "heading": "Deserts and Fortresses",
        "paragraphs": [
          "4. The desert fortresses of ancient Khorezm (Ayaz-Kala). 5. The Savitsky Museum in Nukus, home to banned Soviet avant-garde art."
        ],
        "img": "dest-combined.jpg"
      },
      {
        "heading": "Craft Towns",
        "paragraphs": [
          "6. Rishtan's ceramic workshops. 7. Gijduvan, a family pottery dynasty near Bukhara."
        ],
        "img": "blog-ceramics.jpg"
      }
    ],
    "quote": "The real Uzbekistan often begins where the tour buses stop.",
    "outro": "Ask us to add any of these gems to your custom itinerary."
  },
  {
    "slug": "what-to-eat-in-uzbekistan",
    "title": "What to Eat in Uzbekistan: Traditional Dishes You Must Try",
    "category": "Destination",
    "date": "February 18, 2026",
    "img": "blog-kalta-minor.jpg",
    "thumb": "blog-kalta-minor.jpg",
    "hero": "quality-registan.jpg",
    "excerpt": "Plov, samsa, lagman and more—your guide to Uzbek cuisine.",
    "intro": "Uzbek food is hearty, generous and deeply tied to hospitality. Here's what to order.",
    "sections": [
      {
        "heading": "Plov",
        "paragraphs": [
          "The national dish: rice, carrots, lamb and spices slow-cooked in a kazan. Every region has its own style—try Tashkent's wedding plov at lunchtime."
        ],
        "img": null
      },
      {
        "heading": "Samsa, Lagman and Shashlik",
        "paragraphs": [
          "Flaky samsa baked in a tandoor, hand-pulled lagman noodles and smoky shashlik skewers are everyday favourites."
        ],
        "img": "blog-kalta-minor.jpg"
      },
      {
        "heading": "Bread and Tea",
        "paragraphs": [
          "Non bread is sacred—never place it upside down. Green tea is served with every meal and poured three times to 'marry' it."
        ],
        "img": null
      }
    ],
    "quote": "In Uzbekistan, a meal is never just food—it's an invitation.",
    "outro": "Food lovers can add a cooking masterclass to any tour."
  },
  {
    "slug": "best-time-to-visit-uzbekistan",
    "title": "Best Time to Visit Uzbekistan: Weather, Seasons & Travel Tips",
    "category": "Travel",
    "date": "February 10, 2026",
    "img": "blog-mountains.jpg",
    "thumb": "blog-mountains.jpg",
    "hero": "hero-single-tour.jpg",
    "excerpt": "Spring and autumn are ideal—but every season has its charm.",
    "intro": "Uzbekistan has a sharply continental climate, so timing matters.",
    "sections": [
      {
        "heading": "Spring (March–May)",
        "paragraphs": [
          "Mild temperatures, blooming orchards and the Navruz festival in March. Our favourite season."
        ],
        "img": "tour-fergana.jpg"
      },
      {
        "heading": "Summer (June–August)",
        "paragraphs": [
          "Hot in the cities (often 40°C), but perfect for mountains, lakes and early-morning sightseeing."
        ],
        "img": "tour-nurata.jpg"
      },
      {
        "heading": "Autumn and Winter",
        "paragraphs": [
          "September–November brings harvest season and golden light. Winter is quiet, cold and great value."
        ],
        "img": "blog-mountains.jpg"
      }
    ],
    "quote": "Come in spring or autumn and you'll have the best of everything.",
    "outro": "Not sure when to go? Tell us your dates and we'll advise."
  },
  {
    "slug": "travel-uzbekistan-on-a-budget",
    "title": "How to Travel Uzbekistan on a Budget (Without Missing the Best Spots)",
    "category": "Tips & Trick",
    "date": "February 2, 2026",
    "img": "blog-poi-kalyan.jpg",
    "thumb": "blog-poi-kalyan.jpg",
    "hero": "hero-contact.jpg",
    "excerpt": "Smart ways to save on trains, rooms and food.",
    "intro": "Uzbekistan is already good value—here's how to make your money go even further.",
    "sections": [
      {
        "heading": "Transport",
        "paragraphs": [
          "Choose the Sharq or regular trains instead of Afrosiyob, and use Yandex Go rather than street taxis."
        ],
        "img": "blog-bukhara-sunset.jpg"
      },
      {
        "heading": "Accommodation",
        "paragraphs": [
          "Family-run guesthouses offer great breakfasts and local advice at a fraction of hotel prices."
        ],
        "img": "blog-poi-kalyan.jpg"
      },
      {
        "heading": "Sightseeing",
        "paragraphs": [
          "Buy combined tickets in Khiva and Bukhara, and visit monuments early when they're free of crowds."
        ],
        "img": null
      }
    ],
    "quote": "Budget travel here doesn't mean missing out—it means meeting more locals.",
    "outro": "Ask us for a value-focused itinerary."
  },
  {
    "slug": "10-must-see-attractions-uzbekistan",
    "title": "10 Must-See Attractions in Uzbekistan",
    "category": "Culture & History",
    "date": "January 25, 2026",
    "img": "blog-must-see.jpg",
    "thumb": "blog-must-see.jpg",
    "hero": "blog-must-see.jpg",
    "excerpt": "The ten sights every first-time visitor should see.",
    "intro": "If you only see ten places in Uzbekistan, make it these.",
    "sections": [
      {
        "heading": "Samarkand",
        "paragraphs": [
          "1. Registan Square. 2. Shah-i-Zinda. 3. Gur-e-Amir."
        ],
        "img": "promo-registan.jpg"
      },
      {
        "heading": "Bukhara",
        "paragraphs": [
          "4. Po-i-Kalyan. 5. The Ark Fortress. 6. Lyabi-Hauz."
        ],
        "img": "blog-kalyan.jpg"
      },
      {
        "heading": "Khiva and Beyond",
        "paragraphs": [
          "7. Itchan Kala. 8. Juma Mosque. 9. Tashkent Metro. 10. Aydarkul Lake."
        ],
        "img": "tour-khiva.jpg"
      }
    ],
    "quote": "Each of these places tells a chapter of the Silk Road story.",
    "outro": "All ten are covered across our tour packages."
  },
  {
    "slug": "first-time-travelers-guide-silk-road",
    "title": "A First-Time Traveler's Guide to the Silk Road",
    "category": "Culture & History",
    "date": "January 18, 2026",
    "img": "blog-silk-road.jpg",
    "thumb": "blog-silk-road.jpg",
    "hero": "hero-samarkand.jpg",
    "excerpt": "What the Silk Road was, and how to follow it today.",
    "intro": "The Silk Road was never a single road but a web of routes linking China to the Mediterranean.",
    "sections": [
      {
        "heading": "A Crossroads of Cultures",
        "paragraphs": [
          "Merchants carried silk, spices, paper and ideas through Samarkand and Bukhara, which grew rich as caravan hubs."
        ],
        "img": "blog-silk-road.jpg"
      },
      {
        "heading": "Following It Today",
        "paragraphs": [
          "Modern trains now link the same oasis cities. Stay in a restored caravanserai to feel the history."
        ],
        "img": "tour-samarkand-bukhara.jpg"
      }
    ],
    "quote": "Travel the Silk Road and you follow 2,000 years of footsteps.",
    "outro": "Our Samarkand & Bukhara Express is the perfect first Silk Road journey."
  },
  {
    "slug": "samarkand-vs-bukhara",
    "title": "Samarkand vs Bukhara: Which to Choose?",
    "category": "Destination",
    "date": "January 10, 2026",
    "img": "blog-samarkand-vs-bukhara.jpg",
    "thumb": "blog-samarkand-vs-bukhara.jpg",
    "hero": "hero-about.jpg",
    "excerpt": "Grand monuments or medieval atmosphere? Help choosing between two icons.",
    "intro": "Short on time and need to choose? Here's how the two cities compare.",
    "sections": [
      {
        "heading": "Choose Samarkand if…",
        "paragraphs": [
          "You want monumental scale: Registan, Bibi-Khanym and Shah-i-Zinda are breathtaking."
        ],
        "img": "promo-registan.jpg"
      },
      {
        "heading": "Choose Bukhara if…",
        "paragraphs": [
          "You prefer atmosphere: a car-free old town, tea houses and craftsmen at work."
        ],
        "img": "blog-samarkand-vs-bukhara.jpg"
      }
    ],
    "quote": "Honestly? Take the 90-minute train and see both.",
    "outro": "Our Samarkand & Bukhara Express covers both in three days."
  }
];

export const POSTS_BY_SLUG: Record<string, Post> = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

/** Shown in the sidebar "Popular" block */
export const POPULAR = [
  "top-7-hidden-gems-uzbekistan",
  "what-to-eat-in-uzbekistan",
  "best-time-to-visit-uzbekistan",
  "travel-uzbekistan-on-a-budget"
];
/** Order of "Recent Articles" on /blog (first one is the big featured card) */
export const RECENT = [
  "10-reasons-uzbekistan-next-destination",
  "ultimate-uzbekistan-travel-guide-2026",
  "samarkand-in-one-day-itinerary",
  "bukhara-travel-guide",
  "khiva-old-town-walking-guide"
];

export const CATEGORIES = ["Travel", "Adventure", "Food", "Destination", "Tips & Trick", "Culture & History", "Inspiration"];

export const COMMENTS = [
  {
    "text": "Just came back from Uzbekistan and this is spot on. The train between Samarkand and Bukhara was super comfortable, and having a local guide really made a difference—otherwise we would've missed so much history.",
    "name": "Jessica Laurens",
    "date": "March 31, 2026",
    "avatar": "avatar-1.jpg"
  },
  {
    "text": "Great tips! I didn't realize how important route planning is. Wish I saw this before my trip—ended up wasting time going back and forth between cities 😅",
    "name": "Jack Smith",
    "date": "March 24, 2026",
    "avatar": "avatar-2.jpg"
  }
];
