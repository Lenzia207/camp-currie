"use client";

import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import BlobImage from "@/components/ui/BlobImage/BlobImage";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import CurvedArrow from "@/components/ui/Arrows/CurvedArrow";
import Link from "next/link";

interface SponsorSectionProps {
  title: string;
  description: string;
  image: string;
  callToActionText: string;
  buttonCallToAction: string;
  locale: string;
}

export default function SponsorSection({
  title,
  description,
  image,
  callToActionText,
  buttonCallToAction,
  locale,
}: SponsorSectionProps) {
  const navContactForm = `/${locale}/kontakt-formular`;

  return (
    <div className="pt-20 bg-white">
      <div className="relative flex justify-between px-20">
        <div className="flex flex-col max-w-[45%] z-10 mb-10">
          <TitleHeader title={title} fontSize="medium" />
          <p className="whitespace-pre-line " style={theme.font.paragraphLight}>
            {description}
          </p>
        </div>

        <div className="absolute right-7 top-10 w-[50%]">
          <BlobImage src={image} alt="" />
        </div>
        <div className="absolute left-1/3 bottom-1/3 pl-20 pt-10">
          <CurvedArrow />
        </div>
      </div>
      <div className="bg-white px-20">
        <p style={theme.font.paragraphLight}>{callToActionText}</p>

        <div className="py-20">
          <AppButton
            variant="general"
            text={buttonCallToAction}
            font={"titleSmall"}
            onClick={() => {
              window.open(navContactForm, "_blank", "noopener,noreferrer");
            }}
          />
        </div>
      </div>
      <div />
    </div>
  );
}
