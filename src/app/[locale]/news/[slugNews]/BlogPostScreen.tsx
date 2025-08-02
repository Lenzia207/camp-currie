"use client";

import { theme } from "@/config/theme";
import { NewsBlogs } from "../types/news-types";
import Image from "next/image";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { formatDate } from "../utils/date-formatter";
import { calculateReadingTime, formatReadingTime } from "../utils/read-time";
import { findLinksAndMakeHref } from "@/app/utils/utils";
import ImageSwiper from "@/components/ImageSwiper/AppSwiper";

interface BlogPostScreenProps {
  // blog: NewsBlogs;
  locale: string;
  mainText: string;
  title: string;
  date: string;
  newImages: string[];
  header: string | undefined;
}

export default function BlogPostScreen({
  locale,
  mainText,
  title,
  newImages,
  date,
  header,
}: BlogPostScreenProps) {
  const readingTime = calculateReadingTime(mainText ?? "");

  return (
    <article>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 bg-background">
        <div className="pb-8 lg:px-10">
          <TitleHeader title={title} />
        </div>

        <div className="relative lg:w-11/12 aspect-video mx-auto">
          <ImageSwiper
            variant={"gallery"}
            images={newImages}
            showThumbnails={false}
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
                {formatDate(date, locale)}
              </span>
            </div>
          </header>

          {/* Main Article Section */}
          <div className="flex flex-1 flex-col gap-10">
            {header && (
              <div className="paragraph-sm lg:paragraph text-black lg:text-justify">
                {header}
              </div>
            )}
            <div className="paragraph-sm lg:paragraph text-black text-justify whitespace-pre-line">
              {findLinksAndMakeHref({
                text: mainText,
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
