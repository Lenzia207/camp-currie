import * as LucideIcons from "lucide-react";

export function generateLocaleParams() {
  return [{ locale: "de" }, { locale: "en" }];
}

export const getIconByName = (
  iconName: string
): React.ComponentType<any> | undefined => {
  const icon = LucideIcons[iconName as keyof typeof LucideIcons];
  if (typeof icon === "function" || (icon && "render" in icon)) {
    return icon as React.ComponentType<any>;
  }

  return undefined;
};
