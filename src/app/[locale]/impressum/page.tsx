import { LocaleParams } from "@/i18n/local-params";
import ImprintDe from "./screens/ImprintDe";
import { routing } from "@/i18n/routing";
import PageWrapper from "@/components/PageWrapper";
import { withStaticGeneration } from "@/config/static-config";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const ImpressumPage = async (props: LocaleParams) => {
  const params = await props.params;
  const locale = params.locale;

  return (
    <PageWrapper
      locale={locale}
      pageContent={<div>{locale === "de" && <ImprintDe />}</div>}
    />
  );
};

export default withStaticGeneration(ImpressumPage);
