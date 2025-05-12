import PageWrapper from "@/components/PageWrapper";
import AboutScreen from "./AboutScreen";
import { fetchTranslationAboutPageData } from "./data/about-page-data";

export default async function AboutPage() {
  const translationString = "AboutPage";
  const translationKeys = [
    "title",
  ];

    const data = await fetchTranslationAboutPageData();

  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <AboutScreen data={data} />
      )}
    />
  );
}
