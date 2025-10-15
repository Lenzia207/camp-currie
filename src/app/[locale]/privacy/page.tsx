import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import PrivacyDe from "./PrivacyDe";

const PrivacyPage = async (props: LocaleParams) => {
  const params = await props.params;
  const locale = params.locale;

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

export default PrivacyPage;
