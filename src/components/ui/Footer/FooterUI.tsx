import { pageRoutes } from "@/config/page-routes";
import { theme } from "@/config/theme";
import Link from "next/link";
// import "../../../app/globals.css";

interface FooterSectionProps {
  locale: string;
  titleAddress: string;
  addressStreet: string;
  addressPlace: string;
  titleContact: string;
  contactPhone: string;
  contactEmail: string;
  titleLegal: string;
  dataPrivacy: string;
  imprint: string;
  copyRights: string;
  developedBy: string;
}

export default function FooterUI({
  locale,
  titleAddress,
  addressStreet,
  addressPlace,
  titleContact,
  contactPhone,
  contactEmail,
  titleLegal,
  dataPrivacy,
  imprint,
  copyRights,
  developedBy,
}: FooterSectionProps) {
  return (
    <footer className="bg-primary text-white py-12 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Adresse */}
        <div className=" md:text-left">
          <h3 className="title-sm mb-4 text-center justify-center">
            {titleAddress}
          </h3>
          <address className="paragraph-light not-italic leading-relaxed text-center justify-center">
            {addressStreet},
            <br />
            {addressPlace}
          </address>
        </div>

        {/* Kontakt */}
        <div className="text-center md:text-left">
          <h3 className="title-sm mb-4 text-center justify-center">
            {titleContact}
          </h3>
          <p className="paragraph-light leading-relaxed text-center justify-center">
            {contactPhone} <br />
            {contactEmail}
          </p>
        </div>

        {/* Rechtliches */}
        <div className="text-center md:text-left">
          <h1 className="title-sm mb-4 text-center justify-center">
            {titleLegal}
          </h1>
          <ul className="paragraph-light space-y-1 mb-4 text-center justify-center">
            <li>
              <Link href={pageRoutes.impressum(locale)}>{imprint}</Link>
            </li>
            <li>
              <Link href={pageRoutes.dataPrivacy(locale)}>{dataPrivacy}</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 pb-20 lg:pb-0">
        <p className="text-center paragraph-light-xs">{copyRights}</p>
        <p className="text-center paragraph-light-xs">{developedBy}</p>
      </div>
    </footer>
  );
}
