export interface HeroSlide {
  src: string;
  alt: string;
  number: string;
  labelLine1: string;
  labelLine2: string;
}

export interface HeroThumb {
  slideIndex: number;
  src: string;
  alt: string;
  ariaLabel: string;
}

export interface SuiteItem {
  name: string;
  image: string;
  imageAlt: string;
  rate: string;
  meta: string;
  description: string;
}

export interface DiningHighlight {
  title: string;
  detail: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  variant?: 'tall' | 'wide';
}

export interface ReviewItem {
  quote: string;
  author: string;
  stayInfo: string;
}

export const CONCIERGE_CONTACT = {
  address: '14 Rue des Palmiers, Old Quarter',
  phoneDisplay: '+212 524 00 48 19',
  phoneHref: 'tel:+212524004819',
  whatsappNumber: '212524004819',
  email: 'concierge@villariohotel.com',
  hours: 'Available daily • 08:00 – 23:00',
} as const;

export const NAV_ITEMS = [
  { href: '#home', id: 'home', label: 'HOME' },
  { href: '#suites', id: 'suites', label: 'SUITES' },
  { href: '#dining', id: 'dining', label: 'DINING' },
  { href: '#gallery', id: 'gallery', label: 'GALLERY' },
  { href: '#reviews', id: 'reviews', label: 'REVIEWS' },
] as const;

export const HERO_THUMBS: HeroThumb[] = [
  {
    slideIndex: 0,
    src: '/assets/thumb-1.jpg',
    alt: 'Sunlit courtyard reflection pool',
    ariaLabel: 'View Courtyard Sanctuary',
  },
  {
    slideIndex: 1,
    src: '/assets/thumb-2.jpg',
    alt: 'Lush palm-lined stone walkway',
    ariaLabel: 'View Palm Walkway',
  },
  {
    slideIndex: 2,
    src: '/assets/thumb-3.jpg',
    alt: 'White-washed arches by the pool',
    ariaLabel: 'View Arched Poolside',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/hero-courtyard.jpg',
    alt: 'Villario Boutique Hotel sunlit arched courtyard with palms and lanterns',
    number: '01/',
    labelLine1: 'AUTHENTIC',
    labelLine2: 'SANCTUARY',
  },
  {
    src: '/assets/luxury-suite.jpg',
    alt: 'Villario Boutique Hotel serene linen canopy suite',
    number: '02/',
    labelLine1: 'SERENE',
    labelLine2: 'SUITES',
  },
  {
    src: '/assets/dining-terrace.jpg',
    alt: 'Villario Boutique Hotel candlelit rooftop dining terrace',
    number: '03/',
    labelLine1: 'CANDLELIT',
    labelLine2: 'TERRACE',
  },
  {
    src: '/assets/courtyard-lounge.jpg',
    alt: 'Villario Boutique Hotel evening terrace arches',
    number: '04/',
    labelLine1: 'TIMELESS',
    labelLine2: 'ARCHITECTURE',
  },
];

export const SUITES: SuiteItem[] = [
  {
    name: 'Courtyard Sanctuary',
    image: '/assets/luxury-suite.jpg',
    imageAlt: 'The Courtyard Sanctuary Suite',
    rate: 'FROM GH₵ 4,200 / NIGHT',
    meta: '58 SQM • PRIVATE PATIO',
    description:
      'King linen canopy bed, carved limestone soaking tub, and direct private access to the palm courtyard.',
  },
  {
    name: 'Palm Arch Suite',
    image: '/assets/hero-courtyard.jpg',
    imageAlt: 'The Palm Arch Suite',
    rate: 'FROM GH₵ 5,600 / NIGHT',
    meta: '74 SQM • ARCHED LOGGIA',
    description:
      'Expansive double-arch living salon overlooking the central courtyard palms, paired with bespoke brass lanterns.',
  },
  {
    name: 'Villario Penthouse',
    image: '/assets/courtyard-lounge.jpg',
    imageAlt: 'The Villario Terrace Residence',
    rate: 'FROM GH₵ 7,800 / NIGHT',
    meta: '110 SQM • ROOFTOP PLUNGE',
    description:
      'Private rooftop pergola, heated plunge pool, panoramic twilight views, and dedicated personal butler service.',
  },
];

export const DINING_HIGHLIGHTS: DiningHighlight[] = [
  {
    title: 'Morning Courtyard Breakfast',
    detail:
      '07:30 – 11:00 • Freshly pressed citrus, warm flatbreads, and single-origin espresso',
  },
  {
    title: 'Sunset Aperitivo & Lounge',
    detail:
      '17:30 – 19:30 • Botanical infusions and curated vintage cellars beneath the palms',
  },
  {
    title: 'Tasting Menu Under the Stars',
    detail:
      '19:30 – 23:00 • Five-course chef’s table with wood-fired sea bass and saffron',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/assets/hero-courtyard.jpg',
    alt: 'White-washed arched courtyard with palm trees',
    caption: 'The Main Courtyard',
    variant: 'tall',
  },
  {
    src: '/assets/luxury-suite.jpg',
    alt: 'Sunlit suite bedroom',
    caption: 'Morning Light in Suite 04',
  },
  {
    src: '/assets/dining-terrace.jpg',
    alt: 'Evening rooftop dining',
    caption: 'Twilight Rooftop Terrace',
  },
  {
    src: '/assets/courtyard-lounge.jpg',
    alt: 'Lantern-lit dining colonnade',
    caption: 'Lantern Colonnade at Dusk',
    variant: 'wide',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    quote:
      '“Stepping through the arched doorway into Villario feels like entering another world. The silence of the palm courtyard and the warmth of the staff made our stay unforgettable.”',
    author: 'ELENA & MARC V.',
    stayInfo: 'Courtyard Sanctuary • October',
  },
  {
    quote:
      '“Every detail—from the hand-woven linens to the brass lanterns glowing on the rooftop at dinner—exudes understated luxury. Truly a hidden gem.”',
    author: 'SOPHIE LAURENT',
    stayInfo: 'Villario Penthouse • September',
  },
  {
    quote:
      '“The architecture alone is breathtaking, yet it feels as intimate as a private home. We cannot wait to return next spring.”',
    author: 'DANIEL K.',
    stayInfo: 'Palm Arch Suite • November',
  },
];
