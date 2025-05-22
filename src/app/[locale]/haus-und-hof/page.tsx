import PageWrapper from "@/components/PageWrapper";
import FarmScreen from "./FarmScreen";
import { fetchFarmPageData } from "./data/farm-page-data";

export default async function HausUndHof({ params: { locale } }: { params: { locale: string } }) {
  const data = await fetchFarmPageData(locale);
  return <PageWrapper pageContent={<FarmScreen data={data} />} />;
}
