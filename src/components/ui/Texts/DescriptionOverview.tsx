import { theme } from "@/config/theme";

interface DescriptionOverviewProps {
  description: string;
}

export default function DescriptionOverview({
  description,
}: DescriptionOverviewProps) {
  return (
    <p className="paragraph-sm lg:paragraph text-black text-justify whitespace-pre-line p-6 lg:p-20 ">
      {description}
    </p>
  );
}
