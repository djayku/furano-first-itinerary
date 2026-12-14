// Trip data for Furano-First Plan (March 27 – April 4, 2027)
// Travelers: 2 Adults + 3 Kids (Ages 11, 8, and 6)

const ITINERARY_DAYS = [
  {
    id: "day-1",
    dayNumber: 1,
    date: "Sat, Mar 27, 2027",
    title: "Taipei Layover — Dihua Street & Ningxia Night Market",
    region: "Taipei (Night 1 of 1)",
    categories: ["taipei", "parking"],
    wikiQuery: "Dihua Street",
    fallbackTheme: "taipei",
    fallbackLabel: "Dihua Street · Taipei",
    hoursSummary: "BR892 10:10–12:00 · Ningxia opens 17:00",
    stay: "Cosmos Hotel Taipei (Exit M3) or Caesar Park Taipei (Exit M6)",
    stops: [
      {
        time: "10:10–12:00",
        name: "EVA Air BR892 (HKG → TPE T2) & Airport MRT Express",
        hours: "Express ~35 mins · Zero transfers",
        detail: "Collect bags at TPE Terminal 2 and board the purple Taoyuan Airport MRT Express straight to A1 Taipei Main Station (~35 mins; Commuter ~50 mins). Check into hotel right outside Exit M3 or M6.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taipei+Main+Station+Airport+MRT"
      },
      {
        time: "16:30",
        name: "Walk Historic Dihua Street",
        hours: "Shops mostly 10:00–19:00",
        detail: "Stroll baroque shophouses, dried mango & tea shops, and traditional snack stalls in Dadaocheng.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dihua+Street+Taipei"
      },
      {
        time: "17:30",
        name: "Dinner at Taipei Ningxia Night Market",
        hours: "17:00–00:00 daily",
        detail: "Arrive early at 17:30 before peak crowds for oyster omelette, crispy taro balls, and braised pork rice.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ningxia+Night+Market+Taipei"
      }
    ],
    kidNotes: "Zero-transfer Airport MRT keeps the 6yo fresh after the morning flight. If it rains, Taipei City Mall (Y-Zone) underground is right below your hotel with toy & gachapon shops. Early 17:30 night market means easy walking for all 3 kids.",
    wifeNotes: "Browse Dihua Street craft boutiques, dried fruit/tea purveyors, and retro cafes at an easy pace before night market grazing.",
    transitNote: "Direct Taoyuan Airport MRT Express (~35m) to Taipei Main Station; short 10-min taxi or walk to Dihua Street & Ningxia."
  },
  {
    id: "day-2",
    dayNumber: 2,
    date: "Sun, Mar 28, 2027",
    title: "Fly to Hokkaido & Drive to Furano",
    region: "Furano (Night 1 of 5)",
    categories: ["furano", "taipei", "parking"],
    wikiQuery: "Furano, Hokkaido",
    fallbackTheme: "furano",
    fallbackLabel: "Doto Expressway · Furano",
    hoursSummary: "BR116 10:10–15:00 · Kumagera until 22:00",
    stay: "Furano 2BR Condo (Fresh Powder Apartments or Chalet Fuyuri)",
    stops: [
      {
        time: "10:10–15:00",
        name: "EVA Air BR116 (TPE T2 → CTS New Chitose Airport)",
        hours: "Express MRT from A1 by ~07:15",
        detail: "Morning Express MRT back to TPE T2 with generous family check-in buffer. Land at New Chitose Airport at 15:00.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+Hokkaido"
      },
      {
        time: "15:00–16:30",
        name: "7-Seater Minivan Pickup (CTS Off-Site Depot)",
        hours: "1h 30m arrival & fitting buffer",
        detail: "Shuttle to off-site CTS rental depot. Confirm studless winter tires, ETC card, and booster/child seat for the 6yo.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+Car+Rental"
      },
      {
        time: "16:30–19:00",
        name: "Drive via Doto Expressway to Furano",
        hours: "~2h 15m drive (approx. 125 km)",
        detail: "Scenic expressway drive to your 2BR condo (Fresh Powder Apartments or Chalet Fuyuri) with free on-site parking.",
        mapsUrl: "https://www.google.com/maps/dir/New+Chitose+Airport/Furano,+Hokkaido"
      },
      {
        time: "19:30",
        name: "Dinner: Kumagera or Supermarket Pickup",
        hours: "Kumagera open Sun until 22:00 (closed Wed)",
        detail: "Tabelog ~3.54 local icon for wagyu roast beef bowl & omu-curry, or grab easy Furano supermarket bento if kids are tired.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kumagera+Furano"
      }
    ],
    kidNotes: "Built-in 1h 30m buffer at CTS so nobody rushes immigration, luggage, or child-seat setup. Pack snacks for the 2h 15m drive; condo gives kids room to unpack and unwind.",
    wifeNotes: "Settle into the 2BR condo (kitchen + washer/dryer convenience for a family of 5). Warm omu-curry at Kumagera or cozy night-in.",
    transitNote: "Confirm studless winter tires + ETC card at CTS depot. Free flat driveway parking at Furano condo."
  },
  {
    id: "day-3",
    dayNumber: 3,
    date: "Mon, Mar 29, 2027",
    title: "Furano Settle-In, Cheese Workshop & Ningle Terrace",
    region: "Furano (Night 2 of 5)",
    categories: ["furano"],
    wikiQuery: "Ningle Terrace",
    fallbackTheme: "furano",
    fallbackLabel: "Ningle Terrace · Furano",
    hoursSummary: "Cheese Factory 09:00–16:00 · Ningle 12:00–20:45",
    stay: "Furano 2BR Condo",
    stops: [
      {
        time: "09:30–12:00",
        name: "Ski Rental Fitting & Furano Marché 1 & 2",
        hours: "Furano Marché 10:00–18:00",
        detail: "Sleep in, then fit boots & skis at Rhythm Japan or Atomic Salomon Station. Pick up groceries, milk, and pastries at Furano Marché.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Marche+Hokkaido"
      },
      {
        time: "13:00–15:30",
        name: "Furano Cheese Factory & Pizza Kobo",
        hours: "09:00–16:00",
        detail: "Hands-on butter or ice-cream making workshop, free cheese tastings, and wood-fired Neapolitan pizza at Pizza Kobo.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Cheese+Factory"
      },
      {
        time: "16:30–18:00",
        name: "Ningle Terrace Forest Boardwalk",
        hours: "12:00–20:45",
        detail: "Lantern-lit timber craft cottages tucked in snow-dusted pines—magical at twilight.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ningle+Terrace+Furano"
      },
      {
        time: "18:30",
        name: "Dinner: Furano Yuiga Doxon",
        hours: "11:00–20:30 (check last order)",
        detail: "Tabelog ~3.54 log-cabin favorite serving rich black roux curry and house-smoked sausages.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Yuiga+Doxon+Furano"
      }
    ],
    kidNotes: "Fitting ski gear the day before avoids chaotic 08:30 rental lines with 3 kids. Butter/ice-cream workshop + Pizza Kobo is a guaranteed hit for ages 11, 8, and 6.",
    wifeNotes: "Great pastry & local dairy browsing at Furano Marché, plus a first scenic dusk stroll through Ningle Terrace's artisan cottages.",
    transitNote: "Free open-air parking at Furano Marché, Furano Cheese Factory, and Shin Furano Prince / Ningle Terrace."
  },
  {
    id: "day-4",
    dayNumber: 4,
    date: "Tue, Mar 30, 2027",
    title: "Ski Day 1 + Wife Craft Day & Onsen #1",
    region: "Furano (Night 3 of 5)",
    categories: ["furano"],
    wikiQuery: "Furano Ski Resort",
    fallbackTheme: "ski",
    fallbackLabel: "Furano Zone · Spring Ski",
    hoursSummary: "Furano Zone 09:00–16:00 · Shisai-no-Yu 13:00–23:30",
    stay: "Furano 2BR Condo",
    stops: [
      {
        time: "09:00–15:00",
        name: "Ski Furano Zone + Pandaruman Kids School (Day 1)",
        hours: "Spring season 09:00–16:00 (open thru May 5)",
        detail: "Kitanomine Zone closes ~Mar 22, so ski Furano Zone. Kids 12 & under ski free! Adult Seibu Prince Global Rewards pass ¥6,000. 6yo joins Pandaruman Day 1.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Ski+Resort+Furano+Zone"
      },
      {
        time: "10:00–14:30",
        name: "Wife's Plan: Mori no Tokei & Ningle Terrace Crafts",
        hours: "Mori no Tokei 12:00–20:45 · Ningle 12:00–20:45",
        detail: "Relaxed zero-ski day: hand-grind your own coffee beans at the counter at Mori no Tokei and browse handmade wood/silver crafts at Ningle Terrace.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mori+no+Tokei+Furano"
      },
      {
        time: "15:30",
        name: "Onsen #1: Shisai-no-Yu (Shin Furano Prince)",
        hours: "13:00–23:30",
        detail: "Reunite right at the base hotel for indoor & outdoor rotenburo hot spring soak after skiing.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shisai+no+Yu+Shin+Furano+Prince+Hotel"
      },
      {
        time: "18:30",
        name: "Dinner: Casual Furano Town Ramen or Izakaya",
        hours: "17:30–21:30 typical",
        detail: "Keep dinner low-key and close to the condo so tired ski legs can rest early.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Station+Ramen"
      }
    ],
    kidNotes: "All 3 kids (11, 8, 6) qualify for Furano's Kids 12 & Under Ski Free program (just bring passports/ID for ticket office). Pandaruman magic carpet + playful lessons keep the 6yo confident.",
    wifeNotes: "0 Ski Days: Sleep in, enjoy unhurried hand-ground coffee at iconic forest cafe Mori no Tokei, shop Ningle Terrace without rushing, and meet the family at Shisai-no-Yu.",
    transitNote: "Free day parking at Furano Zone / Shin Furano Prince Hotel lot."
  },
  {
    id: "day-5",
    dayNumber: 5,
    date: "Wed, Mar 31, 2027",
    title: "Ski Day 2 + Biei Excursion, Blue Pond & Onsen #2",
    region: "Furano & Biei (Night 4 of 5)",
    categories: ["furano"],
    wikiQuery: "Blue Pond (Hokkaido)",
    fallbackTheme: "biei",
    fallbackLabel: "Shirogane Blue Pond · Biei",
    hoursSummary: "Pandaruman Final Day · Park Hills 11:00–21:00",
    stay: "Furano 2BR Condo",
    stops: [
      {
        time: "09:00–14:30",
        name: "Ski Furano Zone + Pandaruman Day 2 (Final Day)",
        hours: "09:00–16:00 (Pandaruman closes after Mar 31)",
        detail: "6yo completes Day 2 at Pandaruman before its Mar 31 seasonal close; older kids (11 & 8) enjoy spring groomers.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Ski+Resort+Furano+Zone"
      },
      {
        time: "10:30–14:00",
        name: "Wife's Plan: Campana Rokkatei & Biei Cafes",
        hours: "Campana Rokkatei 09:00–17:00 (verify spring hours)",
        detail: "Scenic ~30-min drive north to hilltop patisserie Campana Rokkatei (panoramic Tokachi views) and Biei's stone-front cafes.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Campana+Rokkatei+Furano"
      },
      {
        time: "15:30–18:00",
        name: "Onsen #2: Shirogane Hotel Park Hills + Blue Pond",
        hours: "Onsen 11:00–21:00 · Blue Pond dusk illumination",
        detail: "Soak in mineral-rich Shirogane Onsen, then visit the illuminated Shirogane Blue Pond at dusk.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shirogane+Blue+Pond+Biei"
      },
      {
        time: "19:00",
        name: "Dinner: Sennari Shabu-Shabu",
        hours: "17:00–21:30 (Note: Kumagera closed Wed)",
        detail: "Warm tabletop shabu-shabu in Furano town—perfect after snowy dusk sightseeing at Blue Pond.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sennari+Furano"
      }
    ],
    kidNotes: "Important timing: Mar 31 is Pandaruman's final day of the season! Bring warm mittens and boots for the short dusk walk to the illuminated Blue Pond.",
    wifeNotes: "Highlight non-skier excursion: Campana Rokkatei's glass-walled hilltop pastry gallery & Biei's quiet stone-front cafes, followed by Shirogane Onsen and Blue Pond lights.",
    transitNote: "Easy ~30–40 min winter-tire drive north on Route 237 to Biei & Shirogane; flat parking at Blue Pond (¥500/car) and Hotel Park Hills."
  },
  {
    id: "day-6",
    dayNumber: 6,
    date: "Thu, Apr 1, 2027",
    title: "Ski Day 3 Family Run + Spa & Onsen #3",
    region: "Furano (Night 5 of 5)",
    categories: ["furano"],
    wikiQuery: "Tokachi Mountains",
    fallbackTheme: "ski",
    fallbackLabel: "Tokachi Range · Furano La Terre",
    hoursSummary: "Ski 09:00–14:30 · La Terre Onsen 10:00–22:00",
    stay: "Furano 2BR Condo",
    stops: [
      {
        time: "09:00–14:30",
        name: "Family Ski Session & Rental Return (15:00)",
        hours: "09:00–16:00 · Return gear by 15:00",
        detail: "Put the 6yo's two days of Pandaruman lessons to use on wide Furano Zone family groomers. Return all rentals cleanly at 15:00.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Furano+Ski+Resort"
      },
      {
        time: "10:30–14:30",
        name: "Wife's Plan: Spa Treatment or Furano Boutiques",
        hours: "Book spa ahead at Shin Furano Prince",
        detail: "Unwind with a spa treatment at Shin Furano Prince or leisurely pottery and local boutique browsing in Furano town.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shin+Furano+Prince+Hotel"
      },
      {
        time: "15:30",
        name: "Onsen #3: Furano La Terre Onsen",
        hours: "10:00–22:00",
        detail: "Celebratory final Furano soak in Nakafurano with sweeping views of the snow-capped Tokachi mountain range.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Spa+%26+Hotel+Resort+Furano+La+Terre"
      },
      {
        time: "18:30",
        name: "Dinner: Ramen Shina Torasoba or Genghis Khan Hitsujigaoka",
        hours: "Check evening hours (~17:30–20:30)",
        detail: "Choose between refined shoyu ramen at Shina Torasoba (Tabelog ~3.50) or sizzling Hokkaido lamb BBQ.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shina+Torasoba+Furano"
      }
    ],
    kidNotes: "Celebrate all 3 kids skiing together on Day 3! Returning rentals at 15:00 leaves zero gear stress for Friday morning checkout.",
    wifeNotes: "Spa morning or Furano pottery browsing, then panoramic Tokachi mountain views at Furano La Terre Onsen.",
    transitNote: "Free surface parking at Furano La Terre (approx. 15 mins from Furano town)."
  },
  {
    id: "day-7",
    dayNumber: 7,
    date: "Fri, Apr 2, 2027",
    title: "Mitsui Outlet Park Kitahiroshima → Sapporo",
    region: "Sapporo (Night 1 of 2)",
    categories: ["sapporo", "parking"],
    wikiQuery: "Sapporo",
    fallbackTheme: "sapporo",
    fallbackLabel: "Kitahiroshima Outlet · Sapporo",
    hoursSummary: "Outlet Shops 10:00–20:00 · GARAKU opens 17:00",
    stay: "UCHI Living Stay Nakajima Park or Sapporo Park Hotel (connecting rooms)",
    stops: [
      {
        time: "09:15–11:30",
        name: "Check Out & Drive Furano → Kitahiroshima IC",
        hours: "~2h 15m drive via Doto Expressway",
        detail: "Smooth morning departure from Furano straight to Kitahiroshima IC before entering Sapporo city traffic.",
        mapsUrl: "https://www.google.com/maps/dir/Furano,+Hokkaido/Mitsui+Outlet+Park+Sapporo+Kitahiroshima"
      },
      {
        time: "11:30–15:30",
        name: "Mitsui Outlet Park Sapporo-Kitahiroshima",
        hours: "Shops 10:00–20:00 · Food Court 10:30–21:00 (LO 20:30)",
        detail: "Huge indoor climate-controlled outlet mall with Hokkaido specialty food hall, sportswear, kids' brands, and massive free flat parking.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mitsui+Outlet+Park+Sapporo+Kitahiroshima"
      },
      {
        time: "16:00",
        name: "Check In: Central Sapporo Stay",
        hours: "Check-in from 15:00",
        detail: "Check into UCHI Living Stay Nakajima Park (flat nearby coin lots) or Sapporo Park Hotel (flat hotel lot). Avoid 1.55m mechanical towers!",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nakajima+Park+Sapporo"
      },
      {
        time: "17:30",
        name: "Dinner: Soup Curry GARAKU",
        hours: "Opens 17:00 (Tabelog ~3.68)",
        detail: "Arrive right after 17:00 opening to beat the queue. Signature Hokkaido soup curry with mild broth options for kids.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Soup+Curry+GARAKU+Sapporo"
      }
    ],
    kidNotes: "Fully indoor outlet mall means zero cold wind; Food Court has ramen, udon, and soft-serve for picky eaters. GARAKU offers spice level 1 (mild) for the 6yo and 8yo.",
    wifeNotes: "4 dedicated indoor hours at Mitsui Outlet Park (Japanese fashion, homeware, tax-free counters) plus iconic Hokkaido soup curry.",
    transitNote: "Mitsui Outlet has ~2,800+ free flat spaces (no height limit). In Sapporo, park minivan in a flat coin lot or ≥2.1m ramp lot—skip 1.55m towers."
  },
  {
    id: "day-8",
    dayNumber: 8,
    date: "Sat, Apr 3, 2027",
    title: "Shiroi Koibito Park, Nijo Market & JR Tower T38",
    region: "Sapporo (Night 2 of 2)",
    categories: ["sapporo", "parking"],
    wikiQuery: "Shiroi Koibito Park",
    fallbackTheme: "sapporo",
    fallbackLabel: "Shiroi Koibito · JR Tower T38",
    hoursSummary: "Shiroi Koibito 10:00–19:00 · Nijo 07:00–17:00",
    stay: "Sapporo Stay (Night 2 of 2)",
    stops: [
      {
        time: "10:00–12:30",
        name: "Shiroi Koibito Park",
        hours: "10:00–19:00",
        detail: "Whimsical chocolate factory tour, cookie production line, sweet workshops, and retro toy museum.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shiroi+Koibito+Park+Sapporo"
      },
      {
        time: "13:15",
        name: "Lunch: Nijo Market (Ohiso / Donburi Chaya)",
        hours: "07:00–17:00",
        detail: "Fresh Hokkaido king crab, uni, ikura, and salmon kaisendon bowls—plus grilled fish options for kids.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nijo+Market+Sapporo"
      },
      {
        time: "14:30–18:30",
        name: "Tanukikoji Shopping Street & JR Tower Observatory T38",
        hours: "T38 10:00–22:00 (Mt. Moiwa closed Mar 29–Apr 28)",
        detail: "Covered 7-block shopping arcade for souvenirs & drugstores, followed by 360° city night views from JR Tower T38 (since Mt. Moiwa ropeway is closed for maintenance).",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=JR+Tower+Observatory+T38+Sapporo"
      },
      {
        time: "19:00",
        name: "Farewell Dinner: Yakiniku Tokuju or Sapporo Beer Garden",
        hours: "Reserve private booth ahead (Tabelog ~3.52)",
        detail: "Celebrate the final Hokkaido night with Wagyu yakiniku in a private family booth at Tokuju or Genghis Khan Hall.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Yakiniku+Tokuju+Sapporo"
      }
    ],
    kidNotes: "Shiroi Koibito Park's chocolate factory & antique toy museum is peak kid magic. Covered Tanukikoji arcade is easy to walk regardless of April weather.",
    wifeNotes: "Souvenir shopping along Tanukikoji (skincare, snacks, Hokkaido sweets), panoramic twilight views at JR Tower T38, and a private-booth farewell dinner.",
    transitNote: "Drive to Shiroi Koibito Park (flat visitor lot), then park near hotel/Nijo flat coin lot or use Sapporo Subway for afternoon hops between Nijo, Tanukikoji & JR Tower T38."
  },
  {
    id: "day-9",
    dayNumber: 9,
    date: "Sun, Apr 4, 2027",
    title: "Refuel, Return Minivan & Fly Home to Hong Kong",
    region: "Sapporo → CTS → HKG",
    categories: ["sapporo", "parking"],
    wikiQuery: "New Chitose Airport",
    fallbackTheme: "transit",
    fallbackLabel: "New Chitose Airport · BR115",
    hoursSummary: "Leave 12:00 · Return 13:00 · BR115 16:15",
    stay: "Home in Hong Kong (Evening arrival)",
    stops: [
      {
        time: "12:00",
        name: "Depart Sapporo → Refuel Near CTS",
        hours: "~50 min drive + 10 min refuel",
        detail: "Pack luggage calmly after breakfast. Leave Sapporo by 12:00 and top off gasoline at a full-service station near the CTS rental depot (keep the receipt).",
        mapsUrl: "https://www.google.com/maps/dir/Sapporo/New+Chitose+Airport"
      },
      {
        time: "13:00–13:30",
        name: "Return 7-Seater at Off-Site CTS Depot & Shuttle",
        hours: "Depot inspection + 15-min airport shuttle",
        detail: "Return minivan by 13:00, settle ETC toll charges, and take the depot shuttle to New Chitose International Terminal by 13:30.",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport+International+Terminal"
      },
      {
        time: "13:30–16:15",
        name: "CTS Check-In, Souvenirs & EVA Air BR115 to HKG",
        hours: "2h 45m buffer · Departs 16:15",
        detail: "Stress-free check-in with 3 kids, last-minute Royce' / LeTAO airport duty-free snacks, and board EVA Air BR115 home to Hong Kong (arriving evening).",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=New+Chitose+Airport"
      }
    ],
    kidNotes: "2h 45m airport buffer lets kids stretch their legs, grab Hokkaido soft-serve, and use bathrooms without any boarding panic.",
    wifeNotes: "New Chitose Airport has one of Japan's best souvenir halls (LeTAO, Royce', Kitakaro, Kinotoya) for final tax-free treats before boarding.",
    transitNote: "Keep the final gas station receipt to show the CTS rental counter, and settle ETC tolls at drop-off."
  }
];

const VENUE_PARKING = [
  {
    name: "Mitsui Outlet Park Sapporo-Kitahiroshima",
    badge: "Free · Easiest",
    badgeClass: "badge-green",
    clearance: "Open-air flat lot (no height issue)",
    cost: "Free (~2,800+ spaces)",
    tip: "Zero minivan stress. Park near the Maple Mall or Clover Mall entrance for the shortest walk with kids.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mitsui+Outlet+Park+Sapporo+Kitahiroshima+Parking"
  },
  {
    name: "Shiroi Koibito Park",
    badge: "Dedicated Lot",
    badgeClass: "badge-blue",
    clearance: "Surface & standard visitor lot (minivan OK)",
    cost: "Paid visitor parking (~¥300/hr; check paid-tour discounts)",
    tip: "Arrive at 10:00 opening on Saturday to snag a close surface spot before tour buses arrive.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shiroi+Koibito+Park+Parking"
  },
  {
    name: "Nijo Market",
    badge: "Coin Lots Nearby",
    badgeClass: "badge-amber",
    clearance: "Choose flat coin lots along Soseigawa / Minami 3-jo",
    cost: "~¥200–¥300 per 20–30 mins (no free market lot)",
    tip: "Avoid tight alleyways—park on a flat open coin lot 2–3 mins walk away, or leave the van at your hotel and ride the subway.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Times+Parking+near+Nijo+Market+Sapporo"
  },
  {
    name: "Tanukikoji Shopping Street",
    badge: "Pedestrian Arcade",
    badgeClass: "badge-amber",
    clearance: "Use ≥2.1m ramp garages (e.g. Jumbo 1000) or flat coin lots",
    cost: "~¥300–¥400/hr (daytime caps vary)",
    tip: "Never pull a 7-seater into a 1.55m mechanical tower around Susukino/Odori. Best move: walk from Nijo Market (~6 mins).",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jumbo+1000+Parking+Sapporo"
  },
  {
    name: "JR Tower Observatory T38",
    badge: "Station Ramp Garage",
    badgeClass: "badge-blue",
    clearance: "JR Tower East/West Parking (~2.1m clearance)",
    cost: "~¥340–¥400/hr (free hours with Stella Place / Daimaru spend)",
    tip: "Directly connected to Sapporo Station. On Saturday afternoon, taking the Namboku Subway from Susukino/Odori (2 stops) skips weekend ramp queues.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=JR+Tower+East+Parking+Sapporo"
  }
];

const DEFAULT_CHECKLIST = [
  { id: "c1", category: "Documents & Flights", text: "Passports valid 6+ months for 2 adults + 3 kids (ages 11, 8, 6) & Taiwan entry permits/e-visas if needed", done: false },
  { id: "c2", category: "Documents & Flights", text: "Visit Japan Web QR codes pre-registered for all 5 travelers (Immigration + Customs)", done: false },
  { id: "c3", category: "Documents & Flights", text: "EVA Air BR892 (Mar 27), BR116 (Mar 28), BR115 (Apr 4) seat selection & kids' meals confirmed", done: false },
  { id: "c4", category: "Car & Driving", text: "International Driving Permit (1949 Geneva Convention) + original HK driving license", done: false },
  { id: "c5", category: "Car & Driving", text: "Reserve 7-seater minivan at CTS with studless winter tires, ETC card, and booster seat for 6yo", done: false },
  { id: "c6", category: "Car & Driving", text: "Verify Sapporo hotel parking clearance (≥2.1m flat/ramp lot—no 1.55m mechanical towers)", done: false },
  { id: "c7", category: "Ski & Kids", text: "Book Pandaruman Kids School for 6yo on Mar 30 & Mar 31 (closes after Mar 31!)", done: false },
  { id: "c8", category: "Ski & Kids", text: "Register Seibu Prince Global Rewards (¥6,000 adult Furano pass) & pack kids' passports for 12 & under free passes", done: false },
  { id: "c9", category: "Ski & Kids", text: "Pre-book ski/boot rentals at Rhythm Japan or Atomic Salomon Station for Mar 29 morning fitting", done: false },
  { id: "c10", category: "Ski & Kids", text: "Pack waterproof gloves, goggles, neck warmers, and thermal layers for spring skiing & dusk Blue Pond", done: false },
  { id: "c11", category: "Bookings & Buffers", text: "Reserve Yakiniku Tokuju private booth (Sat Apr 3) & Shin Furano Prince spa slot (Thu Apr 1)", done: false },
  { id: "c12", category: "Bookings & Buffers", text: "Confirm Apr 4 departure timeline: leave Sapporo 12:00 → refuel → drop minivan 13:00 → CTS Intl 13:30 (2h45m buffer)", done: false }
];

// Default budget items (HKD primary, converted live to JPY via FX rate)
// Lodging anchored at HK$1,600/night × 8 nights = HK$12,800
const DEFAULT_BUDGET = [
  { id: "b1", name: "Taipei Hotel (1 night @ ~HK$1,600)", category: "Lodging", hkd: 1600 },
  { id: "b2", name: "Furano 2BR Condo (5 nights @ ~HK$1,600/night)", category: "Lodging", hkd: 8000 },
  { id: "b3", name: "Sapporo Family Stay (2 nights @ ~HK$1,600/night)", category: "Lodging", hkd: 3200 },
  { id: "b4", name: "EVA Air Multi-City Flights (5 pax: HKG–TPE–CTS–HKG)", category: "Flights", hkd: 24500 },
  { id: "b5", name: "7-Seater Minivan + Winter Tires + ETC + Fuel (7 days)", category: "Car & Transit", hkd: 5200 },
  { id: "b6", name: "Taipei Airport MRT, Taxis & Sapporo Coin Parking", category: "Car & Transit", hkd: 1200 },
  { id: "b7", name: "Furano Ski Passes (Adult ¥6k×3, Kids Free) + Rentals + Pandaruman", category: "Ski & Activities", hkd: 4800 },
  { id: "b8", name: "Cheese Workshop, Shiroi Koibito Park, JR Tower T38 & 3 Onsens", category: "Ski & Activities", hkd: 1850 },
  { id: "b9", name: "Dining & Groceries (9 days for 5: markets, curry, shabu-shabu, yakiniku)", category: "Food & Onsen", hkd: 8500 },
  { id: "b10", name: "Wife Spa, Mitsui Outlet & Souvenir Buffer", category: "Shopping & Buffer", hkd: 3500 }
];
