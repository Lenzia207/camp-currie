export function formatDate(dateString: string, locale: string) {
  const date = new Date(dateString);

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  // Add specific formatting for German dates
  if (locale.startsWith("de")) {
     (options.day = "2-digit");
  }

  return new Intl.DateTimeFormat(locale, options).format(date);
}
