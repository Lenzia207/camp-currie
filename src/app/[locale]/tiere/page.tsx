import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";

export default async function NewsPage(props: LocaleParams) {
  const { locale } = await props.params;

  return (
    <PageWrapper
    locale={locale}
      pageContent={
        <div>
          <h1>Unsere Tiere</h1>
        </div>
      }
    />
  );
}
