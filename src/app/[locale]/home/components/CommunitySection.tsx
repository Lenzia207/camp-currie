"use client";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import Link from "next/link";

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
    <header className="flex flex-col bg-background text-center p-16 space-y-16">
      <header>
        <h1 className="text-black" style={theme.font.titleLarge}>
          {title}
        </h1>

        <span className=" text-black" style={theme.font.titleLargeAnnie}>
          {subTitle}
        </span>
      </header>

      <div className="flex flex-row gap-10 px-20">
        <p
          className="flex-1 text-black text-justify"
          style={theme.font.paragraph}
        >
          {description}
        </p>

        <div className="flex-1 bg-gray-300 rounded-lg flex items-center justify-center w-full min-h-[570px]">
          <span className="text-xl text-gray-600">Animation</span>
        </div>
      </div>

      <p
        className="mt-4 text-xl px-20 md text-black"
        style={theme.font.paragraph}
      >
        {callToActionText}
      </p>

      <Link href={`/${locale}/mitmachen`}>
        <AppButton
          variant="general"
          text={callToActionButton}
          font="titleSmall"
        />
      </Link>
    </header>
  );
}
