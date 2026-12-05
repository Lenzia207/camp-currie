"use client";
import AppButton from "../ui/Buttons/AppButton";
import { useState, useRef, useEffect } from "react";
import { SubjectOptions } from "@/app/[locale]/kontakt-formular/types/contact-form-types";
import AppLabel from "./components/AppLabel";
import AppInput from "./components/AppInput";
import AppSelection from "./components/AppSelection";
import AppTextarea from "./components/AppTextarea";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import {
  sanitizeInput,
  validateContactForm,
} from "../InteractiveMap/utils/validation";
import { sendEmailJS } from "@/app/utils/utils";
import { useSearchParams } from "next/navigation";
import PrivacyPolicyCheckbox from "./components/PrivacyPolicyCheckbox";
import ConsentPlaceholder from "../Consent/ConsentPlaceholder";
import { useConsent } from "../Consent/useConsent";

// Define FormState type for better maintainability
export type FormState = {
  email: string;
  name: string;
  subjectId: string;
  message: string;
  privacyAccepted: boolean;
};

// Define error state type
export type FormErrors = {
  email?: string;
  name?: string;
  message?: string;
  recaptcha?: string;
  privacy?: string;
};

// Define props interface for the component
export interface ContactFormProps {
  emailLabel: string;
  nameLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitButtonLabel: string;
  loadingButtonLabel: string;
  privacyLabel: string;
  privacyLinkText: string;
  privacyText: string;
  privacyRequired: string;
  locale?: string;
  subjectOptions: SubjectOptions[];
}

export default function ContactForm({
  emailLabel,
  nameLabel,
  subjectLabel,
  messageLabel,
  submitButtonLabel,
  loadingButtonLabel,
  privacyLabel,
  privacyLinkText,
  privacyText,
  privacyRequired,
  subjectOptions,
}: ContactFormProps) {
  const [userInput, setUserInput] = useState<FormState>({
    name: "",
    email: "",
    subjectId: subjectOptions.length > 0 ? subjectOptions[0].id : "",
    message: "",
    privacyAccepted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [formError] = useState<string | null>(null);
  const [showPrivacyError, setShowPrivacyError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const recaptchaRef = useRef<ReCAPTCHA>(null);
  // reCAPTCHA (Google) is only loaded after explicit consent (two-click).
  const recaptchaConsent = useConsent("google-recaptcha");
  const searchParams = useSearchParams();

  // Handle URL parameters for pre-selecting form values
  useEffect(() => {
    const subject = searchParams.get("subject");

    if (subject) {
      // Find the corresponding subject option
      const subjectOption = subjectOptions.find(
        (option) => option.id.toLowerCase() === subject.toLowerCase()
      );

      if (subjectOption) {
        setUserInput((prev) => ({
          ...prev,
          subjectId: subjectOption.id,
        }));
      }
    }
  }, [searchParams, subjectOptions]);

  const handleChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  > = (e) => {
    const { name, value } = e.target;

    if (!Object.prototype.hasOwnProperty.call(userInput, name)) {
      return;
    }

    const sanitizedValue = sanitizeInput(value);

    setUserInput((prev) => ({
      ...prev,
      [name]: sanitizedValue,
    }));

    // Clear field error when user starts typing
    if (fieldErrors[name as keyof FormErrors]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput((prev) => ({
      ...prev,
      privacyAccepted: e.target.checked,
    }));
    // Clear error when user checks the box
    if (e.target.checked) {
      setShowPrivacyError(false);
      setFieldErrors((prev) => ({
        ...prev,
        privacy: undefined,
      }));
    }
  };

  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
    // Clear recaptcha error when user completes it
    if (token && fieldErrors.recaptcha) {
      setFieldErrors((prev) => ({
        ...prev,
        recaptcha: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    let isValid = true;
    const errorMessages: string[] = [];

    // Validate email
    if (!userInput.email.trim()) {
      errors.email = "E-Mail-Adresse ist erforderlich";
      errorMessages.push(errors.email);
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userInput.email)) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein";
      errorMessages.push(errors.email);
      isValid = false;
    }

    // Validate name
    if (!userInput.name.trim()) {
      errors.name = "Name ist erforderlich";
      errorMessages.push(errors.name);
      isValid = false;
    } else if (userInput.name.length < 2) {
      errors.name = "Name muss mindestens 2 Zeichen lang sein";
      errorMessages.push(errors.name);
      isValid = false;
    }

    // Validate message
    if (!userInput.message.trim()) {
      errors.message = "Nachricht ist erforderlich";
      errorMessages.push(errors.message);
      isValid = false;
    } else if (userInput.message.length < 5) {
      errors.message = "Nachricht muss mindestens 5 Zeichen lang sein";
      errorMessages.push(errors.message);
      isValid = false;
    }

    // Validate privacy policy
    if (!userInput.privacyAccepted) {
      errors.privacy = privacyRequired;
      errorMessages.push(errors.privacy);
      setShowPrivacyError(true);
      isValid = false;
    }

    // Validate reCAPTCHA
    if (!recaptchaConsent.granted) {
      errors.recaptcha =
        "Bitte laden Sie zuerst den Spamschutz (Google reCAPTCHA) oder kontaktieren Sie uns per E-Mail oder Telefon";
      errorMessages.push(errors.recaptcha);
      isValid = false;
    } else if (!recaptchaToken) {
      errors.recaptcha = "Bitte bestätigen Sie, dass Sie kein Roboter sind";
      errorMessages.push(errors.recaptcha);
      isValid = false;
    }

    setFieldErrors(errors);

    // Show toast with all errors or just the first one
    if (!isValid) {
      if (errorMessages.length === 1) {
        toast.error(errorMessages[0]);
      } else {
        toast.error(
          `Bitte füllen Sie alle erforderlichen Felder korrekt aus (${errorMessages.length} Fehler)`
        );
      }
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate all fields
    if (!validateForm()) {
      return;
    }

    // Additional spam check
    if (!validateContactForm(userInput, recaptchaToken)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const templateParams = {
        name: userInput.name,
        email: userInput.email,
        message: userInput.message,
        reply_to: userInput.email,
        to_email: process.env.NEXT_PUBLIC_CONTACT_TO,
        recaptcha_token: recaptchaToken,
        timestamp: new Date().toISOString(),
      };

      const res = await sendEmailJS(templateParams);

      if (res.status === 200) {
        toast.success(
          "Vielen Dank für Ihre Nachricht! Wir werden uns so schnell wie möglich bei Ihnen melden."
        );
        setUserInput({
          name: "",
          email: "",
          subjectId: subjectOptions.length > 0 ? subjectOptions[0].id : "",
          message: "",
          privacyAccepted: false,
        });
        setRecaptchaToken(null);
        setShowPrivacyError(false);
        setFieldErrors({});
        recaptchaRef.current?.reset();
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error(
        "Es gab ein Problem beim Senden Ihrer Nachricht. Bitte versuchen Sie es später erneut."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center rounded-lg">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-gray-200 border-t-yellow rounded-full animate-spin"></div>
            </div>
            <p className="text-lg font-medium text-gray-700">
              {loadingButtonLabel}
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-3xl mx-auto lg:p-8"
      >
        {formError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {formError}
          </div>
        )}

        <div className="space-y-2 flex flex-col">
          <AppLabel htmlFor="email" messageLabel={emailLabel} />
          <AppInput
            required
            inputName="email"
            value={userInput.email}
            onChange={handleChange}
            error={!!fieldErrors.email}
            errorMessage={fieldErrors.email}
          />
        </div>

        <div className="space-y-2 flex flex-col">
          <AppLabel htmlFor="name" messageLabel={nameLabel} />
          <AppInput
            required
            inputName="name"
            value={userInput.name}
            onChange={handleChange}
            error={!!fieldErrors.name}
            errorMessage={fieldErrors.name}
          />
        </div>

        <div className="space-y-2 flex flex-col">
          <AppLabel htmlFor="subjectId" messageLabel={subjectLabel} />
          <AppSelection
            inputName="subjectId"
            value={userInput.subjectId}
            onChange={handleChange}
          >
            {subjectOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.display}
              </option>
            ))}
          </AppSelection>
        </div>

        <div className="space-y-2 flex flex-col">
          <AppLabel htmlFor="message" messageLabel={messageLabel} />
          <AppTextarea
            required
            inputName={"message"}
            value={userInput.message}
            onChange={handleChange}
            error={!!fieldErrors.message}
            errorMessage={fieldErrors.message}
          />
        </div>

        {/* Privacy Policy Checkbox */}
        <PrivacyPolicyCheckbox
          privacyLabel={privacyLabel}
          privacyLinkText={privacyLinkText}
          privacyText={privacyText}
          privacyAccepted={userInput.privacyAccepted}
          handleCheckboxChange={handleCheckboxChange}
          showError={showPrivacyError}
        />

        {/* reCAPTCHA v2 checkbox – only mounted after consent (two-click) */}
        <div className="flex flex-col items-center my-4">
          {!recaptchaConsent.granted ? (
            <ConsentPlaceholder
              className="w-full"
              title="Spamschutz (Google reCAPTCHA) laden?"
              description={
                <>
                  <p>
                    Zum Schutz vor Spam verwendet dieses Formular Google
                    reCAPTCHA. Beim Laden wird eine Verbindung zu Servern von
                    Google (Google Ireland Limited bzw. Google LLC, USA)
                    hergestellt; dabei werden u. a. Ihre IP-Adresse,
                    Browser- und Interaktionsdaten an Google übermittelt und
                    Google kann Cookies setzen.
                  </p>
                  <p>
                    Ohne Einwilligung können Sie uns jederzeit per E-Mail
                    oder Telefon erreichen (siehe Kontaktseite).
                  </p>
                </>
              }
              buttonLabel="Spamschutz laden"
              onAccept={recaptchaConsent.grant}
            />
          ) : (
          <div
            className={`${
              fieldErrors.recaptcha ? "ring-2 ring-red-500 rounded p-2" : ""
            }`}
          >
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
              onChange={handleRecaptchaChange}
              onExpired={() => {
                setRecaptchaToken(null);
                toast.warning(
                  "reCAPTCHA ist abgelaufen. Bitte bestätigen Sie erneut."
                );
              }}
              onErrored={() => {
                console.error("reCAPTCHA error occurred");
                toast.error(
                  "reCAPTCHA-Fehler. Bitte aktualisieren Sie die Seite."
                );
              }}
            />
          </div>
          )}
          {recaptchaConsent.granted && (
            <button
              type="button"
              onClick={() => {
                setRecaptchaToken(null);
                recaptchaConsent.revoke();
                // The Google script injects global iframes/handlers that a
                // React unmount cannot remove – reload to fully unload it.
                window.location.reload();
              }}
              className="paragraph-light-xs underline text-gray-700 mt-2"
            >
              Spamschutz entfernen und Einwilligung widerrufen
            </button>
          )}
          {fieldErrors.recaptcha && (
            <p className="text-red-600 text-sm mt-2">{fieldErrors.recaptcha}</p>
          )}
        </div>

        <div className="pt-10">
          <AppButton
            variant="general"
            type="submit"
            text={isSubmitting ? loadingButtonLabel : submitButtonLabel}
            font="titleSmall"
            disabled={isSubmitting}
          >
            {isSubmitting ? loadingButtonLabel : submitButtonLabel}
          </AppButton>
        </div>
      </form>
    </div>
  );
}
