import { isRouteErrorResponse, useRouteError } from 'react-router';
import Button from '@/components/ui/Button';

// Shown if a page crashes while rendering, instead of a blank screen.
const ErrorPage = () => {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? error.statusText : 'An unexpected error happened.';

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold">Something went wrong</h1>
      <p className="text-body">{message} Please reload the page or go back to the shop.</p>
      <div className="flex gap-3">
        <Button onClick={() => window.location.reload()}>Reload</Button>
        <a href="/" className="border-ink inline-flex h-11 items-center rounded-lg border px-4 font-semibold">
          Go home
        </a>
      </div>
    </main>
  );
};

export default ErrorPage;
