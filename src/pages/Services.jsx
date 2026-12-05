import { Link } from 'react-router-dom';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';

export default function Services() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Delivery & payment</h1>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-600">
        <li>Enter your address and six-digit PIN code at checkout. The store confirms delivery availability and timing after you order.</li>
        <li>Delivery costs {formatPrice(DELIVERY_FEE)} for orders below {formatPrice(FREE_DELIVERY_THRESHOLD)} and is free at or above that amount.</li>
        <li>Pay by cash on delivery.</li>
      </ul>
      <Link to="/contact" className="mt-6 inline-block font-semibold text-secondary hover:underline">Contact MN Store</Link>
    </main>
  );
}
