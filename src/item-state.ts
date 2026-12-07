import { InvalidInventoryError } from './errors.js';
import type { Item } from './item.js';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

/**
 * Immutable snapshot of what changes every day on an item: its sell-in date and its quality.
 *
 * Every method returns a new state, so the update rules can be written as pure functions.
 * The quality bounds (0 to 50) live here and nowhere else.
 */
export class ItemState {
  private constructor(
    readonly sellIn: number,
    readonly quality: number,
  ) {
    Object.freeze(this);
  }

  static of(sellIn: number, quality: number): ItemState {
    return new ItemState(sellIn, quality);
  }

  static from(item: Item): ItemState {
    assertWholeNumber(item, 'sellIn');
    assertWholeNumber(item, 'quality');
    return new ItemState(item.sellIn, item.quality);
  }

  isExpired(): boolean {
    return this.sellIn < 0;
  }

  oneDayLater(): ItemState {
    return new ItemState(this.sellIn - 1, this.quality);
  }

  /** Never goes above the maximum; a quality already above it (legacy data) is left as is. */
  withQualityIncreasedBy(points: number): ItemState {
    if (this.quality >= MAX_QUALITY) {
      return this;
    }
    return this.withQuality(Math.min(MAX_QUALITY, this.quality + points));
  }

  /** Never goes below the minimum; a quality already below it (legacy data) is left as is. */
  withQualityDecreasedBy(points: number): ItemState {
    if (this.quality <= MIN_QUALITY) {
      return this;
    }
    return this.withQuality(Math.max(MIN_QUALITY, this.quality - points));
  }

  withQualityReset(): ItemState {
    return this.withQuality(MIN_QUALITY);
  }

  private withQuality(quality: number): ItemState {
    return new ItemState(this.sellIn, quality);
  }
}

function assertWholeNumber(item: Item, field: 'sellIn' | 'quality'): void {
  if (!Number.isInteger(item[field])) {
    throw InvalidInventoryError.notAWholeNumber(item.name, field, item[field]);
  }
}
