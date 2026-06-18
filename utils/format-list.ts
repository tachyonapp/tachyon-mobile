export function formatList(items: string[], empty: string): string {
  return items.length > 0 ? items.join(", ") : empty;
}
