import { theme } from "@/config/theme";

interface DescriptionOverviewProps {
  description: string;
}

export default function DescriptionOverview({
  description,
}: DescriptionOverviewProps) {
  return (
    <p className="py-20 md text-black text-center" style={theme.font.paragraph}>
      {description}
    </p>
  );
}
