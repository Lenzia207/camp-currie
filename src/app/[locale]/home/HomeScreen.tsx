import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/home-types";
import { homeImages } from "@/components/ImageSlider/data/Images";
import CommunitySection from "./components/CommunitySection";
import GallerySection from "./components/GallerySection";
import FAQSection from "./components/FaqSection";
import { title } from "process";

interface HomeScreenProps {
  data: HomePageData;
}

export default async function HomeScreen({ data }: HomeScreenProps) {
  const aboutData = data.aboutSection;
  const communityData = data.communitySection;
  const imageGalleryData = data.imageGallerySection;
  const faqData = data.faqSection;

  return (
    <div className="mb-40">
      <AboutSection
        title={aboutData.title}
        description={aboutData.description}
        cards={aboutData.cards}
      />
      <InfoMediaSection
        data={data.hofSection}
        // image={data.hofSection.video}
      />
      <Divider className="px-20 bg-white" />
      <InfoMediaSection data={data.animalSection} reversed />
      <CommunitySection
        title={communityData.title}
        subTitle={communityData.subTitle}
        description={communityData.description}
        callToActionText={communityData.callToActionText}
        callToActionButton={communityData.callToActionButton}
      />
      <GallerySection
        title={imageGalleryData.title}
        categories={imageGalleryData.categories}
      />
      <FAQSection title={faqData.title} questions={faqData.questions} />
      {/* <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div> */}
    </div>
  );
}
