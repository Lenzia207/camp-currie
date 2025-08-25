"use client";
import AppButton from "../ui/Buttons/AppButton";
import { submitContactForm } from "@/app/[locale]/kontakt-formular/action/contact-action";
import { useState, useEffect } from "react";
import { SubjectOptions } from "@/app/[locale]/kontakt-formular/types/contact-form-types";
import AppLabel from "./components/AppLabel";
import AppInput from "./components/AppInput";
import AppSelection from "./components/AppSelection";
import AppTextarea from "./components/AppTextarea";

// Define FormState type for better maintainability
type FormState = {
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
  onSubmit?: (data: FormData) => Promise<void>;
}

export default function ContactForm({
  emailLabel,
  nameLabel,
  subjectLabel,
  messageLabel,
  submitButtonLabel,
  loadingButtonLabel,
  subjectOptions,
  onSubmit,
}: ContactFormProps) {
  // Get URL query parameters
  const [searchParams, setSearchParams] = useState<URLSearchParams | null>(
    null
  );

  // Local state for form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<FormState>({
    email: "",
    name: "",
    subjectId: subjectOptions[0]?.id || "general",
    message: "",
  });

  // Initialize search params and update form values accordingly
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      setSearchParams(params);

      // Get query parameters
      const subject = params.get("subject");

      // Find the appropriate subject option
      if (subject === "farm-products" || subject === "farm") {
        // Find the farm products option (typically with id "farm")
        const farmOption = subjectOptions.find(
          (option) => option.id === "farm"
        );

        if (farmOption) {
          setFormValues((prev) => ({
            ...prev,
            subjectId: farmOption.id,
          }));
        }
      }
    }
  }, [subjectOptions]);

  // Get the actual email subject based on selected subject ID
  const getEmailSubject = (subjectId: string): string => {
    const selectedOption = subjectOptions.find(
      (option) => option.id === subjectId
    );
    return selectedOption?.emailSubject || "Contact Form Submission";
  };

  // Handle form submission
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    try {
      const formData = new FormData(event.currentTarget);

      // Replace subject ID with actual email subject
      const subjectId = formValues.subjectId;
      formData.set("subject", getEmailSubject(subjectId));
      // Save original subject ID for reference
      formData.set("subjectId", subjectId);

      if (onSubmit) {
        // Use the prop if provided
        await onSubmit(formData);
      } else {
        // Otherwise use the server action directly
        const result = await submitContactForm("", formData);
        if (typeof result === "string" && result.includes("Error")) {
          setFormError(result);
        } else {
          // Clear form on success
          setFormValues({
            email: "",
            name: "",
            subjectId: "general",
            message: "",
          });
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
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
          value={formValues.email}
          onChange={handleChange}
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <AppLabel htmlFor="name" messageLabel={nameLabel} />
        <AppInput
          required
          inputName="name"
          value={formValues.name}
          onChange={handleChange}
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <AppLabel htmlFor="subjectId" messageLabel={subjectLabel} />
        <AppSelection
          inputName="subjectId"
          value={formValues.subjectId}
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
          value={formValues.message}
          onChange={handleChange}
        />
      </div>

      <div className="pt-10">
        <AppButton
          variant="general"
          type="submit"
          value="Submit"
          text={isSubmitting ? loadingButtonLabel : submitButtonLabel}
          font="titleSmall"
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}
