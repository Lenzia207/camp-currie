import { copyToClipboard, getIconByName } from "@/app/utils/utils";
import { theme } from "@/config/theme";
import Image from "next/image";
import OverlayCard from "./component/OverlayCard";

interface IconCardProps {
  href?: string | null;
  title: string;
  titleHover?: string;
  iconHover?: string;
  description: string;
  iconName: string;
  iconColor?: string;
  withIconBackground?: boolean; // Give a colored background. Can be used for white icons.
  action?: string | null;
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
  action,
}: IconCardProps) {
  const Icon = getIconByName(iconName);

  // Green primary background especially for white colored icons
  const iconBackground = (
    <div className="rounded-full bg-primary p-4">
      {Icon && <Icon size={50} className={iconColor ?? "text-black"} />}
    </div>
  );
  const icon = Icon && <Icon size={50} className={iconColor ?? "text-black"} />;

  // copy the given input to the clipboard
  const actionCopyInput = (action: string) => {
    copyToClipboard(action);
    alert("Link in der Zwichenablage kopiert!");
  };

  // The general Card Component
  const CardContent = (
    <div className="relative group">
      <div
        className={`flex-1 min-w-[350px] max-w-[350px] min-h-[480px] h-full bg-white rounded-2xl shadow-2xl p-10 text-center ${
          href || action
            ? "duration-300 hover:-translate-y-5 inline-block cursor-pointer"
            : ""
        } `}
      >
        <div className="flex justify-center">
          {withIconBackground ? iconBackground : icon}
        </div>
        <h2 className="pb-8 pt-7 text-black" style={theme.font.titleMedium}>
          {title}
        </h2>
        <p
          className="mt-2 text-black line-clamp-6 text-center whitespace-pre-line"
          style={theme.font.paragraph}
        >
          {description}
        </p>

        {/* Hover Overlay when href is given */}
        {href && iconHover && titleHover && (
          <OverlayCard iconHover={iconHover} titleHover={titleHover} />
        )}

        {/* Hover Overlay when action is given */}
        {action && iconHover && titleHover && (
          <OverlayCard iconHover={iconHover} titleHover={titleHover} />
        )}
      </div>
    </div>
  );

  if (href != null) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {CardContent}
      </a>
    );
  }

  if (action != null) {
    return (
      <button onClick={() => actionCopyInput(action)}>{CardContent}</button>
    );
  }

  return CardContent;
}
