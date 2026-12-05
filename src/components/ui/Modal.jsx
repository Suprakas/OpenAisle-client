import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { useFocusTrap } from '@/hooks/useFocusTrap';

// Accessible dialog: focus moves inside, Tab stays inside, Escape closes,
// and focus returns to the button that opened it.
const Modal = ({ isOpen, onClose, title, description, size = 'md', role = 'dialog', children, footer }) => {
  const ref = useRef(null);
  const titleId = useId();
  const descId = useId();
  useFocusTrap(ref, isOpen, onClose);

  if (!isOpen) return null;

  return createPortal(
    <div className="bg-ink/55 fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 py-10 sm:py-16">
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose} />
      <div
        ref={ref}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={clsx(
          'animate-slide-up bg-paper relative flex w-full flex-col gap-5 rounded-xl p-6 shadow-xl',
          size === 'lg' ? 'max-w-2xl' : 'max-w-md',
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id={titleId} className="text-2xl font-bold">
              {title}
            </h2>
            {description && (
              <p id={descId} className="text-body text-[15px]">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:bg-surface hover:text-ink -mt-1 -mr-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-2xl"
          >
            ×
          </button>
        </div>
        {children}
        {footer && <div className="flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
