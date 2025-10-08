"use client";

import { useEffect, useRef } from "react";
import NewsItem from "./ui/NewsItem";
import { NewsBlogs } from "../../news/types/news-types";
import { formatDate } from "../../news/utils/date-formatter";
import AppButton from "@/components/ui/Buttons/AppButton";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import SwiperCore from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./NewsSection.css";

import { useState } from "react";
import { NavigationOptions } from "swiper/types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import { pageRoutes } from "@/config/page-routes";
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
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiper, setSwiper] = useState<SwiperCore>();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    if (swiper && prevRef.current && nextRef.current) {
      const nav = swiper.params.navigation as NavigationOptions;

      nav.prevEl = prevRef.current;
      nav.nextEl = nextRef.current;
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, [swiper]);

  return (
    <SectionWrapper title={title} subTitle={subTitle}>
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-2 lg:gap-5 items-center">
          {/* The AppButton to create navigation outside the slides for the previous Slide */}
          <AppButton
            ref={prevRef}
            variant="navigation"
            iconName="CircleArrowLeft"
            className="opacity-50"
          />

          <Swiper
            slidesPerView={isMobile ? 1 : 4}
            spaceBetween={isMobile ? 0 : 20}
            loop
            autoplay={{
              delay: isMobile ? 4000 : 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onSwiper={setSwiper}
            modules={[Autoplay, Navigation, Pagination]}
            className="flex-1"
          >
            {blogs?.map((blog: NewsBlogs, idx) => (
              <SwiperSlide key={idx}>
                <div className="mb-14 h-[400px] flex flex-col">
                  <NewsItem
                    image={blog.images[0] || ""}
                    date={formatDate(blog.date, locale)}
                    title={blog.title}
                    href={pageRoutes.newsDetail(locale, blog.slug)}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* The AppButton to create navigation outside the slides for next Slides*/}
          <AppButton
            ref={nextRef}
            variant="navigation"
            iconName="CircleArrowRight"
            className="opacity-50"
          />
        </div>

        <div className="mt-10">
          <Link href={pageRoutes.join(locale)}>
            <AppButton
              variant={"general"}
              text={"Mehr Anzeigen"}
              font={"titleSmall"}
            />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
