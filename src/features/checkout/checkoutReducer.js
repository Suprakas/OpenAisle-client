// Checkout is local to one page but has many related pieces of state
// (current step, form fields, errors, payment, submit status) that change together.
// useReducer keeps every transition in one place and makes them easy to test.

export const STEPS = ['Shipping', 'Payment', 'Review'];

export const EMPTY_ADDRESS = { fullName: '', phone: '', line1: '', city: '', state: '', pincode: '' };

export const initialCheckoutState = {
  step: 0,
  address: EMPTY_ADDRESS,
  errors: {},
  paymentMethod: 'upi',
  note: '',
  saveAddress: true,
  status: 'idle', // 'idle' | 'submitting' | 'error'
  submitError: '',
};

// Same rules as the server's Zod schema, so most mistakes are caught before the request
export function validateAddress(address) {
  const errors = {};
  if (address.fullName.trim().length < 2) errors.fullName = 'Enter the full name';
  if (!/^[6-9]\d{9}$/.test(address.phone.trim())) errors.phone = 'Enter a 10-digit mobile number';
  if (address.line1.trim().length < 5) errors.line1 = 'Enter the street address';
  if (address.city.trim().length < 2) errors.city = 'Enter the city';
  if (address.state.trim().length < 2) errors.state = 'Enter the state';
  if (!/^\d{6}$/.test(address.pincode.trim())) errors.pincode = 'PIN code must be 6 digits';
  return errors;
}

export function checkoutReducer(state, action) {
  switch (action.type) {
    case 'prefill':
      return { ...state, address: { ...EMPTY_ADDRESS, ...action.address }, saveAddress: false };

    case 'field_changed': {
      const { [action.field]: _removed, ...errors } = state.errors; // clear that field's error as the user types
      return { ...state, address: { ...state.address, [action.field]: action.value }, errors };
    }

    case 'shipping_submitted': {
      const errors = validateAddress(state.address);
      return Object.keys(errors).length ? { ...state, errors } : { ...state, errors: {}, step: 1 };
    }

    case 'payment_selected':
      return { ...state, paymentMethod: action.method };

    case 'note_changed':
      return { ...state, note: action.value };

    case 'save_address_toggled':
      return { ...state, saveAddress: !state.saveAddress };

    case 'next':
      return { ...state, step: Math.min(state.step + 1, STEPS.length - 1) };

    case 'back':
      return { ...state, step: Math.max(state.step - 1, 0), submitError: '', status: 'idle' };

    case 'go_to':
      // Only allow jumping back to steps already completed
      return action.step < state.step ? { ...state, step: action.step } : state;

    case 'submit_started':
      return { ...state, status: 'submitting', submitError: '' };

    case 'submit_failed': {
      const addressErrors = action.fieldErrors ?? {};
      const hasAddressErrors = Object.keys(addressErrors).length > 0;
      return {
        ...state,
        status: 'error',
        submitError: action.message,
        errors: hasAddressErrors ? addressErrors : state.errors,
        step: hasAddressErrors ? 0 : state.step,
      };
    }

    default:
      throw new Error(`Unknown checkout action: ${action.type}`);
  }
}
