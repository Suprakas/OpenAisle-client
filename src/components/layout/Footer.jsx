import { Link } from 'react-router';

const Footer = () => (
  <footer className="border-line bg-surface mt-auto border-t">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:justify-between">
      <div className="flex max-w-xs flex-col gap-2">
        <span className="font-display text-xl font-bold">OpenAisle</span>
        <p className="text-body text-sm">
          Audio and tech that works for everyone. A portfolio demo, not a real store. Product names and brands
          belong to their owners; no affiliation is implied.
        </p>
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
        <Link to="/products" className="hover:underline">
          Shop all
        </Link>
        <Link to="/products?category=Headphones" className="hover:underline">
          Headphones
        </Link>
        <Link to="/products?category=Speakers" className="hover:underline">
          Speakers
        </Link>
        <Link to="/account/orders" className="hover:underline">
          My orders
        </Link>
        <Link to="/account/accessibility" className="hover:underline">
          Accessibility settings
        </Link>
        <Link to="/products?category=Assistive%20tech" className="hover:underline">
          Assistive tech
        </Link>
      </nav>
    </div>
    <p className="border-line text-muted border-t py-4 text-center text-xs">
      © {new Date().getFullYear()} OpenAisle
    </p>
  </footer>
);

export default Footer;
