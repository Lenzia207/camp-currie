import { ContactFormData } from "../types/contact-form-types";

/*
 * Fetches the translation data for the contact page.
 */
export async function fetchContactFormData(
  locale: string
): Promise<ContactFormData> {
  const [contactFormData] = await Promise.all([
    import(`../../../../../messages/${locale}/contact-form.json`),
  ]);
  return {
    ...contactFormData.default.ContactForm,
  };
}
