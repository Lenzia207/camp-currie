"use client";
import { pageRoutes, subjectOptions } from "@/config/page-routes";
import DescriptionSection from "./components/DescriptionSection";
import JoinOptionsSection from "./components/JoinOptionsSection";
import JoinProcessSection from "./components/JoinProcessSection";
import { JoinPageData } from "./types/join-types";
import HeaderBanner from "@/components/Banner/HeaderBanner";
import AppButton from "@/components/ui/Buttons/AppButton";

interface JoinScreenProps {
  data: JoinPageData;
  locale: string;
}
export default function JoinScreen({ data, locale }: JoinScreenProps) {
  const dataDescriptionSection = data.descriptionSection;
  const dataJoinOptionsSection = data.joinOptionsSection;
  const dataJoinProcessSection = data.joinProcessSection;

  return (
    <div className="bg-white">
      <HeaderBanner {...data} />

      <DescriptionSection
        title={dataDescriptionSection.title}
        description={dataDescriptionSection.description}
        image={dataDescriptionSection.image}
      />

      <JoinOptionsSection
        title={dataJoinOptionsSection.title}
        infoCards={dataJoinOptionsSection.infoCards}
      />
      <JoinProcessSection
        title={dataJoinProcessSection.title}
        steps={dataJoinProcessSection.steps}
      />

      <p className="flex justify-center text-center paragraph-sm lg:paragraph px-6">
        {data.callToActionText}
      </p>
      <div className="flex justify-center px-6 lg:px-20 py-20">
        <AppButton
          variant={"general"}
          type={"button"}
          text={data.callToActionButton}
          font={"titleSmall"}
          onClick={() => {
            const contactFormUrl = `${pageRoutes.contactForm(locale)}${
              subjectOptions.join
            }`;
            window.open(contactFormUrl, "_blank", "noopener,noreferrer");
          }}
        />
      </div>
    </div>
  );
}
