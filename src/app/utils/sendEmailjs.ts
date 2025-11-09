// src/utils/emailjs-client.ts
"use client";
import emailjs from "@emailjs/browser";

export async function sendEmailJS(templateParams: Record<string, unknown>) {
  const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
  const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
  const userID = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

  if (!serviceID || !templateID || !userID) {
    throw new Error("Email service configuration is missing.");
  }

  return await emailjs.send(serviceID, templateID, templateParams, {
    publicKey: userID,
  });
}