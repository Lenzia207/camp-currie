import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("HomePage");
  
  return (
    <PageWrapper
      pageContent={
        <div>
          <h1>{t("title")}</h1>
          <p>{t("content")}</p>
        </div>
      }
    />
  );
}
