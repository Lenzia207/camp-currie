import { notFound } from "next/navigation";
import { fetchNewsPageData } from "../data/news-data";
import BlogPostScreen from "./BlogPostScreen";

export default async function BlogPost({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const newsData = await fetchNewsPageData(locale);
  
  // Find the blog post by slug
  const blogPost = newsData.blogs.find(blog => blog.slug === slug);
  
  if (!blogPost) {
    notFound();
  }

  return <BlogPostScreen blog={blogPost} />;
}