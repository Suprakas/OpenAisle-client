import { useEffect, useState } from 'react';
import { CATEGORIES, PRICE_STEP, RATING_OPTIONS } from '@/constants/catalog';
import { useDebounce } from '@/hooks/useDebounce';
import { formatPrice } from '@/lib/format';

const Fieldset = ({ legend, children }) => (
  <fieldset className="border-line flex flex-col gap-2.5 border-b pb-5 last:border-b-0 last:pb-0">
    <legend className="mb-2.5 font-semibold">{legend}</legend>
    {children}
  </fieldset>
);

const Option = ({ type, name, checked, onChange, children }) => (
  <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
    <input
      type={type}
      name={name}
      checked={checked}
      onChange={onChange}
      className="accent-brand-700 size-4"
    />
    {children}
  </label>
);

const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

// Filters apply immediately (no Apply button) and are stored in the URL by the parent.
const ProductFilters = ({ filters, onChange, brands = [], maxPrice = 0 }) => {
  const ceiling = Math.max(PRICE_STEP, Math.ceil(maxPrice / PRICE_STEP) * PRICE_STEP);
  const [price, setPrice] = useState(filters.maxPrice ?? ceiling);
  const debouncedPrice = useDebounce(price, 300);

  // Keep the slider in sync when filters change elsewhere (Clear all, Back button)
  const outside = `${filters.maxPrice}|${ceiling}`;
  const [syncedOutside, setSyncedOutside] = useState(outside);
  if (outside !== syncedOutside) {
    setSyncedOutside(outside);
    setPrice(filters.maxPrice ?? ceiling);
  }

  // Commit the slider value only after the user stops dragging
  useEffect(() => {
    const value = debouncedPrice >= ceiling ? undefined : debouncedPrice;
    if (value !== filters.maxPrice) onChange({ maxPrice: value });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedPrice]);

  return (
    <div className="flex flex-col gap-5">
      <Fieldset legend="Category">
        {CATEGORIES.map((category) => (
          <Option
            key={category}
            type="checkbox"
            checked={filters.category.includes(category)}
            onChange={() => onChange({ category: toggle(filters.category, category) })}
          >
            {category}
          </Option>
        ))}
      </Fieldset>

      {maxPrice > 0 && (
        <div className="border-line flex flex-col gap-2.5 border-b pb-5">
          <label htmlFor="max-price" className="font-semibold">
            Max price: {price >= ceiling ? 'Any' : formatPrice(price)}
          </label>
          <input
            id="max-price"
            type="range"
            min={PRICE_STEP}
            max={ceiling}
            step={PRICE_STEP}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            aria-valuetext={price >= ceiling ? 'Any price' : formatPrice(price)}
            className="accent-brand-700"
          />
        </div>
      )}

      {brands.length > 0 && (
        <Fieldset legend="Brand">
          {brands.map((brand) => (
            <Option
              key={brand}
              type="checkbox"
              checked={filters.brand.includes(brand)}
              onChange={() => onChange({ brand: toggle(filters.brand, brand) })}
            >
              {brand}
            </Option>
          ))}
        </Fieldset>
      )}

      <Fieldset legend="Customer rating">
        {RATING_OPTIONS.map((rating) => (
          <Option
            key={rating}
            type="radio"
            name="min-rating"
            checked={filters.minRating === rating}
            onChange={() => onChange({ minRating: rating })}
          >
            {rating}★ &amp; up
          </Option>
        ))}
        <Option
          type="radio"
          name="min-rating"
          checked={!filters.minRating}
          onChange={() => onChange({ minRating: undefined })}
        >
          Any rating
        </Option>
      </Fieldset>

      <Fieldset legend="Availability">
        <Option
          type="checkbox"
          checked={filters.inStock}
          onChange={() => onChange({ inStock: !filters.inStock })}
        >
          In stock only
        </Option>
      </Fieldset>
    </div>
  );
};

export default ProductFilters;
