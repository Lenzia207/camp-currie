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
        pagination={{ type: "bullets" }}
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 3000 }}
      >
        {images.map((image) => (
          <SwiperSlide key={image.src}>
            <div>
              <img
                src={image.src}
                alt={image.alt}
                className="block h-[60vh] w-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
