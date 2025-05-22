import PageWrapper from "@/components/PageWrapper";

export default async function MitmachenPage() {
  const translationString = "";
  const translationKeys = [""];
  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <div>
          <h1>Werde Mitglied</h1>
        </div>
      )}
    />
  );
}
