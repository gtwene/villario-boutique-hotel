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

export interface InfoItem {
  title: string;
  detail: string;
}

export const CONCIERGE_CONTACT = {
  address: 'Senchi Ferry Road, Senchi, Akosombo, Eastern Region, Ghana',
  phoneDisplay: '024 859 9986',
  phoneHref: 'tel:+233248599986',
  whatsappNumber: '233248599986',
  email: 'reservations@villarioboutiquehotelgh.com',
  hours: 'Open 24/7',
} as const;

export const SOCIAL_LINKS = [
  {
    name: 'TikTok',
    id: 'tiktok',
    href: 'https://www.tiktok.com/@villario_boutiquehotel?_r=1&_t=ZS-9C1guzh8iQw',
  },
  {
    name: 'Instagram',
    id: 'instagram',
    href: 'https://www.instagram.com/villario_boutiquehotel?hvrq=MTBrejgxN2s4cW9scg==',
  },
  {
    name: 'Facebook',
    id: 'facebook',
    href: 'https://www.facebook.com/share/1DB1Gd6LqJ/',
  },
] as const;

export const NAV_ITEMS = [
  { href: '/about', id: 'about', label: 'ABOUT' },
  { href: '/rooms', id: 'rooms', label: 'ROOMS' },
  { href: '/dining', id: 'dining', label: 'DINING' },
  { href: '/events', id: 'events', label: 'EVENTS' },
  { href: '/gallery', id: 'gallery', label: 'GALLERY' },
  { href: '/guest-info', id: 'info', label: 'GUEST INFO' },
] as const;

export const SUITES: SuiteItem[] = [
  {
    name: 'Deluxe Single',
    image: '/photos/img_1842.jpg',
    imageAlt: 'Deluxe Single room at Villa Rio Boutique Hotel',
    rate: 'GH₵ 1,000 / NIGHT',
    meta: '30 SQM • QUEEN BED • GARDEN VIEW',
    description:
      'An ensuite room with a luxury queen-size bed, hot and cold shower, TV, fridge, coffee machine, AC, fan and Wi-Fi, with a welcome drink on arrival.',
  },
  {
    name: 'Deluxe Double / Twin',
    image: '/photos/img_1694.jpg',
    imageAlt: 'Deluxe Double or Twin room at Villa Rio Boutique Hotel',
    rate: 'GH₵ 1,200 / NIGHT',
    meta: '30 SQM • QUEEN OR TWIN BEDS • GARDEN VIEW',
    description:
      'Choose a queen bed or twin beds for up to 2 guests, with modern ensuite amenities, a mini bar and a private garden view.',
  },
  {
    name: 'Junior Suite',
    image: '/photos/img_1777.jpg',
    imageAlt: 'Junior Suite at Villa Rio Boutique Hotel',
    rate: 'GH₵ 2,500 / NIGHT',
    meta: 'ENSUITE • GARDEN VIEW • COMPLIMENTARY EXTRAS',
    description:
      'A more spacious suite with modern amenities, guest bath supplies, a fruit basket and a welcome drink for a memorable stay.',
  },
  {
    name: 'Executive Suite',
    image: '/photos/img_1813.jpg',
    imageAlt: 'Executive Suite at Villa Rio Boutique Hotel',
    rate: 'GH₵ 5,000 / NIGHT',
    meta: 'OUR FINEST SUITE • GARDEN VIEW',
    description:
      'Our most private and luxurious accommodation, with premium ensuite amenities, a mix bar, in-room dining and complimentary welcome extras.',
  },
];

export const DINING_HIGHLIGHTS: DiningHighlight[] = [
  {
    title: 'Complimentary Continental Breakfast',
    detail: 'Included with every room rate',
  },
  {
    title: '24/7 Room Service',
    detail: 'Meals and refreshments delivered to your room at any hour',
  },
  {
    title: 'Open to External Guests',
    detail: 'Guests visiting from outside the hotel are welcome to dine with us',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/photos/img_1761.jpg',
    alt: 'Villa Rio hotel facade and courtyard',
    caption: 'The Hotel & Courtyard',
    variant: 'tall',
  },
  {
    src: '/photos/img_1763.jpg',
    alt: 'Covered terrace seating at Villa Rio',
    caption: 'Covered Terrace',
  },
  {
    src: '/photos/img_1799.jpg',
    alt: 'Dining hall at Villa Rio',
    caption: 'Dining Hall',
  },
  {
    src: '/photos/img_1769.jpg',
    alt: 'Stone walkway and patio at Villa Rio',
    caption: 'Walkways & Gardens',
    variant: 'wide',
  },
];

export const EVENT_TYPES = [
  'Weddings',
  'Engagements',
  'Birthdays',
  'Conferences',
  'Meetings',
  'Private Dinners',
] as const;

export const GUEST_INFO: InfoItem[] = [
  {
    title: 'Check-in & Check-out',
    detail:
      'Check-in from 2:00 PM. Check-out by 12:00 noon. Late check-out is charged at 50% of the room rate.',
  },
  {
    title: 'Rates & Inclusions',
    detail:
      'All taxes are included in our rates (service charge is not included). Continental breakfast and free Wi-Fi are included.',
  },
  {
    title: 'Booking & Payment',
    detail:
      'Payment is made as you book. We accept cash, Mobile Money (MoMo) and bank transfer.',
  },
  {
    title: 'Cancellation & Changes',
    detail:
      'Cancel free of charge up to 72 hours before your arrival date. Reservations can be modified at any time.',
  },
  {
    title: 'Parking & Services',
    detail:
      'Free private parking, laundry service and 24/7 room service are available. Walk-in guests are welcome.',
  },
  {
    title: 'Families & Pets',
    detail: 'Children are welcome. Pets are not allowed.',
  },
  {
    title: 'Getting Here',
    detail:
      'Near Royal Senchi Resort and the Adomi Bridge, about 95 km from the airport. Airport pickup and drop-off are available on request.',
  },
];
