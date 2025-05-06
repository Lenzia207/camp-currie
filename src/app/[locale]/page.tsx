import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import HeaderImageSlider from "@/components/ui/HeaderImageSlider/HeaderImageSlider";
import { homeImages } from "@/components/ImageSlider/data/Images";

export default async function Home() {
  const translationString = "HomePage";
  const translationKeys = [
    "headerText",
    "headerSubText",
    "title",
    "description",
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
      // headerContent={(translations) => (
        // <HeaderImageSlider
        //   sliderImages={homeImages}
        //   headerText={translations.headerText}
        //   headerSubText={translations.headerSubText}
        // />
      // )
    // }
      pageContent={(translations) => <HomeScreen translations={translations} />}
    />
  );
}
