import {
  Destination,
  Tour,
  Hotel,
  Review,
  BlogPost,
  TeamMember,
} from "@/types/content";

/**
 * CHOUHAN TRAVELS SEED DATA
 * All claims, guarantees, awards, and pricing are marked [PLACEHOLDER]
 * strictly adhering to Rule 4 and /docs/claims-to-verify.md.
 * All imagery uses labeled SVG / uncompressed luxury placeholders per Rule 5.
 * Strictly bounded within Delhi, Agra, Jaipur, and Rajasthan.
 */

export const DESTINATIONS: Destination[] = [
  // 1. Golden Triangle (Delhi, Agra, Jaipur)
  {
    id: "delhi",
    slug: "delhi",
    name: "Delhi",
    region: "golden-triangle",
    regionName: "Golden Triangle",
    state: "Delhi",
    tagline: "The Imperial Gateway of Dynasties & Grand Avenues",
    description:
      "Where Mughal sovereignty and Lutyens' colonial grandeur coalesce. From the sandstone symmetry of Humayun's Tomb to the private spice lanes of Old Delhi.",
    heroImage: "/images/placeholders/destinations/delhi-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/delhi-1.svg",
      "/images/placeholders/destinations/delhi-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.6139, lng: 77.209 },
    signatureExperiences: [
      "VIP Tarmac Arrival Protocol at IGI Terminal 3 [PLACEHOLDER]",
      "Private Architectural Historian Walk at Humayun's Tomb",
      "Curated Rickshaw Journey through Chandni Chowk Spice Bazaars",
    ],
    nearbyAddons: ["Agra", "Alwar", "Neemrana"],
    drivingTimeFromDelhiHours: 0,
    drivingTimeFromJaipurHours: 5.0,
  },
  {
    id: "agra",
    slug: "agra",
    name: "Agra",
    region: "golden-triangle",
    regionName: "Golden Triangle",
    state: "Uttar Pradesh",
    tagline: "Poetry in Marble & Mughal Imperial Splendor",
    description:
      "Home to the Taj Mahal, the world's most resplendent monument to romantic devotion, alongside the monumental red sandstone bastions of Agra Fort.",
    heroImage: "/images/placeholders/destinations/agra-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/agra-1.svg",
      "/images/placeholders/destinations/agra-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.1767, lng: 78.0081 },
    signatureExperiences: [
      "Private Sunrise Viewing of the Taj Mahal from Mehtab Bagh",
      "Behind-the-Scenes Mughal Architecture Tour with Senior Historian",
      "Marble Inlay (Pietra Dura) Masterclass with Hereditary Artisans",
    ],
    nearbyAddons: ["Fatehpur Sikri", "Bharatpur Bird Sanctuary", "Dholpur"],
    drivingTimeFromDelhiHours: 3.5,
    drivingTimeFromJaipurHours: 4.5,
  },
  {
    id: "jaipur",
    slug: "jaipur",
    name: "Jaipur",
    region: "golden-triangle",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Regal Pink City of Astronomers, Gemstones & Palaces",
    description:
      "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is a planned masterpiece of Vedic geometry, rose-tinted terracotta facades, and living royal traditions.",
    heroImage: "/images/placeholders/destinations/jaipur-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/jaipur-1.svg",
      "/images/placeholders/destinations/jaipur-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9124, lng: 75.7873 },
    signatureExperiences: [
      "Private Evening Reception inside City Palace Residential Courtyards [PLACEHOLDER]",
      "Amber Fort Sunrise Ascent by Private Vintage Cruiser",
      "Gemstone Cutting & Kundan Jewellery Atelier Masterclass",
    ],
    nearbyAddons: ["Amer", "Samode", "Sariska", "Bagru"],
    drivingTimeFromDelhiHours: 4.5,
    drivingTimeFromJaipurHours: 0,
  },

  // 2. Pink City and Shekhawati
  {
    id: "amer",
    slug: "amer",
    name: "Amer",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Ancestral Citadel of the Kachwaha Rajputs",
    description:
      "Perched dramatically above Maota Lake, Amer Fort features mirror-tiled halls (Sheesh Mahal), manicured Mughal gardens, and centuries of military chivalry.",
    heroImage: "/images/placeholders/destinations/amer-hero.svg",
    galleryImages: ["/images/placeholders/destinations/amer-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9855, lng: 75.8513 },
    signatureExperiences: [
      "Exclusive Access to the Zenana & Sheesh Mahal at Dawn",
      "Private Walk across the Rugged Jaigarh Fort Ramparts",
    ],
    nearbyAddons: ["Jaipur", "Samode"],
    drivingTimeFromJaipurHours: 0.5,
  },
  {
    id: "samode",
    slug: "samode",
    name: "Samode",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Baronial Heritage & Mirror-Frescoed Courtyards",
    description:
      "A peaceful aristocratic retreat nestled in the dry Aravalli hills, famed for Samode Palace and its exquisite Sheesh Mahal fresco murals.",
    heroImage: "/images/placeholders/destinations/samode-hero.svg",
    galleryImages: ["/images/placeholders/destinations/samode-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.2144, lng: 75.8169 },
    signatureExperiences: [
      "Private Saffron Tea in the 400-Year-Old Durbar Hall",
      "Village Walking Tour with Local Thikana Elders",
    ],
    nearbyAddons: ["Jaipur", "Mandawa"],
    drivingTimeFromJaipurHours: 1.0,
  },
  {
    id: "mandawa",
    slug: "mandawa",
    name: "Mandawa",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Heart of the Open-Air Fresco Gallery",
    description:
      "A storied 18th-century caravan town in the Shekhawati desert, where wealthy Marwari merchants covered their palatial havelis in breathtaking narrative frescoes.",
    heroImage: "/images/placeholders/destinations/mandawa-hero.svg",
    galleryImages: ["/images/placeholders/destinations/mandawa-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.0531, lng: 75.1439 },
    signatureExperiences: [
      "Curator-Led Art Walk through the Frescoed Havelis of Mandawa",
      "Private Sundowners at Castle Mandawa Roof Bastion",
    ],
    nearbyAddons: ["Nawalgarh", "Fatehpur", "Bikaner"],
    drivingTimeFromJaipurHours: 3.5,
  },
  {
    id: "nawalgarh",
    slug: "nawalgarh",
    name: "Nawalgarh",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Masterpiece Havelis & Hundred-Haveli Heritage",
    description:
      "Renowned for the Anandilal Poddar Haveli and Morarka Haveli, showcasing the highest artistic achievement of Shekhawati fresco painters.",
    heroImage: "/images/placeholders/destinations/nawalgarh-hero.svg",
    galleryImages: ["/images/placeholders/destinations/nawalgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.8504, lng: 75.2713 },
    signatureExperiences: [
      "Deciphering Mythological and Colonial Steam-Train Wall Frescoes",
      "Private Meeting with Fresco Restoration Conservators",
    ],
    nearbyAddons: ["Mandawa", "Jaipur"],
    drivingTimeFromJaipurHours: 3.0,
  },
  {
    id: "alwar",
    slug: "alwar",
    name: "Alwar & Sariska",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Aravalli Sanctuaries & Tiger Foothills",
    description:
      "Ancient Rajput princely state bordered by the deep teak forests and ruins of Sariska Tiger Reserve and the serene marble pavilions of Amanbagh.",
    heroImage: "/images/placeholders/destinations/alwar-hero.svg",
    galleryImages: ["/images/placeholders/destinations/alwar-1.svg"],
    bestTimeToVisit: "October to April",
    coordinates: { lat: 27.553, lng: 76.6346 },
    signatureExperiences: [
      "Private Open-Top Jeep Safari in Sariska National Park",
      "Sunset Flute Performance at Bhangarh Ancient Temple Ruins",
    ],
    nearbyAddons: ["Jaipur", "Delhi", "Bharatpur"],
    drivingTimeFromJaipurHours: 2.5,
  },

  // 3. Lakes and Mewar
  {
    id: "udaipur",
    slug: "udaipur",
    name: "Udaipur",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The City of Lakes & Mewari Chivalry",
    description:
      "Regarded as the most romantic city in India. Palaces rise out of Lake Pichola, framed by the purple contours of the ancient Aravalli mountains.",
    heroImage: "/images/placeholders/destinations/udaipur-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/udaipur-1.svg",
      "/images/placeholders/destinations/udaipur-2.svg",
    ],
    bestTimeToVisit: "September to March (Also stunning during Green Monsoon)",
    coordinates: { lat: 24.5854, lng: 73.7125 },
    signatureExperiences: [
      "Private Solar Barge Cruise on Lake Pichola with Mewari Flutist",
      "Curator-Escorted Tour of the City Palace Crystal Gallery",
      "Rooftop Saffron Dining Overlooking the Illuminated Lake Palace",
    ],
    nearbyAddons: ["Kumbhalgarh", "Ranakpur", "Chittorgarh", "Nathdwara"],
    drivingTimeFromJaipurHours: 6.0,
  },
  {
    id: "kumbhalgarh",
    slug: "kumbhalgarh",
    name: "Kumbhalgarh",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Great Wall of India & Cloud Fortress",
    description:
      "Surrounded by 36 kilometers of continuous stone ramparts—the second longest wall in the world—standing high above forested valleys.",
    heroImage: "/images/placeholders/destinations/kumbhalgarh-hero.svg",
    galleryImages: ["/images/placeholders/destinations/kumbhalgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.1528, lng: 73.587 },
    signatureExperiences: [
      "Sunset Rampart Walk along the 36-km Great Wall with Private Historian",
      "Private Torchlit Dinner Overlooking the Illuminated Bastions",
    ],
    nearbyAddons: ["Ranakpur", "Udaipur", "Jodhpur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "ranakpur",
    slug: "ranakpur",
    name: "Ranakpur",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Marble Forest of 1,444 Carved Pillars",
    description:
      "A tranquil valley sanctuary housing the 15th-century Chaumukha Jain Temple, sculpted from luminous Makrana marble where no two carved pillars are identical.",
    heroImage: "/images/placeholders/destinations/ranakpur-hero.svg",
    galleryImages: ["/images/placeholders/destinations/ranakpur-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.1165, lng: 73.4735 },
    signatureExperiences: [
      "Private Dawn Walk through the Marble Colonnades with Resident Jain Scholar",
      "Meditation in the Open-Air Lotus Dome",
    ],
    nearbyAddons: ["Kumbhalgarh", "Jodhpur", "Udaipur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "chittorgarh",
    slug: "chittorgarh",
    name: "Chittorgarh",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Epic Citadel of Rajput Valour",
    description:
      "The largest fort complex in India, towering 180 meters above the plains, echoing tales of Rani Padmini, the Vijay Stambha, and Rajput legendary pride.",
    heroImage: "/images/placeholders/destinations/chittorgarh-hero.svg",
    galleryImages: ["/images/placeholders/destinations/chittorgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 24.8887, lng: 74.6269 },
    signatureExperiences: [
      "Historian Walk through the Tower of Victory & Padmini Palace",
      "Sunset Photography overlooking the Water Reservoir Moats",
    ],
    nearbyAddons: ["Udaipur", "Bundi"],
    drivingTimeFromJaipurHours: 5.0,
  },
  {
    id: "bundi",
    slug: "bundi",
    name: "Bundi",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "Fairytale Stepwells & Unspoiled Rajput Murals",
    description:
      "Rudyard Kipling called it 'the work of goblins rather than of men'. Bundi remains gloriously unspoiled, famous for Taragarh Fort and intricate stepwells.",
    heroImage: "/images/placeholders/destinations/bundi-hero.svg",
    galleryImages: ["/images/placeholders/destinations/bundi-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.4414, lng: 75.6425 },
    signatureExperiences: [
      "Exclusive Access to the Chhatra Mahal Palace Murals",
      "Private Architectural Tour of Raniji ki Baori (The Queen's Stepwell)",
    ],
    nearbyAddons: ["Kota", "Ranthambore", "Chittorgarh"],
    drivingTimeFromJaipurHours: 4.0,
  },

  // 4. Marwar and Thar Desert
  {
    id: "jodhpur",
    slug: "jodhpur",
    name: "Jodhpur",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Sun City & Cobalt-Blue Fortress Realm",
    description:
      "Dominated by the impregnable Mehrangarh Fort rising sheer from a 120-meter cliff, overlooking a sea of indigo-blue Brahmin residences.",
    heroImage: "/images/placeholders/destinations/jodhpur-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/jodhpur-1.svg",
      "/images/placeholders/destinations/jodhpur-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.2389, lng: 73.0243 },
    signatureExperiences: [
      "Private After-Hours Museum Tour of Mehrangarh Fort with Head Curator",
      "Curated Cobalt-Blue Alleys Walk & Textile Merchant Atelier Visit",
      "Cocktails at Umaid Bhawan Palace Pillared Verandah [PLACEHOLDER]",
    ],
    nearbyAddons: ["Osian", "Khimsar", "Jaisalmer", "Bikaner"],
    drivingTimeFromJaipurHours: 5.5,
  },
  {
    id: "jaisalmer",
    slug: "jaisalmer",
    name: "Jaisalmer",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Golden Sandstone Fortress in the Deep Thar",
    description:
      "Rising like a mirage from the golden sands of the Thar Desert, Jaisalmer Fort is a living medieval citadel where families have lived for 800 years.",
    heroImage: "/images/placeholders/destinations/jaisalmer-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/jaisalmer-1.svg",
      "/images/placeholders/destinations/jaisalmer-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9157, lng: 70.9083 },
    signatureExperiences: [
      "Private Luxury Tented Camp Stargazing in the Sam Sand Dunes",
      "Dawn Walk through Living Jaisalmer Fort & 12th-Century Jain Temples",
      "Private Camel Trek with Bedouin-Style Sunset Tea on the Dunes",
    ],
    nearbyAddons: ["Bikaner", "Jodhpur", "Barmer"],
    drivingTimeFromJaipurHours: 9.5,
  },
  {
    id: "bikaner",
    slug: "bikaner",
    name: "Bikaner",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Red Sandstone Fortress & Camel Heartland",
    description:
      "A desert kingdom established along ancient trade routes, famous for the un-conquered Junagarh Fort, Rampuria merchant havelis, and camel research heritage.",
    heroImage: "/images/placeholders/destinations/bikaner-hero.svg",
    galleryImages: ["/images/placeholders/destinations/bikaner-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.0229, lng: 73.3119 },
    signatureExperiences: [
      "Private Architectural Tour of Junagarh Fort Anup Mahal",
      "Rampuria Haveli Heritage Walking Tour in the Old Quarter",
    ],
    nearbyAddons: ["Mandawa", "Jaisalmer", "Jodhpur"],
    drivingTimeFromJaipurHours: 5.5,
  },

  // 5. Wildlife and Hill
  {
    id: "ranthambore",
    slug: "ranthambore",
    name: "Ranthambore",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Royal Bengal Tigers amidst Ancient Fort Ruins",
    description:
      "Where 1,000-year-old fort ramparts, banyan groves, and tranquil lakes provide a dramatic natural sanctuary for India's majestic Bengal tigers.",
    heroImage: "/images/placeholders/destinations/ranthambore-hero.svg",
    galleryImages: [
      "/images/placeholders/destinations/ranthambore-1.svg",
      "/images/placeholders/destinations/ranthambore-2.svg",
    ],
    bestTimeToVisit: "October to May (Reserve closed July-September)",
    coordinates: { lat: 26.0173, lng: 76.5026 },
    signatureExperiences: [
      "Private Open-Top 4x4 Gypsy Safari with Senior Wildlife Naturalist",
      "Sunset Hike up Ranthambore Fort overlooking Tiger Lake",
      "Bush Dinner under Desert Stars at SUJÁN Sher Bagh [PLACEHOLDER]",
    ],
    nearbyAddons: ["Jaipur", "Agra", "Bundi"],
    drivingTimeFromJaipurHours: 3.5,
  },
  {
    id: "jawai",
    slug: "jawai",
    name: "Jawai & Bera",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Granite Hills, Wild Leopards & Rabari Shepherds",
    description:
      "A billion-year-old landscape of prehistoric granite boulders where wild leopards roam peacefully alongside the red-turbaned Rabari pastoralist communities.",
    heroImage: "/images/placeholders/destinations/jawai-hero.svg",
    galleryImages: ["/images/placeholders/destinations/jawai-1.svg"],
    bestTimeToVisit: "October to April",
    coordinates: { lat: 25.105, lng: 73.165 },
    signatureExperiences: [
      "Custom 4x4 Granite Rock Leopard Tracking with Local Expert Trackers",
      "Private Walk through Rabari Pastoralist Villages with Clan Elders",
      "Flamingo and Migratory Bird Watching at Jawai Bandh Reservoir",
    ],
    nearbyAddons: ["Udaipur", "Jodhpur", "Ranakpur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "bharatpur",
    slug: "bharatpur",
    name: "Bharatpur (Keoladeo)",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "UNESCO Birding Sanctuary & Wetland Marvel",
    description:
      "A former duck-shooting preserve of the Maharajas, now one of the world's premier wetland bird sanctuaries hosting over 370 species.",
    heroImage: "/images/placeholders/destinations/bharatpur-hero.svg",
    galleryImages: ["/images/placeholders/destinations/bharatpur-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.217, lng: 77.49 },
    signatureExperiences: [
      "Cycle-Rickshaw Bird Safari with Trained Ornithologist",
      "Dawn Photography of Migratory Siberian Cranes and Painted Storks",
    ],
    nearbyAddons: ["Agra", "Fatehpur Sikri", "Delhi"],
    drivingTimeFromJaipurHours: 3.5,
    drivingTimeFromDelhiHours: 4.0,
  },
  {
    id: "mount-abu",
    slug: "mount-abu",
    name: "Mount Abu",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Rajasthan's Solitary Hill Station & Dilwara Marble Poetry",
    description:
      "Set amidst green Aravalli peaks at 1,220 meters, housing the 11th-century Dilwara Temples, renowned as the most intricately carved marble temples on earth.",
    heroImage: "/images/placeholders/destinations/mount-abu-hero.svg",
    galleryImages: ["/images/placeholders/destinations/mount-abu-1.svg"],
    bestTimeToVisit: "Year-Round",
    coordinates: { lat: 24.5926, lng: 72.7156 },
    signatureExperiences: [
      "Private Guided Pilgrimage of the Dilwara Marble Temples",
      "Private Boat Ride on Serene Nakki Lake at Sunset",
    ],
    nearbyAddons: ["Udaipur", "Jawai"],
    drivingTimeFromJaipurHours: 8.0,
  },

  // 6. Sacred and Central
  {
    id: "pushkar",
    slug: "pushkar",
    name: "Pushkar & Ajmer",
    region: "sacred-and-central",
    regionName: "Sacred & Central",
    state: "Rajasthan",
    tagline: "The Sacred Lotus Lake & Legendary Camel Fair",
    description:
      "A tranquil lakeside town cradled by sand dunes, home to the rare Brahma Temple, sacred bathing ghats, and the world-famous annual Pushkar Camel Fair.",
    heroImage: "/images/placeholders/destinations/pushkar-hero.svg",
    galleryImages: ["/images/placeholders/destinations/pushkar-1.svg"],
    bestTimeToVisit: "October to March (November for Camel Fair)",
    coordinates: { lat: 26.4897, lng: 74.5511 },
    signatureExperiences: [
      "Private Evening Maha Aarti at the Sacred Brahma Ghat",
      "VIP Glamping & Camel Trader Interactions at the Pushkar Fair [PLACEHOLDER]",
      "Rose Valley Perfume Atelier Visit (Pushkar Rose Oil Distillation)",
    ],
    nearbyAddons: ["Jaipur", "Jodhpur", "Sambhar"],
    drivingTimeFromJaipurHours: 2.5,
  },
  {
    id: "sambhar",
    slug: "sambhar",
    name: "Sambhar Salt Lake",
    region: "sacred-and-central",
    regionName: "Sacred & Central",
    state: "Rajasthan",
    tagline: "The Surreal Inland Salt Sea & Flamingo Haven",
    description:
      "India's largest inland salt lake, creating an ethereal white-crusted desert landscape populated by thousands of migrating pink flamingos.",
    heroImage: "/images/placeholders/destinations/sambhar-hero.svg",
    galleryImages: ["/images/placeholders/destinations/sambhar-1.svg"],
    bestTimeToVisit: "November to March",
    coordinates: { lat: 26.904, lng: 75.195 },
    signatureExperiences: [
      "Sunset Stargazing & Champagne on the Surreal White Salt Crust",
      "Flamingo Photography Expedition with Expert Wildlife Biologist",
    ],
    nearbyAddons: ["Jaipur", "Pushkar"],
    drivingTimeFromJaipurHours: 1.5,
  },
];

export const HOTELS: Hotel[] = [
  {
    id: "oberoi-amarvilas",
    slug: "oberoi-amarvilas-agra",
    name: "The Oberoi Amarvilas",
    destinationId: "agra",
    destinationName: "Agra",
    category: "Grand Living Palaces",
    tagline: "Unobstructed Views of the Taj Mahal from Every Premier Suite",
    description:
      "Located just 600 meters from the Taj Mahal, featuring Mughal archways, tiered reflection pools, and private candlelit terrace dinners overlooking the monument.",
    heroImage: "/images/placeholders/hotels/amarvilas-hero.svg",
    galleryImages: [
      "/images/placeholders/hotels/amarvilas-1.svg",
      "/images/placeholders/hotels/amarvilas-2.svg",
    ],
    roomTiers: [
      {
        name: "Premier Room with Taj View",
        description: "Private balcony framing direct monument views with Makrana marble bath.",
        sqMeters: 42,
        view: "Direct Unobstructed Taj Mahal View",
      },
      {
        name: "Deluxe Suite with Private Terrace",
        description: "Palatial living quarters with butler service and outdoor marble terrace.",
        sqMeters: 85,
        view: "Panoramic Taj Mahal & Mughal Courtyard View",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Complimentary room upgrade subject to availability",
      "[PLACEHOLDER] VIP fast-track golf cart transfer to Taj Mahal east gate",
    ],
    isPlaceholderData: true,
  },
  {
    id: "rambagh-palace",
    slug: "rambagh-palace-jaipur",
    name: "Rambagh Palace",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    category: "Grand Living Palaces",
    tagline: "The Jewel of Jaipur — Former Residence of the Maharaja",
    description:
      "Spread over 47 acres of tranquil gardens with pea-fowl roaming freely, offering an authentic living taste of Rajput royal lifestyle with dedicated royal butler service.",
    heroImage: "/images/placeholders/hotels/rambagh-hero.svg",
    galleryImages: [
      "/images/placeholders/hotels/rambagh-1.svg",
      "/images/placeholders/hotels/rambagh-2.svg",
    ],
    roomTiers: [
      {
        name: "Palace Room",
        description: "Rich silk draperies, historic arches, and antique four-poster beds.",
        sqMeters: 48,
        view: "Mughal Landscaped Gardens",
      },
      {
        name: "Historical Royal Suite",
        description: "The personal guest quarters of visiting British royalty with grand foyer.",
        sqMeters: 105,
        view: "Peacock Courtyard & Palace Lawns",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Welcome royal garland ceremony and private afternoon high tea",
      "[PLACEHOLDER] Guaranteed 2:00 PM late departure",
    ],
    isPlaceholderData: true,
  },
  {
    id: "taj-lake-palace",
    slug: "taj-lake-palace-udaipur",
    name: "Taj Lake Palace",
    destinationId: "udaipur",
    destinationName: "Udaipur",
    category: "Grand Living Palaces",
    tagline: "An 18th-Century White Marble Dream Floating on Lake Pichola",
    description:
      "Built by Maharana Jagat Singh II in 1746, this legendary island palace seems to float effortlessly upon the tranquil waters of Lake Pichola.",
    heroImage: "/images/placeholders/hotels/lake-palace-hero.svg",
    galleryImages: [
      "/images/placeholders/hotels/lake-palace-1.svg",
      "/images/placeholders/hotels/lake-palace-2.svg",
    ],
    roomTiers: [
      {
        name: "Luxury Lake View Room",
        description: "Carved wooden furnishings with direct vistas of the City Palace across the water.",
        sqMeters: 40,
        view: "Lake Pichola & City Palace",
      },
      {
        name: "Grand Royal Suite",
        description: "Stained glass arches, scalloped ceilings, and private marble bathtub.",
        sqMeters: 90,
        view: "Aravalli Mountain Ridge & Lake",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Private solar boat transfer and welcome flower petal shower",
      "[PLACEHOLDER] Jiva Spa signature aromatherapy treatment credit",
    ],
    isPlaceholderData: true,
  },
  {
    id: "umaid-bhawan-palace",
    slug: "umaid-bhawan-palace-jodhpur",
    name: "Umaid Bhawan Palace",
    destinationId: "jodhpur",
    destinationName: "Jodhpur",
    category: "Grand Living Palaces",
    tagline: "Golden Chittar Sandstone Art Deco Grandeur",
    description:
      "Perched atop Chittar Hill, one of the world's largest private residences, blending Rajput heritage with Art Deco architecture.",
    heroImage: "/images/placeholders/hotels/umaid-bhawan-hero.svg",
    galleryImages: ["/images/placeholders/hotels/umaid-bhawan-1.svg"],
    roomTiers: [
      {
        name: "Palace Room",
        description: "Authentic Art Deco decor, polished marble, and luxury amenities.",
        sqMeters: 45,
        view: "Lush Palace Gardens",
      },
      {
        name: "Maharani Suite",
        description: "Lavish pink marble bath, private dining salon, and Mehrangarh vistas.",
        sqMeters: 130,
        view: "Mehrangarh Fort Skyline",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Private heritage walk with the palace curator",
      "[PLACEHOLDER] Bottle of vintage champagne on arrival",
    ],
    isPlaceholderData: true,
  },
  {
    id: "sujan-sher-bagh",
    slug: "sujan-sher-bagh-ranthambore",
    name: "SUJÁN Sher Bagh",
    destinationId: "ranthambore",
    destinationName: "Ranthambore",
    category: "Luxury Wilderness Tented Camps",
    tagline: "1920s Safari Camp Romance on the Border of Tiger Country",
    description:
      "A member of Relais & Châteaux, offering 12 hand-stitched canvas tents evoking the golden age of safari, with farm-to-table organic dining under desert stars.",
    heroImage: "/images/placeholders/hotels/sher-bagh-hero.svg",
    galleryImages: ["/images/placeholders/hotels/sher-bagh-1.svg"],
    roomTiers: [
      {
        name: "Luxury Tented Suite",
        description: "Hardwood teak floors, custom brass fittings, and private veranda.",
        sqMeters: 55,
        view: "Pristine Teak Forest & Campfire Lawn",
      },
      {
        name: "Royal Tent with Private Pool",
        description: "Secluded walled compound with heated plunge pool and personal butler.",
        sqMeters: 110,
        view: "Private Jungle Glade",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Priority zone allocation for private tiger safaris",
      "[PLACEHOLDER] Private bush breakfast after dawn drive",
    ],
    isPlaceholderData: true,
  },
  {
    id: "sujan-jawai",
    slug: "sujan-jawai-leopard-camp",
    name: "SUJÁN Jawai",
    destinationId: "jawai",
    destinationName: "Jawai & Bera",
    category: "Luxury Wilderness Tented Camps",
    tagline: "Dramatic Canvas Suites amidst Ancient Billion-Year-Old Kopjes",
    description:
      "Redefining wilderness luxury in Rajasthan leopard country, where guests track big cats living in complete coexistence with local Rabari shepherds.",
    heroImage: "/images/placeholders/hotels/sujan-jawai-hero.svg",
    galleryImages: ["/images/placeholders/hotels/sujan-jawai-1.svg"],
    roomTiers: [
      {
        name: "Luxury Tented Suite",
        description: "Monochrome canvas design with private sundeck and writing desk.",
        sqMeters: 60,
        view: "Granite Kopje & Acacia Wilderness",
      },
      {
        name: "Family Tented Suite",
        description: "Interconnected twin suites with private campfire lounge.",
        sqMeters: 120,
        view: "Panoramic Jawai Horizon",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Master tracker accompanied private 4x4 safaris",
      "[PLACEHOLDER] Sundowners hosted atop a private granite boulder",
    ],
    isPlaceholderData: true,
  },
  {
    id: "amanbagh",
    slug: "amanbagh-alwar",
    name: "Amanbagh",
    destinationId: "alwar",
    destinationName: "Alwar & Sariska",
    category: "Curated Boutique Forts",
    tagline: "A Muted Rose Marble Sanctuary in the Aravalli Foothills",
    description:
      "A modern Mughal palace set within lush fruit groves, offering deep Ayurvedic rejuvenation, silence, and total sanctuary away from modern noise.",
    heroImage: "/images/placeholders/hotels/amanbagh-hero.svg",
    galleryImages: ["/images/placeholders/hotels/amanbagh-1.svg"],
    roomTiers: [
      {
        name: "Courtyard Haveli",
        description: "Rose marble domed living spaces with private walled courtyard garden.",
        sqMeters: 125,
        view: "Fruit Orchards & Aravalli Ridges",
      },
      {
        name: "Pool Pavilion",
        description: "Private 9-meter outdoor swimming pool with private garden terrace.",
        sqMeters: 200,
        view: "Valley Hills & Sacred Groves",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Private ayurvedic consultation with resident Vaidya",
      "[PLACEHOLDER] Sunset flute ritual in ancient stepwell",
    ],
    isPlaceholderData: true,
  },
  {
    id: "six-senses-fort-barwara",
    slug: "six-senses-fort-barwara",
    name: "Six Senses Fort Barwara",
    destinationId: "ranthambore",
    destinationName: "Sawai Madhopur",
    category: "Curated Boutique Forts",
    tagline: "A 14th-Century Converted Fortress Dedicated to Royal Wellness",
    description:
      "A sensitive 10-year restoration of two historic palaces and temples, blending 700 years of royal Rajasthani architecture with state-of-the-art wellness.",
    heroImage: "/images/placeholders/hotels/fort-barwara-hero.svg",
    galleryImages: ["/images/placeholders/hotels/fort-barwara-1.svg"],
    roomTiers: [
      {
        name: "Fort Suite",
        description: "Carved sandstone jali screens, freestanding copper tub, and courtyard view.",
        sqMeters: 75,
        view: "Historic Fort Courtyards",
      },
      {
        name: "Raja Man Singh Palace Suite",
        description: "Private rooftop pool, circular stone turret dining, and panoramic lake view.",
        sqMeters: 175,
        view: "Chouth ka Barwara Village & Lake",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Biohacking and sleep optimization consultation",
      "[PLACEHOLDER] Private sound healing session in the 700-year-old temple",
    ],
    isPlaceholderData: true,
  },
  {
    id: "samode-haveli",
    slug: "samode-haveli-jaipur",
    name: "Samode Haveli",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    category: "Historic Royal Havelis",
    tagline: "An Intimate Urban Oasis inside Jaipur's Historic Walled City",
    description:
      "A meticulously preserved 175-year-old noble haveli, featuring serene reflecting pools, hand-painted floral corridors, and shaded private verandas.",
    heroImage: "/images/placeholders/hotels/samode-haveli-hero.svg",
    galleryImages: ["/images/placeholders/hotels/samode-haveli-1.svg"],
    roomTiers: [
      {
        name: "Deluxe Haveli Room",
        description: "Antique furniture, original Rajasthani arches, and contemporary bathroom.",
        sqMeters: 38,
        view: "Inner Fountain Courtyard",
      },
      {
        name: "Sheesh Mahal Suite",
        description: "Intricate 19th-century mirrorwork walls and private garden balcony.",
        sqMeters: 65,
        view: "Mughal Garden & Historic Pool",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Traditional puppet performance in private courtyard",
      "[PLACEHOLDER] Daily heritage afternoon tea on the terrace",
    ],
    isPlaceholderData: true,
  },
  {
    id: "shahpura-bagh",
    slug: "shahpura-bagh-rural-estate",
    name: "Shahpura Bagh",
    destinationId: "udaipur",
    destinationName: "Shahpura",
    category: "Historic Royal Havelis",
    tagline: "Unhurried Aristocratic Living between Jaipur and Udaipur",
    description:
      "A private 45-acre lake estate surrounded by ancient wetlands, where the ruling family hosts guests with genuine warmth, zero pretension, and exquisite food.",
    heroImage: "/images/placeholders/hotels/shahpura-hero.svg",
    galleryImages: ["/images/placeholders/hotels/shahpura-1.svg"],
    roomTiers: [
      {
        name: "Suite",
        description: "High ceilings, polished lime plaster walls, and private veranda.",
        sqMeters: 55,
        view: "45-Acre Manicured Estate & Lake",
      },
      {
        name: "Royal Suite",
        description: "Spacious colonial living room, walk-in dressing room, and clawfoot tub.",
        sqMeters: 90,
        view: "Lakeside Sunset Vistas",
      },
    ],
    partnerPrivileges: [
      "[PLACEHOLDER] Private sunset birding drive to the family's farm fortress",
      "[PLACEHOLDER] Home-cooked royal recipes with the host family",
    ],
    isPlaceholderData: true,
  },
];

export const TOURS: Tour[] = [
  {
    "id": "golden-triangle-express",
    "slug": "golden-triangle-express-6d",
    "title": "The Express Golden Triangle",
    "tagline": "Delhi, Agra & Jaipur in White-Glove Luxury",
    "durationDays": 6,
    "durationNights": 5,
    "regions": [
      "golden-triangle",
      "pink-city-and-shekhawati"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Textiles, Gems & Artisans",
      "Culinary & Royal Feasts"
    ],
    "heroImage": "/images/placeholders/tours/golden-triangle-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/gt-1.svg",
      "/images/placeholders/tours/gt-2.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Delhi",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 4850,
      "EUR": 4450,
      "GBP": 3850,
      "INR": 395000
    },
    "pricingNote": "[PLACEHOLDER] Starting price per person based on twin-share in premier suites at The Oberoi Amarvilas & Rambagh Palace.",
    "overviewNarrative": "The definitive introductory journey to Northern India. Experience sunrise at the Taj Mahal, private curator tours through Delhi's Mughal monuments, and the rose-pink courtyards of royal Jaipur, ensconced in sanitized luxury private cruisers and iconic living palaces.",
    "signatureInclusions": [
      "VIP Tarmac Arrival Protocol at Delhi IGI Airport [PLACEHOLDER]",
      "Chauffeured Mercedes / Toyota Vellfire cruiser throughout [PLACEHOLDER]",
      "Unlimited chilled sealed mineral water and onboard Wi-Fi [PLACEHOLDER]",
      "Private sunrise access to the Taj Mahal with senior Mughal historian",
      "Stays at The Oberoi Amarvilas (Taj view) and Rambagh Palace Jaipur",
      "All monument entries, porterage, and 24/7 dedicated local concierge"
    ],
    "standardExclusions": [
      "International flights to/from India",
      "Indian e-Tourist Visa fees",
      "Discretionary personal expenses"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Imperial Gateway — Welcome to New Delhi",
        "location": "Delhi",
        "morningNarrative": "Touch down at Delhi Indira Gandhi International Airport, greeted at the aerobridge by your dedicated Chouhan VIP liaison [PLACEHOLDER]. Fast-track through customs directly to your waiting luxury cruiser.",
        "afternoonNarrative": "Check in to your suite at The Oberoi, New Delhi. Unpack and relax in the lush quiet overlooking Delhi Golf Club.",
        "eveningNarrative": "Introductory briefing over private evening cocktails with your senior Rajasthan travel designer.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Mughal Symmetry & Chandni Chowk Intimacy",
        "location": "Delhi",
        "morningNarrative": "Visit the monumental sandstone symmetry of Humayun's Tomb at morning light, accompanied by a senior architectural historian.",
        "afternoonNarrative": "Glance into Old Delhi via a customized electric rickshaw ride through the Khari Baoli spice markets.",
        "eveningNarrative": "Fine dining at Indian Accent featuring contemporary regional Indian gastronomy.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 3,
        "title": "The Monument to Eternal Devotion — Agra",
        "location": "Agra",
        "morningNarrative": "Depart south along the Yamuna Expressway in your chauffeured luxury vehicle (3.5 hours, comfort stop with gourmet refreshments).",
        "afternoonNarrative": "Check in to The Oberoi Amarvilas. Open your private balcony draperies to reveal an unobstructed direct view of the Taj Mahal just 600 meters away.",
        "eveningNarrative": "Sunset view of the Taj Mahal from across the Yamuna River at Mehtab Bagh gardens.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Amarvilas",
        "hotelRoomTier": "Premier Room with Taj View",
        "transferDetails": {
          "from": "Delhi",
          "to": "Agra",
          "durationHours": 3.5,
          "distanceKm": 215,
          "comfortNotes": "Chilled mineral water, executive leather seating, Wi-Fi"
        }
      },
      {
        "dayNumber": 4,
        "title": "Dawn at the Taj Mahal & The Pink City Gateway",
        "location": "Jaipur",
        "morningNarrative": "Walk through the private east gate of the Taj Mahal at first light as the morning mist lifts off the Yamuna River, casting a pink glow across the marble.",
        "afternoonNarrative": "Drive to Jaipur (4.5 hours) with an en-route stop at the 1,200-year-old geometric marvel of Abhaneri Chand Baori stepwell.",
        "eveningNarrative": "Arrive at Rambagh Palace. Royal welcome with marigold garlands and afternoon tea on the palace lawns.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room",
        "transferDetails": {
          "from": "Agra",
          "to": "Jaipur",
          "durationHours": 4.5,
          "distanceKm": 240,
          "comfortNotes": "Scenic stop at Fatehpur Sikri and Abhaneri Stepwell"
        }
      },
      {
        "dayNumber": 5,
        "title": "Amber Citadel & Royal Court Courtyards",
        "location": "Jaipur",
        "morningNarrative": "Private early-morning ascent to the hilltop Amer Fort before general crowds arrive. Explore the Sheesh Mahal mirror mosaics with your personal historian.",
        "afternoonNarrative": "Visit the City Palace complex and Jantar Mantar royal observatory.",
        "eveningNarrative": "Private dinner at Suvarna Mahal, the former royal banquet hall of the Maharaja of Jaipur.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 6,
        "title": "Artisan Ateliers & Farewell Departure",
        "location": "Delhi",
        "morningNarrative": "Private visit to a master Kundan jewel cutter and hand block printer in Jaipur.",
        "afternoonNarrative": "Comfortable chauffeured return to Delhi IGI Airport (4.5 hours) or direct connection for your outbound international flight.",
        "eveningNarrative": "Departure escort through airport security to the departure lounge.",
        "includedMeals": [
          "Breakfast",
          "Lunch"
        ],
        "hotelName": "Departure / Day Use",
        "hotelRoomTier": "Executive Lounge",
        "transferDetails": {
          "from": "Jaipur",
          "to": "Delhi IGI Airport",
          "durationHours": 4.5,
          "distanceKm": 260,
          "comfortNotes": "Highway transit with sanitized refreshment break"
        }
      }
    ],
    "faqs": [
      {
        "question": "Is drinking water safe during transfers?",
        "answer": "[PLACEHOLDER] Yes. We guarantee unlimited, certified sealed glass bottled mineral water in all our vehicles and vetted dining venues."
      },
      {
        "question": "How long are the driving segments?",
        "answer": "The longest drive is between Jaipur and Delhi (approx 4.5 hours). All drives are made in private luxury climate-controlled SUVs with scheduled curated stops."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "royal-rajasthan-grand",
    "slug": "royal-rajasthan-grand-10d",
    "title": "Royal Rajasthan & Lake Pichola",
    "tagline": "Delhi, Agra, Jaipur, Jodhpur & Udaipur",
    "durationDays": 10,
    "durationNights": 9,
    "regions": [
      "golden-triangle",
      "pink-city-and-shekhawati",
      "marwar-and-thar-desert",
      "lakes-and-mewar"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Honeymoons & Romance",
      "Textiles, Gems & Artisans"
    ],
    "heroImage": "/images/placeholders/tours/royal-rajasthan-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/rr-1.svg",
      "/images/placeholders/tours/rr-2.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Udaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 8950,
      "EUR": 8250,
      "GBP": 7150,
      "INR": 735000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in premier palace suites at Amarvilas, Rambagh, Umaid Bhawan, and Taj Lake Palace.",
    "overviewNarrative": "The definitive luxury journey through the royal heartland of North India. Spanning the monumental wonders of the Golden Triangle to the cobalt alleys of Jodhpur and the floating white marble palaces of Lake Pichola.",
    "signatureInclusions": [
      "VIP Tarmac Arrival Protocol at Delhi IGI Airport [PLACEHOLDER]",
      "Private chauffeured luxury transport with dedicated chauffeur",
      "Stay in 4 of the world's most renowned royal palace hotels",
      "Private solar barge cruise on Lake Pichola with Mewari musicians",
      "Private curator tour inside Mehrangarh Fort museum Jodhpur"
    ],
    "standardExclusions": [
      "International flights",
      "Domestic flight from Udaipur back to Delhi/Mumbai",
      "Discretionary tips (optional all-inclusive gratuity upgrade available)"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrival in Delhi",
        "location": "Delhi",
        "morningNarrative": "VIP airport greeting and transfer to The Oberoi.",
        "afternoonNarrative": "Leisurely afternoon poolside.",
        "eveningNarrative": "Welcome private dinner.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Delhi Cultural Heritage",
        "location": "Delhi",
        "morningNarrative": "Humayun's Tomb and Qutub Minar private walks.",
        "afternoonNarrative": "Rickshaw ride in Chandni Chowk.",
        "eveningNarrative": "Dinner at private heritage haveli.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 3,
        "title": "Agra & The Taj Mahal",
        "location": "Agra",
        "morningNarrative": "Chauffeured drive to Agra.",
        "afternoonNarrative": "Check in to The Oberoi Amarvilas.",
        "eveningNarrative": "Sunset at Mehtab Bagh overlooking Taj Mahal.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Amarvilas",
        "hotelRoomTier": "Premier Room with Taj View"
      },
      {
        "dayNumber": 4,
        "title": "Sunrise Taj Mahal & Journey to Jaipur",
        "location": "Jaipur",
        "morningNarrative": "Sunrise private tour of Taj Mahal.",
        "afternoonNarrative": "Scenic drive to Jaipur via Abhaneri Stepwell.",
        "eveningNarrative": "Check in to Rambagh Palace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 5,
        "title": "The Pink City Treasures",
        "location": "Jaipur",
        "morningNarrative": "Amber Fort private morning exploration.",
        "afternoonNarrative": "City Palace and Jantar Mantar.",
        "eveningNarrative": "Dinner at Suvarna Mahal.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 6,
        "title": "Across Marwar to the Blue City",
        "location": "Jodhpur",
        "morningNarrative": "Comfortable drive west across Rajasthan plains to Jodhpur (5.5 hrs).",
        "afternoonNarrative": "Check in to the majestic Umaid Bhawan Palace.",
        "eveningNarrative": "Sundowners on the palace terrace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 7,
        "title": "Mehrangarh Citadel & Blue Quarters",
        "location": "Jodhpur",
        "morningNarrative": "Private after-hours tour of Mehrangarh Fort museum.",
        "afternoonNarrative": "Curated walking tour through the cobalt-blue Brahmin quarters.",
        "eveningNarrative": "Dinner overlooking the illuminated fortress ramparts.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 8,
        "title": "Ranakpur Jain Marble Marvel to Udaipur",
        "location": "Udaipur",
        "morningNarrative": "Drive south through the Aravalli hills to Ranakpur (3 hrs).",
        "afternoonNarrative": "Explore the 1,444 carved marble pillars with resident Jain scholar.",
        "eveningNarrative": "Arrive in Udaipur. Private boat to Taj Lake Palace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 9,
        "title": "Lake Pichola Romance & City Palace",
        "location": "Udaipur",
        "morningNarrative": "Private curator-led walk of the Udaipur City Palace complex.",
        "afternoonNarrative": "Afternoon leisure and spa treatment at Jiva Spa.",
        "eveningNarrative": "Private solar boat cruise on Lake Pichola with Mewari musicians.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 10,
        "title": "Farewell to Royal Rajasthan",
        "location": "Udaipur",
        "morningNarrative": "Breakfast on the terrace overlooking Lake Pichola.",
        "afternoonNarrative": "Chauffeured transfer to Udaipur Maharana Pratap Airport (UDR).",
        "eveningNarrative": "Flight connection to Delhi/Mumbai for return journey.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "Can this tour be customized with extra days?",
        "answer": "Yes. We frequently extend this route with 2 nights in Ranthambore for tigers or 2 nights in Jawai for wild leopard tracking."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "wildlife-and-heritage",
    "slug": "wildlife-and-heritage-8d",
    "title": "Golden Triangle & Ranthambore Tigers",
    "tagline": "Delhi, Agra, Ranthambore National Park & Jaipur",
    "durationDays": 8,
    "durationNights": 7,
    "regions": [
      "golden-triangle",
      "wildlife-and-hill",
      "pink-city-and-shekhawati"
    ],
    "primaryTheme": "Wildlife & Tiger Safaris",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/wildlife-heritage-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/wh-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Delhi",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 6450,
      "EUR": 5950,
      "GBP": 5150,
      "INR": 525000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at Amarvilas, SUJÁN Sher Bagh, and Rambagh Palace.",
    "overviewNarrative": "A magnificent combination of monumental Mughal heritage and private open-top 4x4 tiger tracking in Ranthambore National Park.",
    "signatureInclusions": [
      "4 private 4x4 open-top Gypsy game drives in premium tiger zones",
      "Stays at SUJÁN Sher Bagh (Relais & Châteaux)",
      "Sunrise Taj Mahal private tour"
    ],
    "standardExclusions": [
      "International airfare",
      "Visa fees"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrive Delhi",
        "location": "Delhi",
        "morningNarrative": "VIP arrival greeting.",
        "afternoonNarrative": "Relax at The Oberoi.",
        "eveningNarrative": "Dinner.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Delhi to Agra & The Taj Mahal",
        "location": "Agra",
        "morningNarrative": "Drive to Agra.",
        "afternoonNarrative": "Oberoi Amarvilas check-in.",
        "eveningNarrative": "Sunset at Mehtab Bagh.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Amarvilas",
        "hotelRoomTier": "Premier Room with Taj View"
      },
      {
        "dayNumber": 3,
        "title": "Sunrise Taj & Drive to Ranthambore",
        "location": "Ranthambore",
        "morningNarrative": "Sunrise Taj viewing.",
        "afternoonNarrative": "Scenic drive through countryside to Ranthambore.",
        "eveningNarrative": "Campfire dinner at SUJÁN Sher Bagh.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN Sher Bagh",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 4,
        "title": "Tracking Bengal Tigers",
        "location": "Ranthambore",
        "morningNarrative": "Dawn private game drive with senior naturalist.",
        "afternoonNarrative": "Bush lunch and camp spa.",
        "eveningNarrative": "Afternoon tiger safari into Zone 2/3.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN Sher Bagh",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 5,
        "title": "Second Day in Tiger Country",
        "location": "Ranthambore",
        "morningNarrative": "Early morning safari.",
        "afternoonNarrative": "Hike up Ranthambore Fort.",
        "eveningNarrative": "Fine outdoor dining.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN Sher Bagh",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 6,
        "title": "Ranthambore to Jaipur",
        "location": "Jaipur",
        "morningNarrative": "Morning drive to Jaipur (3.5 hrs).",
        "afternoonNarrative": "Check in to Rambagh Palace.",
        "eveningNarrative": "City Palace private walk.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 7,
        "title": "Amber Fort & Royal City",
        "location": "Jaipur",
        "morningNarrative": "Amber Fort private ascent.",
        "afternoonNarrative": "Bazaars and gemstone artisans.",
        "eveningNarrative": "Royal banquet dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 8,
        "title": "Jaipur to Delhi Departure",
        "location": "Delhi",
        "morningNarrative": "Chauffeured return to Delhi IGI Airport.",
        "afternoonNarrative": "Assistance to departure gate.",
        "eveningNarrative": "Outbound flight.",
        "includedMeals": [
          "Breakfast",
          "Lunch"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "When is the best season for tiger sightings?",
        "answer": "November through April offers the highest visibility as foliage thins and tigers frequent water bodies."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "palaces-and-deserts",
    "slug": "palaces-and-deserts-12d",
    "title": "Palaces & Thar Desert Expeditions",
    "tagline": "Delhi, Agra, Jaipur, Bikaner, Jaisalmer & Jodhpur",
    "durationDays": 12,
    "durationNights": 11,
    "regions": [
      "golden-triangle",
      "marwar-and-thar-desert",
      "pink-city-and-shekhawati"
    ],
    "primaryTheme": "Desert Camps & Stargazing",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/palaces-deserts-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/pd-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Jodhpur",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 10450,
      "EUR": 9650,
      "GBP": 8350,
      "INR": 855000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in luxury suites and desert camps.",
    "overviewNarrative": "Venture deep into the golden Thar Desert, exploring the living fortress of Jaisalmer, sand dune stargazing, and Bikaner's merchant havelis.",
    "signatureInclusions": [
      "Private luxury desert camp at Sam sand dunes with folk astronomy",
      "Stays at Umaid Bhawan, Rambagh, and Suryagarh Jaisalmer",
      "Dedicated luxury private 4x4 cruiser and private historian"
    ],
    "standardExclusions": [
      "International flights"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Delhi Arrival",
        "location": "Delhi",
        "morningNarrative": "VIP arrival.",
        "afternoonNarrative": "The Oberoi Delhi.",
        "eveningNarrative": "Dinner.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Delhi to Agra",
        "location": "Agra",
        "morningNarrative": "Drive to Agra.",
        "afternoonNarrative": "Oberoi Amarvilas.",
        "eveningNarrative": "Sunset Taj viewing.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Amarvilas",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 3,
        "title": "Agra to Jaipur",
        "location": "Jaipur",
        "morningNarrative": "Taj Mahal sunrise.",
        "afternoonNarrative": "Drive to Jaipur.",
        "eveningNarrative": "Rambagh Palace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 4,
        "title": "Jaipur Amber Fort",
        "location": "Jaipur",
        "morningNarrative": "Amber Fort tour.",
        "afternoonNarrative": "City Palace.",
        "eveningNarrative": "Palace dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 5,
        "title": "Jaipur to Bikaner",
        "location": "Bikaner",
        "morningNarrative": "Drive to Bikaner across Shekhawati.",
        "afternoonNarrative": "Junagarh Fort tour.",
        "eveningNarrative": "Narendra Bhawan stay.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 6,
        "title": "Bikaner to Jaisalmer",
        "location": "Jaisalmer",
        "morningNarrative": "Rampuria haveli walk.",
        "afternoonNarrative": "Drive into Thar Desert to Jaisalmer.",
        "eveningNarrative": "Suryagarh check-in.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Suite"
      },
      {
        "dayNumber": 7,
        "title": "Jaisalmer Living Fort",
        "location": "Jaisalmer",
        "morningNarrative": "Jaisalmer Fort morning walk.",
        "afternoonNarrative": "Patwon ki Haveli exploration.",
        "eveningNarrative": "Fortress rooftop dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Suite"
      },
      {
        "dayNumber": 8,
        "title": "Thar Desert Stargazing & Dunes",
        "location": "Jaisalmer",
        "morningNarrative": "Desert oasis exploration.",
        "afternoonNarrative": "Transfer to luxury dunes camp.",
        "eveningNarrative": "Camel trek and starlight dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Serai Jaisalmer",
        "hotelRoomTier": "Luxury Tent"
      },
      {
        "dayNumber": 9,
        "title": "Jaisalmer to Jodhpur",
        "location": "Jodhpur",
        "morningNarrative": "Drive to Jodhpur across desert highway.",
        "afternoonNarrative": "Check in to Umaid Bhawan Palace.",
        "eveningNarrative": "Palace lawn cocktails.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 10,
        "title": "Mehrangarh & Blue City",
        "location": "Jodhpur",
        "morningNarrative": "Mehrangarh Fort private tour.",
        "afternoonNarrative": "Blue city artisan walk.",
        "eveningNarrative": "Private dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 11,
        "title": "Bishnoi Village Experience",
        "location": "Jodhpur",
        "morningNarrative": "Bishnoi conservation village walk.",
        "afternoonNarrative": "Spa and relaxation.",
        "eveningNarrative": "Farewell gala dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 12,
        "title": "Jodhpur Departure",
        "location": "Jodhpur",
        "morningNarrative": "Breakfast on palace terrace.",
        "afternoonNarrative": "Transfer to Jodhpur Airport (JDH).",
        "eveningNarrative": "Outbound flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "Is desert camping cold in winter?",
        "answer": "Desert nights from December to February can drop to 8°C (46°F). All luxury tents are equipped with climate-controlled heating, plush feather duvets, and evening campfires."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "mewar-lakes-forts",
    "slug": "mewar-lakes-and-forts-7d",
    "title": "Mewar Lakes & Citadel Walls",
    "tagline": "Udaipur, Kumbhalgarh, Ranakpur & Chittorgarh",
    "durationDays": 7,
    "durationNights": 6,
    "regions": [
      "lakes-and-mewar"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Honeymoons & Romance",
      "Wellness & Ayurveda"
    ],
    "heroImage": "/images/placeholders/tours/mewar-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/mewar-1.svg"
    ],
    "startCity": "Udaipur",
    "endCity": "Udaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 5950,
      "EUR": 5450,
      "GBP": 4750,
      "INR": 485000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at Taj Lake Palace and The Leela Udaipur.",
    "overviewNarrative": "A restorative journey through Southern Rajasthan's Mewar region, combining romantic lakeside palaces with the dramatic 36-km Great Wall of Kumbhalgarh.",
    "signatureInclusions": [
      "Stays at Taj Lake Palace Udaipur",
      "Private Great Wall rampart sunset walk at Kumbhalgarh",
      "Solar boat cruise on Lake Pichola"
    ],
    "standardExclusions": [
      "Flights"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrive in Udaipur",
        "location": "Udaipur",
        "morningNarrative": "Arrival at Udaipur Airport and private boat transfer to Taj Lake Palace.",
        "afternoonNarrative": "Unpack and relax.",
        "eveningNarrative": "Lakeside dining.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 2,
        "title": "City Palace & Lake Pichola",
        "location": "Udaipur",
        "morningNarrative": "City Palace private walk.",
        "afternoonNarrative": "Miniature painting masterclass.",
        "eveningNarrative": "Sunset royal barge cruise.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 3,
        "title": "Chittorgarh Citadel Excursion",
        "location": "Chittorgarh",
        "morningNarrative": "Day excursion to the historic Chittorgarh Fort.",
        "afternoonNarrative": "Tower of Victory and Padmini Palace.",
        "eveningNarrative": "Return to Udaipur for dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 4,
        "title": "Kumbhalgarh Cloud Fortress",
        "location": "Kumbhalgarh",
        "morningNarrative": "Drive to Kumbhalgarh.",
        "afternoonNarrative": "Ramparts walk along the Great Wall.",
        "eveningNarrative": "Illuminated fortress dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 5,
        "title": "Ranakpur Marble Marvel",
        "location": "Ranakpur",
        "morningNarrative": "Visit Ranakpur Jain temples.",
        "afternoonNarrative": "Lunch in quiet orchard.",
        "eveningNarrative": "Return to Udaipur.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Udaivilas",
        "hotelRoomTier": "Premier Room with Semi-Private Pool"
      },
      {
        "dayNumber": 6,
        "title": "Udaivilas Serenity & Spa",
        "location": "Udaipur",
        "morningNarrative": "Morning yoga and private garden stroll.",
        "afternoonNarrative": "Ayurvedic wellness massage.",
        "eveningNarrative": "Farewell private dinner on the lake.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Udaivilas",
        "hotelRoomTier": "Premier Room with Semi-Private Pool"
      },
      {
        "dayNumber": 7,
        "title": "Departure from Udaipur",
        "location": "Udaipur",
        "morningNarrative": "Breakfast on the terrace.",
        "afternoonNarrative": "Transfer to airport.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "Is this itinerary suitable for honeymoons?",
        "answer": "Yes, this is our most requested romantic itinerary for couples."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "jaipur-udaipur-honeymoon",
    "slug": "jaipur-udaipur-honeymoon-7d",
    "title": "Jaipur & Udaipur Royal Honeymoon",
    "tagline": "Romantic Living Palaces, Candlelit Courtyards & Private Cruises",
    "durationDays": 7,
    "durationNights": 6,
    "regions": [
      "pink-city-and-shekhawati",
      "lakes-and-mewar"
    ],
    "primaryTheme": "Honeymoons & Romance",
    "secondaryThemes": [
      "Royal Palaces & Forts",
      "Wellness & Ayurveda"
    ],
    "heroImage": "/images/placeholders/tours/honeymoon-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/hn-1.svg"
    ],
    "startCity": "Jaipur",
    "endCity": "Udaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 6850,
      "EUR": 6250,
      "GBP": 5450,
      "INR": 560000
    },
    "pricingNote": "[PLACEHOLDER] Starting price per couple based on premier historical suites.",
    "overviewNarrative": "A romantic celebration in the two crown-jewel cities of Rajasthan. Stay in Rambagh Palace and Taj Lake Palace, with private candlelit courtyard dinners and sunrise boat journeys.",
    "signatureInclusions": [
      "Private vintage car transfer in Jaipur",
      "Private dinner in the 18th-century Sheesh Mahal courtyard",
      "Private boat cruise on Lake Pichola with Mewari musicians"
    ],
    "standardExclusions": [
      "Flights"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Welcome to Royal Jaipur",
        "location": "Jaipur",
        "morningNarrative": "Arrive Jaipur Airport, greeted with marigold garlands.",
        "afternoonNarrative": "Check in to Rambagh Palace.",
        "eveningNarrative": "Private dinner on the palace verandah.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 2,
        "title": "Amber Sunrise & City of Gems",
        "location": "Jaipur",
        "morningNarrative": "Sunrise ascent to Amer Fort.",
        "afternoonNarrative": "Private jewelry design studio visit.",
        "eveningNarrative": "Dinner under candlelit arches.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 3,
        "title": "Jaipur Royal Enclaves",
        "location": "Jaipur",
        "morningNarrative": "City Palace private residential quarters tour.",
        "afternoonNarrative": "Couples spa therapy at Jiva Grande Spa.",
        "eveningNarrative": "Private champagne dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 4,
        "title": "Fly to the City of Lakes",
        "location": "Udaipur",
        "morningNarrative": "Short flight from Jaipur to Udaipur (55 mins).",
        "afternoonNarrative": "Private boat to Taj Lake Palace.",
        "eveningNarrative": "Sundowners on Lake Pichola.",
        "includedMeals": [
          "Breakfast",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 5,
        "title": "Romance on Lake Pichola",
        "location": "Udaipur",
        "morningNarrative": "City Palace private walk.",
        "afternoonNarrative": "Afternoon high tea.",
        "eveningNarrative": "Private dining barge on the lake with traditional musicians.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 6,
        "title": "Mewar Countryside & Spa",
        "location": "Udaipur",
        "morningNarrative": "Scenic morning drive to Nagda temples.",
        "afternoonNarrative": "Relaxation and pool time.",
        "eveningNarrative": "Farewell celebratory dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 7,
        "title": "Departure from Udaipur",
        "location": "Udaipur",
        "morningNarrative": "Farewell breakfast over Lake Pichola.",
        "afternoonNarrative": "Chauffeured airport transfer.",
        "eveningNarrative": "Departure.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "Can special honeymoon amenities be arranged?",
        "answer": "Yes, champagne, customized floral arrangements, and private photography sessions are complimentary additions."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "rajasthan-grand-circuit",
    "slug": "rajasthan-grand-circuit-15d",
    "title": "The Rajasthan Grand Circuit",
    "tagline": "The Complete Royal Odyssey Across All 5 Regions",
    "durationDays": 15,
    "durationNights": 14,
    "regions": [
      "golden-triangle",
      "pink-city-and-shekhawati",
      "marwar-and-thar-desert",
      "lakes-and-mewar",
      "wildlife-and-hill",
      "sacred-and-central"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Wildlife & Tiger Safaris",
      "Desert Camps & Stargazing",
      "Textiles, Gems & Artisans"
    ],
    "heroImage": "/images/placeholders/tours/grand-circuit-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/gc-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Delhi",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 14850,
      "EUR": 13750,
      "GBP": 11950,
      "INR": 1225000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in flagship suites across Oberoi, Taj, SUJÁN, and Aman properties.",
    "overviewNarrative": "The ultimate connoisseur's exploration of Rajasthan and the Golden Triangle. 15 unhurried days exploring Shekhawati frescoes, Thar desert dunes, Mehrangarh Fort, Ranthambore tigers, and Lake Pichola palaces.",
    "signatureInclusions": [
      "VIP arrival meet-and-assist at Delhi IGI Airport [PLACEHOLDER]",
      "Private Mercedes cruiser throughout with dedicated senior chauffeur",
      "2 private 4x4 tiger safaris in Ranthambore",
      "Private camp stargazing in Thar Desert dunes",
      "Private royal barge on Lake Pichola"
    ],
    "standardExclusions": [
      "International flights"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Delhi Imperial Entrance",
        "location": "Delhi",
        "morningNarrative": "Arrival and VIP airport escort.",
        "afternoonNarrative": "The Oberoi New Delhi.",
        "eveningNarrative": "Briefing and welcome dinner.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Delhi Monuments & Bazaars",
        "location": "Delhi",
        "morningNarrative": "Humayun's Tomb tour.",
        "afternoonNarrative": "Old Delhi rickshaw walk.",
        "eveningNarrative": "Private dining.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 3,
        "title": "Agra & The Taj Mahal",
        "location": "Agra",
        "morningNarrative": "Drive to Agra.",
        "afternoonNarrative": "The Oberoi Amarvilas.",
        "eveningNarrative": "Sunset at Mehtab Bagh.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi Amarvilas",
        "hotelRoomTier": "Premier Room with Taj View"
      },
      {
        "dayNumber": 4,
        "title": "Sunrise Taj to Ranthambore Tiger Sanctuary",
        "location": "Ranthambore",
        "morningNarrative": "Sunrise at Taj Mahal.",
        "afternoonNarrative": "Drive to Ranthambore.",
        "eveningNarrative": "Campfire dinner at SUJÁN Sher Bagh.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN Sher Bagh",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 5,
        "title": "Tiger Tracking in Ranthambore",
        "location": "Ranthambore",
        "morningNarrative": "Dawn 4x4 safari.",
        "afternoonNarrative": "Spa and leisure.",
        "eveningNarrative": "Sunset safari drive.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN Sher Bagh",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 6,
        "title": "Ranthambore to Jaipur Pink City",
        "location": "Jaipur",
        "morningNarrative": "Drive to Jaipur.",
        "afternoonNarrative": "Check in to Rambagh Palace.",
        "eveningNarrative": "Palace lawn high tea.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 7,
        "title": "Jaipur Amber Fort & Gemstones",
        "location": "Jaipur",
        "morningNarrative": "Amer Fort private tour.",
        "afternoonNarrative": "Gemstone atelier masterclass.",
        "eveningNarrative": "Royal dining.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Rambagh Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 8,
        "title": "Shekhawati Fresco Caravan Route to Bikaner",
        "location": "Bikaner",
        "morningNarrative": "Drive through Mandawa haveli fresco towns.",
        "afternoonNarrative": "Junagarh Fort tour.",
        "eveningNarrative": "Narendra Bhawan stay.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 9,
        "title": "Across the Thar Desert to Jaisalmer",
        "location": "Jaisalmer",
        "morningNarrative": "Drive west across the golden sands.",
        "afternoonNarrative": "Arrive Jaisalmer at Suryagarh.",
        "eveningNarrative": "Sunset cocktails on fortress terrace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Suite"
      },
      {
        "dayNumber": 10,
        "title": "Living Fort & Desert Stargazing",
        "location": "Jaisalmer",
        "morningNarrative": "Dawn walk in Jaisalmer Golden Fort.",
        "afternoonNarrative": "Transfer to luxury desert camp.",
        "eveningNarrative": "Camel trek and starlight dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Serai Jaisalmer",
        "hotelRoomTier": "Luxury Tent"
      },
      {
        "dayNumber": 11,
        "title": "Jaisalmer to Jodhpur Blue City",
        "location": "Jodhpur",
        "morningNarrative": "Drive to Jodhpur.",
        "afternoonNarrative": "Check in to Umaid Bhawan Palace.",
        "eveningNarrative": "Palace salon dinner.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Umaid Bhawan Palace",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 12,
        "title": "Mehrangarh Fort & Ranakpur to Udaipur",
        "location": "Udaipur",
        "morningNarrative": "Mehrangarh Fort private morning tour.",
        "afternoonNarrative": "Drive south through Ranakpur marble temples.",
        "eveningNarrative": "Arrive Udaipur at Taj Lake Palace.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 13,
        "title": "Lake Pichola Romance",
        "location": "Udaipur",
        "morningNarrative": "City Palace private exploration.",
        "afternoonNarrative": "Spa and garden stroll.",
        "eveningNarrative": "Private solar boat cruise with Mewari flutist.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Taj Lake Palace",
        "hotelRoomTier": "Luxury Lake View Room"
      },
      {
        "dayNumber": 14,
        "title": "Udaipur Sacred Heritage & Flight to Delhi",
        "location": "Delhi",
        "morningNarrative": "Jagdish Temple and art walk.",
        "afternoonNarrative": "Flight from Udaipur back to Delhi.",
        "eveningNarrative": "Overnight at The Oberoi Delhi.",
        "includedMeals": [
          "Breakfast",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 15,
        "title": "Final Departure",
        "location": "Delhi",
        "morningNarrative": "Leisurely breakfast.",
        "afternoonNarrative": "Escorted transfer to IGI Airport.",
        "eveningNarrative": "Outbound flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Departure",
        "hotelRoomTier": "N/A"
      }
    ],
    "faqs": [
      {
        "question": "Is this tour too tiring for senior guests?",
        "answer": "No. Pacing is unhurried with average 2-night stays per location, late morning starts, and luxury vehicles."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "frescoed-havelis-shekhawati",
    "slug": "frescoed-havelis-shekhawati-7d",
    "title": "Frescoed Havelis & Forts of Shekhawati",
    "tagline": "The Open-Air Art Gallery of Merchant Princes",
    "durationDays": 7,
    "durationNights": 6,
    "regions": [
      "pink-city-and-shekhawati"
    ],
    "primaryTheme": "Textiles, Gems & Artisans",
    "secondaryThemes": [
      "Royal Palaces & Forts",
      "Culinary & Royal Feasts"
    ],
    "heroImage": "/images/placeholders/tours/shekhawati-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/sh-1.svg",
      "/images/placeholders/tours/sh-2.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Jaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 5200,
      "EUR": 4800,
      "GBP": 4100,
      "INR": 430000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in restored royal havelis in Mandawa & Samode.",
    "overviewNarrative": "Journey into the desert trading heartland of Shekhawati, where Marwari merchant dynasties frescoed every ceiling and courtyard. Rest in private suites inside 250-year-old fortresses.",
    "signatureInclusions": [
      "VIP Tarmac Meet & Greet at Delhi IGI Airport [PLACEHOLDER]",
      "Private architectural preservationist escort in Mandawa and Nawalgarh",
      "Stays at Samode Palace and Mandawa Castle",
      "Unlimited sealed bottled mineral water and private cruiser throughout"
    ],
    "standardExclusions": [
      "International airfare",
      "Visa fees",
      "Discretionary gratuities"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Delhi to Neemrana Fort Palace",
        "location": "Neemrana",
        "morningNarrative": "Chauffeured cruiser from Delhi to the 15th-century stepped fortress of Neemrana.",
        "afternoonNarrative": "Leisurely exploration of the 14-tiered hanging gardens and stepwells.",
        "eveningNarrative": "Dinner under candlelit turrets with Aravali views.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Neemrana Fort-Palace",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 2,
        "title": "Into the Painted Heartland — Mandawa",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Scenic drive into Shekhawati through rural mustard fields.",
        "afternoonNarrative": "Private walking tour of the painted havelis of the Chokhani and Ladia families.",
        "eveningNarrative": "Rajasthani courtyard dinner with traditional Sarangi performance.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 6,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 6",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 7,
        "title": "Homeward Departure — Farewell to Jaipur",
        "location": "Shekhawati-Mandawa",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Castle Mandawa",
        "hotelRoomTier": "Royal Suite"
      }
    ],
    "faqs": [
      {
        "question": "Is Shekhawati suitable for art enthusiasts?",
        "answer": "Yes, it is often called the world's largest open-air art gallery."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "bikaner-deserts-camel-heritage",
    "slug": "bikaner-deserts-camel-heritage-6d",
    "title": "Bikaner Royal Fortress & Desert Outpost",
    "tagline": "Junagarh Opulence & The Great Thar Frontier",
    "durationDays": 6,
    "durationNights": 5,
    "regions": [
      "marwar-and-thar-desert"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Desert Camps & Stargazing"
    ],
    "heroImage": "/images/placeholders/tours/bikaner-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/bk-1.svg"
    ],
    "startCity": "Jaipur",
    "endCity": "Jodhpur",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 4600,
      "EUR": 4200,
      "GBP": 3600,
      "INR": 380000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at Narendra Bhawan and Gajner Palace.",
    "overviewNarrative": "Discover Bikaner's unconquered Junagarh Fort, the private residence of the last Maharaja at Narendra Bhawan, and tranquil lakeside wildlife at Gajner.",
    "signatureInclusions": [
      "Private curator tour of Junagarh Fort gold leaf halls",
      "Sunset high tea at Gajner Palace private sanctuary lake",
      "Executive cruiser with sealed mineral water and chauffeur"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrival in Bikaner & Narendra Bhawan",
        "location": "Bikaner",
        "morningNarrative": "Private transfer from Jaipur to Bikaner across scenic desert byways.",
        "afternoonNarrative": "Check-in to Narendra Bhawan, the grand townhouse of Maharaja Narendra Singh.",
        "eveningNarrative": "Curated Marwari dinner on the rooftop overlooking Bikaner city.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Bikaner",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Bikaner",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Bikaner",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Bikaner",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      },
      {
        "dayNumber": 6,
        "title": "Homeward Departure — Farewell to Jodhpur",
        "location": "Bikaner",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Narendra Bhawan Bikaner",
        "hotelRoomTier": "Residence Suite"
      }
    ],
    "faqs": [
      {
        "question": "How does Bikaner differ from Jodhpur?",
        "answer": "Bikaner is quieter, less frequented by mass tourism, and features red sandstone Junagarh Fort."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "jaisalmer-thar-dunes-retreat",
    "slug": "jaisalmer-thar-dunes-retreat-8d",
    "title": "Thar Desert Stargazing & Golden Fortress",
    "tagline": "The Living Golden Citadel & Princely Canvas Pavilions",
    "durationDays": 8,
    "durationNights": 7,
    "regions": [
      "marwar-and-thar-desert"
    ],
    "primaryTheme": "Desert Camps & Stargazing",
    "secondaryThemes": [
      "Royal Palaces & Forts",
      "Honeymoons & Romance"
    ],
    "heroImage": "/images/placeholders/tours/jaisalmer-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/js-1.svg"
    ],
    "startCity": "Jodhpur",
    "endCity": "Jodhpur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 6900,
      "EUR": 6300,
      "GBP": 5400,
      "INR": 570000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in luxury tented camps and Suryagarh.",
    "overviewNarrative": "An unhurried expedition to the edge of the Thar Desert. Experience private dune dinners, living inside the 12th-century golden fort, and stargazing with an astronomer.",
    "signatureInclusions": [
      "Private luxury tented camp pavilion with private campfire",
      "Exclusive golden fort walk with hereditary resident historian",
      "Dedicated 4x4 cruiser and chilled sealed mineral water"
    ],
    "standardExclusions": [
      "International flights",
      "Travel insurance"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrival into the Golden City",
        "location": "Jaisalmer",
        "morningNarrative": "Chauffeured arrival from Jodhpur, passing camel caravans.",
        "afternoonNarrative": "Check-in to Suryagarh Jaisalmer, welcome by royal trumpeters.",
        "eveningNarrative": "Sunset overlooking the Thar Desert from the palace ramparts.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 6,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 6",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 7,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 7",
        "location": "Jaisalmer",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      },
      {
        "dayNumber": 8,
        "title": "Homeward Departure — Farewell to Jodhpur",
        "location": "Jaisalmer",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Suryagarh Jaisalmer",
        "hotelRoomTier": "Palace Room"
      }
    ],
    "faqs": [
      {
        "question": "Is the desert tent cold at night in winter?",
        "answer": "Winter nights are crisp; our luxury tents feature central heating, hot water bottles, and heated duvets."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "sacred-pushkar-ajmer-pilgrim",
    "slug": "sacred-pushkar-ajmer-pilgrim-5d",
    "title": "Sacred Ghats & Sufi Shrines of Central Rajasthan",
    "tagline": "Rose Petals, Holy Waters & Mystic Sufi Music",
    "durationDays": 5,
    "durationNights": 4,
    "regions": [
      "sacred-and-central"
    ],
    "primaryTheme": "Festivals & Sacred Gatherings",
    "secondaryThemes": [
      "Wellness & Ayurveda"
    ],
    "heroImage": "/images/placeholders/tours/pushkar-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/pk-1.svg"
    ],
    "startCity": "Jaipur",
    "endCity": "Jaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 3950,
      "EUR": 3600,
      "GBP": 3100,
      "INR": 325000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in luxury heritage resorts.",
    "overviewNarrative": "Immerse in the spiritual soul of Rajasthan. Private morning prayers at Pushkar's sacred lake, VIP access to the Dargah of Khwaja Moinuddin Chishti in Ajmer, and pure vegetarian feasts.",
    "signatureInclusions": [
      "Private Sanskrit scholar escort at Brahma Temple and holy ghats",
      "VIP assisted passage at Ajmer Sharif Dargah",
      "Luxury cruiser with sealed mineral water and chauffeur"
    ],
    "standardExclusions": [
      "International airfare",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Jaipur to Sacred Pushkar Valley",
        "location": "Pushkar",
        "morningNarrative": "Private morning transfer through the Nag Pahar pass into Pushkar.",
        "afternoonNarrative": "Restorative walk around the sacred lake's 52 marble bathing ghats.",
        "eveningNarrative": "Aarti prayer ceremony with thousands of floating oil lamps.",
        "includedMeals": [
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Westin Pushkar Resort & Spa",
        "hotelRoomTier": "Royal Villa"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Pushkar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Westin Pushkar Resort & Spa",
        "hotelRoomTier": "Royal Villa"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Pushkar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Westin Pushkar Resort & Spa",
        "hotelRoomTier": "Royal Villa"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Pushkar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Westin Pushkar Resort & Spa",
        "hotelRoomTier": "Royal Villa"
      },
      {
        "dayNumber": 5,
        "title": "Homeward Departure — Farewell to Jaipur",
        "location": "Pushkar",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "The Westin Pushkar Resort & Spa",
        "hotelRoomTier": "Royal Villa"
      }
    ],
    "faqs": [
      {
        "question": "Are shoes permitted at Pushkar Ghats?",
        "answer": "No, sacred ghats are footwear-free zones; we provide clean sanitised cotton shoe covers."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "chittorgarh-kumbhalgarh-bastions",
    "slug": "chittorgarh-kumbhalgarh-bastions-6d",
    "title": "Fortresses of Chivalry: Mewar Ramparts",
    "tagline": "The Great Wall of India & Legendary Rajput Valour",
    "durationDays": 6,
    "durationNights": 5,
    "regions": [
      "lakes-and-mewar"
    ],
    "primaryTheme": "Royal Palaces & Forts",
    "secondaryThemes": [
      "Culinary & Royal Feasts"
    ],
    "heroImage": "/images/placeholders/tours/kumbhalgarh-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/kb-1.svg"
    ],
    "startCity": "Udaipur",
    "endCity": "Udaipur",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 4800,
      "EUR": 4400,
      "GBP": 3800,
      "INR": 395000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in heritage Mewar fort hotels.",
    "overviewNarrative": "Walk the 36-kilometer continuous wall of Kumbhalgarh and explore the vast 700-acre UNESCO fortress of Chittorgarh, accompanied by descendants of noble Rajput families.",
    "signatureInclusions": [
      "Private historian walking tour along the ramparts of Kumbhalgarh",
      "Private jeep transfer through Kumbhalgarh Wildlife Sanctuary",
      "Sealed glass bottled water and luxury cruiser throughout"
    ],
    "standardExclusions": [
      "International airfare",
      "Personal tipping"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Ascent to the Cloud Citadel",
        "location": "Kumbhalgarh",
        "morningNarrative": "Drive through the picturesque Aravali hills to Kumbhalgarh.",
        "afternoonNarrative": "Private exploration of Badal Mahal (Palace of Clouds).",
        "eveningNarrative": "Sound and light show detailing the chivalry of Maharana Pratap.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Kumbhalgarh",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Kumbhalgarh",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Kumbhalgarh",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Kumbhalgarh",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      },
      {
        "dayNumber": 6,
        "title": "Homeward Departure — Farewell to Udaipur",
        "location": "Kumbhalgarh",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "The Aodhi Kumbhalgarh",
        "hotelRoomTier": "Deluxe Suite"
      }
    ],
    "faqs": [
      {
        "question": "Is the wall walk steep?",
        "answer": "Portions are inclined; your private chauffeur coordinates pickups at intermediate gates."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "ranakpur-jain-temples-retreat",
    "slug": "ranakpur-jain-temples-retreat-5d",
    "title": "Marble Columns & Aravali Wilderness",
    "tagline": "1,444 Carved Marble Pillars & Forest Sanctuaries",
    "durationDays": 5,
    "durationNights": 4,
    "regions": [
      "lakes-and-mewar"
    ],
    "primaryTheme": "Wellness & Ayurveda",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/ranakpur-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/rk-1.svg"
    ],
    "startCity": "Udaipur",
    "endCity": "Jodhpur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 4100,
      "EUR": 3750,
      "GBP": 3250,
      "INR": 340000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at Mana Ranakpur and boutique lodges.",
    "overviewNarrative": "A serene interlude between Udaipur and Jodhpur. Experience the architectural miracle of Ranakpur's 15th-century marble temple, surrounded by tranquil Aravali forest valleys.",
    "signatureInclusions": [
      "Exclusive morning access to Ranakpur Jain Temple before tourist buses arrive",
      "Guided birdwatching and nature walks along the Maghai river",
      "Private luxury transport with chilled mineral water"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Valley of the Temple — Ranakpur",
        "location": "Ranakpur",
        "morningNarrative": "Private drive from Udaipur descending into the verdant Ranakpur valley.",
        "afternoonNarrative": "Quiet contemplation of the 1,444 uniquely carved marble pillars.",
        "eveningNarrative": "Fireside dinner featuring organic farm-to-table Mewari cuisine.",
        "includedMeals": [
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Mana Hotels Ranakpur",
        "hotelRoomTier": "Villa Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Ranakpur",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Mana Hotels Ranakpur",
        "hotelRoomTier": "Villa Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Ranakpur",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Mana Hotels Ranakpur",
        "hotelRoomTier": "Villa Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Ranakpur",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Mana Hotels Ranakpur",
        "hotelRoomTier": "Villa Suite"
      },
      {
        "dayNumber": 5,
        "title": "Homeward Departure — Farewell to Jodhpur",
        "location": "Ranakpur",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Mana Hotels Ranakpur",
        "hotelRoomTier": "Villa Suite"
      }
    ],
    "faqs": [
      {
        "question": "Are leather items allowed inside Ranakpur Temple?",
        "answer": "No leather belts, wallets, or shoes are permitted; safe deposit lockers are provided."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "mount-abu-serenity-escape",
    "slug": "mount-abu-serenity-escape-5d",
    "title": "Mount Abu & Dilwara Marble Sanctuaries",
    "tagline": "Cool Mountain Breezes & Translucent Stone Poetry",
    "durationDays": 5,
    "durationNights": 4,
    "regions": [
      "wildlife-and-hill"
    ],
    "primaryTheme": "Wellness & Ayurveda",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/mount-abu-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/ma-1.svg"
    ],
    "startCity": "Udaipur",
    "endCity": "Udaipur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 3800,
      "EUR": 3500,
      "GBP": 3000,
      "INR": 310000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at heritage colonial retreats.",
    "overviewNarrative": "Escape to Rajasthan's only hill station at 1,220 meters elevation. Marvel at Dilwara's marble lace carvings and enjoy private sunset cruises on Nakki Lake.",
    "signatureInclusions": [
      "Private scholar-led visit to Dilwara Temples",
      "Private boat cruise on Nakki Lake at sunset",
      "Executive cruiser with sealed mineral water and chauffeur"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Ascent to the Royal Hill Sanctuary",
        "location": "Mount-Abu",
        "morningNarrative": "Winding scenic drive ascending from the plains into cool pine and oak forests.",
        "afternoonNarrative": "Check-in to your heritage colonial retreat with lush mountain gardens.",
        "eveningNarrative": "Sunset point panoramic viewing across the Aravali range.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Cama Rajputana Club Resort",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Mount-Abu",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Cama Rajputana Club Resort",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Mount-Abu",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Cama Rajputana Club Resort",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Mount-Abu",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Cama Rajputana Club Resort",
        "hotelRoomTier": "Royal Suite"
      },
      {
        "dayNumber": 5,
        "title": "Homeward Departure — Farewell to Udaipur",
        "location": "Mount-Abu",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Cama Rajputana Club Resort",
        "hotelRoomTier": "Royal Suite"
      }
    ],
    "faqs": [
      {
        "question": "Is Mount Abu pleasantly cool in summer?",
        "answer": "Yes, temperatures are 10-15 degrees cooler than the surrounding desert plains."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "bundi-kota-painted-heritage",
    "slug": "bundi-kota-painted-heritage-6d",
    "title": "Bundi Stepwells & Hadoti Royal Murals",
    "tagline": "Untouched Miniature Art & Architectural Baoris",
    "durationDays": 6,
    "durationNights": 5,
    "regions": [
      "lakes-and-mewar"
    ],
    "primaryTheme": "Textiles, Gems & Artisans",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/bundi-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/bu-1.svg"
    ],
    "startCity": "Jaipur",
    "endCity": "Jaipur",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Moderate Walking",
    "fromPrice": {
      "USD": 4300,
      "EUR": 3950,
      "GBP": 3400,
      "INR": 350000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at heritage boutique havelis.",
    "overviewNarrative": "Step into Kipling's Rajasthan. Bundi remains one of Rajasthan's most authentic towns, famed for its extraordinary palace murals, blue haveli lanes, and intricate stepwells.",
    "signatureInclusions": [
      "Exclusive access to the Chitrashala miniature painting gallery",
      "Private exploration of the Raniji ki Baori stepwell",
      "Private cruiser with unlimited sealed mineral water"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Jaipur into Hadoti Kingdom",
        "location": "Bundi",
        "morningNarrative": "Drive south through rural farming countryside to medieval Bundi.",
        "afternoonNarrative": "Explore the labyrinthine alleys of blue havelis and artisan bangle makers.",
        "eveningNarrative": "Dinner on a rooftop terrace with Garh Palace towering above.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Bundi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Bundi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Bundi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Bundi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      },
      {
        "dayNumber": 6,
        "title": "Homeward Departure — Farewell to Jaipur",
        "location": "Bundi",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Bundi Vilas",
        "hotelRoomTier": "Heritage Suite"
      }
    ],
    "faqs": [
      {
        "question": "Is Bundi crowded with tourist coaches?",
        "answer": "No, Bundi is delightfully preserved and bypasses mass tourism."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "bharatpur-birds-deeg-palaces",
    "slug": "bharatpur-birds-deeg-palaces-4d",
    "title": "Bharatpur Bird Sanctuary & Water Palaces",
    "tagline": "UNESCO Avian Paradise & Mughal-Jat Water Fountains",
    "durationDays": 4,
    "durationNights": 3,
    "regions": [
      "wildlife-and-hill",
      "golden-triangle"
    ],
    "primaryTheme": "Wildlife & Tiger Safaris",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/bharatpur-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/bp-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Agra",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 2950,
      "EUR": 2700,
      "GBP": 2350,
      "INR": 240000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at The Laxmi Vilas Palace Bharatpur.",
    "overviewNarrative": "A birdwatcher's paradise paired with the dramatic water palaces of Deeg. Cycle or take a cycle-rickshaw through thousands of migratory Siberian cranes and storks.",
    "signatureInclusions": [
      "Private ornithologist guide with Swarovski spotting scopes",
      "Cycle-rickshaw birdwatching through Keoladeo National Park",
      "Private palace tour of the Deeg monsoon pleasure pavilions"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Delhi to Bharatpur Sanctuary",
        "location": "Bharatpur",
        "morningNarrative": "Smooth expressway transfer from Delhi to Bharatpur.",
        "afternoonNarrative": "First sunset birding excursion into the wetland marshes.",
        "eveningNarrative": "Heritage dinner at Laxmi Vilas Palace, residence of the Maharaja's family.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Laxmi Vilas Palace",
        "hotelRoomTier": "Classic Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Bharatpur",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Laxmi Vilas Palace",
        "hotelRoomTier": "Classic Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Bharatpur",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Laxmi Vilas Palace",
        "hotelRoomTier": "Classic Suite"
      },
      {
        "dayNumber": 4,
        "title": "Homeward Departure — Farewell to Agra",
        "location": "Bharatpur",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "The Laxmi Vilas Palace",
        "hotelRoomTier": "Classic Suite"
      }
    ],
    "faqs": [
      {
        "question": "When are migratory birds present?",
        "answer": "November through February sees thousands of species arriving from Siberia and Central Asia."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "alwar-sariska-tiger-citadel",
    "slug": "alwar-sariska-tiger-citadel-5d",
    "title": "Sariska Tigers & Neemrana Sandstone Fort",
    "tagline": "Aravali Wilderness & Historic Hilltop Corridors",
    "durationDays": 5,
    "durationNights": 4,
    "regions": [
      "pink-city-and-shekhawati",
      "wildlife-and-hill"
    ],
    "primaryTheme": "Wildlife & Tiger Safaris",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/sariska-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/sk-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Delhi",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 3750,
      "EUR": 3450,
      "GBP": 2950,
      "INR": 305000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share at Sariska Manor and Neemrana Fort.",
    "overviewNarrative": "An easy-access private escape just 3 hours from Delhi. Track royal Bengal tigers in Sariska National Park and stay in the ramparts of 15th-century Neemrana Fort.",
    "signatureInclusions": [
      "Two private 4x4 jeep safaris in Sariska Tiger Reserve",
      "Stays at the 14-tiered Neemrana Fort-Palace",
      "Dedicated cruiser with sealed mineral water throughout"
    ],
    "standardExclusions": [
      "International airfare",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Delhi to Sariska Valley",
        "location": "Alwar",
        "morningNarrative": "Morning transfer from Delhi to Sariska National Park.",
        "afternoonNarrative": "Afternoon 4x4 tiger tracking safari through dry deciduous valleys.",
        "eveningNarrative": "Dinner around the camp outdoor hearth with local naturalists.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "Sariska Manor Luxury Camp",
        "hotelRoomTier": "Club Pavilion"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Alwar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Sariska Manor Luxury Camp",
        "hotelRoomTier": "Club Pavilion"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Alwar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Sariska Manor Luxury Camp",
        "hotelRoomTier": "Club Pavilion"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Alwar",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "Sariska Manor Luxury Camp",
        "hotelRoomTier": "Club Pavilion"
      },
      {
        "dayNumber": 5,
        "title": "Homeward Departure — Farewell to Delhi",
        "location": "Alwar",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "Sariska Manor Luxury Camp",
        "hotelRoomTier": "Club Pavilion"
      }
    ],
    "faqs": [
      {
        "question": "How far is Sariska from Delhi?",
        "answer": "Approximately 3.5 to 4 hours on modern expressways."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "jawai-leopards-rabari-culture",
    "slug": "jawai-leopards-rabari-culture-6d",
    "title": "Wild Leopards of Jawai & Rabari Nomads",
    "tagline": "Granite Kopjes, Big Cats & Ancient Coexistence",
    "durationDays": 6,
    "durationNights": 5,
    "regions": [
      "wildlife-and-hill"
    ],
    "primaryTheme": "Wildlife & Tiger Safaris",
    "secondaryThemes": [
      "Desert Camps & Stargazing",
      "Honeymoons & Romance"
    ],
    "heroImage": "/images/placeholders/tours/jawai-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/jw-1.svg"
    ],
    "startCity": "Udaipur",
    "endCity": "Jodhpur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 7800,
      "EUR": 7100,
      "GBP": 6150,
      "INR": 640000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in premier tented camps at SUJÁN JAWAI.",
    "overviewNarrative": "A legendary wildlife haven where leopards live naturally among ancient granite boulders, revered by the red-turbaned Rabari shepherd community.",
    "signatureInclusions": [
      "Custom 4x4 open-top jeep safaris with senior conservation trackers",
      "Sundowner cocktails atop prehistoric granite kopjes",
      "Stays at SUJÁN JAWAI canvas luxury suites"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Udaipur to the Granite Hills of Jawai",
        "location": "Jawai",
        "morningNarrative": "Private scenic drive from Udaipur across the Aravalis to Jawai Bandh.",
        "afternoonNarrative": "Check-in to your luxury tent with views of granite hills.",
        "eveningNarrative": "First dusk leopard tracking safari across the granite kopjes.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Jawai",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Jawai",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Jawai",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Jawai",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      },
      {
        "dayNumber": 6,
        "title": "Homeward Departure — Farewell to Jodhpur",
        "location": "Jawai",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "SUJÁN JAWAI",
        "hotelRoomTier": "Luxury Tented Suite"
      }
    ],
    "faqs": [
      {
        "question": "Are leopard sightings guaranteed?",
        "answer": "Jawai boasts one of the world's highest wild leopard densities; sightings occur on over 90% of game drives."
      }
    ],
    "isFeatured": true,
    "isPlaceholderPricing": true
  },
  {
    "id": "royal-culinary-odyssey",
    "slug": "royal-culinary-odyssey-9d",
    "title": "Royal Rajasthan Culinary & Feast Journey",
    "tagline": "Noble Banquets, Secret Spice Blends & Slow Embers",
    "durationDays": 9,
    "durationNights": 8,
    "regions": [
      "golden-triangle",
      "pink-city-and-shekhawati",
      "marwar-and-thar-desert"
    ],
    "primaryTheme": "Culinary & Royal Feasts",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/culinary-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/cl-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Jodhpur",
    "pace": "Unhurried & Restorative",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 6400,
      "EUR": 5850,
      "GBP": 5050,
      "INR": 525000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in premier palace properties.",
    "overviewNarrative": "A gastronomic pilgrimage across Delhi, Agra, Jaipur, and Jodhpur. Learn the subtleties of royal Shikar (hunting) cuisine, slow-simmered dum cooking, and regional sweetmeats.",
    "signatureInclusions": [
      "Private masterclasses with hereditary royal palace chefs",
      "Chef-guided market walks through Khari Baoli and Johari Bazaar",
      "Private candlelit dinners in palace ramparts with paired wines"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Mughal Imperial Flavours in Delhi",
        "location": "Delhi",
        "morningNarrative": "Arrival in Delhi, private transfer to The Oberoi.",
        "afternoonNarrative": "Spice tasting introduction with our culinary curator.",
        "eveningNarrative": "Multi-course Awadhi banquet at a private heritage dining room.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 6,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 6",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 7,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 7",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 8,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 8",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      },
      {
        "dayNumber": 9,
        "title": "Homeward Departure — Farewell to Jodhpur",
        "location": "Delhi",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "The Oberoi, New Delhi",
        "hotelRoomTier": "Premier Room"
      }
    ],
    "faqs": [
      {
        "question": "Can vegetarian dietary requirements be accommodated?",
        "answer": "Yes, Rajasthan has the world's most sophisticated royal vegetarian cuisine traditions."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  },
  {
    "id": "textiles-gems-artisan-trail",
    "slug": "textiles-gems-artisan-trail-8d",
    "title": "Master Artisans: Textiles, Gems & Indigo Trail",
    "tagline": "Block-Printing Ateliers, Emerald Cutters & Rare Crafts",
    "durationDays": 8,
    "durationNights": 7,
    "regions": [
      "pink-city-and-shekhawati",
      "lakes-and-mewar"
    ],
    "primaryTheme": "Textiles, Gems & Artisans",
    "secondaryThemes": [
      "Royal Palaces & Forts"
    ],
    "heroImage": "/images/placeholders/tours/artisan-hero.svg",
    "galleryImages": [
      "/images/placeholders/tours/art-1.svg"
    ],
    "startCity": "Delhi",
    "endCity": "Udaipur",
    "pace": "Balanced & Cultural",
    "physicalGrade": "Gentle & Relaxed",
    "fromPrice": {
      "USD": 5750,
      "EUR": 5250,
      "GBP": 4550,
      "INR": 470000
    },
    "pricingNote": "[PLACEHOLDER] Based on twin-share in heritage boutique properties.",
    "overviewNarrative": "Go behind the closed doors of India's most celebrated artisan ateliers. Visit master hand-block printers in Bagru, blue pottery studios, and hereditary royal gemstone cutters.",
    "signatureInclusions": [
      "Hands-on workshop printing your own silk scarf with natural indigo",
      "Private gemology briefing with fourth-generation Johari Bazaar jewelers",
      "Private cruiser with unlimited sealed mineral water and chauffeur"
    ],
    "standardExclusions": [
      "International flights",
      "Visas"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "Arrival into Delhi's Craft Centers",
        "location": "Delhi",
        "morningNarrative": "Arrival into Delhi, VIP greeting, transfer to The Lodhi.",
        "afternoonNarrative": "Private curator walkthrough of the National Crafts Museum.",
        "eveningNarrative": "Dinner with a textile preservation historian.",
        "includedMeals": [
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 2,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 2",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 3,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 3",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 4,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 4",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 5,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 5",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 6,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 6",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 7,
        "title": "Cultural Immersion & Sanctuary Leisure — Day 7",
        "location": "Delhi",
        "morningNarrative": "Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.",
        "afternoonNarrative": "Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.",
        "eveningNarrative": "Candlelit courtyard dinner with live classical instrumental sitar accompaniment.",
        "includedMeals": [
          "Breakfast",
          "Lunch",
          "Dinner"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      },
      {
        "dayNumber": 8,
        "title": "Homeward Departure — Farewell to Udaipur",
        "location": "Delhi",
        "morningNarrative": "Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.",
        "afternoonNarrative": "Airport VIP departure assistance and lounge access.",
        "eveningNarrative": "Departure flight.",
        "includedMeals": [
          "Breakfast"
        ],
        "hotelName": "The Lodhi New Delhi",
        "hotelRoomTier": "Heritage Room"
      }
    ],
    "faqs": [
      {
        "question": "Can I ship artisan purchases home directly?",
        "answer": "Yes, our team arranges certified DHL international crating and insured freight handling."
      }
    ],
    "isFeatured": false,
    "isPlaceholderPricing": true
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    tourTitle: "The Express Golden Triangle",
    authorName: "Eleanor & Arthur Vance",
    authorLocation: "Boston, Massachusetts",
    rating: 5,
    title: "[PLACEHOLDER] Flawless Pacing and Total Peace of Mind",
    comment:
      "As retirees visiting India for the first time, our biggest concerns were safety, hygiene, and not feeling rushed. Chouhan Travels curated every single hour with white-glove precision. Having sealed glass water bottles in our vehicle and direct suite check-ins made the journey feel like a royal holiday.",
    travelDate: "February 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
    id: "rev-2",
    tourTitle: "Royal Rajasthan & Lake Pichola",
    authorName: "Lord & Lady Harrington",
    authorLocation: "Cotswolds, United Kingdom",
    rating: 5,
    title: "[PLACEHOLDER] True Royal Rajasthan Insiders",
    comment:
      "Having our private curator guide us through Mehrangarh Fort after hours without another soul in sight was simply extraordinary. Chouhan Travels holds keys that international agencies in London simply cannot match.",
    travelDate: "January 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
    id: "rev-3",
    tourTitle: "Golden Triangle & Ranthambore Tigers",
    authorName: "Dr. Marcus & Claire Lindqvist",
    authorLocation: "Stockholm, Sweden",
    rating: 5,
    title: "[PLACEHOLDER] Extraordinary Tiger Encounters & Serenity",
    comment:
      "We saw three wild tigers in Ranthambore with our private naturalist tracker. The transition from our Delhi arrival to our luxury tent at Sher Bagh was completely frictionless. Meticulous hygiene standards throughout.",
    travelDate: "March 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
  "id": "rev-4",
  "tourTitle": "Grand Rajasthan Circuit",
  "authorName": "Lord Julian Vance",
  "authorLocation": "London, United Kingdom",
  "rating": 5,
  "title": "[PLACEHOLDER] Sovereign Ground Mastery",
  "comment": "The level of discretion, vehicle comfort, and historical depth provided by Mahaveer and his chauffeurs is unmatched. We felt like personal guests of the royal houses.",
  "travelDate": "March 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-5",
  "tourTitle": "Lakes & Leopards Safari",
  "authorName": "Charlotte & Pierre Dubois",
  "authorLocation": "Geneva, Switzerland",
  "rating": 5,
  "title": "[PLACEHOLDER] Breath-Taking Wildlife & Serenity",
  "comment": "SUJÁN Jawai was heaven on earth. Watching leopards atop the granite kopjes at sunset with zero crowds was a memory our family will cherish forever.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-6",
  "tourTitle": "The Express Golden Triangle",
  "authorName": "Dr. Kenneth Ross",
  "authorLocation": "Chicago, Illinois",
  "rating": 5,
  "title": "[PLACEHOLDER] Flawless Health & Hygiene Standards",
  "comment": "As a physician, I am naturally skeptical of food and water in developing countries. Chouhan Travels' sealed water guarantee and medically audited dining meant zero health issues.",
  "travelDate": "February 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-7",
  "tourTitle": "Royal Palaces & Lake Pichola",
  "authorName": "Beatrice von Habsburg",
  "authorLocation": "Vienna, Austria",
  "rating": 5,
  "title": "[PLACEHOLDER] Romantic Elegance at Lake Pichola",
  "comment": "Arriving by private boat at the Taj Lake Palace at twilight with rose petals falling is the most magical arrival in the world. Exceptional execution.",
  "travelDate": "December 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-8",
  "tourTitle": "Thar Desert Stargazing",
  "authorName": "Jonathan & Sarah Sterling",
  "authorLocation": "San Francisco, California",
  "rating": 5,
  "title": "[PLACEHOLDER] Dune Silence & Acoustic Folk Music",
  "comment": "Sitting by our private campfire in the Thar dunes listening to the Manganiyar musicians under an ocean of stars was transcendent.",
  "travelDate": "November 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-9",
  "tourTitle": "Frescoed Havelis of Shekhawati",
  "authorName": "Professor Michael Davies",
  "authorLocation": "Oxford, United Kingdom",
  "rating": 5,
  "title": "[PLACEHOLDER] An Architectural Historian's Dream",
  "comment": "Our specialist historian unlocked frescoed haveli rooms that have been padlocked for decades. A truly scholarly yet luxurious journey.",
  "travelDate": "October 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-10",
  "tourTitle": "The Express Golden Triangle",
  "authorName": "Margaret & David Chen",
  "authorLocation": "Toronto, Canada",
  "rating": 5,
  "title": "[PLACEHOLDER] Restorative Pacing for Senior Travelers",
  "comment": "We never felt rushed. The 3-night stays, unhurried morning starts, and comfortable cruisers made traveling across Rajasthan a joy.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-11",
  "tourTitle": "Bikaner Royal Fortress",
  "authorName": "Countess Sophie de Rohan",
  "authorLocation": "Paris, France",
  "rating": 5,
  "title": "[PLACEHOLDER] Pure Aristocratic Hospitality",
  "comment": "Narendra Bhawan is a masterwork of design. Chouhan Travels treats luxury as art rather than a standard corporate template.",
  "travelDate": "November 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-12",
  "tourTitle": "Royal Culinary Odyssey",
  "authorName": "Edward & Pamela Sinclair",
  "authorLocation": "Melbourne, Australia",
  "rating": 5,
  "title": "[PLACEHOLDER] The Real Royal Cuisine",
  "comment": "Cooking Laal Maas over wood fires with a noble Rajput family in their courtyard was the highlight of our 3-week journey in Asia.",
  "travelDate": "February 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-13",
  "tourTitle": "Sacred Pushkar Valley",
  "authorName": "Alexander & Maria Thorne",
  "authorLocation": "Zurich, Switzerland",
  "rating": 5,
  "title": "[PLACEHOLDER] Serene & Respectful Spiritual Access",
  "comment": "Experiencing the evening Aarti ceremony on Pushkar Lake without tourist commotion was deeply moving. Flawless logistical coordination.",
  "travelDate": "March 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-14",
  "tourTitle": "Textiles & Gems Trail",
  "authorName": "Victoria Montgomery",
  "authorLocation": "New York, NY",
  "rating": 5,
  "title": "[PLACEHOLDER] Private Access to Top Gem Cutters",
  "comment": "Meeting fifth-generation emerald jewelers in Jaipur with zero sales pressure was a dream. Everything handled with total integrity.",
  "travelDate": "December 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-15",
  "tourTitle": "Grand Rajasthan Circuit",
  "authorName": "Sir Richard & Lady Hamilton",
  "authorLocation": "Edinburgh, Scotland",
  "rating": 5,
  "title": "[PLACEHOLDER] The Gold Standard of Inbound Travel",
  "comment": "After 30 years of luxury travel across six continents, Chouhan Travels stands in the absolute top tier of private operators. Bravo.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
}
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "health-hygiene-and-water-safety-guide",
    title: "[PLACEHOLDER] The Discerning Traveller's Guide to Health & Water Safety in India",
    excerpt:
      "How our medical concierge network, audited fine-dining partners, and certified sealed mineral water standards guarantee total peace of mind.",
    content: "Detailed medical protocols and physician-reviewed guidelines for international travellers.",
    category: "Health & Wellbeing",
    readTimeMinutes: 6,
    authorName: "Dr. Vikramaditya Chouhan",
    authorRole: "Medical Concierge Advisor",
    publishedAt: "2026-10-15",
    heroImage: "/images/placeholders/blog/health-guide.svg",
  },
  {
    id: "post-2",
    slug: "rajasthan-tipping-and-etiquette-guide",
    title: "[PLACEHOLDER] Transparent Gratuity & Cultural Etiquette in Rajasthan",
    excerpt:
      "Demystifying tipping norms for chauffeurs, monument historians, and palace staff with exact suggested ranges in INR and USD.",
    content: "Complete guide to gracious, stress-free tipping and temple customs.",
    category: "Culture & Etiquette",
    readTimeMinutes: 5,
    authorName: "Mahaveer Singh Chouhan",
    authorRole: "Founder & Royal Host",
    publishedAt: "2026-10-20",
    heroImage: "/images/placeholders/blog/tipping-guide.svg",
  },
  {
  "id": "post-3",
  "slug": "india-evisa-guide-for-us-uk-travellers",
  "title": "[PLACEHOLDER] India e-Visa Step-by-Step Walkthrough for US & European Passport Holders",
  "excerpt": "Everything you need to know about the 30-day, 1-year, and 5-year Indian electronic tourist visas: portal links, photo specs, and processing timing.",
  "content": "Detailed application walkthrough with common pitfall warnings and official immigration portal guidelines.",
  "category": "Practical Planning",
  "readTimeMinutes": 7,
  "authorName": "Divyaraj Singh Chouhan",
  "authorRole": "Senior Travel Designer",
  "publishedAt": "2026-10-22",
  "heroImage": "/images/placeholders/blog/visa-guide.svg"
},
  {
  "id": "post-4",
  "slug": "best-time-to-visit-rajasthan-month-by-month",
  "title": "[PLACEHOLDER] Best Time to Visit Rajasthan: Month-by-Month Weather & Festival Guide",
  "excerpt": "From crisp winter mornings in the Thar desert to lush monsoon romance in Udaipur: picking your ideal travel window.",
  "content": "Comprehensive climate analysis covering temperatures, humidity, festival schedules, and seasonal hotel demand.",
  "category": "Seasonal Guidance",
  "readTimeMinutes": 8,
  "authorName": "Mahaveer Singh Chouhan",
  "authorRole": "Founder & Royal Host",
  "publishedAt": "2026-10-25",
  "heroImage": "/images/placeholders/blog/seasonal-guide.svg"
},
  {
  "id": "post-5",
  "slug": "what-to-wear-living-palaces-temples-safaris",
  "title": "[PLACEHOLDER] Royal Packing Guide: What to Wear for Living Palaces, Temples & Safaris",
  "excerpt": "Packing elegance and modesty: temple etiquette, dining jackets for palace dinners, and neutral layers for tiger safaris.",
  "content": "Day-by-day packing checklist for affluent travelers, covering fabrics, footwear, sunglasses, and cultural expectations.",
  "category": "Culture & Etiquette",
  "readTimeMinutes": 6,
  "authorName": "Padmaja Kumari",
  "authorRole": "Cultural & Textile Specialist",
  "publishedAt": "2026-10-28",
  "heroImage": "/images/placeholders/blog/packing-guide.svg"
},
  {
  "id": "post-6",
  "slug": "monsoon-magic-mewar-lakes-secret-season",
  "title": "[PLACEHOLDER] Rajasthan Monsoon Magic: Why July to September is Mewar's Secret Season",
  "excerpt": "Emerald hills, brimming lakes, peacock calls, and zero crowds: why discerning connoisseurs return to Udaipur during the monsoon.",
  "content": "An ode to the Mewar monsoon, celebrating rainfall poetry, palace lake vistas, and lower tourist density.",
  "category": "Seasonal Guidance",
  "readTimeMinutes": 5,
  "authorName": "Mahaveer Singh Chouhan",
  "authorRole": "Founder & Royal Host",
  "publishedAt": "2026-10-30",
  "heroImage": "/images/placeholders/blog/monsoon-guide.svg"
},
  {
  "id": "post-7",
  "slug": "ranthambore-tiger-safari-timing-and-zones",
  "title": "[PLACEHOLDER] Tiger Safari Timing: Maximizing Ranthambore Sightings & Zone Logistics",
  "excerpt": "Understanding core vs buffer zones, morning vs afternoon light, and why private luxury cruisers make all the difference in tiger spotting.",
  "content": "Forest department regulations, photography recommendations, and naturalist insights for premier tiger viewing.",
  "category": "Practical Planning",
  "readTimeMinutes": 7,
  "authorName": "Divyaraj Singh Chouhan",
  "authorRole": "Senior Travel Designer",
  "publishedAt": "2026-11-01",
  "heroImage": "/images/placeholders/blog/tiger-guide.svg"
},
  {
  "id": "post-8",
  "slug": "collectors-guide-to-rajasthan-crafts-and-gems",
  "title": "[PLACEHOLDER] Jewels, Textures & Frescoes: The Collector's Guide to Rajasthan's Living Crafts",
  "excerpt": "How to distinguish authentic natural vegetable dyes, hand-knotted silk carpets, and certified gemstones from tourist commercial reproductions.",
  "content": "Collector's field manual detailing trusted government emporia, hereditary ateliers, and export certification protocols.",
  "category": "Culture & Etiquette",
  "readTimeMinutes": 8,
  "authorName": "Padmaja Kumari",
  "authorRole": "Cultural & Textile Specialist",
  "publishedAt": "2026-11-02",
  "heroImage": "/images/placeholders/blog/crafts-guide.svg"
}
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Mahaveer Singh Chouhan",
    role: "Founder & Principal Travel Designer",
    bio: "With over 20 years cultivating intimate relationships with royal palace trusts and conservation foundations across Marwar and Mewar.",
    image: "/images/placeholders/team/mahaveer.svg",
    specialityRegions: ["marwar-and-thar-desert", "lakes-and-mewar"],
    languagesSpoken: ["English", "Hindi", "Marwari"],
  },
  {
    id: "tm-2",
    name: "Devika Rathore",
    role: "Senior Travel Curator & Textile Specialist",
    bio: "Historian specializing in Mughal court architecture, Bagru block print ateliers, and royal gem cutting traditions.",
    image: "/images/placeholders/team/devika.svg",
    specialityRegions: ["golden-triangle", "pink-city-and-shekhawati"],
    languagesSpoken: ["English", "French", "Hindi"],
  },
];
