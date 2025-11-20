interface PrivacyPolicyCheckboxProps {
  privacyLabel: string;
  privacyLinkText: string;
  privacyText: string;

  privacyAccepted: boolean;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  showError?: boolean;
}

export default function PrivacyPolicyCheckbox({
  privacyLabel,
  privacyLinkText,
  privacyText,

  privacyAccepted,
  handleCheckboxChange,
  showError = false,
}: PrivacyPolicyCheckboxProps) {
  return (
    <div
      className={`flex items-start gap-3 my-4 p-4 rounded-lg ${
        showError ? "bg-red-50 border-2 border-red-300" : "bg-gray-50"
      }`}
    >
      <input
        type="checkbox"
        id="privacy"
        name="privacy"
        checked={privacyAccepted}
        onChange={handleCheckboxChange}
        required
        className={`mt-1 h-4 w-4 text-primary focus:ring-primary rounded cursor-pointer flex-shrink-0 ${
          showError ? "border-red-500" : "border-gray-300"
        }`}
      />
      <label
        htmlFor="privacy"
        className={`paragraph-light cursor-pointer ${
          showError ? "text-red-700" : "text-gray-700"
        }`}
      >
        {privacyLabel}{" "}
        <a
          href="/de/datenschutz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline hover:text-primary/80 font-medium"
        >
          {privacyLinkText}
        </a>{" "}
        {privacyText}
      </label>
    </div>
  );
}
