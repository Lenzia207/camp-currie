import { homeImages } from "@/components/ImageSlider/data/Images";
import WelcomeDescription from "./components/WelcomeDescription";
import InfoRow from "@/components/ui/Texts/InfoRow";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import Divider from "@/components/ui/Divider/Divider";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import React from "react";
import TextBreak from "@/components/TextBreak";
import AppButton from "@/components/ui/Buttons/AppButton";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import PageWrapper from "@/components/PageWrapper";
import SidedParagraph from "@/components/ui/Texts/SidedParagraph";

export default async function HomePage() {
  return (
    <PageWrapper
      translationString="HomePage"
      headerContent={(t) => (
        <HeaderImageSlider
          sliderImages={homeImages}
          headerText={t("headerText")}
          headerSubText={t("headerSubText")}
        />
      )}
      pageContent={(t) => (
        <div className="mb-40">
          <WelcomeDescription
            title={t("title")}
            description={t("description")}
          />

          <div className="flex flex-col pt-10 gap-20">
            <InfoRow
              reverse
              title={t("titleHof")}
              description={t("descriptionHof")}
            />
            <InfoRow
              title={t("titleAnimal")}
              description={t("descriptionAnimal")}
            />
          </div>

          <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div>

          <Divider />

          <TitleHeader
            title={<TextBreak text={t("titleCommunity")} />}
            centre
          />
          <div className="md:pl-20 md:pr-20 md:pb-10 pt-0">
            <SidedParagraph leftText={<TextBreak text={t("descriptionCommunity")} />} />
          </div>

          <div className="md:pl-20 md:pr-20 md:pt-0 pt-10">
            <AppButton   // onClick={() => console.log("Clicked")}
            >
              {t("buttonCommunity")}
            </AppButton>
          </div>
        </div>
      )}
    />
  );
}
