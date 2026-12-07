import type { Item } from '../item.js';
import { AgedBrieUpdater } from './aged-brie-updater.js';
import { BackstagePassUpdater } from './backstage-pass-updater.js';
import { DegradingItemUpdater } from './degrading-item-updater.js';
import type { ItemUpdater } from './item-updater.js';
import { SulfurasUpdater } from './sulfuras-updater.js';

const CONJURED_PREFIX = 'Conjured';
const NORMAL_DAILY_LOSS = 1;
const CONJURED_DAILY_LOSS = 2;

const UPDATERS_BY_NAME: ReadonlyMap<string, ItemUpdater> = new Map<string, ItemUpdater>([
  ['Aged Brie', new AgedBrieUpdater()],
  ['Sulfuras, Hand of Ragnaros', new SulfurasUpdater()],
  ['Backstage passes to a TAFKAL80ETC concert', new BackstagePassUpdater()],
]);

const CONJURED_UPDATER: ItemUpdater = new DegradingItemUpdater(CONJURED_DAILY_LOSS);
const NORMAL_UPDATER: ItemUpdater = new DegradingItemUpdater(NORMAL_DAILY_LOSS);

/**
 * Chooses the rules that apply to an item, from its name.
 *
 * To support a new kind of item: write its updater, then add one entry here.
 */
export class ItemUpdaterFactory {
  updaterFor(item: Item): ItemUpdater {
    const byName = UPDATERS_BY_NAME.get(item.name);
    if (byName !== undefined) {
      return byName;
    }
    return item.name.startsWith(CONJURED_PREFIX) ? CONJURED_UPDATER : NORMAL_UPDATER;
  }
}
