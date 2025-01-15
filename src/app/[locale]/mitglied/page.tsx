import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function MitgliedPage() {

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