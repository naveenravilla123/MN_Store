const photo = (id, width) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const heroSlides = [{
  id: 1,
  badge: 'MN STORE',
  title: 'Fresh produce and grocery essentials',
  subtitle: 'Shop vegetables, fruit, pantry staples and household essentials in one place.',
  cta: 'Shop groceries',
  link: '/products',
  image: photo('photo-1542838132-92c53300491e', 1000),
  mediaFit: 'cover',
  gradient: 'from-primary to-secondary',
}];

export const promoCards = [
  { id: 1, tag: 'PRODUCE', title: 'Fresh Vegetables', subtitle: 'Greens and seasonal vegetables', cta: 'Browse', link: '/products?category=vegetables', gradient: 'from-emerald-800 to-emerald-600' },
  { id: 2, tag: 'PANTRY', title: 'Grocery & Staples', subtitle: 'Rice, dals, flour and oils', cta: 'Browse', link: '/products?category=groceries', gradient: 'from-amber-800 to-orange-600' },
  { id: 3, tag: 'EVERYDAY', title: 'Household Essentials', subtitle: 'Cleaning and home supplies', cta: 'Browse', link: '/products?category=household', gradient: 'from-teal-900 to-teal-700' },
];
