"use client";
import AppButton from "../ui/Buttons/AppButton";
import { useState, useRef, useEffect } from "react";
import { SubjectOptions } from "@/app/[locale]/kontakt-formular/types/contact-form-types";
import AppLabel from "./components/AppLabel";
import AppInput from "./components/AppInput";
import AppSelection from "./components/AppSelection";
import AppTextarea from "./components/AppTextarea";
import { toast } from "react-toastify";
import {
  isLikelyBot,
  sanitizeInput,
  validateContactForm,
} from "../InteractiveMap/utils/validation";
import { sendEmailJS } from "@/app/utils/utils";
import { useSearchParams } from "next/navigation";
import PrivacyNotice from "./components/PrivacyNotice";

// Define FormState type for better maintainability
export type FormState = {
  email: string;
  name: string;
  subjectId: string;
  message: string;
};

// Define error state type
export type FormErrors = {
  email?: string;
  name?: string;
  message?: string;
};

// Define props interface for the component
export interface ContactFormProps {
  emailLabel: string;
  nameLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitButtonLabel: string;
  loadingButtonLabel: string;
  privacyNoticeBefore: string;
  privacyLinkText: string;
  privacyNoticeAfter: string;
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
  privacyNoticeBefore,
  privacyLinkText,
  privacyNoticeAfter,
  locale = "de",
  subjectOptions,
}: ContactFormProps) {
  const [userInput, setUserInput] = useState<FormState>({
    name: "",
    email: "",
    subjectId: subjectOptions.length > 0 ? subjectOptions[0].id : "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  // Local spam protection without third parties: honeypot field + minimum
  // fill-in time. (Does not stop direct calls to the EmailJS API – EmailJS
  // applies its own rate limits.)
  const honeypotRef = useRef<HTMLInputElement>(null);
  const formStartedAt = useRef<number>(Date.now());
  const searchParams = useSearchParams();

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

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

    // Bots: pretend success, but send nothing
    if (
      isLikelyBot(honeypotRef.current?.value ?? "", formStartedAt.current)
    ) {
      toast.success(
        "Vielen Dank für Ihre Nachricht! Wir werden uns so schnell wie möglich bei Ihnen melden."
      );
      return;
    }

    // Additional content checks
    if (!validateContactForm(userInput)) {
      return;
    }

    const selectedSubject = subjectOptions.find(
      (option) => option.id === userInput.subjectId
    );

    setIsSubmitting(true);

    try {
      const templateParams = {
        name: userInput.name,
        email: userInput.email,
        subject: selectedSubject?.emailSubject ?? selectedSubject?.display ?? "",
        message: userInput.message,
        reply_to: userInput.email,
        to_email: process.env.NEXT_PUBLIC_CONTACT_TO,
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
        });
        setFieldErrors({});
        formStartedAt.current = Date.now();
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

        {/* Honeypot: invisible for humans, bots tend to fill it in */}
        <div
          aria-hidden="true"
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="website">Website (bitte leer lassen)</label>
          <input
            ref={honeypotRef}
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>

        <PrivacyNotice
          before={privacyNoticeBefore}
          linkText={privacyLinkText}
          after={privacyNoticeAfter}
          locale={locale}
        />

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
