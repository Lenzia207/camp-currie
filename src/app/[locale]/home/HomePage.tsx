import PageWrapper from "@/components/PageWrapper";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import { getTranslations } from "next-intl/server";
import { homeImages } from "@/components/ImageSlider/data/Images";
import CampCurrie from "./CampCurrie";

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
        <div>
          <CampCurrie />
        </div>
      }
    />
  );
}
