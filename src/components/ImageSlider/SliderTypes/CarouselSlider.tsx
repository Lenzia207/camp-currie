"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

interface CarouselSliderProps {
  readonly images: { src: string; alt: string }[];
}

export default function CarouselSlider({ images }: CarouselSliderProps) {
  return (
    <section>
      <Swiper
        loop
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 3500 }}
      >
        {images.map((image) => (
          <SwiperSlide key={image.src}>
            <Image
              src={image.src}
              alt={image.alt}
              height={1080}
              width={720}
              className="block h-screen-minus-mainNavigation w-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
