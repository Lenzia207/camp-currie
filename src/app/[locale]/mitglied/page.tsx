import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function Home() {

  return (
    <PageWrapper
      pageContent={
        <div>
          <h1>Werde Mitglied</h1>
        </div>
      }
    />
  );
}