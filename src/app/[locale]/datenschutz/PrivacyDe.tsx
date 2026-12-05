import ConsentSettings from "@/components/Consent/ConsentSettings";
import {
  Check,
  ExternalLink,
  LegalSection,
  Todo,
} from "@/components/Legal/LegalParts";

/*
 * Datenschutzerklärung – eigenständig erstellt auf Basis der tatsächlich
 * im Code verwendeten Technologien (siehe docs/DATENSCHUTZ-AUDIT.md).
 * Alle Stellen mit "ZU ERGÄNZEN" / "ZU PRÜFEN" müssen vor Livegang vom
 * Betreiber bzw. einer rechtskundigen Person ergänzt/bestätigt werden.
 */
const PrivacyDe = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-10 lg:px-20">
      <h1 className="title-md lg:title-lg break-words py-6 sm:py-8 lg:py-10">
        Datenschutzerklärung
      </h1>

      <div className="space-y-10 paragraph-sm">
        <LegalSection id="verantwortlicher" title="1. Verantwortlicher">
          <p>
            Verantwortlicher im Sinne von Art. 4 Z 7 Datenschutz-Grundverordnung
            (DSGVO) für die Datenverarbeitung auf dieser Website ist:
          </p>
          <p>
            Claus Wiesinger
            <br />
            Ottenschlag 16
            <br />
            4372 Sankt Georgen am Walde, Österreich
            <br />
            Telefon: +43 676 621 64 86
            <br />
            E-Mail:{" "}
            <a href="mailto:claus.w@gmx.net" className="underline">
              claus.w@gmx.net
            </a>
          </p>
          <p>
           {/*  <Check>
              Ist der Verantwortliche Claus Wiesinger als Einzelperson
              (landwirtschaftlicher Betrieb) oder ein Verein/eine Gemeinschaft
              „Camp Currie“? Gegebenenfalls Name, Rechtsform und ZVR-Zahl
              anpassen.
            </Check> */}
          </p>
        </LegalSection>

        <LegalSection id="ueberblick" title="2. Überblick">
          <p>
            Diese Website ist bewusst datensparsam gestaltet. Wir verwenden{" "}
            <strong>
              keine Analyse- oder Trackingdienste, keine Werbedienste und keine
              Cookies
            </strong>
            , solange Sie nicht ausdrücklich in das Laden eines externen
            Dienstes einwilligen. Schriftarten, Bilder und Skripte werden von
            unserem eigenen Webserver ausgeliefert. Externe Dienste (Google
            Maps und Google reCAPTCHA) werden erst nach Ihrem Klick
            („Zwei-Klick-Lösung“) geladen. Aus diesem Grund verzichten wir auf
            einen allgemeinen Cookie-Banner.
          </p>
        </LegalSection>

        <LegalSection id="hosting" title="3. Hosting und Server-Logfiles">
          <p>
            Beim Aufruf dieser Website verarbeitet der Webserver technisch
            notwendig Ihre IP-Adresse sowie Informationen wie Datum und
            Uhrzeit des Abrufs, abgerufene Seite, Referrer-URL, Browsertyp
            und Betriebssystem. Diese Daten sind erforderlich, um die Website
            auszuliefern und den sicheren Betrieb zu gewährleisten.
          </p>
          <p>
            Diese Website wird bei der world4you Internet Services GmbH,
            Wolfgang-Pauli-Straße 2, 4020 Linz, Österreich, gehostet (
            <ExternalLink href="https://www.world4you.com">
              www.world4you.com
            </ExternalLink>
            ). world4you verarbeitet diese Daten in unserem Auftrag als
            Auftragsverarbeiter auf Grundlage einer Vereinbarung zur
            Auftragsverarbeitung gemäß Art. 28 DSGVO.{" "}
            <Todo>AV-Vereinbarung im world4you-Kundenbereich abschließen</Todo>
          </p>
          <p>
            Die Webserver-Logfiles werden von world4you zwei Wochen lang
            gespeichert und danach automatisch gelöscht. world4you setzt
            dabei keine Cookies und keine Analysewerkzeuge ein.
          </p>
          <p>
            Rechtsgrundlage ist unser berechtigtes Interesse an einer
            sicheren und stabilen Bereitstellung der Website sowie an der
            Erkennung und Abwehr von Angriffen (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
        </LegalSection>

        <LegalSection id="schriftarten" title="4. Schriftarten">
          <p>
            Die auf dieser Website verwendeten Schriftarten (Anton, Anton SC,
            Annie Use Your Telescope, Roboto Flex) werden lokal von unserem
            eigenen Server geladen. Es findet dabei{" "}
            <strong>keine Verbindung zu Servern von Google</strong> oder
            anderen Drittanbietern statt.
          </p>
        </LegalSection>

        <LegalSection
          id="speicherung-endgeraet"
          title="5. Speicherung von Informationen in Ihrem Browser"
        >
          <p>
            Diese Website selbst setzt keine Cookies. Nur wenn Sie beim Laden
            von Google Maps oder Google reCAPTCHA die Option „Auswahl in diesem
            Browser merken“ aktivieren, speichern wir Ihre Entscheidung im
            lokalen Speicher Ihres Browsers (LocalStorage, Schlüssel{" "}
            <code>cc-consent</code>). Gespeichert wird ausschließlich, welchem
            Dienst Sie zugestimmt haben; es werden keine Daten an uns
            übertragen. Der Eintrag bleibt bestehen, bis Sie Ihre Einwilligung
            widerrufen (siehe Punkt 11) oder Ihre Browserdaten löschen.
          </p>
          <p>
            Die Speicherung erfolgt nur, weil Sie sie durch das Ankreuzen von
            „Auswahl in diesem Browser merken“ ausdrücklich anfordern
            (§ 165 Abs. 3 TKG 2021). Ohne dieses Häkchen wird nichts
            gespeichert.
          </p>
          <p>
            Nach Ihrer Einwilligung können die jeweiligen Google-Dienste eigene
            Cookies oder ähnliche Technologien einsetzen (siehe Punkte 7 und
            8).
          </p>
        </LegalSection>

        <LegalSection
          id="kontaktformular"
          title="6. Kontaktformular (Versand über EmailJS)"
        >
          <p>
            Wenn Sie unser Kontaktformular absenden, werden folgende Daten
            verarbeitet: Name, E-Mail-Adresse, Nachrichtentext, Zeitpunkt des
            Absendens sowie das Prüfergebnis (Token) von Google reCAPTCHA. Die
            Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage
            verwendet.
          </p>
          <p>
            Für die Übermittlung des Formulars an unser E-Mail-Postfach nutzen
            wir den Dienst EmailJS (
            <ExternalLink href="https://www.emailjs.com">
              www.emailjs.com
            </ExternalLink>
            ). Beim Absenden werden die Formulardaten und Ihre IP-Adresse
            direkt von Ihrem Browser an EmailJS übertragen und von dort per
            E-Mail an uns weitergeleitet. Vor dem Absenden findet keine
            Verbindung zu EmailJS statt.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Anbieter / Sitz von EmailJS:{" "}
              <Todo>Firmenname und Anschrift laut Vertrag/AGB von EmailJS</Todo>
            </li>
            <li>
              Auftragsverarbeitungsvertrag mit EmailJS:{" "}
              <Todo>abgeschlossen ja/nein</Todo>
            </li>
            <li>
              Drittlandübermittlung und Garantie (z. B.
              Angemessenheitsbeschluss, Standardvertragsklauseln):{" "}
              <Todo>laut Angaben von EmailJS</Todo>
            </li>
            <li>
              Speicherdauer bei EmailJS (z. B. Versandverlauf):{" "}
              <Todo>laut Einstellungen im EmailJS-Konto</Todo>
            </li>
            <li>
              Speicherdauer der E-Mails in unserem Postfach:{" "}
              <Todo>vom Verantwortlichen festzulegen</Todo>
            </li>
            <li>
              E-Mail-Anbieter des empfangenden Postfachs:{" "}
              <Todo>z. B. GMX – Anbieter, AVV</Todo>
            </li>
            <li>
              Rechtsgrundlage: Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO
              (Bestätigung der Checkbox im Formular).{" "}
              <Check>
                Bei Anfragen zu Mitgliedschaft, Produktkauf oder
                Tierpatenschaft kommt auch Art. 6 Abs. 1 lit. b DSGVO
                (vorvertragliche Maßnahmen) in Betracht – Rechtsgrundlage und
                Checkbox-Text abstimmen
              </Check>
            </li>
          </ul>
          <p>
            Alternativ können Sie uns – ohne EmailJS und ohne Google reCAPTCHA
            – direkt per E-Mail oder Telefon kontaktieren. Ihre Angaben
            verarbeiten wir dann zur Bearbeitung Ihres Anliegens.{" "}
            <Todo>Rechtsgrundlage und Speicherdauer festlegen</Todo>
          </p>
          <p>
            Datenschutzhinweise von EmailJS:{" "}
            <ExternalLink href="https://www.emailjs.com/legal/privacy-policy/">
              www.emailjs.com/legal/privacy-policy/
            </ExternalLink>
          </p>
        </LegalSection>

        <LegalSection
          id="recaptcha"
          title="7. Google reCAPTCHA (Spamschutz im Kontaktformular)"
        >
          <p>
            Zum Schutz des Kontaktformulars vor Spam kann Google reCAPTCHA
            eingesetzt werden. reCAPTCHA wird{" "}
            <strong>erst geladen, nachdem Sie auf „Spamschutz laden“ klicken</strong>
            . Vorher besteht keine Verbindung zu Google. Nach dem Laden
            werden u. a. Ihre IP-Adresse, Browser- und Geräteinformationen,
            Mausbewegungen bzw. Interaktionen sowie ggf. vorhandene
            Google-Cookies an Google übermittelt, um zu prüfen, ob die Eingabe
            von einem Menschen stammt. Google kann dabei Cookies setzen.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Anbieter: Google Ireland Limited, Gordon House, Barrow Street,
              Dublin 4, Irland; eine Übermittlung an Google LLC (USA) ist
              möglich.
            </li>
            <li>
              Rechtsgrundlage: Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a
              DSGVO und § 165 Abs. 3 TKG 2021.
            </li>
            <li>
              Drittlandübermittlung: Google LLC ist nach dem EU-US Data
              Privacy Framework zertifiziert.{" "}
              <Check>aktuellen Zertifizierungsstatus prüfen</Check>
            </li>
            <li>
              Speicherdauer: <Todo>laut Angaben von Google</Todo>
            </li>
          </ul>
          <p>
            Weitere Informationen:{" "}
            <ExternalLink href="https://policies.google.com/privacy">
              policies.google.com/privacy
            </ExternalLink>
          </p>
        </LegalSection>

        <LegalSection id="google-maps" title="8. Google Maps (Kontaktseite)">
          <p>
            Auf unserer Kontaktseite können Sie eine Karte von Google Maps
            einblenden. Bis zu Ihrem Klick auf „Karte laden“ zeigen wir nur
            ein lokal gespeichertes Vorschaubild; es besteht{" "}
            <strong>keine Verbindung zu Google</strong>. Erst nach Ihrer
            Einwilligung wird die Karte von Servern von Google geladen. Dabei
            werden u. a. Ihre IP-Adresse, Browserinformationen und die
            aufgerufene Seite an Google übermittelt; Google kann Cookies
            setzen und die Daten ggf. mit einem bestehenden Google-Konto
            verknüpfen.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Anbieter: Google Ireland Limited, Gordon House, Barrow Street,
              Dublin 4, Irland; eine Übermittlung an Google LLC (USA) ist
              möglich.
            </li>
            <li>
              Rechtsgrundlage: Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a
              DSGVO und § 165 Abs. 3 TKG 2021.
            </li>
            <li>
              Drittlandübermittlung: Google LLC ist nach dem EU-US Data
              Privacy Framework zertifiziert.{" "}
              <Check>aktuellen Zertifizierungsstatus prüfen</Check>
            </li>
            <li>
              Speicherdauer: <Todo>laut Angaben von Google</Todo>
            </li>
          </ul>
          <p>
            Weitere Informationen:{" "}
            <ExternalLink href="https://policies.google.com/privacy">
              policies.google.com/privacy
            </ExternalLink>
          </p>
        </LegalSection>

        <LegalSection id="externe-links" title="9. Links zu anderen Websites">
          <p>
            Unsere Website enthält Links zu externen Angeboten (z. B. Google
            Maps-Routenplaner, ÖBB-Fahrplan, Facebook, Instagram, YouTube,
            Partnerbetriebe). Daten werden an diese Anbieter erst übertragen,
            wenn Sie den jeweiligen Link anklicken. Für die Verarbeitung auf
            diesen Websites ist der jeweilige Anbieter verantwortlich.
          </p>
        </LegalSection>

        <LegalSection id="social-media" title="10. Unsere Social-Media-Auftritte">
          <p>
            Wir betreiben Auftritte auf Facebook, Instagram und YouTube. Wenn
            Sie diese besuchen, verarbeiten die Plattformbetreiber Ihre Daten
            nach deren eigenen Bestimmungen.
          </p>
          <p>
            <Check>
              Für Facebook-/Instagram-Seiten besteht nach der Rechtsprechung
              des EuGH (C-210/16) eine gemeinsame Verantwortlichkeit mit Meta
              für „Seiten-Insights“. Ob und in welchem Umfang hierüber
              informiert werden muss, ist vom Verantwortlichen zu prüfen.
            </Check>
          </p>
        </LegalSection>

        <LegalSection
          id="einwilligungen"
          title="11. Ihre Einwilligungen verwalten und widerrufen"
        >
          <p>
            Sie können eine erteilte Einwilligung jederzeit mit Wirkung für
            die Zukunft widerrufen – direkt unter der eingeblendeten Karte
            bzw. dem Spamschutz oder hier:
          </p>
          <ConsentSettings />
          <p>
            Nach dem Widerruf werden die Dienste nicht mehr geladen. Bereits
            von Google gesetzte Cookies können Sie in Ihren
            Browsereinstellungen löschen.
          </p>
        </LegalSection>

        <LegalSection id="rechte" title="12. Ihre Rechte">
          <p>Ihnen stehen nach der DSGVO grundsätzlich folgende Rechte zu:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch (Art. 21 DSGVO)</li>
            <li>
              Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7
              Abs. 3 DSGVO)
            </li>
          </ul>
          <p>
            Zur Ausübung Ihrer Rechte wenden Sie sich bitte an die oben unter
            Punkt 1 genannten Kontaktdaten.
          </p>
          <p>
            Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen
            das Datenschutzrecht verstößt, können Sie sich bei der
            Aufsichtsbehörde beschweren. In Österreich ist dies die
            Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,{" "}
            <ExternalLink href="https://www.dsb.gv.at">www.dsb.gv.at</ExternalLink>
            .
          </p>
        </LegalSection>

        <LegalSection id="stand" title="13. Stand">
          <p>
            Stand dieser Datenschutzerklärung: <Todo>Datum</Todo>
          </p>
        </LegalSection>
      </div>
    </div>
  );
};

export default PrivacyDe;
