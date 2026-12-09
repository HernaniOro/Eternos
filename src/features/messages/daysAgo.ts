// Deterministic date generator — spread posts across last 60 days
export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(8 + (n * 3) % 14, (n * 7) % 60);
  return d.toISOString();
}
