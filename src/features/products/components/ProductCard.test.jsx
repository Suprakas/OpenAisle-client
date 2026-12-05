import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Providers from '@/app/Providers';
import { createStore } from '@/app/store';
import ProductCard from './ProductCard';

const product = {
  _id: 'p1',
  title: 'Boreal Pulse Mini',
  brand: 'Boreal Sound',
  category: 'Speakers',
  price: 3499,
  mrp: 3999,
  stock: 2,
  rating: 4.8,
  numReviews: 92,
  image: '',
};

const renderCard = (overrides = {}) => {
  const store = createStore(null);
  render(
    <Providers store={store}>
      <MemoryRouter>
        <ProductCard product={{ ...product, ...overrides }} />
      </MemoryRouter>
    </Providers>,
  );
  return store;
};

describe('ProductCard', () => {
  it('shows price, rating for screen readers, low stock and a product link', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'Boreal Pulse Mini' })).toHaveAttribute('href', '/products/p1');
    expect(screen.getByText('₹3,499')).toBeInTheDocument();
    expect(screen.getByText('Rated 4.8 out of 5')).toBeInTheDocument();
    expect(screen.getByText('Only 2 left')).toBeInTheDocument();
  });

  it('adds the product to the Redux cart and announces it', async () => {
    const store = renderCard();
    await userEvent.click(screen.getByRole('button', { name: 'Add Boreal Pulse Mini to cart' }));
    expect(store.getState().cart.items[0]).toMatchObject({ id: 'p1', qty: 1 });
    expect(await screen.findByText('Added Boreal Pulse Mini to your cart')).toBeInTheDocument();
  });

  it('disables the button when out of stock', () => {
    renderCard({ stock: 0 });
    expect(screen.getByRole('button', { name: /out of stock/i })).toBeDisabled();
  });
});
