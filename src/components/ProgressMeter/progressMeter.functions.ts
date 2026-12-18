const pad = (value: number) => String(value).padStart(2, '0');

// "01 / 04 done", or "— / — done" while loading.
export function formatCount(done: number, total: number, loading: boolean): string {
  if (loading) return '— / — done';
  return `${pad(done)} / ${pad(total)} done`;
}
