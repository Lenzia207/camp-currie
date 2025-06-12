import { AnimalsPageData } from "../types/animals-types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import BlobImage from "@/components/ui/BlobImage/BlobImage";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import CurvedArrow from "@/components/ui/Arrows/CurvedArrow";

interface SponsorSectionProps {
  title: string;
  description: string;
  callToActionText: string;
  buttonCallToAction: string;
}

export default function SponsorSection({
  title,
  description,
  callToActionText,
  buttonCallToAction,
}: SponsorSectionProps) {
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
          <BlobImage src={"https://picsum.photos/1080/720"} alt="" />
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
          />
        </div>
      </div>
      <div />
    </div>
  );
}
