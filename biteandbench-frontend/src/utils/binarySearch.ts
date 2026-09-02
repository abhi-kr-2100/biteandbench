/**
 * Performs a binary search on a sorted array to find the index of the first element
 * that satisfies the given predicate.
 *
 * Assumes the array is partitioned such that all elements for which `predicate` returns `false`
 * precede all elements for which `predicate` returns `true`.
 *
 * @param array - The sorted array to search through.
 * @param predicate - A function that returns `true` when an element meets the condition.
 * @returns The index of the first element for which `predicate` returns `true`,
 *          or `array.length` if no element satisfies the predicate.
 */
export function binarySearch<T>(
  array: readonly T[],
  predicate: (item: T, index: number) => boolean,
): number {
  let low = 0;
  let high = array.length - 1;
  let startIndex = array.length;

  while (low <= high) {
    const mid = (low + high) >> 1;
    if (predicate(array[mid], mid)) {
      startIndex = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return startIndex;
}

export const lowerBound = binarySearch;
