"use client";
import { getIconByName } from "@/app/utils/utils";
import { theme } from "@/config/theme";
import { Ref } from "react";

interface NavigationButtonProps {
  ref: Ref<HTMLButtonElement>;
  iconName: string;
  className?: string;
  onClick?: () => void;
}

export default function NavigationButton({
  ref,
  iconName,
  className,
  onClick,
}: NavigationButtonProps) {
  const Icon = getIconByName(iconName);

  return (
    <div className={className}>
      <button
        ref={ref}
        onClick={onClick}
        className="p-0 lg:p-2 rounded-full transition-colors"
        style={theme.font.paragraphSemiBold}
      >
        {Icon && <Icon size={50} className="text-black mb-4" />}
      </button>
    </div>
  );
}
