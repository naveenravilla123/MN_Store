export const defaultPolicies = {
  shipping: {
    title: 'Shipping Policy',
    summary: 'Enter your delivery address at checkout. MN Store confirms availability and estimated delivery timing after you order.',
    items: [
      { heading: 'Delivery charges', text: 'Your delivery charge is shown at checkout before you place your order.' },
      { heading: 'Payment', text: 'Cash on delivery is available at checkout.' },
    ],
  },
  returns: {
    title: 'Return Policy',
    summary: 'We aim to provide a smooth and fair return experience for damaged, incorrect, or defective products.',
    items: [
      { heading: 'Eligibility', text: 'Returns are accepted for products that are damaged in transit, defective on arrival, or materially different from the product description. Changes of mind purchases are reviewed on a case-by-case basis.' },
      { heading: 'Request Window', text: 'Contact MN Store promptly when a grocery order arrives damaged, spoiled or incorrect. Include your order number and photos where available.' },
      { heading: 'Inspection & Approval', text: 'The product will be inspected before the refund, replacement, or exchange is approved. We reserve the right to reject requests in case of misuse, tampering, or missing original packaging.' },
      { heading: 'Refunds', text: 'MN Store will confirm the refund method and timing once your request is approved.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    summary: 'We respect your privacy and handle your personal data in a secure and responsible manner.',
    items: [
      { heading: 'Information We Collect', text: 'We may collect your name, contact details, billing and shipping address, order history, product preferences, and inquiries submitted through our website, WhatsApp, or customer support channels.' },
      { heading: 'How We Use Your Data', text: 'Your information is used to process purchases, manage deliveries, fulfil service requests, improve customer support, and communicate important updates about your orders or account.' },
      { heading: 'Data Security', text: 'We implement reasonable administrative, technical, and organisational safeguards to protect your data from unauthorised access, misuse, leakage, or loss.' },
      { heading: 'Third-Party Sharing', text: 'We do not sell personal data. We may share limited information with trusted service providers such as logistics partners, payment gateways, and support systems for order fulfilment and operational support.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    summary: 'These terms govern your use of our website, products, and services and describe the responsibilities of both the customer and MN Store.',
    items: [
      { heading: 'Acceptance of Terms', text: 'By visiting our website, placing an order, or using our services, you agree to comply with these terms and conditions. We may revise them as needed, and continued use indicates acceptance of the updated version.' },
      { heading: 'Product Information', text: 'We strive to provide accurate product information, photographs, pricing, and availability. However, errors may occur, and we reserve the right to correct information and cancel orders whenever necessary.' },
      { heading: 'Orders & Payments', text: 'Orders are subject to product availability and confirmation of your delivery address. We reserve the right to refuse or cancel an order if there is suspicion of fraud, duplicate entry, or misuse.' },
      { heading: 'Limitation of Liability', text: 'MN Store is not liable for indirect, incidental, or consequential damages arising from the use of our products, services, or website, except where legally required.' },
    ],
  },
};

export const policyOptions = [
  { id: 'shipping', label: 'Shipping Policy' },
  { id: 'returns', label: 'Return Policy' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
];

const policyPaths = {
  shipping: '/shipping-policy',
  returns: '/return-policy',
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
};

export const getPolicyPath = (id) =>
  policyPaths[id] || `/policy/${encodeURIComponent(id)}`;

export const createPolicySlug = (title) =>
  String(title || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
