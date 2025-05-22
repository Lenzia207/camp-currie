import PageWrapper from "@/components/PageWrapper";
import AboutScreen from "./AboutScreen";
import { fetchTranslationAboutPageData } from "./data/about-page-data";

export default async function AboutPage() {
  const data = await fetchTranslationAboutPageData();

  return <PageWrapper pageContent={<AboutScreen data={data} />} />;
}
