import { LocaleParams } from "@/i18n/local-params";

import PageWrapper from "@/components/PageWrapper";
import { withStaticGeneration } from "@/config/static-config";
import ClientContactForm from "./ClientContactForm";
import { fetchContactFormData } from "./data/contact-form-data";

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
