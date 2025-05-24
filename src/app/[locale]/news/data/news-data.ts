import { NewsBlogs, NewsPageData } from "../types/news-types";

/*
 * Fetches the translation data for the news page.
 */
import { generateSlug } from "../utils/slug-generator";

export async function fetchNewsPageData(locale: string): Promise<NewsPageData> {
  const newsData = await import(`../../../../../messages/${locale}/news.json`);
  const data = newsData.default.NewsPage;

  // Generate slugs for each blog post
  const blogsWithSlugs = data.blogs.map((blog: NewsBlogs) => ({
    ...blog,
    slug: generateSlug(blog.title, blog.date, blog.category),
  }));

  return {
    ...data,
    blogs: blogsWithSlugs,
  };
}
