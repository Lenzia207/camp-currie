import PageWrapper from "@/components/PageWrapper";
import FarmScreen from "./FarmScreen";
import { fetchTranslationFarmPageData } from "./data/farm-page-data";

export default async function HausUndHof() {
  const data = await fetchTranslationFarmPageData();
  // const data = await fetchFarmPageData("de");

  
  return <PageWrapper pageContent={<FarmScreen data={data} />} />;
}
