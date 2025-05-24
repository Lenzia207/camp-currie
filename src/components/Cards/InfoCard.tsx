import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";

interface InfoCardProps {
  title: string;
  description: string;
}

export function InfoCard({ title, description }: InfoCardProps) {
  return (
    <div className="bg-background rounded-2xl p-10 max-w-sm text-center min-h-[480px]">
      <h2 className="pb-10 text-primary" style={theme.font.titleMedium}>
        {title}
      </h2>
      <p className=" text-black  text-justify" style={theme.font.paragraph}>
        {description}
      </p>
    </div>
  );
}
