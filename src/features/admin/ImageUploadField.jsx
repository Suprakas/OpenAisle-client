import { useId, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import Icon from '@/components/ui/Icon';
import { uploadProductImage } from './uploadsApi';

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Upload a product photo: pick a file → quick checks in the browser → upload →
// the returned URL becomes the product's `image`. The server checks everything again.
const ImageUploadField = ({ value, onChange, error }) => {
  const inputRef = useRef(null);
  const id = useId();
  const [status, setStatus] = useState('idle'); // 'idle' | 'uploading'
  const [uploadError, setUploadError] = useState('');
  const shownError = uploadError || error;

  const pick = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ''; // allow picking the same file again after an error
    if (!file) return;

    if (!TYPES.includes(file.type)) return setUploadError('Choose a JPG, PNG or WebP image');
    if (file.size > MAX_BYTES) return setUploadError('Image must be 2 MB or smaller');

    setUploadError('');
    setStatus('uploading');
    try {
      const { url } = await uploadProductImage(file);
      onChange(url);
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setStatus('idle');
    }
  };

  return (
    <div className="flex flex-col gap-2 sm:col-span-2">
      <span id={`${id}-label`} className="text-sm font-medium">
        Product image
      </span>
      <div className="flex flex-wrap items-center gap-4">
        <div className="bg-placeholder text-muted border-line grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border">
          {status === 'uploading' ? (
            <Spinner />
          ) : value ? (
            <img src={value} alt="Current product image preview" className="h-full w-full object-cover" />
          ) : (
            <Icon name="plus" size={28} />
          )}
        </div>

        <div className="flex flex-col gap-2">
          {/* The real file input is hidden; the visible button opens it, so it can be styled
              and still works with the keyboard and screen readers. */}
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={TYPES.join(',')}
            onChange={pick}
            className="sr-only"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => inputRef.current?.click()}
              isLoading={status === 'uploading'}
              aria-describedby={`${id}-hint${shownError ? ` ${id}-error` : ''}`}
            >
              {value ? 'Replace image' : 'Upload image'}
            </Button>
            {value && status !== 'uploading' && (
              <Button variant="ghost" size="sm" onClick={() => onChange('')}>
                Remove
              </Button>
            )}
          </div>
          <p id={`${id}-hint`} className="text-muted text-xs">
            JPG, PNG or WebP, up to 2 MB. Square images (e.g. 1000 × 1000) look best.
          </p>
          <p role="status" className="sr-only">
            {status === 'uploading' ? 'Uploading image…' : ''}
          </p>
        </div>
      </div>
      {shownError && (
        <p id={`${id}-error`} className="text-danger text-sm" role="alert">
          {shownError}
        </p>
      )}
    </div>
  );
};

export default ImageUploadField;
