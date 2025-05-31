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
      {" "}
      <div className="py-20 px-4 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <TitleHeader title={title} subTitle={subTitle} centred />
          <div className="relative mt-16">
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                enabled: true,
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                // when window width is >= 640px (mobile)
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                // when window width is >= 768px (tablet)
                768: {
                  slidesPerView: 2,
                  spaceBetween: 30,
                },
                // when window width is >= 1024px (desktop)
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}
              className="newsSwiper"
              slidesOffsetBefore={0}
              slidesOffsetAfter={0}
            >
              {blogs?.map((blog: NewsBlogs, idx) => (
                <SwiperSlide key={idx} className="h-auto">
                  <NewsItem
                    image={blog.image}
                    date={formatDate(blog.date, locale)}
                    title={blog.title}
                    href={`/${locale}/news/${blog.slug}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="flex justify-center py-20">
            <AppButton
              variant={"general"}
              text={"Mehr Anzeigen"}
              font={"titleSmall"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
