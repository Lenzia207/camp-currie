import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function NewsPage() {

  return (
    <PageWrapper
      pageContent={
        <div>
          <h1>Aktuelle News</h1>
        </div>
      }
    />
  );
}