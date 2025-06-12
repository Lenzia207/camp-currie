"use client";
import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import ImageSwiper from "@/components/ImageSwiper/AppSwiper";

interface InfoMediaSectionProps {
  reversed?: boolean;
  title: string;
  description: string;
  images: string[];
  btnHref: string;
  btnText: string;
}
export default function InfoMediaSection({
  title,
  description,
  btnHref,
  btnText,
  images,
  reversed,
}: InfoMediaSectionProps) {
  const TextColumn = (
    <div className="flex-1 flex flex-col justify-between">
      <div>
        <h2 className="text-black" style={theme.font.titleLarge}>
          {title}
        </h2>
        <div className="w-16 border-b-2 border-gray-800 mt-1 mb-6"></div>
        <p
          className="text-black mb-6 leading-relaxed whitespace-pre-line text-justify"
          style={theme.font.paragraph}
        >
          {description}
        </p>
      </div>

      <Link href={btnHref}>
        <AppButton variant="general" text={btnText} font={"titleSmall"} />
      </Link>
    </div>
  );

  const MediaColumn = (
    <div className="flex-1 lg:w-1/2 sm:w-1/3">
      <ImageSwiper variant={"diashow"} images={images} />
    </div>
  );

  return (
    <section className="flex py-28 px-20 gap-10 bg-white lg:flex-row sm:flex-col">
      {reversed ? MediaColumn : TextColumn}
      {reversed ? TextColumn : MediaColumn}
    </section>
  );
}
