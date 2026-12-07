export interface CelebrationCategory {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  capacity: string;
  packageTab: string;
}

export interface SpotlightSetup {
  id: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  highlights: string[];
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CeremonyItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  image: string;
}

export interface PackageTier {
  id: string;
  tierName: string;
  badge?: string;
  recommended?: boolean;
  priceHint: string;
  guestRange: string;
  description: string;
  features: string[];
}

export interface PackageCategory {
  id: string;
  label: string;
  tiers: PackageTier[];
}

export interface ServicePillar {
  id: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  subtitle: string;
  pages: string;
  updated: string;
  pdfUrl: string;
  coverImage: string;
  highlights: {
    heading: string;
    items: string[];
  }[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Weddings' | 'Receptions' | 'Home & Pooja' | 'Entries & Birthdays';
  venue: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface Testimonial {
  id: string;
  client: string;
  event: string;
  location: string;
  rating: number;
  quote: string;
}

export const BRAND_INFO = {
  name: 'Blue Lotus Event Planners',
  shortName: 'Blue Lotus',
  tagline: 'We Create. You Celebrate.',
  city: 'Davangere, Karnataka',
  addressLine1: '2517/1, Church Road, Near Bakkeshwara School',
  addressLine2: 'MCC A Block / Nijalingappa Layout, Davangere — 577004',
  phonePrimary: '+91 98443 82900',
  phoneSecondary: '+91 90363 95230',
  whatsappNumber: '919844382900',
  email: 'hello@bluelotuseventplanners.in',
  instagramUrl: 'https://www.instagram.com/bluelotuseventplanners/',
  instagramHandle: '@bluelotuseventplanners',
  hours: 'Mon – Sun: 8:00 AM – 10:00 PM',
  rating: '4.8',
  reviewCount: '93+',
  capacityRange: '50 – 2,500+ Guests',
  googleMapsQuery:
    'https://www.google.com/maps/search/?api=1&query=Blue+Lotus+Event+Planners+MCC+A+Block+Davangere+Karnataka',
};

export const HERO_MEDIA = {
  desktopImage: '/images/hero-desktop.jpg',
  mobileImage: '/images/hero-mobile.jpg',
};

export const CELEBRATIONS_GRID: CelebrationCategory[] = [
  {
    id: 'weddings-mandaps',
    tag: 'Signature',
    title: 'Royal Weddings & Mandaps',
    subtitle: 'Carved temple gopuram mandaps, chappara pavilions & sculpted lotus reception stages.',
    image: '/images/celebration-weddings.jpg',
    capacity: '300 – 2,500+ Guests',
    packageTab: 'weddings',
  },
  {
    id: 'birthdays-milestones',
    tag: 'Custom Themes',
    title: 'Birthdays & Milestones',
    subtitle: 'Bespoke theme arches, butterfly & fantasy backdrops, balloon artistry & dessert tables.',
    image: '/images/celebration-birthdays.jpg',
    capacity: '40 – 350 Guests',
    packageTab: 'milestones',
  },
  {
    id: 'naming-pooja',
    tag: 'Traditional',
    title: 'Pooja & Home Ceremonies',
    subtitle: 'Varamahalakshmi pooja altars, naming cradles, Seemantham & doorway floral torans.',
    image: '/images/celebration-traditional.jpg',
    capacity: '25 – 200 Guests',
    packageTab: 'home',
  },
  {
    id: 'corporate-galas',
    tag: 'Production',
    title: 'Corporate & Cultural Galas',
    subtitle: 'Architectural LED backdrops, live orchestra acoustics, stage lighting & curated dining.',
    image: '/images/celebration-corporate.jpg',
    capacity: '100 – 1,500 Guests',
    packageTab: 'corporate',
  },
];

export const SPOTLIGHT_SETUPS: SpotlightSetup[] = [
  {
    id: 'lotus-grand-reception',
    title: 'Sculpted Lotus Grand Reception Stage',
    category: 'Signature Reception',
    location: 'Davangere Convention Hall',
    summary:
      'Our namesake layered 3D lotus-petal stage framed by an overhead pastel floral chandelier, warm rim lighting, and lush foreground blooms crafted for grand evening receptions.',
    highlights: ['3D Layered Lotus Architecture', 'Suspended Floral Canopy', 'Warm Rim & Uplighting'],
    image: '/images/spotlight-lotus-stage.jpg',
  },
  {
    id: 'heritage-gopuram-mandap',
    title: 'Heritage Carved Temple Gopuram Mandapam',
    category: 'Sacred Muhurtham',
    location: 'Kalyana Mantapa, MCC Block',
    summary:
      'Intricately sculpted golden temple pillars draped with fresh pink roses, tuberose garlands, and sacred brass accents — honouring Karnataka’s timeless wedding traditions.',
    highlights: ['Sculpted Temple Pillars', 'Fresh Jasmine & Rose Garlands', 'Traditional Red Carpet Aisle'],
    image: '/images/spotlight-temple-mandap.jpg',
  },
  {
    id: 'varamahalakshmi-lotus-altar',
    title: 'Varamahalakshmi Golden Lotus Sanctuary',
    category: 'Home & Pooja',
    location: 'Nijalingappa Layout Residence',
    summary:
      'A serene sage-and-gold botanical backdrop featuring handcrafted lotus reliefs, traditional brass niluvilakku lamps, banana-leaf offerings, and fragrant jasmine strings.',
    highlights: ['Handcrafted Lotus Relief', 'Brass Lamp & Kalasha Styling', 'Compact Home-Friendly Footprint'],
    image: '/images/spotlight-pooja-altar.jpg',
  },
  {
    id: 'fairy-light-tunnel',
    title: 'Starry Fairy-Light Walkway Tunnel',
    category: 'Grand Venue Entry',
    location: 'Outdoor Lawn, SS Layout',
    summary:
      'Hundreds of warm-white micro LEDs woven into a sweeping barrel-vault walkway over plush emerald turf — transforming guest arrival into a luminous celebration corridor.',
    highlights: ['Full-Span LED Canopy', 'Weatherproof Outdoor Rigging', 'Carpeted Guest Promenade'],
    image: '/images/spotlight-light-tunnel.jpg',
  },
  {
    id: 'celestial-moon-entry',
    title: 'Celestial Moon & Winged Couple Entry',
    category: 'Entertainment & Entry',
    location: 'Grand Ballroom, Davangere',
    summary:
      'A show-stopping couple reveal perched on a luminous crescent moon stage, escorted by choreographed white-wing performers, low-lying dry ice clouds, and orchestral cues.',
    highlights: ['Choreographed Wing Dancers', 'Illuminated Crescent Prop', 'Synchronized Audio & Fog FX'],
    image: '/images/spotlight-couple-entry.jpg',
  },
];

export const EXPERIENCE_STATS = [
  { value: '4.8 ★', label: 'Client Rating (93+ Reviews)' },
  { value: '50 – 2,500+', label: 'Guest Capacity Range' },
  { value: '100%', label: 'In-House Decor & Catering' },
  { value: '7 Days', label: '8 AM – 10 PM Consultation' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Venue Walk',
    description:
      'Share your ceremony dates, guest count, and vision over WhatsApp or at our MCC A Block studio near Bakkeshwara School.',
  },
  {
    step: '02',
    title: 'Bespoke Concept & Quote',
    description:
      'Receive a curated moodboard, floral & mandap layout, South Indian or multi-cuisine menu plan, and transparent itemised estimate.',
  },
  {
    step: '03',
    title: 'Artisan Production & Tasting',
    description:
      'Our carpenters, florists, and master chefs prepare custom stage structures, fresh flower garlands, and menu tastings ahead of your event.',
  },
  {
    step: '04',
    title: 'Seamless Event Execution',
    description:
      'Dedicated on-site supervisors orchestrate decor handover, live orchestra cues, hospitality, and catering flow — so you simply celebrate.',
  },
];

export const CEREMONY_RITUALS: CeremonyItem[] = [
  {
    id: 'haldi',
    title: 'Haldi & Sunshine Rituals',
    tagline: 'Marigold swings, brass urulis & joyful turmeric mornings',
    description:
      'Vibrant yellow marigold pillars, cascading jasmine accents, and a hand-decorated floral swing (jhula) set against red-and-gold ceremonial seating.',
    details: ['Fresh Marigold & Jasmine Swing', 'Brass Uruli Floral Bowls', 'Splash-Proof Seating Carpets'],
    image: '/images/ritual-haldi.jpg',
  },
  {
    id: 'mehendi',
    title: 'Mehendi & Sangeet Soirées',
    tagline: 'Warm amber geometry, botanical greens & musical energy',
    description:
      'Contemporary faceted amber backdrops paired with trailing greenery, lounge bolsters, and acoustic sound setups tailored for afternoon henna and evening dance.',
    details: ['Monogrammed Botanical Stage', 'DJ / Live Orchestra Rigging', 'Vibrant Cushion Lounge Seating'],
    image: '/images/ritual-mehendi.jpg',
  },
  {
    id: 'muhurtham',
    title: 'Sacred Muhurtham & Chappara',
    tagline: 'Authentic Karnataka temple & coconut-frond mandapams',
    description:
      'From woven green coconut-leaf chapparas and banana-stem pillars to carved golden temple mandaps, crafted strictly around regional rituals and auspicious timings.',
    details: ['Natural Coconut-Frond Chappara', 'Mango Leaf & Jasmine Torans', 'Homa-Safe Mandap Flooring'],
    image: '/images/ritual-muhurtham.jpg',
  },
  {
    id: 'reception',
    title: 'Grand Evening Reception',
    tagline: 'Sculpted lotus stages, crystal drops & regal couple seating',
    description:
      'Make a lasting impression with double floral ring arches, hanging crystal strands, layered pastel roses, and theatre-grade stage wash lighting.',
    details: ['Custom Floral Ring / Lotus Stage', 'Crystal Chandelier Accents', 'Choreographed Couple Entry'],
    image: '/images/ritual-reception.jpg',
  },
  {
    id: 'home-ceremonies',
    title: 'Home Pooja, Naming & Seemantham',
    tagline: 'Intimate elegance inside your residence or courtyard',
    description:
      'Tailored compact setups for Varamahalakshmi Pooja, Namakarana cradle ceremonies, Seemantham, and housewarmings using fresh banana leaves and brass lamps.',
    details: ['Varamahalakshmi Lotus Backdrops', 'Doorway Marigold Torans', 'Zero-Damage Home Installation'],
    image: '/images/ritual-home-pooja.jpg',
  },
];

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: 'weddings',
    label: 'Weddings & Mandaps',
    tiers: [
      {
        id: 'wed-essential',
        tierName: 'Essential',
        priceHint: 'Intimate Mandap & Decor',
        guestRange: 'Up to 300 Guests',
        description:
          'Thoughtfully styled traditional mandapam, welcome arch, and crisp stage lighting for single-day Muhurtham gatherings.',
        features: [
          'Traditional Floral or Chappara Mandapam',
          'Fresh Mango-Leaf & Jasmine Entrance Arch',
          'Couple Seating Sofa & Stage Carpeting',
          'Warm LED Stage & Mandap Wash Lighting',
          'Dedicated Setup & Dismantle Crew',
        ],
      },
      {
        id: 'wed-signature',
        tierName: 'Signature',
        badge: 'Recommended',
        recommended: true,
        priceHint: 'Full Wedding + Reception',
        guestRange: '300 – 1,000 Guests',
        description:
          'Our most-booked Davangere wedding suite covering Muhurtham temple mandap, custom reception stage, catering coordination, and grand couple entry.',
        features: [
          'Carved Temple Gopuram Mandap + Sculpted Lotus Reception Stage',
          'Fairy-Light Walkway Tunnel & Floral Welcome Mirror',
          'Authentic South Indian Banana-Leaf Feast Catering Management',
          'Choreographed Couple Entry (Peacock Fans / Dry Ice Fog)',
          'Live Nadaswaram / Evening Orchestra Coordination',
          'On-Site Event Director Throughout All Ceremonies',
        ],
      },
      {
        id: 'wed-royal',
        tierName: 'Royal All-Inclusive',
        priceHint: 'Multi-Day Turnkey Luxury',
        guestRange: '1,000 – 2,500+ Guests',
        description:
          'Complete 3-day destination-style production in Davangere covering Haldi, Mehendi, Muhurtham, Reception, gourmet feasts, and artist hospitality.',
        features: [
          'Bespoke Haldi Jhula, Mehendi Lounge, Temple Mandap & 3D Lotus Stage',
          'Full Multi-Cuisine Catering + Live Chaat, Sweets & Beverage Counters',
          'Live Orchestra, Winged Dancers & Celebrity Artist Logistics',
          'Complete Kalyana Mantapa Lighting, Sound & Walkway Architecture',
          'Photography & Candid Videography Team Coordination',
          'Dedicated 6-Member Hospitality & Rituals Concierge',
        ],
      },
    ],
  },
  {
    id: 'home',
    label: 'Home Ceremonies & Pooja',
    tiers: [
      {
        id: 'home-essential',
        tierName: 'Essential',
        priceHint: 'Doorway & Altar Styling',
        guestRange: '20 – 60 Guests',
        description:
          'Clean, fragrant fresh-flower transformation for apartment or independent home poojas and naming mornings.',
        features: [
          'Fresh Marigold & Jasmine Doorway Toran',
          'Compact Backdrop Panel (5ft–8ft) with Brass Accents',
          'Traditional Banana-Leaf & Diya Placement',
          '2-Hour Express Morning Installation',
        ],
      },
      {
        id: 'home-signature',
        tierName: 'Signature',
        badge: 'Recommended',
        recommended: true,
        priceHint: 'Varamahalakshmi / Seemantham',
        guestRange: '60 – 150 Guests',
        description:
          'Handcrafted lotus or botanical pooja sanctuary paired with ceremonial seating and traditional home-style hospitality.',
        features: [
          'Signature Yellow Lotus or Banana-Leaf Sanctuary Backdrop',
          'Decorated Seemantham Chair or Naming Cradle',
          'Floor Rangoli / Diya Mandala Candlelight Pathway',
          'Traditional Festive Tiffin & Lunch Catering Option',
          'Same-Day Evening Wrap-Up With Zero Mess',
        ],
      },
      {
        id: 'home-royal',
        tierName: 'Royal All-Inclusive',
        priceHint: 'Full Courtyard Celebration',
        guestRange: '150 – 300 Guests',
        description:
          'Full residence facade lighting, courtyard pandal, traditional altar, and curated feast service for milestone family rituals.',
        features: [
          'Full Coconut-Frond House Entrance Pandal & Serial Lighting',
          'Custom Devi / Cradle Stage with Fresh Tuberose Garlands',
          'Full-Course South Indian Feast & Banana-Leaf Service',
          'Live Flute / Classical Acoustic Ambience',
          'Guest Return-Gift Counter Styling',
        ],
      },
    ],
  },
  {
    id: 'milestones',
    label: 'Birthdays & Milestones',
    tiers: [
      {
        id: 'mile-essential',
        tierName: 'Essential',
        priceHint: 'Theme Backdrop & Balloons',
        guestRange: 'Up to 80 Guests',
        description:
          'Vibrant custom balloon garland, themed cake plinth, and welcome easel for joyful family birthday gatherings.',
        features: [
          'Custom Pastel or Character Arch & Cake Pedestal',
          'Personalised Name Sign & Welcome Board',
          'Warm Fairy & Spotlight Backdrop Framing',
          'Balloon Pillars & Entry Highlight',
        ],
      },
      {
        id: 'mile-signature',
        tierName: 'Signature',
        badge: 'Recommended',
        recommended: true,
        priceHint: 'Theme Gala + Entertainment',
        guestRange: '80 – 250 Guests',
        description:
          'Immersive stage set (Butterfly Wings, Enchanted Garden, or Milestone Glow) with live host, music, and crowd-favourite dining.',
        features: [
          '3D Custom Theme Stage (Butterfly Wings / Storybook / Neon)',
          'Dessert & Return-Gift Display Counters',
          'MC / Magician / Kids Engagement & Music Setup',
          'Multi-Cuisine Buffet & Live Snack Counters',
          'Candid Photo-Op Lounge Corner',
        ],
      },
      {
        id: 'mile-royal',
        tierName: 'Royal All-Inclusive',
        priceHint: 'Grand Jubilee & Anniversary',
        guestRange: '250 – 600+ Guests',
        description:
          'Designed for 1st birthdays, silver/golden jubilees, and engagement soirées requiring concert-grade stagecraft.',
        features: [
          'Architectural Floral & Illuminated Geometric Stage',
          'Fairy-Light Walkway Tunnel & Custom Photo Mirror',
          'Live Band / Orchestra & Choreographed Family Entry',
          'Gourmet Multi-Cuisine Dinner & Live Dessert Station',
          'Full Event Direction & Photography Coordination',
        ],
      },
    ],
  },
  {
    id: 'corporate',
    label: 'Corporate & Galas',
    tiers: [
      {
        id: 'corp-essential',
        tierName: 'Essential',
        priceHint: 'Conference & Inauguration',
        guestRange: '50 – 150 Delegates',
        description:
          'Clean branded stage, podium acoustics, ribbon-cutting florals, and executive high-tea service.',
        features: [
          'Branded Stage Backdrop & Podium Floral Styling',
          'Crisp PA Sound System & Wireless Mics',
          'Traditional Lamp-Lighting & Inauguration Setup',
          'Executive Tea, Coffee & Snack Hospitality',
        ],
      },
      {
        id: 'corp-signature',
        tierName: 'Signature',
        badge: 'Recommended',
        recommended: true,
        priceHint: 'Annual Day & Awards Night',
        guestRange: '150 – 500 Guests',
        description:
          'Illuminated architectural stage production, award-night AV cues, and curated buffet dining across Davangere venues.',
        features: [
          'Illuminated Geometric Stage & Stage Wash Lighting',
          'Line-Array Sound, Stage Monitors & Emcee Support',
          'VIP Seating & Branded Photo-Booth Backdrop',
          'Executive Multi-Cuisine Buffet Lunch / Dinner',
          'Dedicated Show-Caller & Technical Crew',
        ],
      },
      {
        id: 'corp-royal',
        tierName: 'Royal All-Inclusive',
        priceHint: 'Large Summit & Cultural Gala',
        guestRange: '500 – 1,500+ Guests',
        description:
          'Turnkey regional conferences, dealer meets, and cultural festivals with full acoustic, lighting, and hospitality command.',
        features: [
          'Full-Scale Concert Stage, Trussing & Intelligent Lighting',
          'Live Orchestra / Cultural Performers & Entry Tunnel',
          'Multi-Zone Dining Counters & VIP Lounge Service',
          'End-to-End Venue Logistics, Security & Guest Flow',
        ],
      },
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'wedding-decor',
    tag: 'Design & Architecture',
    title: 'Bespoke Mandaps & Stage Craft',
    description:
      'From heritage carved temple gopurams and eco-traditional chapparas to modern sculpted 3D lotus reception stages, every timber, floral, and drape element is fabricated and styled in-house.',
    deliverables: [
      'Carved Temple & Floral Mandapams',
      '3D Sculpted Lotus Reception Stages',
      'Fresh Marigold, Jasmine & Orchid Floristry',
    ],
    image: '/images/service-decor.jpg',
  },
  {
    id: 'catering-hospitality',
    tag: 'Culinary & Feasts',
    title: 'South Indian & Multi-Cuisine Catering',
    description:
      'Partnering with master culinary teams, we deliver traditional Karnataka banana-leaf wedding feasts alongside contemporary North Indian, chaat, and live dessert counters with warm hospitality.',
    deliverables: [
      'Traditional Banana-Leaf Muhurtham Feasts',
      'Custom Vegetarian & Festive Reception Menus',
      'Live Chaat, Filter Coffee & Dessert Stations',
    ],
    image: '/images/service-catering.jpg',
  },
  {
    id: 'music-entertainment',
    tag: 'Live Experiences',
    title: 'Orchestra, Dancers & Grand Entries',
    description:
      'Elevate guest energy with live wedding orchestras, classical Nadaswaram ensembles, lotus-petal stage dancers, winged couple entries, and atmospheric dry-ice fog effects.',
    deliverables: [
      'Live Orchestra & Classical Ensembles',
      'Lotus & Angel-Wing Choreographed Entries',
      'Dry-Ice Fog, Cold Sparklers & Crescent Props',
    ],
    image: '/images/service-entertainment.jpg',
  },
  {
    id: 'lighting-production',
    tag: 'Technical Production',
    title: 'Venue Lighting, Sound & Entrances',
    description:
      'Seamless guest arrival and hall ambience powered by starry fairy-light tunnels, traditional mango-leaf entrance arches, intelligent stage wash lighting, and crisp audio engineering.',
    deliverables: [
      'Starry Fairy-Light Walkway Tunnels',
      'Traditional & Floral Kalyana Mantapa Arches',
      'Architectural Facade Lighting & Pro Audio',
    ],
    image: '/images/service-production.jpg',
  },
];

export const BROCHURES: BrochureItem[] = [
  {
    id: 'wedding-lookbook',
    title: 'Wedding & Mandap Lookbook 2026',
    subtitle: 'Temple Mandaps, Chapparas, Reception Stages & Couple Entries',
    pages: '12-Page Curated Guide',
    updated: '2026 Edition',
    pdfUrl: '/brochures/BlueLotus-Wedding-Mandap-Lookbook.pdf',
    coverImage: '/images/spotlight-lotus-stage.jpg',
    highlights: [
      {
        heading: 'Muhurtham Mandap Collections',
        items: [
          'Carved Golden Gopuram Temple Mandapam with Maroon Velvet & Jasmine',
          'Authentic South Indian Coconut-Frond & Banana-Stem Chappara',
          'Circular Floral Canopy Pavilion for Open-Hall Ceremonies',
        ],
      },
      {
        heading: 'Signature Reception & Entry Concepts',
        items: [
          '3D Layered Lotus-Petal Grand Stage with Overhead Floral Chandelier',
          'Starry Fairy-Light Barrel Tunnel Walkway & Mirror Welcome Easel',
          'Crescent Moon & Peacock-Feather Choreographed Couple Reveals',
        ],
      },
    ],
  },
  {
    id: 'catering-menu',
    title: 'Signature Catering & Feast Menu',
    subtitle: 'Traditional Karnataka Banana-Leaf Feasts & Multi-Cuisine Buffets',
    pages: 'Curated Culinary Catalog',
    updated: '2026 Edition',
    pdfUrl: '/brochures/BlueLotus-Catering-Feast-Menu.pdf',
    coverImage: '/images/service-catering.jpg',
    highlights: [
      {
        heading: 'Traditional Muhurtham Banana-Leaf Feast',
        items: [
          'Welcome Drinks: Fresh Tender Coconut, Panakam & Badam Milk',
          'Signature Sweets: Mysore Pak, Holige (Obbattu), Payasam & Boondi Laddu',
          'Traditional Spread: Kosambari, Palya, Bisi Bele Bath, Puliyogare, Majjige Huli & Curd Rice',
        ],
      },
      {
        heading: 'Evening Reception & Live Counters',
        items: [
          'North Indian & South Indian Fusion Mains with Assorted Indian Breads',
          'Live Chaat Bazaar, Dosa Station & Davangere Benne Dosa Specialties',
          'Artisanal Ice Cream, Gulab Jamun & Fresh Filter Kaapi Counter',
        ],
      },
    ],
  },
  {
    id: 'home-milestones',
    title: 'Home Ceremonies & Milestones Guide',
    subtitle: 'Varamahalakshmi Pooja, Seemantham, Naming & Theme Birthdays',
    pages: 'Compact Setup Guide',
    updated: '2026 Edition',
    pdfUrl: '/brochures/BlueLotus-Home-Ceremonies-Milestones.pdf',
    coverImage: '/images/celebration-traditional.jpg',
    highlights: [
      {
        heading: 'Sacred Home & Pooja Setups',
        items: [
          'Varamahalakshmi Golden Lotus Relief Backdrop with Brass Lamps',
          'Banana-Leaf & Jasmine Seemantham / Upanayanam Ceremonial Throne',
          'Doorway Marigold Torans & Diya Mandala Floor Lighting',
        ],
      },
      {
        heading: 'Birthdays, Baby Showers & Anniversaries',
        items: [
          'Glowing Butterfly Wings & Storybook Kids Birthday Stages',
          'Pastel Pink & Blue Baby Shower Balloon & Pedestal Styling',
          'MC, Live Music, Candid Photography & Return-Gift Table Styling',
        ],
      },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'g1', title: 'Sculpted Lotus Reception Stage', category: 'Receptions', venue: 'Davangere Convention Hall', image: '/images/spotlight-lotus-stage.jpg', aspect: 'landscape' },
  { id: 'g2', title: 'Golden Gopuram Temple Mandapam', category: 'Weddings', venue: 'MCC Block Kalyana Mantapa', image: '/images/celebration-weddings.jpg', aspect: 'portrait' },
  { id: 'g3', title: 'Varamahalakshmi Golden Lotus Altar', category: 'Home & Pooja', venue: 'Nijalingappa Layout', image: '/images/celebration-traditional.jpg', aspect: 'portrait' },
  { id: 'g4', title: 'Peacock-Feather Couple Reveal', category: 'Entries & Birthdays', venue: 'Davangere Ballroom', image: '/images/gallery-02.jpg', aspect: 'landscape' },
  { id: 'g5', title: 'Purple & Ivory Floral Reception', category: 'Receptions', venue: 'SS Layout Hall', image: '/images/gallery-01.jpg', aspect: 'square' },
  { id: 'g6', title: 'Traditional Chappara Mandapam', category: 'Weddings', venue: 'Davangere Marriage Hall', image: '/images/ritual-muhurtham.jpg', aspect: 'portrait' },
  { id: 'g7', title: 'Diya Mandala Candlelight Ceremony', category: 'Home & Pooja', venue: 'Private Residence, Davangere', image: '/images/gallery-11.jpg', aspect: 'portrait' },
  { id: 'g8', title: 'Fresh Floral Lotus Emblem Stage', category: 'Receptions', venue: 'Vidyanagar Hall', image: '/images/gallery-04.jpg', aspect: 'landscape' },
  { id: 'g9', title: 'Floral Wedding Welcome Mirror', category: 'Entries & Birthdays', venue: 'Garden Venue, Davangere', image: '/images/gallery-06.jpg', aspect: 'portrait' },
  { id: 'g10', title: 'Haldi Marigold Jhula Swing', category: 'Weddings', venue: 'MCC B Block', image: '/images/ritual-haldi.jpg', aspect: 'landscape' },
  { id: 'g11', title: 'Glowing Butterfly Birthday Stage', category: 'Entries & Birthdays', venue: 'Davangere Club', image: '/images/gallery-20.jpg', aspect: 'portrait' },
  { id: 'g12', title: 'Navaratri Gombe & Cultural Showcase', category: 'Home & Pooja', venue: 'Davangere Residence', image: '/images/gallery-05.jpg', aspect: 'landscape' },
  { id: 'g13', title: 'Monogram SS Floral Archway', category: 'Receptions', venue: 'Boutique Venue', image: '/images/gallery-08.jpg', aspect: 'square' },
  { id: 'g14', title: 'Circular Floral Canopy Mandap', category: 'Weddings', venue: 'Bakkeshwara Road Hall', image: '/images/gallery-07.jpg', aspect: 'landscape' },
  { id: 'g15', title: 'Radha-Krishna Peacock Stage', category: 'Receptions', venue: 'Davangere Mantapa', image: '/images/gallery-15.jpg', aspect: 'landscape' },
  { id: 'g16', title: 'Saffron Draped Devi Altar', category: 'Home & Pooja', venue: 'Private Residence', image: '/images/gallery-19.jpg', aspect: 'portrait' },
  { id: 'g17', title: 'Baby Shower Pastel Balloon Arch', category: 'Entries & Birthdays', venue: 'SS Layout Residence', image: '/images/gallery-10.jpg', aspect: 'landscape' },
  { id: 'g18', title: 'Red & White Jasmine Chappara', category: 'Weddings', venue: 'Davangere Hall', image: '/images/gallery-12.jpg', aspect: 'square' },
  { id: 'g19', title: 'Dual Floral Arch Golden Stage', category: 'Receptions', venue: 'Grand Convention Hall', image: '/images/gallery-17.jpg', aspect: 'landscape' },
  { id: 'g20', title: 'Doorway Marigold & Jasmine Toran', category: 'Home & Pooja', venue: 'MCC A Block Home', image: '/images/gallery-14.jpg', aspect: 'portrait' },
  { id: 'g21', title: 'Lavender Floral Ritual Wall', category: 'Home & Pooja', venue: 'Family Function, Davangere', image: '/images/gallery-03.jpg', aspect: 'landscape' },
  { id: 'g22', title: 'Pink Mirror Ceremonial Stage', category: 'Weddings', venue: 'Davangere Hall', image: '/images/gallery-09.jpg', aspect: 'portrait' },
  { id: 'g23', title: 'Outdoor Crimson Draped Canopy', category: 'Weddings', venue: 'Garden Lawn', image: '/images/gallery-13.jpg', aspect: 'portrait' },
  { id: 'g24', title: 'Floral Lotus & Foliage Grand Stage', category: 'Receptions', venue: 'Davangere Convention Centre', image: '/images/gallery-16.jpg', aspect: 'landscape' },
  { id: 'g25', title: 'Golden Halo Floral Ring Stage', category: 'Receptions', venue: 'Luxury Banquet', image: '/images/gallery-18.jpg', aspect: 'landscape' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    client: 'Ananya & Karthik Gowda',
    event: '2-Day Temple Wedding & Lotus Reception',
    location: 'MCC Block, Davangere',
    rating: 5,
    quote:
      'Blue Lotus transformed our entire Kalyana Mantapa from morning Muhurtham to the sculpted lotus evening reception. Guests are still talking about the floral fragrances, fairy-light tunnel, and warm South Indian feast.',
  },
  {
    id: 't2',
    client: 'Dr. Kavitha & Mahesh Patil',
    event: 'Varamahalakshmi Pooja & Naming Ceremony',
    location: 'Nijalingappa Layout, Davangere',
    rating: 5,
    quote:
      'Their team arrived right on time at 6 AM, set up the golden lotus Varamahalakshmi altar inside our living room without a single scratch, and left everything spotless. Truly stress-free.',
  },
  {
    id: 't3',
    client: 'Rohan & Sneha Deshpande',
    event: 'Daughter’s 1st Birthday & Family Dinner',
    location: 'SS Layout, Davangere',
    rating: 5,
    quote:
      'From the butterfly wings backdrop and custom welcome mirror to the live chaat counter and music, everything was delivered exactly as promised within our budget.',
  },
];
