export function parseDateUTC(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`)
}

export function yearOf(isoDate: string): number {
  return parseDateUTC(isoDate).getUTCFullYear()
}

const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDateUTC(isoDate: string): string {
  return formatter.format(parseDateUTC(isoDate))
}
