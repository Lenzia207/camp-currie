import PageWrapper from "@/components/PageWrapper";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import { getTranslations } from "next-intl/server";
import { homeImages } from "@/components/ImageSlider/data/Images";
import WelcomeDescription from "./components/WelcomeDescription";
import InfoRow from "@/components/ui/InfoSection/InfoSection";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <PageWrapper
      headerContent={
        <HeaderImageSlider
          sliderImages={homeImages}
          headerText={t("headerText")}
          headerSubText={t("headerSubText")}
        />
      }
      pageContent={
        <div className="pt-12">
         <WelcomeDescription title={t("title")} description={t("description")} />

         <InfoRow title={t("titleHof")} description={t("descriptionHof")} />
        </div>
      }
    />
  );
}
