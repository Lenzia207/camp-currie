import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { fetchHomePageData } from "./home/data/home-page-data";
import { LocaleParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

export const dynamic = "force-static";
export const dynamicParams = false;

const Home = async (props: LocaleParams) => {
  const { locale } = await props.params;

  const data = await fetchHomePageData(locale);

  if (!data) return <div>Loading...</div>;
  return (
    <PageWrapper
      locale={locale}
      landingSection={<LandingSection {...data.landingSection} />}
      pageContent={<HomeScreen data={data} locale={locale} />}
    />
  );
};

export default withStaticGeneration(Home);
