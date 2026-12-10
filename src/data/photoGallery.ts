export type GalleryCategory =
  | 'Rooms'
  | 'Suites & Lounge'
  | 'Bathrooms'
  | 'Dining'
  | 'Outdoors'
  | 'Details & Bar';

export interface Photo {
  src: string;
  alt: string;
  category: GalleryCategory;
}

const p = (
  id: number,
  category: GalleryCategory,
  alt: string
): Photo => ({ src: `/photos/img_${id}.jpg`, alt, category });

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Rooms',
  'Suites & Lounge',
  'Bathrooms',
  'Dining',
  'Outdoors',
  'Details & Bar',
];

export const PHOTOS: Photo[] = [
  // Outdoors & exterior
  p(1760, 'Outdoors', 'Villa Rio hotel exterior with stone facade'),
  p(1761, 'Outdoors', 'Hotel facade and courtyard'),
  p(1763, 'Outdoors', 'Covered tiled patio seating'),
  p(1764, 'Outdoors', 'Shaded terrace framed by palms'),
  p(1766, 'Outdoors', 'Arched porch and tropical foliage'),
  p(1767, 'Outdoors', 'Arched terrace with pendant lights'),
  p(1769, 'Outdoors', 'Covered stone walkway with patio tables'),
  p(1725, 'Outdoors', 'Balcony view over the green lawn'),
  // Suites & lounge
  p(1777, 'Suites & Lounge', 'Bright lounge with sofas and television'),
  p(1779, 'Suites & Lounge', 'Spacious living area'),
  p(1813, 'Suites & Lounge', 'Living room lounge with bar'),
  p(1844, 'Suites & Lounge', 'Woven chairs around glass coffee table'),
  p(1845, 'Suites & Lounge', 'Seating set beside desk and television'),
  p(1846, 'Suites & Lounge', 'In-room seating area'),
  p(1851, 'Suites & Lounge', 'Bistro table beside the bedroom door'),
  p(1852, 'Suites & Lounge', 'White bistro table and chairs'),
  // Rooms
  p(1842, 'Rooms', 'Double bedroom with bedside lamps'),
  p(1843, 'Rooms', 'Double bed flanked by lamps'),
  p(1831, 'Rooms', 'Bright bedroom with leather headboard'),
  p(1838, 'Rooms', 'Double bed with patterned runner'),
  p(1708, 'Rooms', 'Double bedroom with wardrobe and AC'),
  p(1694, 'Rooms', 'Twin bedroom with two beds'),
  p(1692, 'Rooms', 'Twin bedroom with desk and television'),
  p(1704, 'Rooms', 'Bedroom seating nook'),
  p(1710, 'Rooms', 'Double bedroom'),
  p(1711, 'Rooms', 'Double bedroom and corner seating'),
  p(1713, 'Rooms', 'Bedroom with woven chairs'),
  p(1714, 'Rooms', 'Bedroom corner seating'),
  p(1715, 'Rooms', 'Bedroom with wooden door'),
  p(1731, 'Rooms', 'Warmly lit double bedroom'),
  p(1817, 'Rooms', 'Guest bedroom with desk'),
  p(1819, 'Rooms', 'Guest bed with blue runner'),
  p(1824, 'Rooms', 'Bed corner with bedside lamp'),
  p(1834, 'Rooms', 'Wide bedroom view'),
  p(1835, 'Rooms', 'Sunlit bedroom'),
  p(1836, 'Rooms', 'Bed facing window with mini-fridge'),
  p(1837, 'Rooms', 'Pillows and patterned curtains'),
  p(1839, 'Rooms', 'Double bed close view'),
  p(1847, 'Rooms', 'Bedroom with bistro table'),
  p(1849, 'Rooms', 'Bedroom with wardrobe and mini fridge'),
  p(1850, 'Rooms', 'Double bed and air conditioner'),
  p(1853, 'Rooms', 'Double bed with wardrobe'),
  p(1854, 'Rooms', 'Bedroom wide angle'),
  // Bathrooms
  p(1857, 'Bathrooms', 'Bathroom with rainfall shower'),
  p(1745, 'Bathrooms', 'Glass shower and white towels'),
  p(1830, 'Bathrooms', 'Tiled shower with frosted glass'),
  // Dining
  p(1752, 'Dining', 'Dining area with stone wall and archway'),
  p(1750, 'Dining', 'Dining table set for six'),
  p(1756, 'Dining', 'Table set with flower centerpiece'),
  p(1799, 'Dining', 'Bright dining room with buffet station'),
  p(1800, 'Dining', 'Dining room seating'),
  p(1789, 'Dining', 'Buffet chafing dishes'),
  // Details & bar
  p(1749, 'Details & Bar', 'Wooden shelf with wine rack and flowers'),
  p(1791, 'Details & Bar', 'Wine bottles on the bar counter'),
  p(1785, 'Details & Bar', 'Wine bottle in bicycle holder'),
  p(1786, 'Details & Bar', 'Wine in a metal tricycle stand'),
  p(1754, 'Details & Bar', 'Wine bicycle rack display'),
  p(1815, 'Details & Bar', 'Decorative wine holder on bar'),
  p(1816, 'Details & Bar', 'Hanging glasses above the bar'),
  p(1828, 'Details & Bar', 'Gold-patterned espresso cups'),
];
