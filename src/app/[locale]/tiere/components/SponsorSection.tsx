import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";
import { AnimalsPageData, Breed } from "../types/animals-types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import BlobImage from "@/components/ui/BlobImage/BlobImage";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import CurvedArrow from "@/components/ui/Arrows/CurvedArrow";

interface SponsorSectionProps {
  data: AnimalsPageData;
}

export default function SponsorSection({ data }: SponsorSectionProps) {
  return (
    <div className="pt-20">
      <div className="relative flex justify-between px-20">
        <div className="flex flex-col max-w-[45%] z-10 mb-10">
          <TitleHeader title={data.sponsorSection.title} fontSize="medium" />
          <p style={theme.font.paragraphLight}>
            {data.sponsorSection.description}
          </p>
        </div>

        <div className="absolute right-0 w-[45%]">
          <BlobImage src={"https://picsum.photos/1080/720"} alt="" />
        </div>
      </div>
      <div className="flex justify-center pl-20 pt-10">
            <CurvedArrow />

      </div>
      <div className="bg-white px-10 pt-10">
        <p style={theme.font.paragraphLight}>
          {data.sponsorSection.callToActionText}
        </p>
        <div className="py-20">
          <AppButton
            variant="general"
            text={data.sponsorSection.buttonCallToAction}
            font={"titleSmall"}
          />
        </div>
      </div>
      <div />
    </div>
  );
}
