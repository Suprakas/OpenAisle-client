import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers from '@/app/Providers';
import { createStore } from '@/app/store';
import HeroGallery from './HeroGallery';

const slides = [
  { src: '/a.webp', alt: 'Image A' },
  { src: '/b.webp', alt: 'Image B' },
  { src: '/c.webp', alt: 'Image C' },
];

const renderGallery = () =>
  render(
    <Providers store={createStore(null)}>
      <HeroGallery slides={slides} interval={5000} />
    </Providers>,
  );

const visibleAlt = () => screen.getByRole('img').getAttribute('alt'); // hidden images are aria-hidden

describe('HeroGallery', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('advances automatically and wraps around', () => {
    renderGallery();
    expect(visibleAlt()).toBe('Image A');
    act(() => vi.advanceTimersByTime(5000));
    expect(visibleAlt()).toBe('Image B');
    act(() => vi.advanceTimersByTime(10000));
    expect(visibleAlt()).toBe('Image A');
  });

  it('stops when paused and lets users pick an image', () => {
    renderGallery();
    fireEvent.click(screen.getByRole('button', { name: 'Pause image slideshow' }));
    act(() => vi.advanceTimersByTime(20000));
    expect(visibleAlt()).toBe('Image A');
    fireEvent.click(screen.getByRole('button', { name: /Show image 3 of 3/ }));
    expect(visibleAlt()).toBe('Image C');
  });

  it('never auto-plays with Reduce Motion on', () => {
    localStorage.setItem('oa_a11y', JSON.stringify({ reduceMotion: true }));
    renderGallery();
    act(() => vi.advanceTimersByTime(20000));
    expect(visibleAlt()).toBe('Image A');
    expect(screen.queryByRole('button', { name: /slideshow/ })).not.toBeInTheDocument();
  });
});
