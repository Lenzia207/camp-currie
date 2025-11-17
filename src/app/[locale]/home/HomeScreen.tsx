import AboutSection from "./components/AboutSection";
import InfoMediaSection from "./components/InfoMediaSection";
import Divider from "@/components/ui/Divider/Divider";
import { HomePageData } from "./types/home-types";
import CommunitySection from "./components/CommunitySection";
import GallerySection from "./components/GallerySection";
import FAQSection from "./components/FaqSection";
import NewsSection from "./components/NewsSection";
import CcPartnerSection from "./components/CcPartnerSection";
import { pageRoutes } from "@/config/page-routes";
import BioZertifikatSection from "./components/BioZertifikatSection";

interface HomeScreenProps {
  data: HomePageData;
  locale: string;
}

export default async function HomeScreen({ data, locale }: HomeScreenProps) {
  if (!data) return null;

  return (
    <>
      <AboutSection
        {...data?.aboutSection}
        description={data.pageDescription}
        locale={locale}
      />
      <InfoMediaSection
        {...data?.hofSection}
        btnHref={pageRoutes.farm(locale)}
      />
      <Divider className="px-8 lg:px-20 bg-white" />
      <InfoMediaSection
        {...data?.animalSection}
        btnHref={pageRoutes.animals(locale)}
        reversed
      />
      <BioZertifikatSection {...data.bioZertifikatSection} />
      <CommunitySection {...data.communitySection} locale={locale} />
      <GallerySection {...data.imageGallerySection} />
      <NewsSection {...data.newsSection} locale={locale} />
      <CcPartnerSection {...data.ccPartnerSection} />
      <FAQSection {...data.faqSection} />
    </>
  );
}
