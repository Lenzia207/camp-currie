import { LocaleParams } from "@/i18n/local-params";

import PageWrapper from "@/components/PageWrapper";
import { withStaticGeneration } from "@/config/static-config";
import ClientContactForm from "./ClientContactForm";

const ContactFormPage = async (props: LocaleParams) => {
  const { locale } = await props.params;

  return (
    <PageWrapper
      locale={locale}
      pageContent={<ClientContactForm />}
    ></PageWrapper>
  );
};
export default withStaticGeneration(ContactFormPage);
