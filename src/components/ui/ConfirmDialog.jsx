import Button from './Button';
import Modal from './Modal';

const ConfirmDialog = ({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  onConfirm,
  onCancel,
  isLoading,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onCancel}
    title={title}
    description={description}
    role="alertdialog"
    footer={
      <>
        <Button variant="secondary" onClick={onCancel} data-autofocus>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} isLoading={isLoading}>
          {confirmLabel}
        </Button>
      </>
    }
  />
);

export default ConfirmDialog;
