"use client"
import { homeImages } from "@/components/ImageSlider/data/Images";
import WelcomeDescription from "./components/WelcomeDescription";
import InfoRow from "@/components/ui/Texts/InfoRow";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import Divider from "@/components/ui/Divider/Divider";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import React from "react";
import TextBreak from "@/components/TextBreak";
import AppButton from "@/components/ui/Buttons/AppButton";

import SidedParagraph from "@/components/ui/Texts/SidedParagraph";

interface HomeScreenProps {
  readonly translations: Record<string, string>;
 }

export default function HomeScreen({ translations }: HomeScreenProps) {
  return (
    <div>


        <div className="mb-40">
          <WelcomeDescription
            title={translations.title}
            description={translations.description}
          />

          <div className="flex flex-col pt-10 gap-20">
            <InfoRow
              reverse
              title={translations.titleHof}
              description={translations.descriptionHof}
            />
            <InfoRow
              title={translations.titleAnimal}
              description={translations.descriptionAnimal}
            />
          </div>

          <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div>

          <Divider />

          {/* <TitleHeader
            title={<TextBreak text={translations.titleCommunity} />}
            centre
          />
          <div className="md:pl-20 md:pr-20 md:pb-10 pt-0">
            <SidedParagraph leftText={<TextBreak text={translations.descriptionCommunity} />} />
          </div>

          <div className="md:pl-20 md:pr-20 md:pt-0 pt-10">
            <AppButton    onClick={() => console.log("Clicked")}
            >
              {translations.buttonCommunity}
            </AppButton>
          </div> */}
        </div>
      
      </div>
  );
}
