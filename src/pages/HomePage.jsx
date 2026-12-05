import { Link } from 'react-router';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { CATEGORIES, CATEGORY_BLURBS, FREE_DELIVERY_THRESHOLD } from '@/constants/catalog';
import A11yControls from '@/features/accessibility/A11yControls';
import ProductGrid from '@/features/products/components/ProductGrid';
import { productsApi } from '@/features/products/productsApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';
import { formatPrice } from '@/lib/format';

const CATEGORY_ICONS = {
  Headphones: 'headphones',
  Speakers: 'speaker',
  Accessories: 'plug',
  'Assistive tech': 'keyboard',
};

const TRUST = [
  { icon: 'truck', title: 'Free delivery', text: `On orders over ${formatPrice(FREE_DELIVERY_THRESHOLD)}` },
  { icon: 'refresh', title: '7-day returns', text: 'Easy, no-questions returns' },
  { icon: 'access', title: 'Accessible by design', text: 'Keyboard, screen reader and contrast friendly' },
];

const HomePage = () => {
  useDocumentTitle();
  const featured = useRequest((signal) => productsApi.list({ sort: 'rating', limit: 4 }, { signal }), []);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10">
      <section className="bg-surface grid items-center gap-10 rounded-2xl p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-5">
          <p className="text-muted text-sm font-semibold tracking-[0.15em] uppercase">
            Accessible audio &amp; gear
          </p>
          <h1 className="text-4xl leading-[1.05] font-bold sm:text-5xl">
            Sound and tech that works for everyone.
          </h1>
          <p className="text-body max-w-lg text-lg leading-relaxed">
            Headphones, speakers and assistive keyboards with clear labels, keyboard-friendly pages and
            adjustable contrast.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button to="/products" size="lg">
              Shop all products
            </Button>
            <Button to="/products?sort=price_asc&maxPrice=3000" size="lg" variant="secondary">
              View deals
            </Button>
          </div>
        </div>
        <div
          className="bg-brand-50 text-brand-700 grid aspect-[4/3] place-items-center rounded-xl"
          aria-hidden="true"
        >
          <Icon name="headphones" size={140} className="opacity-80" />
        </div>
      </section>

      <ul className="-mt-8 grid gap-4 sm:grid-cols-3">
        {TRUST.map((item) => (
          <li key={item.title} className="border-line flex items-center gap-4 rounded-xl border p-5">
            <span className="bg-brand-50 text-brand-700 grid size-11 shrink-0 place-items-center rounded-full">
              <Icon name={item.icon} />
            </span>
            <span className="flex flex-col">
              <strong className="font-semibold">{item.title}</strong>
              <span className="text-muted text-sm">{item.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <section aria-labelledby="categories-heading" className="flex flex-col gap-5">
        <h2 id="categories-heading" className="text-3xl font-bold">
          Shop by category
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                to={`/products?category=${encodeURIComponent(category)}`}
                className="border-line hover:border-brand-700 flex h-full items-center gap-4 rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-sm"
              >
                <Icon name={CATEGORY_ICONS[category]} size={28} className="text-brand-700" />
                <span className="flex flex-col">
                  <strong className="text-lg">{category}</strong>
                  <span className="text-muted text-sm">{CATEGORY_BLURBS[category]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="featured-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="featured-heading" className="text-3xl font-bold">
            Top rated
          </h2>
          <Link to="/products?sort=rating" className="text-[15px] underline underline-offset-4">
            View all
          </Link>
        </div>
        <ProductGrid
          products={featured.data?.data}
          isLoading={featured.isLoading}
          error={featured.error}
          onRetry={featured.reload}
          skeletonCount={4}
          layout="four"
        />
      </section>

      <section
        aria-labelledby="a11y-heading"
        className="border-brand-700 flex flex-wrap items-center justify-between gap-6 rounded-2xl border-2 p-6 sm:p-8"
      >
        <div className="flex max-w-lg flex-col gap-1.5">
          <h2 id="a11y-heading" className="text-2xl font-bold">
            Make OpenAisle easier to use
          </h2>
          <p className="text-body">
            Turn on high contrast or bigger text. Your choice is remembered, and saved to your account when
            you log in.
          </p>
        </div>
        <A11yControls compact />
      </section>
    </div>
  );
};

export default HomePage;
