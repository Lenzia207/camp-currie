import React from "react";
import Cookies from "js-cookie";
import { useCookieConsent } from "@/components/Cookies/CookieConsentContext";

interface CookieGateProps {
  children: React.ReactNode;
}

export default function CookieGate({ children }: CookieGateProps) {
  const { cookiesAccepted, setCookiesAccepted } = useCookieConsent();

  const resetCookies = () => {
    Cookies.remove("cookieConsent");
    setCookiesAccepted(null);
    window.location.reload();
  };

  if (cookiesAccepted === false || cookiesAccepted === null) {
    return (
      <div className="p-4 text-center">
        <p>
          Da Sie die Cookies abgelehnt haben, können wir leider keine Inhalte
          anzeigen.
        </p>
        <p>Möchten Sie Ihre Entscheidung ändern und Cookies akzeptieren?</p>
        <button
          onClick={resetCookies}
          className="mt-2 p-2 bg-blue-500 text-white rounded"
        >
          Cookies akzeptieren
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
