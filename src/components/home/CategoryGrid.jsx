import { Link } from 'react-router-dom';
import { categoryIconMap } from '../../data/categories';
import { useAdmin } from '../../context/AdminContext';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';

export default function CategoryGrid() {
  const { categories } = useAdmin();
  if (!categories.length) return null;

  return (
    <section aria-labelledby="top-categories" className="mx-auto max-w-8xl px-4 py-10">
      <SectionHeader
        title="Explore Top Categories"
      />
      <div
        id="top-categories"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 xl:grid-cols-5"
      >
        {categories.map((cat) => {
          const Icon = categoryIconMap[cat.iconKey] || categoryIconMap.Package;
          return (
            <Link
              key={cat.id}
              to={`/products?${new URLSearchParams({ category: cat.id })}`}
              className="group flex min-w-0 flex-col items-center gap-3 rounded-xl bg-white p-5 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              {cat.image ? (
                <img
                  src={cat.image}
                  alt=""
                  aria-hidden="true"
                  className="h-14 w-14 rounded-xl object-cover shadow-md transition-transform duration-300 group-hover:scale-110"
                />
              ) : (
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={26} />
                </span>
              )}
              <span className="w-full min-w-0">
                <span className="block break-words text-sm font-bold leading-tight text-primary group-hover:text-secondary">
                  {cat.label}
                </span>
                <span className="mt-0.5 block break-words text-[11px] leading-snug text-slate-400">
                  {cat.tagline}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-8 text-center">
        <Button to="/products" variant="primary" size="lg">
          View all products
        </Button>
      </div>
    </section>
  );
}
