export function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
  const item = items.at(index);
  if (item == null) {
    throw new RangeError(`The list has no item at index ${String(index)}.`);
  }
  return item;
}
