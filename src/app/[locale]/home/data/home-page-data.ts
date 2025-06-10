import { HomePageData } from "../types/home-types";
import { NewsBlogs } from "../../news/types/news-types";
import { generateSlug } from "../../news/utils/slug-generator";
import { cache } from "react";

/*
 * Fetches the translation data for the home page.
 * Using React cache() ensures the data is only fetched once per request
 * and reused across all components that need it.
 */
export const fetchHomePageData = cache(async function (
  locale: string
): Promise<HomePageData> {
  const [homeData, aboutData, newsData, faqData ] = await Promise.all([
    import(`../../../../../messages/${locale}/home.json`),
    import(`../../../../../messages/${locale}/about.json`),
    import(`../../../../../messages/${locale}/news.json`),
    import(`../../../../../messages/${locale}/faq.json`),
  ]);

  // Generate slugs for news items
  const newsWithSlugs = {
    ...newsData.default.NewsPage,
    blogs: newsData.default.NewsPage.blogs.map((blog: NewsBlogs) => ({
      ...blog,
      slug: generateSlug(blog.title, blog.date),
    })),
  };

  return {
    ...homeData.default.HomePage,
    aboutSection: aboutData.default.AboutPage,
    newsSection: newsWithSlugs,
    faqSection: faqData.default.FAQ,
  };
});
export default fetchHomePageData;
