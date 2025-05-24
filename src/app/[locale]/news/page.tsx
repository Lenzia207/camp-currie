import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import { fetchNewsPageData } from "./data/news-data";
import NewsScreen from "./NewsScreen";

export default async function NewsPage(props: LocaleParams) {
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
