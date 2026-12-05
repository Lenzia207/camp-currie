import { pageRoutes } from "@/config/page-routes";

interface PrivacyNoticeProps {
  before: string;
  linkText: string;
  after: string;
  locale?: string;
}

/** Information notice (no consent checkbox) shown above the submit button. */
export default function PrivacyNotice({
  before,
  linkText,
  after,
  locale = "de",
}: PrivacyNoticeProps) {
  return (
    <p className="paragraph-light text-gray-700 my-4 p-4 rounded-lg bg-gray-50">
      {before}{" "}
      <a
        href={`${pageRoutes.dataPrivacy(locale)}/`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline hover:text-primary/80 font-medium"
      >
        {linkText}
      </a>
      {after}
    </p>
  );
}
