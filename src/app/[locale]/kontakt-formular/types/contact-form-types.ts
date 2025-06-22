/**
 * Type declarations for the contact page.
 */
export interface ContactFormData {
  title: string;
  description: string;
  nameLabel: string;
  emailLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitButtonLabel: string;
  loadingButtonLabel: string;
  successMessage: string;
  errorMessage: string;
  subjectOptions: SubjectOptions[];
}

export interface SubjectOptions {
  id: string;
  display: string;
  emailSubject: string;
}
