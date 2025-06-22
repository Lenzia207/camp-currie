"use client";
import { theme } from "@/config/theme";
import AppButton from "../ui/Buttons/AppButton";
import { submitContactForm } from "@/app/[locale]/kontakt-formular/action/contact-action";
import { useState } from "react";

// Define FormState type for better maintainability
type FormState = {
  email: string;
  name: string;
  subject: string;
  message: string;
};

// Define props interface for the component
interface ContactFormProps {
  onSubmit?: (data: FormData) => Promise<void>;
}

export default function ContactForm({ onSubmit }: ContactFormProps) {
  // Local state for form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<FormState>({
    email: "",
    name: "",
    subject: "",
    message: "",
  });

  // Handle form submission
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    try {
      const formData = new FormData(event.currentTarget);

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
            subject: "",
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
        <label htmlFor="email" style={theme.font.titleSmall}>
          Email
        </label>
        <input
          required
          id="email"
          name="email"
          type="email"
          value={formValues.email}
          onChange={handleChange}
          className="p-2 border rounded-md"
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="name" style={theme.font.titleSmall}>
          Name
        </label>
        <input
          required
          id="name"
          name="name"
          type="text"
          value={formValues.name}
          onChange={handleChange}
          className="p-2 border rounded-md"
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="subject" style={theme.font.titleSmall}>
          Subject
        </label>
        <input
          required
          id="subject"
          name="subject"
          type="text"
          value={formValues.subject}
          onChange={handleChange}
          className="p-2 border rounded-md"
        />
      </div>

      <div className="space-y-2 flex flex-col">
        <label htmlFor="message" style={theme.font.titleSmall}>
          Message
        </label>
        <textarea
          required
          id="message"
          name="message"
          value={formValues.message}
          onChange={handleChange}
          className="w-full p-3 border rounded-md"
          rows={5}
        />
      </div>

      <AppButton
        variant="general"
        type="submit"
        value="Submit"
        text={isSubmitting ? "Sending..." : "Send"}
        font="titleSmall"
        disabled={isSubmitting}
      />
    </form>
  );
}
