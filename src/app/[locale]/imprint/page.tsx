import { LocaleParams } from "@/i18n/local-params";
import ImprintDe from "./screens/ImprintDe";
import ImprintEn from "./screens/ImprintEn";

const ImpressumPage = async (props: LocaleParams) => {
  const params = await props.params;
  const locale = params.locale;

  return (
    <div>
      {locale === "de" && <ImprintDe />}
      {locale === "en" && <ImprintEn />}
    </div>
  );
};

export default ImpressumPage;
