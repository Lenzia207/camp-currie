/**
 * Calculates the estimated reading time in minutes
 * @param text The text content to analyze
 * @returns Estimated reading time in minutes
 */
export function calculateReadingTime(text: string): number {
  const WORDS_PER_MINUTE = 225;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / WORDS_PER_MINUTE);
  return minutes;
}

/**
 * Formats the reading time with localized text
 * @param minutes Number of minutes
 * @param locale Current locale
 * @returns Formatted string like "5 Minuten Lesezeit" or "5 min read"
 */
export function formatReadingTime(minutes: number, locale: string): string {
  if (minutes < 1 && locale.startsWith("de")) {
    const unitDE = "Weniger als eine Minute Lesezeit";
    
    return unitDE;
  }

  if (locale.startsWith("de")) {
    const unitDE = `${minutes === 1 ? "Minute" : "Minuten"} Lesezeit`;

    return `${minutes} ${unitDE}`;
  }

  const unitEN = "MIN READ";
  return `${minutes} ${unitEN}`;
}
