"use client";
import ConsentPlaceholder from "./ConsentPlaceholder";
import { useConsent } from "./useConsent";

// Embed without API key; only requested after explicit consent.
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Ottenschlag+16,+4372+Sankt+Georgen+am+Walde,+%C3%96sterreich&z=15&output=embed";

interface GoogleMapsEmbedProps {
  locale?: string;
}

export default function GoogleMapsEmbed({ locale = "de" }: GoogleMapsEmbedProps) {
  const { granted, grant, revoke } = useConsent("google-maps");

  return (
    <div className="px-4 lg:px-20 py-10">
      {granted ? (
        <div className="space-y-2">
          <iframe
            title="Google Maps – Camp Currie, Ottenschlag 16"
            src={MAPS_EMBED_URL}
            className="h-[450px] w-full rounded-lg border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <button
            type="button"
            onClick={revoke}
            className="paragraph-light-xs underline text-gray-700"
          >
            Karte ausblenden und Einwilligung widerrufen
          </button>
        </div>
      ) : (
        <ConsentPlaceholder
          className="h-[450px]"
          locale={locale}
          title="Karte von Google Maps laden?"
          description={
            <p>
              Beim Laden der Karte wird eine Verbindung zu Servern von Google
              (Google Ireland Limited bzw. Google LLC, USA) hergestellt. Dabei
              werden u. a. Ihre IP-Adresse und Browserinformationen an Google
              übermittelt; Google kann Cookies setzen. Ohne Ihre Zustimmung
              findet keine Verbindung zu Google statt.
            </p>
          }
          buttonLabel="Karte laden"
          onAccept={grant}
          backgroundImage="/images/map/cc-osm-map.jpg"
          backgroundCredit={
            <>
              Vorschau: ©{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                OpenStreetMap-Mitwirkende
              </a>{" "}
              (ODbL)
            </>
          }
        />
      )}
    </div>
  );
}
