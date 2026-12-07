import { describe, expect, it } from 'vitest';
import { ItemState } from '../src/item-state.js';
import { DegradingItemUpdater } from '../src/updater/degrading-item-updater.js';

/**
 * The rules are pure: computing tomorrow never modifies today.
 */
describe('ItemState', () => {
  it('returns a new state on every change and leaves the original untouched', () => {
    const today = ItemState.of(10, 20);

    const tomorrow = today.oneDayLater().withQualityDecreasedBy(3);

    expect(today).toEqual(ItemState.of(10, 20));
    expect(tomorrow).toEqual(ItemState.of(9, 17));
  });

  it('cannot be modified, even at runtime', () => {
    const state = ItemState.of(10, 20);

    expect(Object.isFrozen(state)).toBe(true);
    expect(() => {
      (state as { quality: number }).quality = 0;
    }).toThrow(TypeError);
  });

  it('leaves a quality already out of bounds as is', () => {
    expect(ItemState.of(5, 80).withQualityIncreasedBy(1).quality).toBe(80);
    expect(ItemState.of(5, -3).withQualityDecreasedBy(1).quality).toBe(-3);
  });
});

describe('an updater', () => {
  it('does not modify the state it receives', () => {
    const today = ItemState.of(0, 20);

    const tomorrow = new DegradingItemUpdater(1).nextState(today);

    expect(today).toEqual(ItemState.of(0, 20));
    expect(tomorrow).toEqual(ItemState.of(-1, 18));
  });

  it('refuses a daily loss of less than one point', () => {
    expect(() => new DegradingItemUpdater(0)).toThrow(
      new RangeError('The daily quality loss must be a whole number of at least 1, got 0.'),
    );
    expect(() => new DegradingItemUpdater(1.5)).toThrow(RangeError);
  });
});
