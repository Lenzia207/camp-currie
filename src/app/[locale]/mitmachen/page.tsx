import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";

export default async function MitmachenPage(props: LocaleParams) {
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
