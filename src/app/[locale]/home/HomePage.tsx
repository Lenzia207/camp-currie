import PageWrapper from "@/components/PageWrapper";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import { getTranslations } from "next-intl/server";
import { homeImages } from "@/components/ImageSlider/data/Images";
import WelcomeDescription from "./components/WelcomeDescription";
import InfoRow from "@/components/ui/InfoRow/InfoRow";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import Divider from "@/components/ui/Divider/Divider";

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
        <div className="mb-40">
          <WelcomeDescription
            title={t("title")}
            description={t("description")}
          />

          <div className="flex flex-col pt-10 gap-20">
            <InfoRow
              reverse
              title={t("titleHof")}
              description={t("descriptionHof")}
            />
            <InfoRow
              title={t("titleAnimal")}
              description={t("descriptionAnimal")}
            />
          </div>

          <div className="pt-20 md:p-20">
            <ImageSlider type="gallery" sliderImages={homeImages} />
          </div>

          <Divider />
        </div>
      }
    />
  );
}
