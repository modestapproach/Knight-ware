export const STORE_INFO = {
  name: "Knight Ware Inc.",
  address: "3709 Cahuenga Blvd West",
  city: "Studio City",
  state: "CA",
  zip: "91604",
  phone: "(818) 769-7830",
  email: "info@knight-ware.com",
  mapUrl:
    "https://www.google.com/maps/place/Knight+Ware+Inc/@34.1428,-118.3894,17z",
  facebook: "https://www.facebook.com/Knight-Ware-Inc-108143436161/",
  yelp: "https://www.yelp.com/biz/knight-ware-studio-city",
};

export const STORE_HOURS = [
  { day: "Monday", hours: "Closed", closed: true },
  { day: "Tuesday", hours: "12:00 PM – 8:00 PM", closed: false },
  { day: "Wednesday", hours: "12:00 PM – 8:00 PM", closed: false },
  { day: "Thursday", hours: "12:00 PM – 8:00 PM", closed: false },
  { day: "Friday", hours: "12:00 PM – 10:00 PM", closed: false },
  { day: "Saturday", hours: "11:00 AM – 10:00 PM", closed: false },
  { day: "Sunday", hours: "11:00 AM – 8:00 PM", closed: false },
];

export const PRODUCT_CATEGORIES = [
  {
    id: "mtg",
    name: "Magic: The Gathering",
    description: "Sealed product, singles, and accessories for the world's premier trading card game.",
    icon: "Sword",
    subcategories: ["Sealed Product", "Singles", "Accessories", "Playmats"],
    featured: true,
  },
  {
    id: "warhammer",
    name: "Warhammer 40K & Fantasy",
    description: "Miniatures, paints, rulebooks, and accessories for the Warhammer universe.",
    icon: "Shield",
    subcategories: ["40K", "Age of Sigmar", "Paints & Supplies", "Rulebooks"],
    featured: true,
  },
  {
    id: "rpg",
    name: "Roleplaying Games",
    description: "D&D, Pathfinder, and more. Books, dice, and accessories for your next adventure.",
    icon: "BookOpen",
    subcategories: ["D&D 5e", "Pathfinder", "Other RPGs", "Accessories"],
    featured: true,
  },
  {
    id: "boardgames",
    name: "Board Games",
    description: "From classics to the latest releases. Strategy, party, co-op, and family games.",
    icon: "Dice5",
    subcategories: ["Strategy", "Party", "Co-op", "Family"],
    featured: true,
  },
  {
    id: "miniatures",
    name: "Miniatures & Supplies",
    description: "Miniatures from various lines plus paints, brushes, and hobby tools.",
    icon: "Paintbrush",
    subcategories: ["Miniatures", "Paints", "Tools", "Terrain"],
    featured: false,
  },
  {
    id: "dice",
    name: "Dice & Accessories",
    description: "Premium dice sets, dice bags, trays, and gaming accessories.",
    icon: "Dice1",
    subcategories: ["Dice Sets", "Bags & Trays", "Tokens & Counters"],
    featured: false,
  },
  {
    id: "chess",
    name: "Chess",
    description: "Chess sets, boards, clocks, and books for players of all levels.",
    icon: "Crown",
    subcategories: ["Sets", "Boards", "Clocks", "Books"],
    featured: false,
  },
  {
    id: "squishables",
    name: "Squishables",
    description: "Adorable plush companions in various sizes. Perfect gifts for all ages.",
    icon: "Heart",
    subcategories: ["Standard", "Mini", "Micro"],
    featured: false,
  },
  {
    id: "medieval",
    name: "Medieval Arms & Armor",
    description: "Decorative swords, shields, helmets, and medieval replicas.",
    icon: "Swords",
    subcategories: ["Swords", "Shields", "Armor", "Accessories"],
    featured: false,
  },
  {
    id: "puzzles",
    name: "Jigsaw Puzzles",
    description: "Quality puzzles from top brands in various piece counts and themes.",
    icon: "Puzzle",
    subcategories: ["500 Piece", "1000 Piece", "1500+ Piece"],
    featured: false,
  },
];

export const WEEKLY_EVENTS = [
  {
    day: "Friday",
    name: "Friday Night Magic (FNM)",
    time: "7:00 PM",
    format: "Legacy",
    description: "Weekly Legacy format tournament. All skill levels welcome!",
    recurring: true,
  },
  {
    day: "Saturday",
    name: "Open Gaming Day",
    time: "All Day",
    format: "Various",
    description: "Board games, RPGs, and casual play. Bring your own or try from our library.",
    recurring: true,
  },
  {
    day: "3rd Saturday",
    name: "Warhammer Day",
    time: "1:00 PM – 9:00 PM",
    format: "40K / AoS",
    description: "Painting & assembly 1–2 PM, open play 2–9 PM. All armies welcome!",
    recurring: true,
  },
];

export const MONTHLY_EVENTS = [
  {
    name: "Legacy Staples Tournament",
    schedule: "2nd Sunday of odd-numbered months",
    time: "1:00 PM",
    entry: "$20–$25",
    format: "Legacy",
    description: "Competitive Legacy tournament with store credit prizes.",
  },
  {
    name: "Store Credit Tournament",
    schedule: "2nd Sunday of even-numbered months",
    time: "1:00 PM",
    entry: "$10",
    format: "Legacy",
    description: "More casual Legacy event with store credit prizes.",
  },
  {
    name: "Vintage Tournament",
    schedule: "3rd Sunday",
    time: "1:00 PM",
    entry: "$10",
    format: "Vintage",
    description: "Unsanctioned Vintage. Proxies allowed per house rules.",
  },
  {
    name: "PreModern Tournament",
    schedule: "4th Sunday",
    time: "1:00 PM",
    entry: "$10",
    format: "PreModern",
    description: "The growing PreModern format—cards from 4th Edition through Scourge.",
  },
];

export const BORROW_DECKS = [
  { format: "Legacy", count: 22, description: "Full competitive Legacy decks available for in-store play and tournaments." },
  { format: "Vintage", count: 8, description: "Powered and unpowered Vintage decks including iconic archetypes." },
  { format: "Old School 93/94", count: 5, description: "Classic Old School decks for casual play and nostalgia." },
  { format: "PreModern", count: 4, description: "PreModern format decks spanning 4th Edition through Scourge." },
];

export const TOURNAMENT_HISTORY = [
  { date: "04/13/2025", format: "Legacy Staples", players: 34 },
  { date: "09/14/2025", format: "Legacy", players: 0 },
  { date: "08/12/2018", format: "Legacy Staples", players: 69 },
  { date: "07/29/2018", format: "Modern PPTQ", players: 64 },
  { date: "04/08/2018", format: "Legacy Staples", players: 57 },
  { date: "10/09/2016", format: "GPT Legacy", players: 66 },
  { date: "12/14/2014", format: "Legacy", players: 41 },
];

export const CONVENTIONS = [
  "Anime Expo",
  "Comic-Con",
  "WonderCon",
  "Other regional conventions",
];
