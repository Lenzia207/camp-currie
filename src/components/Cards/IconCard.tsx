import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";
import { createDecipheriv } from "crypto";
import Image from "next/image";

interface IconCardProps {
  href?: string | null;
  title: string;
  titleHover?: string;
  iconHover?: string;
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
  titleHover,
  iconHover,
}: IconCardProps) {
  const Icon = getIconByName(iconName);
  const iconBackground = (
    <div className="rounded-full bg-primary p-4">
      {Icon && <Icon size={50} className={iconColor ?? "text-black"} />}
    </div>
  );

  const icon = Icon && <Icon size={50} className={iconColor ?? "text-black"} />;
  const CardContent = (
    <div className="relative group">
      <div
        className={`min-h-[480px] bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm min-w-[480px] ${
          href ? "duration-300 hover:-translate-y-5 inline-block" : ""
        } `}
      >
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

        {/* Hover Overlay when href is given */}
        {href && iconHover && titleHover && (
          <div className="absolute inset-0 bg-black/95 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex flex-col items-center gap-5">
              <span className="text-white" style={theme.font.titleSmall}>
                {titleHover}
              </span>
              <span>
                <Image
                  src={iconHover}
                  width={80}
                  height={80}
                  alt={titleHover}
                />
              </span>
            </div>
          </div>
        )}
      </div>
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
