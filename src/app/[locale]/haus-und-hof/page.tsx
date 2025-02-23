import PageWrapper from "@/components/PageWrapper";

export default async function HausUndHof() {
  const translationString = "";
  const translationKeys = [""];
  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <div>
          <h1>Haus Und Hof</h1>
        </div>
      )}
    />
  );
}
