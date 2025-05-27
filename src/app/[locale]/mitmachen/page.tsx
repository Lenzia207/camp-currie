import PageWrapper from "@/components/PageWrapper";
import { withStaticGeneration } from "@/config/static-config";
import { LocaleParams } from "@/i18n/local-params";

const MitmachenPage = async (props: LocaleParams) => {
  const { locale } = await props.params;

  return (
    <PageWrapper
    locale={locale}
      pageContent={
        <div>
          <h1>Werde Mitglied</h1>
        </div>
      }
    />
  );
}

export default withStaticGeneration(MitmachenPage);
