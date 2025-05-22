import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./KontaktScreen";
import { fetchTranslationContactPageData } from "./data/contact-page-data";

export default async function KontaktPage() {
  const data = await fetchTranslationContactPageData();

  return (
    <PageWrapper
      pageContent={() => <KontaktScreen data={data} />}
    />
  );
}
