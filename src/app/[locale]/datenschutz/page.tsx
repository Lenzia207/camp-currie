import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import { routing } from "@/i18n/routing";
import PrivacyDe from "./PrivacyDe";
import { withStaticGeneration } from "@/config/static-config";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const PrivacyPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  return (
    <PageWrapper
      locale={locale}
      pageContent={
        <>
          {locale === "de" && <PrivacyDe />}
          {locale === "en" && <PrivacyDe />}
        </>
      }
    />
  );
};

export default withStaticGeneration(PrivacyPage);
