import PageWrapper from "@/components/PageWrapper";

export default async function NewsPage() {
  const translationString = "";
  const translationKeys = [""];
  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <div>
          <h1>Unsere Tiere</h1>
        </div>
      )}
    />
  );
}
