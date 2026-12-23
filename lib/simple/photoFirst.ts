/** Keep the original order, but put entries with a real photo ahead of fallbacks. */
export function photoFirst<T>(items: readonly T[], hasPhoto: (item: T) => boolean): T[] {
  return [...items].sort((a, b) => Number(hasPhoto(b)) - Number(hasPhoto(a)));
}
