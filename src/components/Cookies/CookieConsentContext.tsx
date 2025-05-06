"use client"
import React, { createContext, useContext, useState, ReactNode } from "react";

interface CookieConsentContextType {
  cookiesAccepted: boolean | null;
  setCookiesAccepted: (value: boolean | null) => void;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

export const CookieConsentProvider = ({ children }: { children: ReactNode }) => {
  const [cookiesAccepted, setCookiesAccepted] = useState<boolean | null>(null);
  return (
    <CookieConsentContext.Provider value={{ cookiesAccepted, setCookiesAccepted }}>
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (context === undefined) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider");
  }
  return context;
};
