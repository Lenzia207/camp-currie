"use client";
import { useConsent } from "./useConsent";
import { ConsentService } from "./consent-store";

const SERVICES: { id: ConsentService; label: string }[] = [
  { id: "google-maps", label: "Google Maps (Karte auf der Kontaktseite)" },
  { id: "google-recaptcha", label: "Google reCAPTCHA (Spamschutz im Kontaktformular)" },
];

function ServiceRow({ id, label }: { id: ConsentService; label: string }) {
  const { granted, remembered, revoke } = useConsent(id);
  const active = granted || remembered;
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 py-2">
      <span>
        {label}:{" "}
        <strong>{active ? "Einwilligung erteilt" : "keine Einwilligung"}</strong>
      </span>
      <button
        type="button"
        onClick={revoke}
        disabled={!active}
        className="rounded border border-primary px-3 py-1 text-primary disabled:opacity-40"
      >
        Einwilligung widerrufen
      </button>
    </li>
  );
}

/** Lets visitors review and revoke consents on the privacy policy page. */
export default function ConsentSettings() {
  return (
    <ul className="paragraph-sm">
      {SERVICES.map((s) => (
        <ServiceRow key={s.id} {...s} />
      ))}
    </ul>
  );
}
