import externeDownloads from '../../../src/data/externe-downloads.json'

export function resolveDownloadHref(href: string): string {
  const mapped = (externeDownloads as Record<string, string>)[href]
  return mapped ?? href
}