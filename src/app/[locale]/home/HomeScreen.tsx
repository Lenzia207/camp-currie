"use client"
import React from "react";
import { homeImages } from "@/components/ImageSlider/data/Images";
import WelcomeDescription from "./components/WelcomeDescription";
import InfoRow from "@/components/ui/Texts/InfoRow";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import Divider from "@/components/ui/Divider/Divider";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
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

          {/* <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div> */}
        </div>
      
      </div>
  );
}
