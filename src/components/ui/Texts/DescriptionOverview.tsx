import { theme } from "@/config/theme";

interface DescriptionOverviewProps {
  description: string;
}

export default function DescriptionOverview({
  description,
}: DescriptionOverviewProps) {
  return (
    <p className="py-20 text-black text-justify whitespace-pre-line " style={theme.font.paragraph}>
      {description}
    </p>
  );
}
