import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('only updates after the value stops changing', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 400), {
      initialProps: { value: 'h' },
    });

    rerender({ value: 'he' });
    act(() => vi.advanceTimersByTime(200));
    rerender({ value: 'head' });
    act(() => vi.advanceTimersByTime(399));
    expect(result.current).toBe('h');

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe('head');
  });
});
