import { useState } from 'react';
import Button from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/FormField';
import Modal from '@/components/ui/Modal';
import { Alert } from '@/components/ui/States';
import { CATEGORIES } from '@/constants/catalog';
import ImageUploadField from './ImageUploadField';

const EMPTY = {
  title: '',
  brand: '',
  category: '',
  price: '',
  mrp: '',
  stock: '',
  description: '',
  image: '',
  alt: '',
  features: '',
};

const toForm = (product) =>
  product
    ? {
        ...EMPTY,
        ...product,
        mrp: product.mrp ?? '',
        features: (product.features ?? []).join('\n'),
      }
    : EMPTY;

// Client-side checks mirror the API's Zod schema; the API still validates everything.
function validate(form) {
  const errors = {};
  if (form.title.trim().length < 2) errors.title = 'Enter a title';
  if (!form.brand.trim()) errors.brand = 'Enter a brand';
  if (!form.category) errors.category = 'Choose a category';
  if (!(Number(form.price) >= 1)) errors.price = 'Price must be at least ₹1';
  if (form.mrp !== '' && Number(form.mrp) < Number(form.price))
    errors.mrp = 'MRP can’t be lower than the price';
  if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    errors.stock = 'Enter a whole number, 0 or more';
  }
  if (form.image && !/^(https?:\/\/|\/images\/)/i.test(form.image)) {
    errors.image = 'Use a full https:// URL or a path starting with /images/';
  }
  if (form.image && !form.alt.trim()) errors.alt = 'Describe the image for screen-reader users';
  return errors;
}

const toPayload = (form) => ({
  title: form.title.trim(),
  brand: form.brand.trim(),
  category: form.category,
  price: Number(form.price),
  ...(form.mrp !== '' && { mrp: Number(form.mrp) }),
  stock: Number(form.stock),
  description: form.description.trim(),
  image: form.image.trim(),
  alt: form.alt.trim(),
  features: form.features
    .split('\n')
    .map((f) => f.trim())
    .filter(Boolean)
    .slice(0, 8),
});

const ProductFormModal = ({ product, isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState(() => toForm(product));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(product);

  const field = (name) => ({
    value: form[name],
    error: errors[name],
    onChange: (e) => {
      setForm((f) => ({ ...f, [name]: e.target.value }));
      setErrors(({ [name]: _removed, ...rest }) => rest);
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      event.currentTarget.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      await onSubmit(toPayload(form));
    } catch (error) {
      setFormError(error.message);
      setErrors(error.fieldErrors ?? {});
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit product' : 'Add product'} size="lg">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {formError && <Alert>{formError}</Alert>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Title" required className="sm:col-span-2" data-autofocus {...field('title')} />
          <Input label="Brand" required {...field('brand')} />
          <Select label="Category" required {...field('category')}>
            <option value="">Choose a category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Input label="Price (₹)" type="number" min="1" required inputMode="numeric" {...field('price')} />
          <Input
            label="MRP (₹)"
            type="number"
            min="0"
            inputMode="numeric"
            hint="Optional original price, shown struck through"
            {...field('mrp')}
          />
          <Input
            label="Stock quantity"
            type="number"
            min="0"
            required
            inputMode="numeric"
            {...field('stock')}
          />
          <ImageUploadField
            value={form.image}
            error={errors.image}
            onChange={(image) => {
              setForm((f) => ({ ...f, image }));
              setErrors(({ image: _removed, ...rest }) => rest);
            }}
          />
          <Input
            label="…or image URL / path"
            hint="Optional. https://… or /images/products/file.webp"
            className="sm:col-span-2"
            {...field('image')}
          />
          <Input
            label="Image alt text"
            className="sm:col-span-2"
            hint="Required when there is an image"
            {...field('alt')}
          />
          <Textarea label="Description" className="sm:col-span-2" {...field('description')} />
          <Textarea
            label="Features"
            className="sm:col-span-2"
            hint="One per line, up to 8"
            {...field('features')}
          />
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={saving}>
            {isEdit ? 'Save changes' : 'Add product'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ProductFormModal;
