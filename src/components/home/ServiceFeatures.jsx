import { Banknote, Package, Truck } from 'lucide-react';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

const features = [
  { icon: Package, title: 'Shop by pack size', description: 'See pack sizes on product listings' },
  { icon: Truck, title: 'Delivery', description: `${formatPrice(DELIVERY_FEE)} below ${formatPrice(FREE_DELIVERY_THRESHOLD)}. Free from ${formatPrice(FREE_DELIVERY_THRESHOLD)}.` },
  { icon: Banknote, title: 'Cash on delivery', description: 'Pay when your order arrives' },
];

export default function ServiceFeatures() {
  return (
    <section aria-label="Shopping and delivery" className="mx-auto grid max-w-8xl gap-3 px-4 py-6 sm:grid-cols-3">
      {features.map(({ icon: Icon, title, description }) => (
        <div key={title} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-card">
          <Icon className="shrink-0 text-secondary" size={22} aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-primary">{title}</p>
            <p className="text-xs text-slate-500">{description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
