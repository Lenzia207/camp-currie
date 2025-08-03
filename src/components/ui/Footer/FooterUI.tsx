import { pageRoutes } from "@/config/page-routes";
import { theme } from "@/config/theme";
import Link from "next/link";

interface FooterSectionProps {
  locale: string;
  titleAddress: string;
  addressStreet: string;
  addressPlace: string;
  titleContact: string;
  contactPhone: string;
  contactEmail: string;
  titleRights: string;
  dataPrivacy: string;
  imprint: string;
  copyRights: string;
}

export default function FooterUI({
  locale,
  titleAddress,
  addressStreet,
  addressPlace,
  titleContact,
  contactPhone,
  contactEmail,
  titleRights,
  dataPrivacy,
  imprint,
  copyRights,
}: FooterSectionProps) {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Adresse */}
        <div className=" md:text-left">
          <h3
            className="mb-4 text-center justify-center"
            style={theme.font.titleSmall}
          >
            {titleAddress}
          </h3>
          <address
            className="not-italic leading-relaxed text-center justify-center"
            style={theme.font.paragraphLight}
          >
            {addressStreet},
            <br />
            {addressPlace}
          </address>
        </div>

        {/* Kontakt */}
        <div className="text-center md:text-left">
          <h3
            className="mb-4 text-center justify-center"
            style={theme.font.titleSmall}
          >
            {titleContact}
          </h3>
          <p
            className="leading-relaxed text-center justify-center"
            style={theme.font.paragraphLight}
          >
            {contactPhone} <br />
            {contactEmail}
          </p>
        </div>

        {/* Rechtliches */}
        <div className="text-center md:text-left">
          <h1
            className="mb-4 text-center justify-center"
            style={theme.font.titleSmall}
          >
            {titleRights}
          </h1>
          <ul
            className="space-y-1 text-center justify-center"
            style={theme.font.paragraphLight}
          >
            <li>
              <Link href={pageRoutes.dataPrivacy(locale)}>{dataPrivacy}</Link>
            </li>
            <li>
              <Link href={pageRoutes.impressum(locale)}>{imprint}</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center " style={theme.font.paragraphLight}>
        {copyRights}
      </div>
    </footer>
  );
}
