import PageWrapper from "@/components/PageWrapper";
import AboutScreen from "./AboutScreen";
import { fetchAboutPageData } from "./data/about-page-data";
import { LocaleParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

const AboutPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchAboutPageData(locale);

  return (
    <PageWrapper locale={locale} pageContent={<AboutScreen data={data} />} />
  );
};

export default withStaticGeneration(AboutPage);
