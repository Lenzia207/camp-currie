import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import { contactEmail, contactPhone, facebookWebLink } from "@/config/webLinks";
import { getTranslations } from "next-intl/server";

export default async function KontaktScreen() {
  const t = await getTranslations("KontaktPage");
  return (
    <div>
      {/* Title Style */}
      <TitleHeader title={t("title")} />

      <ul className="flex flex-row space-x-4 justify-between">
      <li className="flex flex-col items-start">
        <span style={theme.font.titleSmall}>{t("email")}</span>
        <span>{contactEmail}</span>
      </li>
      <li className="flex flex-col items-start">
        <span style={theme.font.titleSmall}>{t("phone")}</span>
        <span>{contactPhone}</span>
      </li>
      <li className="flex flex-col items-start">
        <span style={theme.font.titleSmall}>{t("socialMedia")}</span>
        <span>
          <a href={facebookWebLink} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </span>
      </li>
    </ul>

      <br />
      <br />
      <TitleHeader title={t("location")} />
    </div>
  );
}
