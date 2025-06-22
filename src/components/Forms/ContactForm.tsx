"use client";
import { theme } from "@/config/theme";
import AppButton from "../ui/Buttons/AppButton";
import { submitContactForm } from "@/app/[locale]/kontakt-formular/action/contact-action";
import { useState } from "react";
import { SubjectOptions } from "@/app/[locale]/kontakt-formular/types/contact-form-types";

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
  // Local state for form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<FormState>({
    email: "",
    name: "",
    subjectId:
      subjectOptions.length > 0 ? subjectOptions[0].id : "general", // Set default based on available options
    message: "",
  });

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
      className="flex flex-col gap-4 max-w-3xl mx-auto p-8"
    >
      {formError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {formError}
        </div>
      )}

      <div className="space-y-2 flex flex-col">
        <label htmlFor="email" className="text-black" style={theme.font.titleSmall}>
          {emailLabel}
        </label>
        <input
          required
          id="email"
          name="email"
          type="email"
          value={formValues.email}
          onChange={handleChange}
          className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow"
          style={theme.font.paragraph}
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="name" className="text-black" style={theme.font.titleSmall}>
          {nameLabel}
        </label>
        <input
          required
          id="name"
          name="name"
          type="text"
          value={formValues.name}
          onChange={handleChange}
          className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow"
          style={theme.font.paragraph}
          
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="subjectId" className="text-black" style={theme.font.titleSmall}>
          {subjectLabel}
        </label>
        <select
          required
          id="subjectId"
          name="subjectId"
          value={formValues.subjectId}
          onChange={handleChange}
          className="p-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-yellow"
          style={theme.font.paragraph}
        >
          {subjectOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.display}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="message" className="text-black" style={theme.font.titleSmall}>
          {messageLabel}
        </label>
        <textarea
          required
          id="message"
          name="message"
          value={formValues.message}
          onChange={handleChange}
          rows={5}
          className="w-full p-3 text-black border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow"
          style={theme.font.paragraph}
        />
      </div>

      <AppButton
        variant="general"
        type="submit"
        value="Submit"
        text={isSubmitting ? loadingButtonLabel : submitButtonLabel}
        font="titleSmall"
        disabled={isSubmitting}
      />
    </form>
  );
}
