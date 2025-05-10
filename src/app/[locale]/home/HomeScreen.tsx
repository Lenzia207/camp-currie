"use client";
import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/types";
import { homeImages } from "@/components/ImageSlider/data/Images";

interface HomeScreenProps {
  readonly translations: Record<string, string>;
  data: HomePageData;
}

export default function HomeScreen({ translations, data }: HomeScreenProps) {
  return (
    <div className="mb-40">
      <AboutSection
        aboutData={data.aboutSection.cards}
        header={translations.aboutUsTitle}
        description={translations.aboutUsDescription}
      />

      {/*  */}

      <InfoMediaSection
        data={data.hofSection}
        header={translations.titleHof}
        description={translations.descriptionHof}
      />

      <Divider />

      {/* <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div> */}
    </div>
  );
}
