import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { useA11y } from '@/features/accessibility/A11yContext';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// Image gallery for the hero's visual panel. The headline and buttons beside it never move.
// Accessibility:
// - crossfades every few seconds, but never when Reduce Motion is on (app setting or OS setting)
// - a visible Pause/Play button (WCAG 2.2.2: moving content must be pausable)
// - pauses while the mouse is over it or a control inside it has focus
// - dots are real buttons with labels, so keyboard and screen-reader users can pick an image
const HeroGallery = ({ slides, interval = 2000, label = 'Product highlights' }) => {
  const { prefs } = useA11y();
  const reduceMotion = prefs.reduceMotion || prefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const count = slides.length;
  const canPlay = count > 1 && !reduceMotion;
  const running = canPlay && !userPaused && !hovered && !focused;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(timer);
  }, [running, interval, count]);

  if (!count) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      className="bg-brand-50 relative aspect-[4/3] w-full overflow-hidden rounded-xl"
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          width="1600"
          height="1200"
          // The first image is the largest thing on screen (LCP), so it loads first
          fetchPriority={i === 0 ? 'high' : 'low'}
          decoding="async"
          aria-hidden={i !== index}
          className={clsx(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none',
            i === index ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}

      {count > 1 && (
        // Dark gradient strip so the white controls stay readable on any photo
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/55 to-transparent px-4 pt-10 pb-3">
          <div className="flex items-center" role="group" aria-label="Choose image">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1} of ${count}: ${slide.alt}`}
                aria-current={i === index ? 'true' : undefined}
                className="grid size-8 cursor-pointer place-items-center"
              >
                <span
                  aria-hidden="true"
                  className={clsx(
                    'block h-2 rounded-full transition-all motion-reduce:transition-none',
                    i === index ? 'w-6 bg-white' : 'w-2 bg-white/60',
                  )}
                />
              </button>
            ))}
          </div>

          {canPlay && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Play image slideshow' : 'Pause image slideshow'}
              className="text-ink grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 hover:bg-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <path d={userPaused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default HeroGallery;
