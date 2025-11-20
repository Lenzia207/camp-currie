import PageWrapper from "@/components/PageWrapper";
import HomeScreen from "./home/HomeScreen";
import LandingSection from "./home/components/LandingSection";
import { fetchHomePageData } from "./home/data/home-page-data";
import { LocaleParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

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
