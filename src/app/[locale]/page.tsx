import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { fetchTranslationHomePageData } from "./home/data/home-page-data";
import { generateLocaleParams } from "../utils";

export const generateStaticParams = generateLocaleParams;

export default async function Home() {
  const translationString = "HomePage";
  const translationKeys = [
    "headerText",
    "headerSubText",
  ];

  const data = await fetchTranslationHomePageData();

  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      landingSection={(translations) => (
        <LandingSection
          title={translations.headerText}
          subTitle={translations.headerSubText}
        />
      )}
      // headerContent={(translations) => (
      // <HeaderImageSlider
      //   sliderImages={homeImages}
      //   headerText={translations.headerText}
      //   headerSubText={translations.headerSubText}
      // />
      // )
      // }
      pageContent={(translations) => (
        <HomeScreen data={data} />
      )}
    />
  );
}
