import { FormState } from "@/components/Forms/ContactForm";
import { toast } from "react-toastify";

// Input sanitization function
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .slice(0, 1000); // Limit length
};

// Content validation (basic spam detection)
export const isValidContent = (text: string): boolean => {
  const spamPatterns = [
    /https?:\/\//gi, // URLs
    /\b(viagra|casino|lottery|winner|congratulations)\b/gi, // Common spam words
    /(.)\1{10,}/gi, // Repeated characters
  ];

  return !spamPatterns.some((pattern) => pattern.test(text));
};

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateContactForm = (
  userInput: FormState,
  recaptchaToken: string | null
): boolean => {
  // Check required fields
  if (
    !userInput.name ||
    !userInput.email ||
    !userInput.message ||
    !userInput.subjectId
  ) {
    toast.error("Please fill in all required fields.");
    return false;
  }

  // Check privacy acceptance
  if (!userInput.privacyAccepted) {
    toast.error("Sie müssen die Datenschutzerklärung akzeptieren.");
    return false;
  }

  // Validate email
  if (!isValidEmail(userInput.email)) {
    toast.error("Please enter a valid email address.");

    return false;
  }

  // Check minimum lengths
  if (userInput.name.length < 2) {
    toast.error("Name must be at least 2 characters long.");
    return false;
  }

  if (userInput.message.length < 5) {
    toast.error("Message must be at least 10 characters long.");
    return false;
  }

  // Check for spam content
  if (!isValidContent(userInput.message) || !isValidContent(userInput.name)) {
    toast.error("Message contains invalid content.");
    return false;
  }

  // Check reCAPTCHA
  if (!recaptchaToken) {
    toast.error("Please complete the reCAPTCHA verification.");
    return false;
  }

  return true;
};
