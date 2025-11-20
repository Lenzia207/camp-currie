import { LocaleParams } from "@/i18n/local-params";
import PageWrapper from "@/components/PageWrapper";
import AnimalsScreen from "./AnimalsScreen";
import { fetchAnimalsPageData } from "./data/fetch-data-animals";
import { routing } from "@/i18n/routing";
import { withStaticGeneration } from "@/config/static-config";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
const AnimalsPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchAnimalsPageData(locale);

  if (!data) {
    throw new Error(`Data for locale ${locale} not found`);
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={<AnimalsScreen data={data} locale={locale} />}
    />
  );
};

export default withStaticGeneration(AnimalsPage);
