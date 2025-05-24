import PageWrapper from "@/components/PageWrapper";
import AboutScreen from "./AboutScreen";
import { fetchAboutPageData } from "./data/about-page-data";
import { LocaleParams } from "@/i18n/local-params";

export default async function AboutPage(props: LocaleParams) {
  const { locale } = await props.params;
  const data = await fetchAboutPageData(locale);
  
  return <PageWrapper locale={locale} pageContent={<AboutScreen data={data} />} />;
}
