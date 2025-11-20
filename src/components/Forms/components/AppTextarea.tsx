interface AppTextareaProps {
  inputName: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
}
export default function AppTextarea({
  inputName,
  value,
  onChange,
  required = false,
  error = false,
  errorMessage,
}: AppTextareaProps) {
  return (
    <div className="w-full">
      <textarea
        required={required}
        id={inputName}
        name={inputName}
        value={value}
        onChange={onChange}
        rows={5}
        className={`w-full p-3 paragraph-sm lg:paragraph text-black border rounded-md focus:outline-none focus:ring-2 ${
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
