import type { ItemState } from '../item-state.js';
import { AgingItemUpdater } from './aging-item-updater.js';

/**
 * An item that loses quality every day, twice as fast once expired.
 * The daily loss is 1 for a normal item and 2 for a conjured one.
 */
export class DegradingItemUpdater extends AgingItemUpdater {
  constructor(private readonly dailyLoss: number) {
    super();
    if (!Number.isInteger(dailyLoss) || dailyLoss < 1) {
      throw new RangeError(`The daily quality loss must be a whole number of at least 1, got ${dailyLoss}.`);
    }
  }

  protected changeQualityForTheDay(state: ItemState): ItemState {
    return state.withQualityDecreasedBy(this.dailyLoss);
  }

  protected changeQualityOnceExpired(state: ItemState): ItemState {
    return state.withQualityDecreasedBy(this.dailyLoss);
  }
}
