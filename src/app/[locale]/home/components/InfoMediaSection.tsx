"use client";
import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import Link from "next/link";
import AppSwiper from "@/components/ImageSwiper/AppSwiper";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";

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
  const TextContent = <TitleHeader title={title} paragraph={description} />;
  const MediaColumn = (
    <div className="w-full lg:w-1/2">
      <AppSwiper variant={"diashow"} images={images} />
    </div>
  );

  return (
    <section className="py-10 px-6 sm:px-8 lg:py-20 lg:px-20 bg-white">
      <div className={`flex flex-col lg:flex-row gap-6 lg:gap-10 ${reversed ? 'lg:flex-row-reverse' : ''}`}>
        <div className="w-full lg:w-1/2">
          {TextContent}
        </div>
        {MediaColumn}
      </div>
      
      <div className="mt-6 lg:mt-10">
        <Link href={btnHref}>
          <AppButton variant="general" text={btnText} font={"titleSmall"} />
        </Link>
      </div>
    </section>
  );
}
