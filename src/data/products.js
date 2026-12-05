// Starter catalog for a new shared store. Review sample prices and stock before taking orders.
const departments = {
  vegetables: [
    ['Fresh Tomatoes', '500 g', 35, 30, 'Fresh tomatoes for salads, chutneys and everyday cooking.'],
    ['Red Onions', '1 kg', 55, 35, 'Red onions for curries, salads and everyday cooking.'],
    ['Potatoes', '1 kg', 48, 32, 'Versatile potatoes for fries, curries and roasted dishes.'],
    ['Carrots', '500 g', 42, 20, 'Crunchy carrots for salads, soups and home cooking.'],
  ],
  fruits: [
    ['Bananas', '6 pieces', 55, 24, 'A six-piece banana pack for snacks and smoothies.'],
    ['Apples', '4 pieces', 140, 18, 'A four-piece apple pack for lunch boxes and snacks.'],
    ['Sweet Limes', '1 kg', 85, 20, 'Sweet limes for juicing or serving fresh in wedges.'],
    ['Papaya', '1 piece', 75, 14, 'A whole papaya for fruit bowls, breakfast or smoothies.'],
  ],
  groceries: [
    ['Sona Masoori Rice', '5 kg', 355, 22, 'Medium-grain rice for everyday meals and rice dishes.'],
    ['Whole Wheat Atta', '1 kg', 62, 28, 'Whole wheat flour for chapatis, rotis and parathas.'],
    ['Toor Dal', '1 kg', 165, 26, 'Split pigeon peas for dal, sambar and everyday meals.'],
    ['Chana Dal', '500 g', 62, 24, 'Split Bengal gram for curries, snacks and lentil dishes.'],
    ['Sunflower Oil', '1 L', 145, 24, 'Sunflower cooking oil for sautéing, frying and baking.'],
  ],
  'dairy-eggs': [
    ['Toned Milk', '500 ml', 30, 30, 'Toned milk for tea, coffee and everyday cooking.'],
    ['Plain Curd', '400 g', 48, 20, 'Plain curd for meals, raita and homemade marinades.'],
    ['Paneer', '200 g', 90, 18, 'Paneer for curries, wraps and grilled starters.'],
    ['Eggs', '6 pieces', 54, 20, 'A six-egg pack for breakfast, baking and cooking.'],
  ],
  bakery: [
    ['Whole Wheat Bread', '400 g', 55, 15, 'Sliced whole wheat bread for toast and sandwiches.'],
    ['Pav Buns', '6 pieces', 45, 14, 'Soft pav buns for bhaji, sliders and evening snacks.'],
    ['Plain Rusk', '200 g', 52, 18, 'Crunchy plain rusk for dipping in tea or coffee.'],
  ],
  snacks: [
    ['Salted Potato Chips', '100 g', 42, 25, 'Lightly salted potato chips for sharing or snacking.'],
    ['Masala Namkeen', '200 g', 70, 22, 'A savoury masala snack mix for tea time.'],
    ['Jeera Biscuits', '150 g', 44, 20, 'Cumin-flavoured biscuits for tea and coffee breaks.'],
  ],
  beverages: [
    ['Assam Black Tea', '250 g', 125, 18, 'Black tea leaves for brewing plain tea or milk tea.'],
    ['Instant Coffee', '50 g', 145, 16, 'Instant coffee granules for hot or cold coffee drinks.'],
    ['Mango Drink', '1 L', 80, 22, 'A mango-flavoured drink best served chilled.'],
  ],
  household: [
    ['Dishwashing Liquid', '500 ml', 95, 16, 'Liquid dish cleanser for everyday kitchen utensils.'],
    ['Laundry Detergent Powder', '1 kg', 125, 18, 'Detergent powder for washing everyday household laundry.'],
  ],
  'personal-care': [
    ['Bathing Soap', '100 g', 38, 20, 'A standalone bathing soap bar for everyday use.'],
    ['Toothpaste', '100 g', 68, 20, 'A standard toothpaste tube for everyday brushing.'],
  ],
};

export const products = Object.entries(departments).flatMap(([category, listings]) =>
  listings.map(([name, packSize, price, stockQuantity, description], index) => ({
    name,
    category,
    brand: 'Unbranded',
    price,
    stockQuantity,
    stock: 'In Stock',
    description,
    featured: index === 0,
    specs: { packSize },
  }))
).map((product, index) => {
  const number = String(index + 1).padStart(3, '0');
  return { ...product, id: `PD-${number}`, sku: `MN-${number}` };
});
