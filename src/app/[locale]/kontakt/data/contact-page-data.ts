import { ContactPageData } from "../types/contact-types";

/*
 * Fetches the translation data for the contact page.
 */
export async function fetchContactPageData(
  locale: string
): Promise<ContactPageData> {
  const [contactData, faqData] = await Promise.all([
    import(`../../../../../messages/${locale}/contact.json`),
    import(`../../../../../messages/${locale}/faq.json`),
  ]);
  return {
    ...contactData.default.KontaktPage,
    faqSection: faqData.default.FAQ,
  };
}
