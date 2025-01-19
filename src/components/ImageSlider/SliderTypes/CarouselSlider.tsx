"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface CarouselSliderProps {
  readonly images: { src: string; alt: string }[];
}

export default function CarouselSlider({ images }: CarouselSliderProps) {
  return (
    <section>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 3500 }}
      >
        {images.map((image) => (
          <SwiperSlide key={image.src}>
            <img
              src={image.src}
              alt={image.alt}
              className="block h-screen-minus-mainNavigation w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
