import PageWrapper from "@/components/PageWrapper";
import FarmScreen from "./FarmScreen";
import { fetchFarmPageData } from "./data/farm-page-data";
import { LocaleParams } from "@/i18n/local-params";

import { withStaticGeneration } from "@/config/static-config";

const HausUndHofPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchFarmPageData(locale);

  return (
    <PageWrapper locale={locale} pageContent={<FarmScreen data={data} />} />
  );
};

export default withStaticGeneration(HausUndHofPage);
