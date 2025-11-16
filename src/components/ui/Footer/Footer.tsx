import FooterUI from "./FooterUI";

import { fetchFooterData } from "./data/fetch-footer-data";

export default async function Footer({ locale }: { locale: string }) {
  const data = await fetchFooterData(locale);

  return (
    <div>
      <FooterUI
        locale={locale}
        titleAddress={data.titleAddress}
        addressStreet={data.addressStreet}
        addressPlace={data.addressZip}
        titleContact={data.titleContact}
        contactPhone={data.contactPhone}
        contactEmail={data.contactEmail}
        titleLegal={data.titleLegal}
        imprint={data.imprint}
        dataPrivacy={data.privacyPolicy}
        copyRights={data.copyRights}
        developedBy={data.developedBy}
      />
    </div>
  );
}
