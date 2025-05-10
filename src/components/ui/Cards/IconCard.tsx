import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";

interface IconCardProps {
  title: string;
  description: string;
  iconName: string;
}

export function IconCard({ title, description, iconName }: IconCardProps) {
  const Icon = getIconByName(iconName);
  return (
    <div className="bg-white rounded-2xl shadow-2xl py-10 max-w-sm text-center min-h-[550px]">
      <div className="flex justify-center">
        {Icon && <Icon size={50} className="text-yellow" />}
      </div>
      <h2 className="pb-8 pt-7 text-black" style={theme.font.titleMedium}>
        {title}
      </h2>
      <p className="mt-2 text-black" style={theme.font.paragraph}>
        {description}
      </p>
    </div>
  );
}
