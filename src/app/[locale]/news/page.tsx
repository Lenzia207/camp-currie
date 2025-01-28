import PageWrapper from "@/components/PageWrapper";
// import { getTranslations } from "next-intl/server";

export default async function NewsPage() {
  return (
    <PageWrapper
      translationString={""}
      pageContent={(
        // t
      ) => (
        <div>
          <h1>Aktuelle News</h1>
        </div>
      )}
    />
  );
}
