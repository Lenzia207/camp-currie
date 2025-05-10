import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { mockHomeData } from "./home/data/home-data";

export default async function Home() {
  const translationString = "HomePage";
  const translationKeys = [
    "headerText",
    "headerSubText",
    "aboutUsTitle",
    "aboutUsDescription",
    "titleHof",
    "descriptionHof",
    "titleAnimal",
    "descriptionAnimal",
    "titleCommunity",
    "descriptionCommunity",
    "buttonCommunity",
  ];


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
      pageContent={(translations) => <HomeScreen translations={translations} data={mockHomeData} />}
    />
  );
}
