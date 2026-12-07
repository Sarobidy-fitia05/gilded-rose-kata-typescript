/**
 * Raised when the inventory given to the inn cannot be updated.
 */
export class InvalidInventoryError extends Error {
  override readonly name = 'InvalidInventoryError';

  static notAnItem(position: number, value: unknown): InvalidInventoryError {
    return new InvalidInventoryError(
      `The inventory must only contain Item objects, got ${describe(value)} at position ${position}.`,
    );
  }

  static notAWholeNumber(itemName: string, field: 'sellIn' | 'quality', value: unknown): InvalidInventoryError {
    return new InvalidInventoryError(
      `The ${field} of "${itemName}" must be a whole number, got ${describe(value)}.`,
    );
  }
}

function describe(value: unknown): string {
  if (value === null) {
    return 'null';
  }
  if (typeof value === 'object') {
    return value.constructor?.name ?? 'object';
  }
  return `${typeof value} ${String(value)}`;
}
