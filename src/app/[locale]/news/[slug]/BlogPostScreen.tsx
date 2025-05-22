"use client";

import { theme } from "@/config/theme";
import { NewsBlogs } from "../types/news-types";
import Image from "next/image";

interface BlogPostScreenProps {
  blog: NewsBlogs;
}

export default function BlogPostScreen({ blog }: BlogPostScreenProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <div className="relative w-full aspect-video mb-8">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover rounded-lg"
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
      </div>

      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span 
            className="text-primary"
            style={theme.font.paragraphSemiBold}
          >
            {blog.category}
          </span>
          <span 
            className="text-gray-500"
            style={theme.font.paragraphLight}
          >
            {blog.date}
          </span>
        </div>
        <h1 
          className="text-black"
          style={theme.font.titleLarge}
        >
          {blog.title}
        </h1>
      </header>

      <div 
        className="text-black"
        style={theme.font.paragraph}
      >
        {blog.description}
      </div>
    </article>
  );
}