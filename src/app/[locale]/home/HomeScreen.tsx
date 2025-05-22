import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/home-types";
import CommunitySection from "./components/CommunitySection";
import GallerySection from "./components/GallerySection";
import FAQSection from "./components/FaqSection";
import { homeImages } from "@/components/ImageSlider/data/Images";

interface HomeScreenProps {
  data?: HomePageData;
}

export default async function HomeScreen({ data }: HomeScreenProps) {
  if (!data) return null;

  return (
    <div className="mb-40">
      <AboutSection
        title={data?.aboutSection?.title}
        description={data?.aboutSection?.description}
        cards={data?.aboutSection?.cards}
      />
      <InfoMediaSection data={data?.hofSection} />
      <Divider className="px-20 bg-white" />
      <InfoMediaSection data={data?.animalSection} reversed />
      <CommunitySection
        title={data?.communitySection?.title}
        subTitle={data?.communitySection?.subTitle}
        description={data?.communitySection?.description}
        callToActionText={data?.communitySection?.callToActionText}
        callToActionButton={data?.communitySection?.callToActionButton}
      />
      <GallerySection {...data.imageGallerySection} />
      <FAQSection {...data.faqSection} />
    </div>
  );
}
