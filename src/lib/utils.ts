export function formatDistance(km: string): string {
  const d = parseFloat(km);
  if (d > 1_000_000) return `${(d / 1_000_000).toFixed(2)}M km`;
  if (d > 1_000) return `${(d / 1_000).toFixed(1)}K km`;
  return `${d.toFixed(0)} km`;
}

export function formatSpeed(kph: string): string {
  return `${parseFloat(kph).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} km/h`;
}

export function formatDiameter(min: number, max: number): string {
  const avg = (min + max) / 2;
  if (avg > 1000) return `${(avg / 1000).toFixed(2)} km`;
  return `${avg.toFixed(0)} m`;
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
