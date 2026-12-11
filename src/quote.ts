// The quotes themselves live in each language file (src/i18n), so they can be translated.
export function quoteOfTheDay(quotes: readonly string[]) {
  const day = Math.floor(Date.now() / 86_400_000);
  return quotes[day % quotes.length];
}
