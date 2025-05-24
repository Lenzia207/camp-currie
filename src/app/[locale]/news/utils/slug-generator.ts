/**
 * Converts German umlauts and special characters to their ASCII equivalents
 */
function convertGermanChars(str: string): string {
  const germanChars: { [key: string]: string } = {
    ä: "ae",
    ö: "oe",
    ü: "ue",
    ß: "ss",
    Ä: "Ae",
    Ö: "Oe",
    Ü: "Ue",
  };

  return str.replace(/[äöüßÄÖÜ]/g, (match) => germanChars[match]);
}

/**
 * Generates a URL-friendly slug from a title and date
 * @param title The title to convert into a slug
 * @param date ISO date string (YYYY-MM-DD)
 * @returns URL-friendly slug
 */
export function generateSlug(
  title: string,
  date?: string,

): string {
  // Convert title to lowercase and handle special characters
  let slug = convertGermanChars(title.toLowerCase());

  // Remove all special characters and replace spaces with hyphens
  slug = slug
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .trim(); // Remove trailing spaces

  // Get the year from the date or use current date if not provided
  const dateObj = date ? new Date(date) : null;
  const year = dateObj?.getFullYear();
  const month = dateObj?.getMonth()? + 1 : 1; // Months are 0-indexed in JavaScript, so add 1
  const day = dateObj?.getDate();

  const blogDate = `${year}${month
    .toString()
    .padStart(2, "0")}${day?.toString()}`;

  // Limit slug length while keeping words intact
  const maxSlugLength = 50;
  if (slug.length > maxSlugLength) {
    const words = slug.split("-");
    slug = "";
    for (const word of words) {
      if ((slug + word).length <= maxSlugLength) {
        slug += (slug ? "-" : "") + word;
      } else {
        break;
      }
    }
  }

  if (date == null || date == undefined || date == "") {
    return slug; // If no date, return just the slug
  }

  // Combine parts: category (if exists) + year + slug
  const parts = [slug, blogDate].filter(Boolean); // Remove null values

  return parts.join("-");
}
