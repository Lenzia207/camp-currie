import PageWrapper from "@/components/PageWrapper";
import FarmScreen from "./FarmScreen";
import { fetchFarmPageData } from "./data/farm-page-data";
import { LocaleParams } from "@/i18n/local-params";

export default async function HausUndHof({ params: { locale } }: LocaleParams) {
  const data = await fetchFarmPageData(locale);
  return <PageWrapper pageContent={<FarmScreen data={data} />} />;
}
