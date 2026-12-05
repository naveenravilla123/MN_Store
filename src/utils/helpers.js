export const formatPrice = (value) =>
  '₹' + Number(value || 0).toLocaleString('en-IN');

export const calcDiscount = (price, oldPrice) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

export const whatsappLink = (number, message) => {
  const digits = String(number || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : '';
};

export const productEnquiryLink = (product, settings) =>
  whatsappLink(
    settings.whatsapp,
    `Hello ${settings.storeName}, I have a question about "${product.name}" (${formatPrice(product.price)}).`
  );

const FALLBACK_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#14392A'/><stop offset='1' stop-color='#24744D'/></linearGradient></defs><rect width='600' height='450' fill='url(#g)'/><text x='50%' y='46%' fill='#F59E0B' font-family='Arial, sans-serif' font-size='30' font-weight='bold' text-anchor='middle'>MN STORE</text><text x='50%' y='58%' fill='#ffffff' font-family='Arial, sans-serif' font-size='14' letter-spacing='4' text-anchor='middle'>SUPERMARKET</text></svg>`;

export const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' + encodeURIComponent(FALLBACK_SVG);

export const handleImgError = (e) => {
  if (e.currentTarget.src !== FALLBACK_IMAGE) {
    e.currentTarget.src = FALLBACK_IMAGE;
  }
};
