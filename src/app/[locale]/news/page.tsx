import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import { routing } from "@/i18n/routing";
import { fetchNewsPageData } from "./data/news-data";
import NewsScreen from "./NewsScreen";
import { withStaticGeneration } from "@/config/static-config";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const NewsPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchNewsPageData(locale);
  return (
    <PageWrapper
    locale={locale}
      pageContent={
        <NewsScreen data={data} locale={locale} />
      }
    />
  );
}

export default withStaticGeneration(NewsPage);