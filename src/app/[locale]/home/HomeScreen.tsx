import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/home-types";
import CommunitySection from "./components/CommunitySection";
import GallerySection from "./components/GallerySection";
import FAQSection from "./components/FaqSection";
import NewsSection from "./components/NewsSection";
import CcPartnerSection from "./components/CcPartnerSection";

interface HomeScreenProps {
  data: HomePageData;
  locale: string;
}

export default async function HomeScreen({ data, locale }: HomeScreenProps) {
  if (!data) return null;

  // console.log(data.ccPartnerSection);
  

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
      <NewsSection {...data.newsSection} locale={locale}/>
      <CcPartnerSection {...data.ccPartnerSection} />
      <FAQSection {...data.faqSection} />
    </div>
  );
}
