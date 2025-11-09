import { notFound } from "next/navigation";
import { getStaticNewsData } from "../data/news-data";
import BlogPostScreen from "./BlogPostScreen";
import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import { routing } from "@/i18n/routing";
import { NewsBlogs } from "../types/news-types";
import { withStaticGeneration } from "@/config/static-config";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const params: { locale: string; slugNews: string }[] = [];

  for (const locale of routing.locales) {
    try {
      // Fetch all news articles for this locale
      const newsData = await getStaticNewsData(locale);

      if (newsData?.blogs) {
        // Generate params for each news article
        newsData.blogs.forEach((blog: NewsBlogs) => {
          if (blog.slug) {
            params.push({
              locale: locale,
              slugNews: blog.slug,
            });
          }
        });
      }
    } catch (error) {
      console.warn(`Failed to fetch news data for locale ${locale}:`, error);
    }
  }

  return params;
}

interface NewsDetailProps extends LocaleParams {
  params: Promise<{
    locale: string;
    slugNews: string;
  }>;
}

const BlogPost = async (props: NewsDetailProps) => {
  const { locale, slugNews } = await props.params;
  const newsData = await getStaticNewsData(locale);

  // Find the blog post by slugNews
  const blogPost = newsData.blogs.find((blog) => blog.slug === slugNews);

  if (!blogPost) {
    notFound();
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={
        <BlogPostScreen
          mainText={blogPost.mainText}
          header={blogPost.header}
          title={blogPost.title}
          date={blogPost.date}
          newImages={blogPost.images}
          locale={locale}
        />
      }
    />
  );
};

export default withStaticGeneration(BlogPost);
