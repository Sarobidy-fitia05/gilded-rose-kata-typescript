import { InvalidInventoryError } from './errors.js';
import { Item } from './item.js';
import { ItemState } from './item-state.js';
import { ItemUpdaterFactory } from './updater/item-updater-factory.js';

export { Item } from './item.js';

/**
 * The inn: once a day, every item of the inventory is updated according to its kind.
 *
 * This is the only place where items are modified: the rules compute a new state,
 * and the result is written back here.
 */
export class GildedRose {
  readonly items: Item[];

  constructor(
    items: Item[] = [],
    private readonly updaters: ItemUpdaterFactory = new ItemUpdaterFactory(),
  ) {
    assertOnlyItems(items);
    this.items = items;
  }

  updateQuality(): Item[] {
    for (const item of this.items) {
      this.updateItem(item);
    }
    return this.items;
  }

  private updateItem(item: Item): void {
    const tomorrow = this.updaters.updaterFor(item).nextState(ItemState.from(item));

    item.sellIn = tomorrow.sellIn;
    item.quality = tomorrow.quality;
  }
}

function assertOnlyItems(items: readonly unknown[]): void {
  items.forEach((item, position) => {
    if (!(item instanceof Item)) {
      throw InvalidInventoryError.notAnItem(position, item);
    }
  });
}
