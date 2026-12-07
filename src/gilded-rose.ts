export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const DOUBLE_GAIN_BELOW_DAYS = 11;
const TRIPLE_GAIN_BELOW_DAYS = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Item[] {
    for (const item of this.items) {
      updateItem(item);
    }
    return this.items;
  }
}

function updateItem(item: Item): void {
  if (item.name === SULFURAS) {
    return;
  }

  updateQualityForTheDay(item);
  item.sellIn = item.sellIn - 1;

  if (item.sellIn < 0) {
    updateQualityOnceExpired(item);
  }
}

function updateQualityForTheDay(item: Item): void {
  switch (item.name) {
    case AGED_BRIE:
      increaseQuality(item);
      break;
    case BACKSTAGE_PASSES:
      increaseQuality(item);
      if (item.sellIn < DOUBLE_GAIN_BELOW_DAYS) {
        increaseQuality(item);
      }
      if (item.sellIn < TRIPLE_GAIN_BELOW_DAYS) {
        increaseQuality(item);
      }
      break;
    default:
      decreaseQuality(item);
  }
}

function updateQualityOnceExpired(item: Item): void {
  switch (item.name) {
    case AGED_BRIE:
      increaseQuality(item);
      break;
    case BACKSTAGE_PASSES:
      item.quality = MIN_QUALITY;
      break;
    default:
      decreaseQuality(item);
  }
}

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + 1;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = item.quality - 1;
  }
}
