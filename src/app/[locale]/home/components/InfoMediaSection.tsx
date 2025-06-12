import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

interface InfoMediaSectionProps {
  reversed?: boolean;
  title: string;
  description: string;
  btnHref: string;
  btnText: string;
}
export default function InfoMediaSection({
  title,
  description,
  btnHref,
  btnText,
  reversed,
}: InfoMediaSectionProps) {
  const TextColumn = (
    <div className="flex-1 flex flex-col justify-between min-h-[570px]">
      <div>
        <h2 className="text-black" style={theme.font.titleLarge}>
          {title}
        </h2>
        <div className="w-16 border-b-2 border-gray-800 mt-1 mb-6"></div>
        <p
          className="text-black mb-6 leading-relaxed"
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
    <div className="flex-1">
      <div className="bg-gray-300 rounded-lg flex items-center justify-center w-full min-h-[570px]">
        <Swiper
          loop
          spaceBetween={30}
          effect={"fade"}
           autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
          pagination={{
            clickable: true,
          }}
          modules={[Autoplay, EffectFade, Pagination]}
        >
          <SwiperSlide>
            <img src="https://swiperjs.com/demos/images/nature-1.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://swiperjs.com/demos/images/nature-2.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://swiperjs.com/demos/images/nature-3.jpg" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );

  return (
    <section className="flex flex-col py-28 px-20 items-start gap-8 md:flex-row bg-white">
      {reversed ? MediaColumn : TextColumn}
      {reversed ? TextColumn : MediaColumn}
    </section>
  );
}
