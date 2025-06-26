import { theme } from "@/config/theme";

interface AppInputProps {
  inputName: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}
export default function AppInput({
  inputName,
  value,
  onChange,
  required = false,
}: AppInputProps) {
  return (
    <input
      required={required}
      id={inputName}
      name={inputName}
      type="text"
      value={value}
      onChange={onChange}
      className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow"
      style={theme.font.paragraph}
    />
  );
}
