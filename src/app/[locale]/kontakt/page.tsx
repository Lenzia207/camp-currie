import PageWrapper from "@/components/PageWrapper";
import KontaktScreen from "./components/KontaktScreen";

export default async function KontaktPage( ) {
  return <PageWrapper 
  translationString={"KontaktPage"}
  pageContent={(t) => <KontaktScreen t={t} />} />;
}
