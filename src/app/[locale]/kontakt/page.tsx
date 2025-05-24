import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./KontaktScreen";
import { fetchContactPageData } from "./data/contact-page-data";
import { LocaleParams } from "@/i18n/local-params";

export default async function KontaktPage(props: LocaleParams) {
  const { locale } = await props.params;
  const data = await fetchContactPageData(locale);

  return <PageWrapper locale={locale} pageContent={<KontaktScreen data={data} />} />;
}
