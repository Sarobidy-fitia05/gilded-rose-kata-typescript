import type { ItemState } from '../item-state.js';
import type { ItemUpdater } from './item-updater.js';

/**
 * Template of a day for an item that ages:
 * its quality changes, one day passes, then an expired item gets a second adjustment.
 *
 * Subclasses only say how their quality evolves.
 */
export abstract class AgingItemUpdater implements ItemUpdater {
  nextState(today: ItemState): ItemState {
    const tomorrow = this.changeQualityForTheDay(today).oneDayLater();

    if (tomorrow.isExpired()) {
      return this.changeQualityOnceExpired(tomorrow);
    }
    return tomorrow;
  }

  protected abstract changeQualityForTheDay(state: ItemState): ItemState;

  protected abstract changeQualityOnceExpired(state: ItemState): ItemState;
}
