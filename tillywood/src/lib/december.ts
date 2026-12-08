/** December (maandindex 11): eindejaarslint op de landingspagina, geen automatische variant. */
export function isDecember(now: Date = new Date()): boolean {
  return now.getMonth() === 11
}