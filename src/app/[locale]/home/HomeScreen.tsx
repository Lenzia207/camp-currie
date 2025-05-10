"use client";
import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/types";
import { homeImages } from "@/components/ImageSlider/data/Images";

interface HomeScreenProps {
  data: HomePageData;
}

export default function HomeScreen({ data }: HomeScreenProps) {
  return (
    <div className="mb-40">
      <AboutSection
        aboutData={data.aboutSection}
      />

      <InfoMediaSection
        hofData={data.hofSection}
        // image={data.hofSection.video}
      />

      <Divider />

      {/* <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div> */}
    </div>
  );
}
