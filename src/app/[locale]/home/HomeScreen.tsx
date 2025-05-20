import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/home-types";
import { homeImages } from "@/components/ImageSlider/data/Images";
import CommunitySection from "./components/CommunitySection";
import GallerySection from "./components/GallerySection";
import FAQSection from "./components/FaqSection";

interface HomeScreenProps {
  data: HomePageData;
}

export default async function HomeScreen({ data }: HomeScreenProps) {

  return (
    <div className="mb-40">
      <AboutSection
        aboutData={data.aboutSection}
      />
      <InfoMediaSection
        data={data.hofSection}
        // image={data.hofSection.video}
      />
      <Divider className="px-20 bg-white"/>
      <InfoMediaSection data={data.animalSection} reversed />

      <CommunitySection communityData={data.communitySection}/>
      <GallerySection data={data.imageGallerySection}/>
      <FAQSection faqData={data.faqSection} />


      {/* <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div> */}
    </div>
  );
}
