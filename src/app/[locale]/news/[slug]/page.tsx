import { notFound } from "next/navigation";
import { fetchNewsPageData } from "../data/news-data";
import BlogPostScreen from "./BlogPostScreen";
import PageWrapper from "@/components/PageWrapper";
import { LocaleSlugParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

const BlogPost = async (props: LocaleSlugParams) => {
  const { locale, slug } = await props.params;
  const newsData = await fetchNewsPageData(locale);

  // Find the blog post by slug
  const blogPost = newsData.blogs.find((blog) => blog.slug === slug);

  if (!blogPost) {
    notFound();
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={<BlogPostScreen blog={blogPost} locale={locale} />}
    />
  );
}

export default withStaticGeneration(BlogPost);
