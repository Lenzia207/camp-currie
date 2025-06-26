import { theme } from "@/config/theme";

interface AppSelectionProps {
  required?: boolean;
  children: React.ReactNode;
  inputName: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}
export default function AppSelection({
  inputName,
  value,
  onChange,
  children,
  required = false,
}: AppSelectionProps) {
  return (
    <select
      required={required}
      id={inputName}
      name={inputName}
      value={value}
      onChange={onChange}
      className="p-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-yellow"
      style={theme.font.paragraph}
    >
      {children}
    </select>
  );
}
