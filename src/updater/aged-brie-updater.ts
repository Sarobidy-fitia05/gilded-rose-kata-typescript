import type { ItemState } from '../item-state.js';
import { AgingItemUpdater } from './aging-item-updater.js';

/**
 * Aged Brie gets better with age, and twice as fast once expired.
 */
export class AgedBrieUpdater extends AgingItemUpdater {
  protected changeQualityForTheDay(state: ItemState): ItemState {
    return state.withQualityIncreasedBy(1);
  }

  protected changeQualityOnceExpired(state: ItemState): ItemState {
    return state.withQualityIncreasedBy(1);
  }
}
