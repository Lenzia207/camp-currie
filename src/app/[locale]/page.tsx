import { homeImages } from "@/components/ImageSlider/data/Images";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <PageWrapper
      headerContent={
        <ImageSlider sliderImages={homeImages} type={"carousel"} />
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
