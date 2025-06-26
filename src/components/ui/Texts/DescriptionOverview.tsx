import { theme } from "@/config/theme";

interface DescriptionOverviewProps {
  description: string;
}

export default function DescriptionOverview({
  description,
}: DescriptionOverviewProps) {
  return (
    <p className="paragraph text-black text-justify whitespace-pre-line">
      {description}
    </p>
  );
}
