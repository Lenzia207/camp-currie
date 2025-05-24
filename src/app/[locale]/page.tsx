import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { fetchHomePageData } from "./home/data/home-page-data";
import { generateLocaleParams } from "../utils";
import { LocaleParams } from "@/i18n/local-params";

export const generateStaticParams = generateLocaleParams;

export default async function Home(props: LocaleParams) {
  const { locale } = await props.params;

  const data = await fetchHomePageData(locale);
  return (
    <PageWrapper
      locale={locale}
      landingSection={
        <LandingSection
          title={data.landingSection.headerText}
          subTitle={data.landingSection.headerSubText}
        />
      }
      pageContent={<HomeScreen data={data} />}
    />
  );
}
