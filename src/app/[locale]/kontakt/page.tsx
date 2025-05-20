import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./KontaktScreen";
import { fetchTranslationContactPageData } from "./data/contact-page-data";

export default async function KontaktPage() {
  const translationString = "KontaktPage";
  const translationKeys = [
    "title",

  ];

    const data = await fetchTranslationContactPageData();

  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <KontaktScreen  data={data} />
      )}
    />
  );
}
