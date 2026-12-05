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
            unserem eigenen Webserver ausgeliefert. Der einzige eingebettete
            externe Dienst, Google Maps, wird erst nach Ihrem Klick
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
          {/*   <Todo>AV-Vereinbarung im world4you-Kundenbereich abschließen</Todo> */}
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
            von Google Maps die Option „Auswahl in diesem
            Browser merken“ aktivieren, speichern wir Ihre Entscheidung im
            lokalen Speicher Ihres Browsers (LocalStorage, Schlüssel{" "}
            <code>cc-consent</code>). Gespeichert wird ausschließlich, dass Sie
            dem Laden der Karte zugestimmt haben; es werden keine Daten an uns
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
            Nach Ihrer Einwilligung kann Google Maps eigene Cookies oder
            ähnliche Technologien einsetzen (siehe Punkt 8).
          </p>
        </LegalSection>

        <LegalSection
          id="kontaktformular"
          title="6. Kontaktformular und Kontaktaufnahme"
        >
          <p>
            Wenn Sie unser Kontaktformular absenden, verarbeiten wir Ihren
            Namen, Ihre E-Mail-Adresse, den gewählten Betreff, Ihre Nachricht
            und den Zeitpunkt des Absendens. Die Daten verwenden wir
            ausschließlich zur Bearbeitung Ihrer Anfrage.
          </p>
          <p>
            Rechtsgrundlage ist bei allgemeinen Anfragen unser berechtigtes
            Interesse an der Beantwortung und Kommunikation mit Ihnen (Art. 6
            Abs. 1 lit. f DSGVO). Betrifft Ihre Anfrage den Abschluss oder die
            Durchführung eines Vertrags (z. B. Mitgliedschaft, Kauf von
            Hofprodukten, Tierpatenschaft), ist Rechtsgrundlage Art. 6 Abs. 1
            lit. b DSGVO (vertragliche bzw. vorvertragliche Maßnahmen).
          </p>
          <p>
            Dasselbe gilt, wenn Sie uns direkt per E-Mail oder Telefon
            kontaktieren.
          </p>
          <p>
            Wir löschen Anfragen sechs Monate nach ihrer abschließenden
            Bearbeitung, sofern keine gesetzlichen Aufbewahrungspflichten
            (z. B. bei Vertragsabschluss) eine längere Speicherung erfordern.
          </p>
          <h3 className="paragraph-semibold pt-2">
            E-Mail-Kommunikation und Postfach
          </h3>
          <p>
            Für den Empfang, den Versand und die Speicherung unserer
            E-Mail-Kommunikation nutzen wir den E-Mail-Dienst GMX der 1&amp;1
            Mail &amp; Media GmbH, Zweigniederlassung Karlsruhe, Brauerstraße
            48, 76135 Karlsruhe, Deutschland.
          </p>
          <p>
            Im Rahmen der Bereitstellung des E-Mail-Dienstes werden
            insbesondere E-Mail-Adressen, Nachrichteninhalte, gegebenenfalls
            Dateianhänge sowie technisch erforderliche Kommunikations- und
            Verbindungsdaten verarbeitet.
          </p>
          <p>
            Weitere Informationen zur Datenverarbeitung durch GMX finden Sie
            unter:{" "}
            <ExternalLink href="https://agb-server.gmx.net/datenschutz-at">
              agb-server.gmx.net/datenschutz-at
            </ExternalLink>
          </p>

          <h3 className="paragraph-semibold pt-2">Versand über EmailJS</h3>
          <p>
            Für die Übermittlung der Formulardaten an unser E-Mail-Postfach
            nutzen wir den Dienst EmailJS der EmailJS Pte. Ltd., 139 Cecil
            Street, #03-10, YSY Building, Singapore 069539, Singapur
            (Unternehmensregisternummer: 202321783H).
          </p>
          <p>
            Beim Absenden des Kontaktformulars werden die eingegebenen
            Formulardaten sowie technisch erforderliche Verbindungsdaten,
            insbesondere Ihre IP-Adresse, direkt von Ihrem Browser an EmailJS
            übertragen und über einen mit EmailJS verbundenen E-Mail-Dienst an
            unser Postfach zugestellt.
          </p>
          <p>Vor dem Absenden des Kontaktformulars findet keine Verbindung zu EmailJS statt.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Die Auftragsverarbeitung erfolgt auf Grundlage der in die
              Vertragsbedingungen einbezogenen Datenschutzvereinbarung (Data
              Processing Agreement) gemäß Art. 28 DSGVO.
            </li>
            <li>
              Die Server von EmailJS befinden sich in den USA. Die Übermittlung
              in dieses Drittland stützt EmailJS auf die
              EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Als
              Unterauftragsverarbeiter setzt EmailJS u. a. Amazon Web
              Services, Cloudflare, Redis und Zendesk ein.
            </li>
            <li>
              Die Inhalte Ihrer Anfrage (Name, E-Mail-Adresse, Betreff,
              Nachricht) werden im Versandverlauf von EmailJS nicht
              gespeichert. Erfasst werden dort lediglich technische
              Versandinformationen (z. B. Zeitpunkt und Zustellstatus).
            </li>
            <li>
              Die Zustellung an unser Postfach erfolgt über ein mit EmailJS
              verbundenes Gmail-Konto. Anbieter ist Google Ireland Limited,
              Gordon House, Barrow Street, Dublin 4, Irland; eine
              Übermittlung an Google LLC (USA) ist möglich. Google LLC ist
              nach dem EU-US Data Privacy Framework zertifiziert
              (Angemessenheitsbeschluss gemäß Art. 45 DSGVO).
            </li>
          </ul>
          <p>Weitere Informationen:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Datenschutzerklärung:{" "}
              <ExternalLink href="https://www.emailjs.com/legal/privacy-policy/">
                emailjs.com/legal/privacy-policy
              </ExternalLink>
            </li>
            <li>
              Auftragsverarbeitungsvereinbarung:{" "}
              <ExternalLink href="https://www.emailjs.com/legal/data-protection-agreement/">
                emailjs.com/legal/data-protection-agreement
              </ExternalLink>
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="spamschutz" title="7. Spamschutz im Kontaktformular">
          <p>
            Zum Schutz vor automatisierten Spam-Nachrichten verwenden wir
            ausschließlich lokale Prüfungen in Ihrem Browser: ein für Menschen
            unsichtbares Formularfeld („Honeypot“) und eine Mindestzeit
            zwischen dem Öffnen und dem Absenden des Formulars. Dabei werden
            keine zusätzlichen Daten erhoben und keine Drittanbieter (wie
            Google reCAPTCHA) eingebunden.
          </p>
        </LegalSection>

        <LegalSection id="google-maps" title="8. Google Maps (Kontaktseite)">
          <p>
            Auf unserer Kontaktseite bieten wir Ihnen die Möglichkeit, eine
            interaktive Karte von Google Maps zur geografischen Orientierung
            und Anfahrtsplanung einzublenden.
          </p>
          <p>
            Anbieter des Dienstes ist Google Ireland Limited, Gordon House,
            Barrow Street, Dublin 4, Irland.
          </p>
          <p>
            Bis zu Ihrer ausdrücklichen Einwilligung zeigen wir ausschließlich
            ein lokal auf unserem Webserver gespeichertes Vorschaubild an. Es
            wurde einmalig aus Kartendaten von OpenStreetMap (© OpenStreetMap-
            Mitwirkende, Open Database License) erstellt. Beim Anzeigen des
            Vorschaubilds wird weder eine Verbindung zu Google noch zu Servern
            von OpenStreetMap hergestellt, und es werden keine Daten an diese
            Anbieter übermittelt.
          </p>
          <p>
            Erst nachdem Sie der Datenverarbeitung durch Betätigung der
            Schaltfläche „Karte laden“ zugestimmt haben, wird die interaktive
            Karte von Google geladen.
          </p>
          <p>
            Dabei können insbesondere folgende Daten an Google übermittelt und
            verarbeitet werden:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP-Adresse</li>
            <li>Browser- und Geräteinformationen</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>Informationen über die aufgerufene Website</li>
            <li>Interaktionen mit der eingebundenen Karte</li>
            <li>Cookie- und Gerätekennungen</li>
          </ul>
          <p>
            Google kann Cookies und vergleichbare Technologien verwenden sowie
            die erhobenen Daten gegebenenfalls mit einem bestehenden
            Google-Konto verknüpfen.
          </p>

          <h3 className="paragraph-semibold pt-2">Rechtsgrundlage</h3>
          <p>
            Die Verarbeitung erfolgt auf Grundlage Ihrer freiwilligen
            Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO sowie, hinsichtlich
            der Speicherung von Informationen auf Ihrem Endgerät oder des
            Zugriffs auf diese, gemäß § 165 Abs. 3 TKG 2021.
          </p>

          <h3 className="paragraph-semibold pt-2">Drittlandübermittlung</h3>
          <p>
            Im Rahmen der Nutzung von Google Maps können personenbezogene
            Daten auch an Google LLC, USA, übermittelt werden.
          </p>
          <p>
            Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert.
            Für die von dieser Zertifizierung erfassten Datenübermittlungen
            besteht ein Angemessenheitsbeschluss der Europäischen Kommission
            gemäß Art. 45 DSGVO (Durchführungsbeschluss (EU) 2023/1795).
          </p>
          <p>
            Die Zertifizierung kann unter{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/5780">
              www.dataprivacyframework.gov/participant/5780
            </ExternalLink>{" "}
            eingesehen werden.
          </p>

          <h3 className="paragraph-semibold pt-2">Speicherdauer</h3>
          <p>
            Die Speicherdauer der durch Google erhobenen Daten richtet sich
            nach der jeweiligen Datenart, dem Verarbeitungszweck, den
            gesetzlichen Aufbewahrungspflichten sowie gegebenenfalls Ihren
            persönlichen Google-Kontoeinstellungen.
          </p>
          <p>
            Google veröffentlicht keine einheitliche Speicherdauer für
            sämtliche im Rahmen der Einbindung von Google Maps verarbeiteten
            Daten.
          </p>
          <p>
            Weitere Informationen zu den Aufbewahrungsfristen und
            Löschverfahren von Google finden Sie unter:{" "}
            <ExternalLink href="https://policies.google.com/technologies/retention?hl=de">
              policies.google.com/technologies/retention
            </ExternalLink>
          </p>

          <h3 className="paragraph-semibold pt-2">Widerruf der Einwilligung</h3>
          <p>
            Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
            widerrufen, indem Sie die eingebundene Karte über die
            entsprechende Schaltfläche deaktivieren. Die Rechtmäßigkeit der
            bis zum Widerruf erfolgten Datenverarbeitung bleibt davon
            unberührt.
          </p>
          <p>
            Die Nutzung unserer Website ist auch ohne Aktivierung von Google
            Maps möglich.
          </p>

          <h3 className="paragraph-semibold pt-2">Weitere Informationen</h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Datenschutzerklärung von Google:{" "}
              <ExternalLink href="https://policies.google.com/privacy?hl=de">
                policies.google.com/privacy
              </ExternalLink>
            </li>
            <li>
              Verwendung von Cookies durch Google:{" "}
              <ExternalLink href="https://policies.google.com/technologies/cookies?hl=de">
                policies.google.com/technologies/cookies
              </ExternalLink>
            </li>
            <li>
              Internationale Datenübermittlungen:{" "}
              <ExternalLink href="https://policies.google.com/privacy/frameworks?hl=de">
                policies.google.com/privacy/frameworks
              </ExternalLink>
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="externe-links" title="9. Links zu anderen Websites">
          <p>
            Unsere Website enthält Links zu externen Angeboten (z. B. Google
            Maps-Routenplaner, ÖBB-Fahrplan, OpenStreetMap- und basemap.at-Lizenzhinweise,
            Facebook,
            Instagram, YouTube,
            Partnerbetriebe). Daten werden an diese Anbieter erst übertragen,
            wenn Sie den jeweiligen Link anklicken. Für die Verarbeitung auf
            diesen Websites ist der jeweilige Anbieter verantwortlich.
          </p>
        </LegalSection>

        <LegalSection id="social-media" title="10. Unsere Social-Media-Auftritte">
          <p>
            Wir betreiben Auftritte auf Facebook, Instagram und YouTube, um
            über unsere Tätigkeiten, Projekte und Angebote zu informieren,
            Öffentlichkeitsarbeit zu betreiben und mit Interessenten und
            Unterstützern zu kommunizieren.
          </p>

          <h3 className="paragraph-semibold pt-2">Verlinkung auf unserer Website</h3>
          <p>
            Die auf unserer Website dargestellten Social-Media-Symbole sind
            einfache externe Verlinkungen. Beim bloßen Aufruf unserer Website
            werden über diese Symbole keine personenbezogenen Daten an die
            jeweiligen Plattformbetreiber übertragen.
          </p>
          <p>
            Erst beim Anklicken eines Links und dem damit verbundenen Aufruf
            der jeweiligen Plattform findet eine Datenverarbeitung durch den
            Plattformbetreiber statt.
          </p>

          <h3 className="paragraph-semibold pt-2">Facebook und Instagram</h3>
          <p>
            Anbieter: Meta Platforms Ireland Limited, Merrion Road, Dublin 4,
            D04 X2K5, Irland.
          </p>
          <p>
            Beim Besuch unserer Facebook- und Instagram-Auftritte kann Meta
            insbesondere folgende personenbezogene Daten verarbeiten:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP-Adresse</li>
            <li>Browser- und Geräteinformationen</li>
            <li>Cookie- und Gerätekennungen</li>
            <li>Profil- und Kontoinformationen</li>
            <li>Nutzungs- und Interaktionsdaten</li>
            <li>Standortinformationen</li>
            <li>Kommentare, Reaktionen und Nachrichten</li>
          </ul>
          <p>
            Meta verarbeitet Daten unter anderem zur Bereitstellung seiner
            Dienste, zur Erstellung von Nutzungsstatistiken, zur
            Personalisierung von Inhalten und zu Werbezwecken.
          </p>

          <h4 className="paragraph-semibold pt-2">
            Gemeinsame Verantwortlichkeit gemäß Art. 26 DSGVO
          </h4>
          <p>
            Im Zusammenhang mit der Erstellung von Seitenstatistiken (Insights)
            besteht, soweit wir gemeinsam über Zwecke und Mittel der
            Datenverarbeitung entscheiden, eine gemeinsame
            datenschutzrechtliche Verantwortlichkeit zwischen uns und Meta
            Platforms Ireland Limited gemäß Art. 26 DSGVO.
          </p>
          <p>
            Die uns zur Verfügung gestellten Seitenstatistiken dienen
            insbesondere der Analyse der Reichweite unserer Beiträge und der
            Verbesserung unserer Öffentlichkeitsarbeit.
          </p>
          <p>
            Meta übernimmt nach Maßgabe der anwendbaren
            Seiten-Insights-Ergänzung die primäre Verantwortung für die
            Erfüllung der datenschutzrechtlichen Verpflichtungen hinsichtlich
            der Insights-Daten.
          </p>
          <p>
            Die wesentlichen Inhalte der Vereinbarung sowie weitere
            Informationen zur Verarbeitung finden Sie unter:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Vereinbarung zur gemeinsamen Verantwortlichkeit:{" "}
              <ExternalLink href="https://www.facebook.com/legal/terms/page_controller_addendum">
                facebook.com/legal/terms/page_controller_addendum
              </ExternalLink>
            </li>
            <li>
              Informationen zu Seiten-Insights:{" "}
              <ExternalLink href="https://www.facebook.com/legal/terms/information_about_page_insights_data">
                facebook.com/legal/terms/information_about_page_insights_data
              </ExternalLink>
            </li>
            <li>
              Datenschutzerklärung von Meta:{" "}
              <ExternalLink href="https://www.facebook.com/privacy/policy/">
                facebook.com/privacy/policy
              </ExternalLink>
            </li>
            <li>
              Datenschutzerklärung von Instagram:{" "}
              <ExternalLink href="https://privacycenter.instagram.com/policy/">
                privacycenter.instagram.com/policy
              </ExternalLink>
            </li>
          </ul>
          <p>
            Betroffenenrechte hinsichtlich der gemeinsam verantworteten
            Datenverarbeitung können sowohl gegenüber Meta als auch gegenüber
            uns geltend gemacht werden.
          </p>

          <h3 className="paragraph-semibold pt-2">YouTube</h3>
          <p>
            Anbieter: Google Ireland Limited, Gordon House, Barrow Street,
            Dublin 4, Irland.
          </p>
          <p>
            Beim Besuch unseres YouTube-Kanals kann Google personenbezogene
            Daten verarbeiten, insbesondere IP-Adressen, Geräteinformationen,
            Nutzungsdaten, Such- und Wiedergabeverläufe sowie Informationen zu
            Interaktionen mit unseren Inhalten.
          </p>
          <p>
            Google stellt Kanalbetreibern über YouTube Analytics
            zusammengefasste statistische Informationen zur Reichweite und
            Nutzung ihrer Inhalte zur Verfügung.
          </p>
          <p>
            Weitere Informationen zur Datenverarbeitung durch Google finden
            Sie unter:{" "}
            <ExternalLink href="https://policies.google.com/privacy?hl=de">
              policies.google.com/privacy
            </ExternalLink>
          </p>

          <h3 className="paragraph-semibold pt-2">Rechtsgrundlagen</h3>
          <p>
            Die Verarbeitung personenbezogener Daten durch uns im Zusammenhang
            mit unseren Social-Media-Auftritten erfolgt, soweit die
            gesetzlichen Voraussetzungen erfüllt sind, auf Grundlage unseres
            berechtigten Interesses an Öffentlichkeitsarbeit, Kommunikation und
            der Verbesserung unserer Informationsangebote gemäß Art. 6 Abs. 1
            lit. f DSGVO.
          </p>
          <p>
            Soweit Anfragen der Anbahnung oder Erfüllung eines
            Vertragsverhältnisses dienen, erfolgt die Verarbeitung gemäß Art. 6
            Abs. 1 lit. b DSGVO.
          </p>
          <p>
            Für einwilligungspflichtige Datenverarbeitungen gelten die
            entsprechenden gesetzlichen Einwilligungserfordernisse. Die
            Plattformbetreiber informieren in ihren jeweiligen
            Datenschutzerklärungen über die Rechtsgrundlagen der von ihnen
            vorgenommenen Datenverarbeitungen.
          </p>

          <h3 className="paragraph-semibold pt-2">Drittlandübermittlung</h3>
          <p>
            Bei der Nutzung der genannten Plattformen können personenbezogene
            Daten auch außerhalb der Europäischen Union bzw. des Europäischen
            Wirtschaftsraums verarbeitet werden, insbesondere in den USA.
          </p>
          <p>
            Meta Platforms, Inc. und Google LLC sind nach dem EU-US Data
            Privacy Framework zertifiziert. Für die von dieser Zertifizierung
            erfassten Datenübermittlungen besteht ein Angemessenheitsbeschluss
            der Europäischen Kommission gemäß Art. 45 DSGVO.
          </p>
          <p>Weitere Informationen:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Meta:{" "}
              <ExternalLink href="https://www.dataprivacyframework.gov/participant/4452">
                www.dataprivacyframework.gov/participant/4452
              </ExternalLink>
            </li>
            <li>
              Google:{" "}
              <ExternalLink href="https://www.dataprivacyframework.gov/participant/5780">
                www.dataprivacyframework.gov/participant/5780
              </ExternalLink>
            </li>
          </ul>

          <h3 className="paragraph-semibold pt-2">Speicherdauer</h3>
          <p>
            Die Speicherdauer der durch die Plattformbetreiber erhobenen Daten
            richtet sich nach deren jeweiligen Datenschutzbestimmungen, den
            Verarbeitungszwecken sowie den individuellen Kontoeinstellungen der
            Nutzer.
          </p>
          <p>
            Personenbezogene Daten, die wir selbst im Rahmen der Kommunikation
            über soziale Medien verarbeiten, werden grundsätzlich nur so lange
            aufbewahrt, wie dies zur Bearbeitung des jeweiligen Anliegens
            erforderlich ist. Gesetzliche Aufbewahrungspflichten bleiben
            unberührt.
          </p>

          <h3 className="paragraph-semibold pt-2">
            Alternative Kontaktmöglichkeiten
          </h3>
          <p>
            Die Nutzung unserer Social-Media-Auftritte ist freiwillig. Sie
            können uns jederzeit auch direkt per E-Mail oder telefonisch
            kontaktieren, ohne hierfür ein soziales Netzwerk nutzen zu müssen.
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
            Stand dieser Datenschutzerklärung: Dezember 2026. Wir behalten uns vor, diese Datenschutzerklärung bei Änderungen der Website oder der Rechtslage anzupassen. Bitte informieren Sie sich regelmäßig über den aktuellen Stand. 
          </p>
        </LegalSection>
      </div>
    </div>
  );
};

export default PrivacyDe;
