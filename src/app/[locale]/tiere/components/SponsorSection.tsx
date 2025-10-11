"use client";

import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import BlobImage from "@/components/ui/BlobImage/BlobImage";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import CurvedArrow from "@/components/ui/Arrows/CurvedArrow";
import { pageRoutes, subjectOptions } from "@/config/page-routes";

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
  return (
    <div className="bg-white py-6 lg:py-10 overflow-hidden">
      {/* Main Content Section */}
      <div className="relative px-6 lg:px-20 flex flex-col lg:flex-row lg:items-start lg:gap-12 xl:gap-20 space-y-8 lg:space-y-0">
        <div className="flex-1 lg:max-w-[45%] z-10">
          <TitleHeader title={title} />
          <p
            className="whitespace-pre-line mt-4"
            style={theme.font.paragraphLight}
          >
            {description}
          </p>
        </div>

        <div className="flex-1 lg:max-w-[50%] lg:pt-10 relative">
          <BlobImage src={image} alt="" />
          <div className="hidden lg:block absolute -left-20 top-2/3">
            <CurvedArrow />
          </div>
        </div>
      </div>
      {/* Call to Action Section */}
      <div className="bg-white px-6 lg:px-20 pt-4 lg:pt-8">
        <p style={theme.font.paragraphLight}>{callToActionText}</p>

        <div className="py-6 lg:py-20">
          <AppButton
            variant="general"
            text={buttonCallToAction}
            font={"titleSmall"}
            onClick={() => {
              const contactFormUrl = `${pageRoutes.contactForm(locale)}${
                subjectOptions.animals
              }`;
              window.open(contactFormUrl, "_blank", "noopener,noreferrer");
            }}
          />
        </div>
      </div>
    </div>
  );
}
