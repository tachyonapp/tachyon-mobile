export function formatArray(arr: readonly string[] | null | undefined): string {
  if (!arr || arr.length === 0) return "—";
  return arr.join(", ");
}
