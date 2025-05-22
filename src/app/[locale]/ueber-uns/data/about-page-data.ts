import AboutPage from "../page";
import { AboutPageData } from "../types/types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the about-us page.
 */
export async function fetchAboutPageData(locale: string): Promise<AboutPageData> {
  const aboutUsData = await import(`../../../../../messages/${locale}/about.json`);
  return aboutUsData.default.AboutPage;
}