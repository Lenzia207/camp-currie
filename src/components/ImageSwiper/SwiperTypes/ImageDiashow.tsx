"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface ImageDiashowProps {
  images: string[] | null;
  className?: string | null;
}

export default function ImageDiashow({ images, className }: ImageDiashowProps) {
  return (
    <Swiper
      loop
      effect={"fade"}
      fadeEffect={{ crossFade: true }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      modules={[Autoplay, EffectFade]}
      className={`w-full h-full relative items-center justify-center ${className}`}
    >
      {images?.map((image: string, index) => (
        <SwiperSlide key={index}>
          <div className="mb-14">
            <Image
              src={image}
              alt={image.toString()}
              fill
              className="rounded-3xl w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
