import { LocaleParams } from "@/i18n/local-params";
import { routing } from "@/i18n/routing";
import PageWrapper from "@/components/PageWrapper";
import ClientContactForm from "./ClientContactForm";
import { fetchContactFormData } from "./data/contact-form-data";
import { withStaticGeneration } from "@/config/static-config";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const ContactFormPage = async (props: LocaleParams) => {
  const { locale } = await props.params;
  const data = await fetchContactFormData(locale);

  return (
    <PageWrapper
      locale={locale}
      pageContent={<ClientContactForm {...data} locale={locale} />}
    ></PageWrapper>
  );
};
export default withStaticGeneration(ContactFormPage);
