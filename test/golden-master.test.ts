import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { GildedRose, Item } from '../src/gilded-rose.js';

/**
 * Golden master: compares the evolution of a very large number of items over several days
 * with a reference output generated from the original code.
 *
 * The reference file is the same one as in the Java and PHP versions: the three original implementations
 * produce exactly the same output, so this test also proves that the port behaves like the Java one.
 *
 * To regenerate the reference (only when a behavior change is intended):
 * npm run golden-master:update
 */

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const DAYS = 3;
const REFERENCE = fileURLToPath(new URL('./fixtures/golden-master.txt', import.meta.url));

it('behaves exactly like the golden master', () => {
  const actual = simulate();

  if (process.env['GOLDEN_UPDATE'] === '1') {
    writeFileSync(REFERENCE, actual);
  }

  expect(actual).toBe(readFileSync(REFERENCE, 'utf8'));
});

function simulate(): string {
  let output = '';
  for (const name of NAMES) {
    for (let sellIn = -2; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        output += simulateOne(name, sellIn, quality);
      }
    }
  }

  // Sulfuras is legendary: its quality is 80.
  for (let sellIn = -2; sellIn <= 15; sellIn++) {
    output += simulateOne('Sulfuras, Hand of Ragnaros', sellIn, 80);
  }
  return output;
}

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);

  let line = `${item.name}, ${item.sellIn}, ${item.quality}`;
  for (let day = 1; day <= DAYS; day++) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }
  return `${line}\n`;
}
