import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { getPolicyPath, policyOptions } from '../../data/policies';
import logo from '../../assets/mn-store-logo.svg';

const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Products', to: '/products' },
      { label: 'Categories', to: '/products' },
      { label: 'About Us', to: '/about' },
      { label: 'Delivery', to: '/services' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Customer Support',
    links: [
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const { settings, policies, categories } = useAdmin();
  const columnsWithCategories = [
    columns[0],
    { title: 'Categories', links: categories.slice(0, 6).map(({ id, label }) => ({
      label, to: `/products?${new URLSearchParams({ category: id })}`,
    })) },
    columns[1],
  ];
  const policyLinks = [
    ...policyOptions.map(({ id }) => id).filter((id) => policies[id]),
    ...Object.keys(policies).filter((id) => !policyOptions.some((option) => option.id === id)),
  ].map((id) => ({ label: policies[id].title, to: getPolicyPath(id) }));
  const phoneHref = String(settings.phone || '').replace(/\s/g, '');
  const whatsappNumber = String(settings.whatsapp || '').replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello ${settings.storeName}, I need assistance.`)}`;

  return (
    <footer className="mt-12 bg-primary text-slate-300">
      <div className="mx-auto grid max-w-8xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {/* Company */}
        <div>
          <Link to="/" className="inline-flex items-center">
            <img src={logo} alt={settings.storeName} className="h-12 w-auto max-w-[210px] object-contain sm:h-16" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Shop fresh produce, pantry staples and household essentials at MN Store.
          </p>
        </div>

        {/* Link columns */}
        {columnsWithCategories.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {col.title}
            </h3>
            <ul className="space-y-2.5">
              {[...col.links, ...(col.title === 'Customer Support' ? policyLinks : [])].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 transition hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Contact Us
          </h3>
          {!(phoneHref || settings.email || settings.address || whatsappNumber) && (
            <Link to="/contact" className="text-sm text-slate-400 hover:text-accent">Send an enquiry</Link>
          )}
          <ul className="space-y-3.5 text-sm text-slate-400">
            {phoneHref && <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-accent" />
              <a href={`tel:${phoneHref}`} className="transition hover:text-accent">
                {settings.phone}
              </a>
            </li>}
            {settings.email && <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-accent" />
              <a href={`mailto:${settings.email}`} className="transition hover:text-accent">
                {settings.email}
              </a>
            </li>}
            {settings.address && <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>{settings.address}</span>
            </li>}
            {whatsappNumber && <li className="flex items-start gap-3">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-[#25D366]" />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#25D366]"
              >
                WhatsApp Support
              </a>
            </li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-400 sm:flex-row">
          <p>Copyright © 2026 MN Store. All Rights Reserved.</p>
          <p>
            Designed for performance. Powered by{' '}
            <span className="font-semibold text-accent">MN STORE</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
