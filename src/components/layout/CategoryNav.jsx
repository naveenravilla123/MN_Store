import { Link, useLocation } from 'react-router-dom';
import { getVisibleNavigationCategories, normalizeCategoryId } from '../../data/categories';
import { useAdmin } from '../../context/AdminContext';
import { categoryLink } from './MobileHeader';

export default function CategoryNav() {
  const location = useLocation();
  const { categories } = useAdmin();
  const params = new URLSearchParams(location.search);
  const activeCategory = normalizeCategoryId(params.get('category'));
  const offersActive = params.get('offers') === 'true';
  const visibleCategories = getVisibleNavigationCategories(categories);
  const navIconSize = visibleCategories.length > 20 ? 16 : visibleCategories.length > 16 ? 18 : 20;
  const navTextSize = visibleCategories.length > 20 ? 'text-[9px]' : 'text-[10px]';

  const isActive = (cat) => {
    if (cat.id === 'home') return location.pathname === '/';
    if (cat.id === 'offers') return location.pathname === '/products' && offersActive;
    if (cat.path) return location.pathname === cat.path;
    return location.pathname === '/products' && activeCategory === normalizeCategoryId(cat.id);
  };

  return (
    <nav
      aria-label="Product categories"
      className="hidden border-b border-slate-200 bg-white shadow-sm lg:block"
    >
      <div
        className="mx-auto grid w-full items-stretch px-1"
        style={{ gridTemplateColumns: `repeat(${visibleCategories.length}, minmax(0, 1fr))` }}
      >
        {visibleCategories.map((cat) => {
          const active = isActive(cat);
          const Icon = cat.icon;
          return (
            <Link
              key={cat.id}
              to={categoryLink(cat)}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full min-w-0 flex-col items-center gap-0.5 border-b-2 px-0.5 py-2 font-medium transition ${navTextSize} ${
                active
                  ? 'border-accent text-secondary'
                  : cat.special
                    ? 'border-transparent text-accent-dark hover:bg-amber-50'
                    : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-secondary'
              }`}
            >
              {cat.image ? (
                <img
                  src={cat.image}
                  alt=""
                  aria-hidden="true"
                  className="rounded-md object-cover"
                  style={{ height: navIconSize, width: navIconSize }}
                />
              ) : (
                <Icon size={navIconSize} strokeWidth={active ? 2.4 : 1.8} />
              )}
              <span className="w-full whitespace-normal break-words text-center leading-tight">{cat.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
