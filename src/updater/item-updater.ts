import type { ItemState } from '../item-state.js';

/**
 * The daily rules of one kind of item.
 *
 * Pure function: it receives today's state and returns tomorrow's, without modifying anything.
 */
export interface ItemUpdater {
  nextState(today: ItemState): ItemState;
}
