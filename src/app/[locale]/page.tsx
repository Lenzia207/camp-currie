import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { fetchHomePageData } from "./home/data/home-page-data";
import { LocaleParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

const Home = async (props: LocaleParams) => {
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

export default withStaticGeneration(Home);