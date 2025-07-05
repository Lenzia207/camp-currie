"use client";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import Link from "next/link";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { pageRoutes } from "@/config/page-routes";

interface CommunitySectionProps {
  title: string;
  subTitle: string;
  description: string;
  callToActionText: string;
  callToActionButton: string;
  locale: string;
}

export default function CommunitySection({
  title,
  subTitle,
  description,
  callToActionText,
  callToActionButton,
  locale,
}: CommunitySectionProps) {
  return (
    <header className="flex flex-col bg-background text-center p-4 lg:p-16 space-y-8 lg:space-y-16">
      <TitleHeader title={title} subTitle={subTitle} />

      <div className="flex flex-col lg:flex-row gap-10 p-2 lg:px-20">
        <p className="flex-1 paragraph-sm lg:paragraph text-black text-justify">
          {description}
        </p>

        <div className="flex flex-1 bg-gray-300 rounded-lg items-center justify-center w-full min-h-[570px]">
          <span className="text-xl text-gray-600">Animation</span>
        </div>
      </div>

      <p className="mt-4 px-2 lg:text-center lg:px-20 paragraph-sm lg:paragraph text-justify text-black">
        {callToActionText}
      </p>

      <Link href={pageRoutes.join(locale)}>
        <AppButton
          variant="general"
          text={callToActionButton}
          font="titleSmall"
        />
      </Link>
    </header>
  );
}
