"use server";

type ContactFormData = {
  email: string;
  name: string;
  subject: string;
  subjectId?: string;
  message: string;
};

export async function submitContactForm(
  previousState: string,
  formData: FormData
): Promise<string> {
  try {
    // Validate form data
    const email = formData.get("email");
    const name = formData.get("name");
    const subject = formData.get("subject");
    const subjectId = formData.get("subjectId"); // Get the selected subject ID
    const message = formData.get("message");

    // Check if all required fields are present
    if (!email || !name || !subject || !message) {
      return "Error: All fields are required";
    }

    // Type-check the form data
    const formValues: ContactFormData = {
      email: String(email),
      name: String(name),
      subject: String(subject),
      subjectId: subjectId ? String(subjectId) : undefined,
      message: String(message),
    };

    // Check for valid email format using a simple regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formValues.email)) {
      return "Error: Please enter a valid email address";
    }

    // Simulate a delay for the action (as in your original code)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Log the form data for debugging
    console.log("Form submission:", formValues);
    console.log(
      `Subject selected: ${formValues.subjectId}, Email subject: ${formValues.subject}`
    );

    // Here you would typically send an email or save to database
    // For example: await sendEmail(formValues);

    return "Success: Your message has been sent. We'll get back to you soon!";
  } catch (error) {
    console.error("Form submission error:", error);
    return "Error: An unexpected error occurred. Please try again.";
  }
}
