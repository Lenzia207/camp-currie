import * as LucideIcons from "lucide-react";

export function generateLocaleParams() {
  return [{ locale: "de" }, { locale: "en" }];
}

export const getIconByName = (
  iconName: string
): React.ComponentType<{ size?: number; className?: string }> | undefined => {
  const icon = LucideIcons[iconName as keyof typeof LucideIcons];
  if (typeof icon === "function" || (icon && "render" in icon)) {
    return icon as unknown as React.ComponentType<{ size?: number; className?: string }>;
  }

  return undefined;
};
