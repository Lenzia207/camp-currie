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
  // Create sections as variables for cleaner JSX
  const TextContent = <TitleHeader title={title} paragraph={description} />;

  const MediaColumn = (
    <div className="w-full lg:w-1/2">
      <AppSwiper variant={"diashow"} images={images} />
    </div>
  );
  return (
    <section className="py-10 px-4 sm:px-8 lg:py-20 lg:px-20 bg-white">
      {/* Mobile Layout */}
      <div className="block lg:hidden">
        <div className="flex flex-col gap-6">
          {TextContent}
          {MediaColumn}

          <Link href={btnHref}>
            <AppButton variant="general" text={btnText} font={"titleSmall"} />
          </Link>
        </div>
      </div>

      {/* Desktop Layout: */}
      <div className="hidden lg:block">
        <div className="flex flex-row gap-10">
          {reversed ? (
            <>
              {MediaColumn}
              {TextContent}
            </>
          ) : (
            <>
              {TextContent}
              {MediaColumn}
            </>
          )}
        </div>

        <Link href={btnHref}>
          <AppButton variant="general" text={btnText} font={"titleSmall"} />
        </Link>
      </div>
    </section>
  );
}
