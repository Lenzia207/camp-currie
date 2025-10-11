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

// Define FormState type for better maintainability
export type FormState = {
  email: string;
  name: string;
  subjectId: string;
  message: string;
};

// Define props interface for the component
export interface ContactFormProps {
  emailLabel: string;
  nameLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitButtonLabel: string;
  loadingButtonLabel: string;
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
  subjectOptions,
}: ContactFormProps) {
  const [userInput, setUserInput] = useState<FormState>({
    name: "",
    email: "",
    subjectId: subjectOptions.length > 0 ? subjectOptions[0].id : "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const recaptchaRef = useRef<ReCAPTCHA>(null);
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
  };

  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateContactForm(userInput, recaptchaToken)) {
      console.log("Validation failed", userInput); // Add this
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
      console.log("Template params:", templateParams); // Add this

      const res = await sendEmailJS(templateParams);

      if (res.status === 200) {
        toast.success("Message sent successfully!");
        setUserInput({
          name: "",
          email: "",
          subjectId: subjectOptions.length > 0 ? subjectOptions[0].id : "",
          message: "",
        });
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <AppLabel htmlFor="name" messageLabel={nameLabel} />
        <AppInput
          required
          inputName="name"
          value={userInput.name}
          onChange={handleChange}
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
        />
      </div>

      {/* reCAPTCHA v2 checkbox */}
      <div className="flex justify-center my-4">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
          onChange={handleRecaptchaChange}
          onExpired={() => {
            setRecaptchaToken(null);
            toast.warning("reCAPTCHA expired. Please verify again.");
          }}
          onErrored={() => {
            console.error("reCAPTCHA error occurred");
            toast.error("reCAPTCHA error. Please refresh the page.");
          }}
        />
      </div>

      <div className="pt-10">
        <AppButton
          variant="general"
          type="submit"
          // value="Submit"
          text={isSubmitting ? loadingButtonLabel : submitButtonLabel}
          font="titleSmall"
          disabled={isSubmitting || !recaptchaToken}
          onClick={() => console.log("Button clicked")}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </AppButton>
      </div>
    </form>
  );
}
