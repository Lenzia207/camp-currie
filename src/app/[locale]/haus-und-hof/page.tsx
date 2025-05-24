import PageWrapper from "@/components/PageWrapper";
import FarmScreen from "./FarmScreen";
import { fetchFarmPageData } from "./data/farm-page-data";
import { LocaleParams } from "@/i18n/local-params";

export default async function HausUndHofPage(props: LocaleParams) {
  const { locale } = await props.params;
  const data = await fetchFarmPageData(locale);
  return (
    <PageWrapper locale={locale} pageContent={<FarmScreen data={data} />} />
  );
}
