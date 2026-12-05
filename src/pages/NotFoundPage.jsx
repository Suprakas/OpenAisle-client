import Button from '@/components/ui/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const NotFoundPage = () => {
  useDocumentTitle('Page not found');
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-24 text-center">
      <p className="font-display text-brand-700 text-6xl font-bold">404</p>
      <h1 className="text-3xl font-bold">We couldn’t find that page</h1>
      <p className="text-body">The link may be old, or the page may have moved.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button to="/products">Browse products</Button>
        <Button to="/" variant="secondary">
          Go home
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
