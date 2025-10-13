import { copyToClipboard, getIconByName } from "@/app/utils/utils";
import { theme } from "@/config/theme";
import OverlayCard from "./component/OverlayCard";

interface IconCardProps {
  href?: string | null;
  title: string;
  titleHover?: string;
  iconHover?: string;
  description?: string;
  iconName: string;
  iconColor?: string;
  withIconBackground?: boolean; // Give a colored background. Can be used for white icons.
  action?: string | null;
  newTab?: boolean; // If true, opens the link in a new tab
  onMobileText?: string; // Text to display on mobile devices
  onMobileButton?: string; // Text to display on mobile devices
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
  newTab = false,
  onMobileText,
  onMobileButton,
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
        className={`max-w-[300px] min-w-[300px] lg:min-w-[350px] lg:max-w-[350px] h-full bg-white rounded-2xl shadow-2xl p-6 text-center ${
          href || action
            ? "duration-300 hover:-translate-y-5 inline-block cursor-pointer"
            : ""
        } `}
      >
        <div className="flex justify-center">
          {withIconBackground ? iconBackground : icon}
        </div>
        <h2 className="pb-4 pt-7 text-black" style={theme.font.titleMedium}>
          {title}
        </h2>
        <p className="mt-2 line-clamp-3 paragraph-sm lg:paragraph text-black text-center whitespace-pre-line">
          {description || null}
        </p>

        <div className="flex gap-x-4 mt-8 justify-center items-center line-clamp-3 paragraph-sm lg:paragraph text-black text-center whitespace-pre-line lg:hidden">
          {onMobileText}
          {titleHover &&
            (() => {
              const Icon = onMobileButton
                ? getIconByName(onMobileButton)
                : null;

              return Icon ? <Icon size={24} /> : null;
            })()}
        </div>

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
      <a
        href={href}
        target={newTab ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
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
