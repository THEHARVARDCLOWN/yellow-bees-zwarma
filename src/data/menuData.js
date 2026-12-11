export const SHOP_INFO = {
  name: 'Zwarma & Yellow Bees',
  tagline: 'Shawarma • Grilled Chicken • BBQ',
  street: 'Mothilal Street',
  landmark: 'Opposite Seematti Super Market',
  city: 'Kumbakonam, Tamil Nadu',
  hours: '11:00 AM – 11:00 PM (Daily)',
  instagramHandle: '@zwarma_yellowbees',
  instagramUrl: 'https://www.instagram.com/zwarma_yellowbees/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Zwarma+Yellow+Bees+Mothilal+Street+Kumbakonam',
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Goodies', icon: 'spark' },
  { id: 'rolls', label: 'Shawarma Rolls', icon: 'roll' },
  { id: 'plates', label: 'Shawarma Plates', icon: 'plate' },
  { id: 'grill', label: 'Grill & BBQ', icon: 'grill' },
  { id: 'crispy', label: 'Crispy Bites', icon: 'crispy' },
  { id: 'treats', label: 'Momos & Shakes', icon: 'treat' },
];

/**
 * To swap a custom SVG illustration for a real food photo later,
 * simply add `image: '/images/your-photo.jpg'` to any item below.
 */
export const MENU_ITEMS = [
  {
    id: 'classic-shawarma-roll',
    name: 'Classic Zwarma Roll',
    category: 'rolls',
    price: 110,
    spice: 'mild',
    isVeg: false,
    bestseller: true,
    description:
      'Slow-roasted chicken carved fresh off the spit, wrapped in warm kuboos with house garlic mayo & crisp pickles.',
  },
  {
    id: 'mexican-shawarma-roll',
    name: 'Mexican Shawarma Roll',
    category: 'rolls',
    price: 130,
    spice: 'medium',
    isVeg: false,
    bestseller: true,
    description:
      'Juicy spiced chicken shavings tossed with zesty Mexican salsa, jalapeño kick, and creamy garlic drizzle.',
  },
  {
    id: 'peri-peri-shawarma-roll',
    name: 'Peri-Peri Shawarma Roll',
    category: 'rolls',
    price: 135,
    spice: 'spicy',
    isVeg: false,
    bestseller: false,
    description:
      'Fiery African bird’s-eye peri-peri rub meets smoky spit-roasted chicken in a toasted wrap.',
  },
  {
    id: 'chettinad-shawarma-roll',
    name: 'Chettinad Fusion Roll',
    category: 'rolls',
    price: 140,
    spice: 'spicy',
    isVeg: false,
    bestseller: true,
    description:
      'Kumbakonam favorite! Roasted chicken infused with aromatic South Indian Chettinad masala and mint mayo.',
  },
  {
    id: 'paneer-tikka-roll',
    name: 'Smoky Paneer Roll',
    category: 'rolls',
    price: 120,
    spice: 'mild',
    isVeg: true,
    bestseller: false,
    description:
      'Char-grilled paneer cubes layered with crunchy slaw, pickled onions, and herb garlic sauce.',
  },
  {
    id: 'classic-shawarma-plate',
    name: 'Classic Shawarma Plate',
    category: 'plates',
    price: 170,
    spice: 'mild',
    isVeg: false,
    bestseller: true,
    description:
      'Generous open platter of carved shawarma chicken, two warm kuboos, fries, pickles & double garlic toum.',
  },
  {
    id: 'special-loaded-plate',
    name: 'Yellow Bees Loaded Plate',
    category: 'plates',
    price: 210,
    spice: 'medium',
    isVeg: false,
    bestseller: false,
    description:
      'Double-meat shawarma feast topped with melted cheese sauce, peri-peri fries, and signature dips.',
  },
  {
    id: 'grill-chicken-half',
    name: 'Rotisserie Grill Chicken',
    category: 'grill',
    price: 240,
    spice: 'medium',
    isVeg: false,
    bestseller: true,
    description:
      'Golden-skinned whole-spiced chicken slow-turned in our glowing rotisserie. Available in Quarter, Half & Full.',
  },
  {
    id: 'bbq-pepper-chicken',
    name: 'Charcoal Pepper BBQ',
    category: 'grill',
    price: 260,
    spice: 'spicy',
    isVeg: false,
    bestseller: false,
    description:
      'Smoky coal-kissed BBQ chicken glazed with crushed black pepper, honey-mustard hints & lemon.',
  },
  {
    id: 'chicken-lollipops',
    name: 'Crispy Chicken Lollipops',
    category: 'crispy',
    price: 160,
    spice: 'medium',
    isVeg: false,
    bestseller: true,
    description:
      'Crunchy, golden-fried wing drumettes marinated in house spices—served piping hot with spicy dip.',
  },
  {
    id: 'popcorn-chicken',
    name: 'Honey-Spice Popcorn Chicken',
    category: 'crispy',
    price: 130,
    spice: 'mild',
    isVeg: false,
    bestseller: false,
    description:
      'Bite-sized crispy chicken pops dusted with our signature yellow spice blend—perfect for sharing.',
  },
  {
    id: 'steamed-fried-momos',
    name: 'Steamed & Fried Veg Momos',
    category: 'treats',
    price: 110,
    spice: 'medium',
    isVeg: true,
    bestseller: false,
    description:
      'Juicy steamed or golden-fried dumplings paired with fiery red chili chutney.',
  },
  {
    id: 'thick-shake-softie',
    name: 'Yellow Bees Thick Shakes & Softie',
    category: 'treats',
    price: 95,
    spice: 'mild',
    isVeg: true,
    bestseller: true,
    description:
      'Cool down the spice with creamy chocolate, Oreo, or classic vanilla soft-serve cones & thick milkshakes.',
  },
];
