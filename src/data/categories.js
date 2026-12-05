import {
  Apple, BadgePercent, Carrot, Cookie, Croissant, Droplets, House,
  Milk, Package, Phone, ShoppingBasket, SprayCan, Truck, Wheat,
} from 'lucide-react';

export const categoryIconMap = { Apple, Carrot, Cookie, Croissant, Droplets, Milk, Package, ShoppingBasket, SprayCan, Wheat };

export const defaultManagedCategories = [
  ['vegetables', 'Fresh Vegetables', 'Carrot', 'Greens, roots & seasonal produce', 'from-emerald-500 to-teal-600'],
  ['fruits', 'Fresh Fruits', 'Apple', 'Fruit for snacks & meals', 'from-rose-500 to-red-600'],
  ['groceries', 'Grocery & Staples', 'Wheat', 'Rice, flour, pulses & cooking oils', 'from-amber-500 to-orange-600'],
  ['dairy-eggs', 'Dairy & Eggs', 'Milk', 'Milk, curd, paneer & eggs', 'from-cyan-500 to-blue-600'],
  ['bakery', 'Bakery', 'Croissant', 'Bread, buns & baked goods', 'from-orange-500 to-amber-700'],
  ['snacks', 'Snacks', 'Cookie', 'Biscuits, chips & namkeen', 'from-orange-500 to-red-600'],
  ['beverages', 'Beverages', 'Droplets', 'Tea, coffee, juices & drinks', 'from-violet-500 to-purple-600'],
  ['household', 'Household', 'SprayCan', 'Cleaning & everyday essentials', 'from-teal-500 to-emerald-700'],
  ['personal-care', 'Personal Care', 'Package', 'Bath, hygiene & grooming', 'from-pink-500 to-fuchsia-600'],
].map(([id, label, iconKey, tagline, gradient]) => ({ id, label, iconKey, tagline, gradient }));

export const navCategories = [
  { id: 'home', label: 'Home', icon: House, path: '/' },
  ...defaultManagedCategories.map((category) => ({ ...category, icon: categoryIconMap[category.iconKey] })),
  { id: 'services', label: 'Delivery', icon: Truck, path: '/services' },
  { id: 'offers', label: 'Offers', icon: BadgePercent, special: true },
  { id: 'contact', label: 'Contact', icon: Phone, path: '/contact' },
];

export const getVisibleNavigationCategories = (categories) => {
  const fixedItems = navCategories.filter((category) => category.path || category.special);
  const reservedIds = new Set(fixedItems.map(({ id }) => id));
  const managed = categories.filter(({ id }) => !reservedIds.has(id)).map((category) => ({
    ...category,
    icon: categoryIconMap[category.iconKey] || Package,
  }));
  if (managed.every(({ sortOrder }) => Number.isFinite(sortOrder))) {
    managed.sort((left, right) => left.sortOrder - right.sortOrder);
  }
  return [fixedItems[0], ...managed, ...fixedItems.slice(1)];
};

export const normalizeCategoryId = (value = '') =>
  String(value || '').trim().toLowerCase().replace(/[\s_]+/g, '-');

export const categoryLabel = (id) =>
  navCategories.find((category) => category.id === normalizeCategoryId(id))?.label ||
  (id && id !== 'all'
    ? String(id).trim().replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
    : 'All Products');
