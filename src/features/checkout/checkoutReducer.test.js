import { describe, expect, it } from 'vitest';
import { checkoutReducer, initialCheckoutState, validateAddress } from './checkoutReducer';

const validAddress = {
  fullName: 'Asha Roy',
  phone: '9876543210',
  line1: '12 Lake Road',
  city: 'Kolkata',
  state: 'West Bengal',
  pincode: '700029',
};

describe('checkoutReducer', () => {
  it('stays on shipping and shows errors when the address is invalid', () => {
    const state = checkoutReducer(initialCheckoutState, { type: 'shipping_submitted' });
    expect(state.step).toBe(0);
    expect(Object.keys(state.errors)).toEqual(['fullName', 'phone', 'line1', 'city', 'state', 'pincode']);
  });

  it('clears a field error as the user types', () => {
    let state = checkoutReducer(initialCheckoutState, { type: 'shipping_submitted' });
    state = checkoutReducer(state, { type: 'field_changed', field: 'city', value: 'Kolkata' });
    expect(state.errors.city).toBeUndefined();
    expect(state.errors.phone).toBeDefined();
  });

  it('moves through the steps and only jumps back to completed ones', () => {
    let state = checkoutReducer(initialCheckoutState, { type: 'prefill', address: validAddress });
    state = checkoutReducer(state, { type: 'shipping_submitted' });
    expect(state.step).toBe(1);
    state = checkoutReducer(state, { type: 'go_to', step: 2 });
    expect(state.step).toBe(1);
    state = checkoutReducer(state, { type: 'next' });
    expect(state.step).toBe(2);
    state = checkoutReducer(state, { type: 'go_to', step: 0 });
    expect(state.step).toBe(0);
  });

  it('sends the user back to shipping when the server rejects the address', () => {
    const atReview = { ...initialCheckoutState, step: 2, address: validAddress };
    const state = checkoutReducer(atReview, {
      type: 'submit_failed',
      message: 'Please check the highlighted fields',
      fieldErrors: { pincode: 'PIN code must be 6 digits' },
    });
    expect(state.step).toBe(0);
    expect(state.errors.pincode).toMatch(/6 digits/);
  });

  it('validates Indian mobile numbers and PIN codes', () => {
    expect(validateAddress(validAddress)).toEqual({});
    expect(validateAddress({ ...validAddress, phone: '12345', pincode: '7000' })).toEqual({
      phone: expect.any(String),
      pincode: expect.any(String),
    });
  });
});
