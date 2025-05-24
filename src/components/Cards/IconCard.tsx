import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";

interface IconCardProps {
  href?: string | null;
  title: string;
  description: string;
  iconName: string;
  iconColor?: string;
  withIconBackground?: boolean;
}

export function IconCard({
  href,
  title,
  description,
  iconName,
  iconColor,
  withIconBackground,
}: IconCardProps) {
  const Icon = getIconByName(iconName);
  const iconBackground = (
    <div className="rounded-full bg-primary p-4">
      {Icon && <Icon size={50} className={iconColor ?? "text-black"} />}
    </div>
  );

  const icon = Icon && <Icon size={50} className={iconColor ?? "text-black"} />;

  const CardContent = (
    <div className="min-h-[480px] bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm min-w-[480px]">
      <div className="flex justify-center">
        {withIconBackground ? iconBackground : icon}
      </div>
      <h2 className="pb-8 pt-7 text-black" style={theme.font.titleMedium}>
        {title}
      </h2>
      <p
        className="mt-2 text-black whitespace-pre-line"
        style={theme.font.paragraph}
      >
        {description}
      </p>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {CardContent}
    </a>
  ) : (
    CardContent
  );
}
