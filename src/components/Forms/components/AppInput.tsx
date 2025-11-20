interface AppInputProps {
  inputName: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
}
export default function AppInput({
  inputName,
  value,
  onChange,
  required = false,
  error = false,
  errorMessage,
}: AppInputProps) {
  return (
    <div className="w-full">
      <input
        required={required}
        id={inputName}
        name={inputName}
        type={inputName === "email" ? "email" : "text"}
        value={value}
        onChange={onChange}
        className={`w-full p-2 paragraph-sm lg:paragraph border rounded-md focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-500 bg-red-50"
            : "border-gray-300 focus:ring-yellow"
        }`}
      />
      {error && errorMessage && (
        <p className="text-red-600 text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
}
