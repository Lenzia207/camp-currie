import { theme } from "@/config/theme";

interface AppLabelProps {
  htmlFor: string;
  messageLabel: string;
}
export default function AppLabel({ htmlFor, messageLabel }: AppLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-black"
      style={theme.font.titleSmall}
    >
      {messageLabel}
    </label>
  );
}
