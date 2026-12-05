import { Link } from 'react-router';

const Breadcrumb = ({ items }) => (
  <nav aria-label="Breadcrumb" className="text-muted text-sm">
    <ol className="flex flex-wrap items-center gap-1.5">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <li key={item.label} className="flex items-center gap-1.5">
            {isLast || !item.to ? (
              <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'text-ink' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="hover:text-ink underline-offset-4 hover:underline">
                {item.label}
              </Link>
            )}
            {!isLast && <span aria-hidden="true">/</span>}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumb;
