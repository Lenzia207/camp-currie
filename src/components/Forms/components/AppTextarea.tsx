import { theme } from "@/config/theme";

interface AppTextareaProps {
  inputName: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}
export default function AppTextarea({
  inputName,
  value,
  onChange,
  required = false,
}: AppTextareaProps) {
  return (
    <textarea
      required={required}
      id={inputName}
      name={inputName}
      value={value}
      onChange={onChange}
      rows={5}
      className="w-full p-3 text-black border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow"
      style={theme.font.paragraph}
    />
  );
}
