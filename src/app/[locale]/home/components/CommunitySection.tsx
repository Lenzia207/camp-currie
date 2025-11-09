"use client";
import AppButton from "@/components/ui/Buttons/AppButton";
import Link from "next/link";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { pageRoutes } from "@/config/page-routes";
import Image from "next/image";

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
    <header className="flex flex-col bg-background text-center p-4 lg:p-16 ">
      <TitleHeader title={title} subTitle={subTitle} />

      <div className="flex flex-col lg:flex-row gap-10 p-2 lg:px-20 items-center">
        <p className="flex-1 paragraph-sm lg:paragraph text-black text-justify">
          {description}
        </p>

        <div className="flex flex-1 rounded-lg max-w-[300px] max-h-[300px] lg:max-w-full lg:max-h-[470px] overflow-hidden">
          <Image
            width="470"
            height="470"
            src="/animations/teamwork.svg"
            alt="Teamwork animation"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>

      <p className="my-8 px-2 lg:text-center lg:px-20 paragraph-sm lg:paragraph text-justify text-black">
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
