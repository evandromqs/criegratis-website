/** Data local no formato YYYY-MM-DD. `toISOString()` usa UTC e adianta o dia à noite no Brasil. */
export function toDateInput(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
