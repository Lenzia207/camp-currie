import { notFound } from "next/navigation";
import { fetchNewsPageData } from "../data/news-data";
import BlogPostScreen from "./BlogPostScreen";
import PageWrapper from "@/components/PageWrapper";
import { LocaleNewsParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

const BlogPost = async (props: LocaleNewsParams) => {
  const { locale, slugNews } = await props.params;
  const newsData = await fetchNewsPageData(locale);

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
