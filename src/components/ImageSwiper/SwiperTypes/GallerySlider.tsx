"use client";
import {
  Autoplay,
  EffectFade,
  FreeMode,
  Navigation,
  Pagination,
  Thumbs,
} from "swiper/modules";
import { Swiper as SwiperCore } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Image from "next/image";
import { useState } from "react";

interface GallerySliderProps {
  images: string[];
}
export default function GallerySlider({ images }: GallerySliderProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperCore | null>(null);
  return (
    // Add max-width and center the slider
    <section className="mx-auto px-4">
      <Swiper
        loop
        navigation
        spaceBetween={30}
        effect={"fade"}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[
          Navigation,
          Pagination,
          Autoplay,
          FreeMode,
          Thumbs,
          EffectFade,
        ]}
        autoplay={{ delay: 3500 }}
        // Main slider
        className="h-80 lg:h-[600px] rounded-lg"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <Image
              src={image}
              alt={image.toString()}
              height={1080}
              width={720}
              // Main image
              className="block h-[600px] w-full object-cover rounded-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail */}
      <div className="hidden lg:block">
        <Swiper
          onSwiper={setThumbsSwiper}
          loop={true}
          spaceBetween={12}
          slidesPerView={7}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          // Thumbnail
          className="thumbs mt-3 h-16 w-full rounded-lg"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <button className="flex h-full w-full items-center justify-center">
                <Image
                  src={image}
                  alt={image.toString()}
                  height={1080}
                  width={720}
                  className="block h-full w-full object-cover rounded-lg"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
