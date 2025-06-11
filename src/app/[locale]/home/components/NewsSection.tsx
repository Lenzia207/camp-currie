"use client";

import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import NewsItem from "./ui/NewsItem";
import { NewsBlogs } from "../../news/types/news-types";
import { formatDate } from "../../news/utils/date-formatter";
import AppButton from "@/components/ui/Buttons/AppButton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./NewsSection.css";
import Link from "next/link";

interface NewsSectionProps {
  title: string;
  subTitle: string;
  blogs: NewsBlogs[];
  locale: string;
}

export default function NewsSection({
  title,
  subTitle,
  blogs,
  locale,
}: NewsSectionProps) {
  return (
    <div>
      <div className="py-20 px-4 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <TitleHeader title={title} subTitle={subTitle} centred />
          <div className="flex  gap-10">
            {blogs?.map((blog: NewsBlogs, idx) => (
              <NewsItem
                key={idx}
                image={blog.image}
                date={formatDate(blog.date, locale)}
                title={blog.title}
                href={`/${locale}/news/${blog.slug}`}
              />
            ))}
          </div>
          <div className="flex justify-center py-20">
            <Link href={`/${locale}/mitmachen`}>
            <AppButton
              variant={"general"}
              text={"Mehr Anzeigen"}
              font={"titleSmall"}
              />
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
