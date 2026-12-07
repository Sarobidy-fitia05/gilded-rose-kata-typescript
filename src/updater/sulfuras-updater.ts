import type { ItemState } from '../item-state.js';
import type { ItemUpdater } from './item-updater.js';

/**
 * Sulfuras is legendary: it is never sold and never loses quality.
 */
export class SulfurasUpdater implements ItemUpdater {
  nextState(today: ItemState): ItemState {
    return today;
  }
}
