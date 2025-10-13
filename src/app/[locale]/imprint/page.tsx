import { LocaleParams } from "@/i18n/local-params";
import ImprintDe from "./screens/ImprintDe";

import PageWrapper from "@/components/PageWrapper";

const ImpressumPage = async (props: LocaleParams) => {
  const params = await props.params;
  const locale = params.locale;

  return (
    <PageWrapper
      locale={locale}
      pageContent={
        <div>
          {locale === "de" && <ImprintDe />}
          {locale === "en" && <ImprintDe />}
        </div>
      }
    />
  );
};

export default ImpressumPage;
