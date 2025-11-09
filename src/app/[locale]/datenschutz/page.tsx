import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import PrivacyDe from "./PrivacyDe";
import { withStaticGeneration } from "@/config/static-config";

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
