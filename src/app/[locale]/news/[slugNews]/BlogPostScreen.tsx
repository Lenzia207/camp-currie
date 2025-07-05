"use client";

import { theme } from "@/config/theme";
import { NewsBlogs } from "../types/news-types";
import Image from "next/image";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { formatDate } from "../utils/date-formatter";
import { calculateReadingTime, formatReadingTime } from "../utils/read-time";
import { findLinksAndMakeHref } from "@/app/utils/utils";

interface BlogPostScreenProps {
  blog: NewsBlogs;
  locale: string;
}

export default function BlogPostScreen({ blog, locale }: BlogPostScreenProps) {
  const readingTime = calculateReadingTime(blog.mainText ?? "");

  return (
    <article>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 bg-background">
        <div className="pb-8 lg:px-10">
          <TitleHeader title={blog.title} />
        </div>

        <div className="relative lg:w-11/12 aspect-video mx-auto">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover rounded-t-lg"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />
        </div>
      </div>
      <div className="py-8 lg:py-20 bg-white">
        <div className="flex flex-col mx-auto px-6 lg:px-20 gap-2 lg:gap-8 ">
          <header className="flex-1 ">
            <div className="flex flex-col gap-2 mb-4">
              <span className="text-black" style={theme.font.paragraphLight}>
                {formatReadingTime(readingTime, locale)}
              </span>
              <span className="text-black" style={theme.font.paragraphLight}>
                {formatDate(blog.date, locale)}
              </span>
            </div>
          </header>

          {/* Main Article Section */}
          <div className="flex flex-1 flex-col gap-10">
            {blog.header && (
              <div className="paragraph-sm lg:paragraph text-black lg:text-justify">
                {blog.header}
              </div>
            )}
            <div className="paragraph-sm lg:paragraph text-black text-justify whitespace-pre-line">
              {findLinksAndMakeHref({
                text: blog.mainText,
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
