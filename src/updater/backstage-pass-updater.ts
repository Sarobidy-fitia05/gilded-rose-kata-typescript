import type { ItemState } from '../item-state.js';
import { AgingItemUpdater } from './aging-item-updater.js';

const DOUBLE_GAIN_BELOW_DAYS = 11;
const TRIPLE_GAIN_BELOW_DAYS = 6;

/**
 * Backstage passes gain value as the concert gets closer, and are worthless once it is over.
 */
export class BackstagePassUpdater extends AgingItemUpdater {
  protected changeQualityForTheDay(state: ItemState): ItemState {
    return state.withQualityIncreasedBy(pointsGainedWith(state.sellIn));
  }

  protected changeQualityOnceExpired(state: ItemState): ItemState {
    return state.withQualityReset();
  }
}

function pointsGainedWith(daysBeforeConcert: number): number {
  if (daysBeforeConcert < TRIPLE_GAIN_BELOW_DAYS) {
    return 3;
  }
  if (daysBeforeConcert < DOUBLE_GAIN_BELOW_DAYS) {
    return 2;
  }
  return 1;
}
