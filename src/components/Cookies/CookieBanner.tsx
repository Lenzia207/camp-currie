"use client"
import React from 'react';
import CookieConsent from 'react-cookie-consent';
import { useCookieConsent } from './CookieConsentContext';

export default function CookieBanner() {
  const { setCookiesAccepted } = useCookieConsent();

  return (
    <CookieConsent
      location="bottom"
      buttonText="Akzeptieren"
      declineButtonText="Ablehnen"
      enableDeclineButton
      cookieName="cookieConsent"
      onAccept={() => setCookiesAccepted(true)}
      onDecline={() => setCookiesAccepted(false)}
      style={{ background: "#2B373B" }}
      buttonStyle={{ color: "#4e503b", fontSize: "13px" }}
      declineButtonStyle={{ color: "#fff", fontSize: "13px" }}
      expires={150}
    >
      Diese Website verwendet Cookies, um sicherzustellen, dass Sie die beste Erfahrung auf unserer Website erhalten.
    </CookieConsent>
  );
}
