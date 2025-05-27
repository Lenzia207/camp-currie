import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./KontaktScreen";
import { fetchContactPageData } from "./data/contact-page-data";
import { LocaleParams } from "@/i18n/local-params";
import { withStaticGeneration } from "@/config/static-config";

const KontaktPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchContactPageData(locale);

  return <PageWrapper locale={locale} pageContent={<KontaktScreen data={data} />} />;
}


export default withStaticGeneration(KontaktPage);
