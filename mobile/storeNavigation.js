export const APP_USER_AGENT = 'MNStoreApp/1.0';

export const tabs = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/products' },
  { label: 'Cart', path: '/cart' },
  { label: 'Account', path: '/account' },
];

function isLocalAndroidHost(hostname) {
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]') return true;
  // URL normalizes IPv4 literals before this check.
  const octets = hostname.split('.');
  if (octets.length !== 4 || octets.some((octet) => !/^\d+$/.test(octet))) return false;
  const [first, second] = octets.map(Number);
  return first === 10 || (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168);
}

export function getStoreOrigin(value, { allowLocalHttp = false } = {}) {
  try {
    const url = new URL(value?.trim());
    const allowedProtocol = url.protocol === 'https:' ||
      (allowLocalHttp && url.protocol === 'http:' && isLocalAndroidHost(url.hostname));
    if (allowedProtocol && !url.username && !url.password &&
        url.pathname === '/' && !url.search && !url.hash) {
      return url.origin;
    }
  } catch {
    // The app renders setup guidance when it has no valid store URL.
  }
  return '';
}

export function destinationFor(address, origin) {
  try {
    const url = new URL(address);
    if (url.origin === origin && !url.username && !url.password) {
      const path = decodeURIComponent(url.pathname).replace(/\\/g, '/');
      if (/^\/+admin(?:\/|$)/i.test(path)) return 'blocked';
      return 'store';
    }
    if (['https:', 'mailto:', 'tel:', 'whatsapp:'].includes(url.protocol)) return 'external';
  } catch {
    // Ignore malformed navigation requests.
  }
  return 'blocked';
}

export function activeTab(address) {
  let path;
  try {
    path = new URL(address).pathname;
  } catch {
    return '/';
  }
  if (/^\/(cart|checkout)(?:\/|$)/.test(path)) return '/cart';
  if (/^\/(account|login|register|forgot-password|wishlist)(?:\/|$)/.test(path)) return '/account';
  if (/^\/products?(?:\/|$)/.test(path)) return '/products';
  return '/';
}
