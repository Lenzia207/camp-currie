import { withStaticGeneration } from "@/config/static-config";
import { LocaleParams } from "@/i18n/local-params";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { fetchJoinPageData } from "./data/join-data";
import JoinScreen from "./JoinScreen";
import PageWrapper from "@/components/PageWrapper";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const MitmachenPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const joinData = await fetchJoinPageData(locale);

  if (!joinData) {
    return notFound();
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={<JoinScreen locale={locale} data={joinData} />}
    />
  );
};

export default withStaticGeneration(MitmachenPage);
