import { NewsPageData } from "../types/news-types";

/*
 * Fetches the translation data for the news page.
 */
export async function fetchNewsPageData(locale: string): Promise<NewsPageData> {
  const newsData = await import(`../../../../../messages/${locale}/news.json`);
  return newsData.default.NewsPage;
}