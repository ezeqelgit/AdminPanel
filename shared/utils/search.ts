export function toIlikePattern(raw: string): string {
  const escaped = raw.replace(/[\\%_]/g, '\\$&')
  return `%${escaped}%`
}
