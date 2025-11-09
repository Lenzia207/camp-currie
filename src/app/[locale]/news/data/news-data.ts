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
    slug: generateSlug(blog.title, blog.date),
  }));

  return {
    ...data,
    blogs: blogsWithSlugs,
  };
}

// Create a static version of fetchNewsPageData
export async function getStaticNewsData(locale: string): Promise<NewsPageData> {
  try {
    // Import static JSON data directly
    const newsData = await import(`../../../../../messages/${locale}/news.json`);
    const data = newsData.default.NewsPage;

    // Generate slugs for each blog post (same logic as in your original fetchNewsPageData)
    const blogsWithSlugs = data.blogs.map((blog: NewsBlogs) => ({
      ...blog,
      slug: generateSlug(blog.title, blog.date),
    }));

    return {
      ...data,
      blogs: blogsWithSlugs,
    };
  } catch (error) {
    console.warn(`Failed to load news data for locale ${locale}:`, error);
    // Fallback to default locale
    const newsData = await import(`../../../../../messages/de/news.json`);
    const data = newsData.default.NewsPage;
    
    const blogsWithSlugs = data.blogs.map((blog: Omit<NewsBlogs, 'slug'>) => ({
      ...blog,
      slug: generateSlug(blog.title, blog.date),
    }));

    return {
      ...data,
      blogs: blogsWithSlugs,
    };
  }
}