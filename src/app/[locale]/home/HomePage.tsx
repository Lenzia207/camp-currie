import PageWrapper from "@/components/PageWrapper";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import { getTranslations } from "next-intl/server";
import { homeImages } from "@/components/ImageSlider/data/Images";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <PageWrapper
      headerContent={
        <HeaderImageSlider sliderImages={homeImages} headerText={t("headerText")} />
      }
      pageContent={
        <div>
          <h1>{t("title")}</h1>
          <p>{t("content")}</p>
        </div>
      }
    />
  );
}
