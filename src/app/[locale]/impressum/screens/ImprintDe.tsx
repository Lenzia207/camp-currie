const ImprintDe = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-10">
      <h1 className="title-md lg:title-lg break-all py-6 sm:py-8 lg:py-10">
        Impressum
      </h1>
      <p className="title-sm">Informationen über den Diensteanbieter.</p>

      <div className="space-y-2">
        <p className="paragraph-sm py-4">Claus Wiesinger</p>
        <p className="paragraph-sm pb-4">
          Ottenschlag 16, <br />
          4372 Sankt Georgen am Walde, <br />
          Österreich
        </p>
        <p className="paragraph-sm">
          <strong>Betriebsnummer:</strong> 2363399
          <br />
          <strong>Tel.:</strong> +43 676 621 64 86
          <br />
          <strong>E-Mail:</strong>{" "}
          <a href="mailto:claus.w@gmx.net" className="underline">
            claus.w@gmx.net
          </a>
        </p>
        <p className="paragraph-sm">
          <strong>Berufsbezeichnung:</strong> Landwirtschaftlicher Betrieb (z.
          B. Ackerbau und Viehzucht)
        </p>
        <p className="paragraph-sm">
          <strong>Datenschutz Verantwortlicher: </strong>
          Claus Wiesinger
        </p>
      </div>

      {/* Updated responsive div */}
      <div className="py-6 sm:py-8 lg:py-10 flex flex-col space-y-2 sm:space-y-3 lg:space-y-4 paragraph-sm">
        <h2 id="bildernachweis" className="title-sm">
          Bildernachweis
        </h2>
        <p className="paragraph-sm pb-2 sm:pb-3 lg:pb-4">
          Die Bilder, Fotos und Grafiken auf dieser Webseite sind
          urheberrechtlich geschützt.
        </p>
        <strong>Die Bilderrechte liegen bei:</strong>
        Fotos von Mitgliedern bei Camp Currie
        <strong>Grafiken und Logos:</strong>
        {/* Make links more readable on mobile */}
        <div className="space-y-2 sm:space-y-3">
          <p>
            Google maps Icons erstellt von Freepik - Flaticon
            <br />
            <a
              href="https://www.flaticon.com/de/kostenlose-icons/google-maps"
              target="_blank"
              rel="noopener"
              className="underline text-sm sm:text-base break-all sm:break-normal"
            >
              https://www.flaticon.com/de/kostenlose-icons/google-maps
            </a>
          </p>
          <p>
            Kopieren Icons erstellt von Pixel perfect - Flaticon
            <br />
            <a
              href="https://www.flaticon.com/de/kostenlose-icons/kopieren"
              target="_blank"
              rel="noopener"
              className="underline text-sm sm:text-base break-all sm:break-normal"
            >
              https://www.flaticon.com/de/kostenlose-icons/kopieren
            </a>
          </p>
          <p>
            Home Movement Worker - IconScout
            <br />
            <a
              href="https://iconscout.com/free-lottie-animation/free-home-movement-worker-animation_7922399"
              target="_blank"
              rel="noopener"
              className="underline text-sm sm:text-base break-all sm:break-normal"
            >
              https://iconscout.com/lottie-animations/home-movement-worker
            </a>
          </p>
          <p>
            Stock-Foto von Magda Ehlers von Pexels:
            <br />
            <a
              href="https://www.pexels.com/de-de/foto/gras-zaun-ganse-gefieder-6364797/"
              target="_blank"
              rel="noopener"
              className="underline text-sm sm:text-base break-all sm:break-normal"
            >
              https://www.pexels.com/de-de/foto/gras-zaun-ganse-gefieder-6364797/
            </a>
          </p>
          <p>
            Stock-Foto von Barbara Olsen von Pexels:
            <br />
            <a
              href="https://www.pexels.com/de-de/foto/tier-pferd-saugetier-tierfotografie-7882327/"
              target="_blank"
              rel="noopener"
              className="underline text-sm sm:text-base break-all sm:break-normal"
            >
              https://www.pexels.com/de-de/foto/tier-pferd-saugetier-tierfotografie-7882327/
            </a>
          </p>
        </div>
      </div>

      <h2 id="onlineauftritte" className="title-sm">
        Weitere Onlineauftritte
      </h2>
      <div className="flex flex-col space-y-2 sm:space-y-3 paragraph-sm">
        <strong>Dieses Impressum gilt auch für</strong>

        <a
          href="https://www.instagram.com/camp.currie/"
          target="_blank"
          rel="noopener"
          className="underline text-sm sm:text-base break-all sm:break-normal"
        >
          https://www.instagram.com/camp.currie/
        </a>

        <a
          href="https://www.facebook.com/GemeinschaftsprojektCampCurrie"
          target="_blank"
          rel="noopener"
          className="underline text-sm sm:text-base break-all sm:break-normal"
        >
          https://www.facebook.com/GemeinschaftsprojektCampCurrie
        </a>

        <a
          href="https://www.youtube.com/@campcurrie2670"
          target="_blank"
          rel="noopener"
          className="underline text-sm sm:text-base break-all sm:break-normal"
        >
          https://www.youtube.com/@campcurrie2670
        </a>
      </div>

      <p className="paragraph-sm pt-6 sm:pt-8 lg:pt-10">
        Alle Texte sind urheberrechtlich geschützt.
      </p>
      <p className="paragraph-sm">
        Quelle: Erstellt mit dem{" "}
        <a
          href="https://www.adsimple.at/impressum-generator/"
          title="Impressum Generator Österreich von AdSimple"
          target="_blank"
          rel="noopener"
          className="underline"
        >
          Impressum Generator
        </a>{" "}
        von AdSimple
      </p>
    </div>
  );
};

export default ImprintDe;