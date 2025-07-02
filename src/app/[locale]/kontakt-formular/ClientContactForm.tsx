"use client";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ContactFormData } from "./types/contact-form-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface ClientContactFormProps extends ContactFormData {
  locale: string; // Add locale prop
}

export default function ClientContactForm({
  title,
  description,
  successMessage,
  errorMessage,
  locale, // Destructure the locale
  ...props
}: ClientContactFormProps) {
  const [formStatus, setFormStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});

  // Use dynamic import with no SSR to avoid hydration issues
  const ContactFormNoSSR = dynamic(
    () => import("@/components/Forms/ContactForm"),
    { ssr: false }
  );

  const formSpreeUrl = "https://formspree.io/f/mnnvbklv";

  const onSubmit = async (formData: FormData) => {
    try {
      setFormStatus({ message: "Submitting your message..." });

      const response = await fetch(formSpreeUrl, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormStatus({
          success: true,
          message:
            successMessage ||
            "Thank you for your message! We'll get back to you soon.",
        });
      } else {
        const data = await response.json();
        setFormStatus({
          success: false,
          message:
            data.error ||
            errorMessage ||
            "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus({
        success: false,
        message:
          errorMessage ||
          "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <div className="pt-4 pb-10">
      <SectionWrapper title={title} paragraph={description}>
        {formStatus.message && (
          <div
            className={`max-w-lg mx-auto mb-6 p-4 rounded-md ${
              formStatus.success
                ? "bg-green-50 text-green-800"
                : "bg-yellow-50 text-yellow-800"
            }`}
          >
            {formStatus.message}
          </div>
        )}

        <ContactFormNoSSR onSubmit={onSubmit} locale={locale} {...props} />
      </SectionWrapper>
    </div>
  );
}
