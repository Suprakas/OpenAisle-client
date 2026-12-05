import { useEffect } from 'react';

// Screen-reader users hear the page title on navigation, so every page sets one.
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · OpenAisle` : 'OpenAisle – Accessible audio & tech';
  }, [title]);
}
