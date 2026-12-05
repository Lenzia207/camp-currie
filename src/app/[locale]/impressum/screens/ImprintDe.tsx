import {
  Check,
  ExternalLink,
  LegalSection,
} from "@/components/Legal/LegalParts";
import { pageRoutes } from "@/config/page-routes";

/*
 * Impressum gem. § 5 ECG und Offenlegung gem. § 25 MedienG – eigenständig
 * erstellt (ohne Generator). Stellen mit "ZU ERGÄNZEN" / "ZU PRÜFEN" vor
 * Livegang klären, siehe docs/DATENSCHUTZ-AUDIT.md.
 */
const ImprintDe = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-10 lg:px-20">
      <h1 className="title-md lg:title-lg break-words py-6 sm:py-8 lg:py-10">
        Impressum
      </h1>

      <div className="space-y-10 paragraph-sm">
        <LegalSection
          id="diensteanbieter"
          title="Angaben gemäß § 5 E-Commerce-Gesetz (ECG)"
        >
          <p>
            Claus Wiesinger
            <br />
            Ottenschlag 16
            <br />
            4372 Sankt Georgen am Walde
            <br />
            Österreich
          </p>
          <p>
            Telefon: +43 676 621 64 86
            <br />
            E-Mail:{" "}
            <a href="mailto:claus.w@gmx.net" className="underline">
              claus.w@gmx.net
            </a>
          </p>
          <p>
            Unternehmensgegenstand: Land- und Forstwirtschaft (Ackerbau und
            Viehzucht)
            <br />
            Betriebsnummer (LFBIS): 2363399
          </p>
          {/*
            Vorbereitet, wird später ergänzt – zum Aktivieren den Kommentar
            entfernen und die Platzhalter ausfüllen.

          <ul className="list-disc pl-6 space-y-1">
            <li>
              Rechtsform / Betreiber der Website:{" "}
              <Check>
                Einzelunternehmer Claus Wiesinger oder Verein/Gemeinschaft
                „Camp Currie“? Bei einem Verein: Vereinsname, ZVR-Zahl und
                vertretungsbefugte Organe angeben
              </Check>
            </li>
            <li>
              Kammerzugehörigkeit:{" "}
              <Check>
                z. B. Landwirtschaftskammer Oberösterreich – Mitgliedschaft
                bestätigen
              </Check>
            </li>
            <li>
              Gewerbe / Aufsichtsbehörde:{" "}
              <Check>
                Die Land- und Forstwirtschaft ist von der GewO ausgenommen
                (§ 2 Abs. 1 Z 1 GewO). Falls zusätzlich gewerbliche
                Tätigkeiten (z. B. Gästebeherbergung, „Pferderast“,
                Direktvermarktung über den Nebengewerbe-Rahmen hinaus)
                ausgeübt werden: Gewerbewortlaut, Gewerbebehörde und
                anwendbare Rechtsvorschriften (GewO, www.ris.bka.gv.at)
                ergänzen
              </Check>
            </li>
            <li>
              Bio-Kontrollstelle: AT-BIO-903, LKV Austria Gemeinnützige GmbH,
              Dresdner Straße 89/B1/18, 1200 Wien (laut Bio-Zertifikat 2024,
              gültig bis 28.02.2026 – aktuelles Zertifikat prüfen)
            </li>
          </ul>
          */}
        </LegalSection>

        <LegalSection
          id="offenlegung"
          title="Offenlegung gemäß § 25 Mediengesetz (MedienG)"
        >
          <p>
            <strong>Medieninhaber:</strong>
            <br />
            Claus Wiesinger
            <br />
            Ottenschlag 16
            <br />
            4372 Sankt Georgen am Walde
            <br />
            Österreich
          </p>
          <p>
            <strong>Unternehmensgegenstand:</strong>
            <br />
            Landwirtschaftliche Bewirtschaftung des Gemeinschaftshofs Camp
            Currie, biologische Landwirtschaft, Tierhaltung, Erzeugung und
            Vertrieb landwirtschaftlicher Produkte sowie gemeinschaftsbezogene
            Angebote und Veranstaltungen.
          </p>
          <p>
            <strong>Grundlegende Richtung der Website (Blattlinie):</strong>
            <br />
            Information über den Gemeinschaftshof Camp Currie, seine
            Tätigkeiten, Werte, Tiere, landwirtschaftlichen Produkte, Projekte,
            Veranstaltungen und Möglichkeiten der gemeinschaftlichen
            Mitgestaltung.
          </p>
        </LegalSection>

        <LegalSection id="datenschutz" title="Datenschutz">
          <p>
            Informationen zur Verarbeitung personenbezogener Daten finden Sie
            in unserer{" "}
            <a
              href={`${pageRoutes.dataPrivacy("de")}/`}
              className="underline"
            >
              Datenschutzerklärung
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection id="onlineauftritte" title="Weitere Onlineauftritte">
          <p>Dieses Impressum gilt auch für folgende Auftritte:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <ExternalLink href="https://www.instagram.com/camp.currie/">
                instagram.com/camp.currie
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="https://www.facebook.com/GemeinschaftsprojektCampCurrie">
                facebook.com/GemeinschaftsprojektCampCurrie
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="https://www.youtube.com/@campcurrie2670">
                youtube.com/@campcurrie2670
              </ExternalLink>
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="bildernachweis" title="Bildnachweise und Urheberrecht">
          <p>
            Die Inhalte dieser Website (Texte, Fotos, Grafiken) sind
            urheberrechtlich geschützt. Fotos ohne gesonderten Nachweis
            stammen von Mitgliedern von Camp Currie.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Google-Maps-Icon: Freepik – Flaticon,{" "}
              <ExternalLink href="https://www.flaticon.com/de/kostenlose-icons/google-maps">
                flaticon.com
              </ExternalLink>
            </li>
            <li>
              Kopieren-Icon: Pixel perfect – Flaticon,{" "}
              <ExternalLink href="https://www.flaticon.com/de/kostenlose-icons/kopieren">
                flaticon.com
              </ExternalLink>
            </li>
            <li>
              Animation „Home Movement Worker“: Animaio Studio – IconScout,{" "}
              <ExternalLink href="https://iconscout.com/free-lottie-animation/free-home-movement-worker-animation_7922399">
                iconscout.com
              </ExternalLink>
            </li>
            <li>
              Stock-Foto: Magda Ehlers – Pexels,{" "}
              <ExternalLink href="https://www.pexels.com/de-de/foto/gras-zaun-ganse-gefieder-6364797/">
                pexels.com
              </ExternalLink>
            </li>
            <li>
              Stock-Foto: Barbara Olsen – Pexels,{" "}
              <ExternalLink href="https://www.pexels.com/de-de/foto/tier-pferd-saugetier-tierfotografie-7882327/">
                pexels.com
              </ExternalLink>
            </li>
            <li>
              Kartenvorschau auf der Kontaktseite: Kartendaten und
              -darstellung ©{" "}
              <ExternalLink href="https://www.openstreetmap.org/copyright">
                OpenStreetMap-Mitwirkende
              </ExternalLink>
              , verfügbar unter der Open Database License (ODbL)
            </li>
            <li>
              Luftbild der Hofkarte (Seite „Haus und Hof“): Datenquelle:{" "}
              <ExternalLink href="https://basemap.at/">basemap.at</ExternalLink>,
              lizenziert unter{" "}
              <ExternalLink href="https://creativecommons.org/licenses/by/4.0/deed.de">
                CC BY 4.0
              </ExternalLink>{" "}
              (Ausschnitt verkleinert, Standortmarkierung und Flächen ergänzt)
            </li>
          </ul>
        </LegalSection>
      </div>
    </div>
  );
};

export default ImprintDe;
