"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { ContactFormData } from "./types/contact-form-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface ClientContactFormProps extends ContactFormData {
  locale: string; // Add locale prop
}

export default function ClientContactForm({
  locale, // Destructure the locale
  title,
  description,
  successMessage,
  errorMessage,
  ...props
}: ClientContactFormProps) {
  // Use dynamic import with no SSR to avoid hydration issues
  const ContactFormNoSSR = dynamic(
    () => import("@/components/Forms/ContactForm"),
    { ssr: false }
  );

  return (
    <div className="pt-4 pb-10">
      <SectionWrapper title={title} paragraph={description}>
        <Suspense fallback={<div>Loading form...</div>}>
          <ContactFormNoSSR locale={locale} {...props} />
        </Suspense>
      </SectionWrapper>
    </div>
  );
}
