import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./KontaktScreen";

export default async function KontaktPage() {
  const translationString = "KontaktPage";
  const translationKeys = [
    "title",
    "email",
    "phone",
    "socialMedia",
    "location",
    "address",
    "description",
  ];

  return (
    <PageWrapper
      translationString={translationString}
      translationKeys={translationKeys}
      pageContent={(translations) => (
        <KontaktScreen translations={translations} />
      )}
    />
  );
}
