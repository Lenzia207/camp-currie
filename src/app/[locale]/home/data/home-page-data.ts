import { HomePageData } from "../types/home-types";

/*
 * Fetches the translation data for the home page.
 */
export async function fetchHomePageData(locale: string): Promise<HomePageData> {
  const [homeData, faqData] = await Promise.all([
    import(`../../../../../messages/${locale}/home.json`),
    import(`../../../../../messages/${locale}/faq.json`)
  ]);
  
  return {
    ...homeData.default.HomePage,
    faqSection: faqData.default.FAQ
  };
}


