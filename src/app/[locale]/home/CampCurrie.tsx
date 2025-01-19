import React from "react";
import WelcomeDescription from "./components/WelcomeDescription";

interface CampCurrieProps {
    t: (key: string) => string;
  }
  
  export default function CampCurrie({ t }: CampCurrieProps) {
  return (
    <div className="">
      <WelcomeDescription title={t("title")} description={t("description")} />

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 inline-block">
          Unser Hof
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <p className="text-gray-700 leading-relaxed">
            Mit 26 Hektar wunderschön arrondierter Fläche – darunter 6 Hektar
            Wald, 14 Hektar Wiesen und 6 Hektar Ackerland – bietet unser Hof
            eine beeindruckende Vielfalt. Zwei Teiche, ein Sumpfgebiet, Wald,
            Wiesen und Felder laden dazu ein, die kleinen und großen Wunder der
            Natur zu entdecken.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Unsere Gebäude umfassen ein gemütliches, bewohnbares Auszugshaus und
            einen größeren Dreiseithof mit Wirtschaftsgebäuden wie Heulager,
            Ställen und Maschinenhalle. Aktuell haben wir die Stallungen und das
            Wohnhaus liebevoll saniert – der perfekte Ort für neue Ideen und
            gemeinsames Leben.
          </p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 inline-block">
          Unsere Tiere und Landwirtschaft
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Auf unserem Hof leben Schafe, Kühe, Hühner, Enten, Puten, Gänse, zwei
          Ponys sowie Einstellpferde. Und wer weiß? Vielleicht kommen bald noch
          weitere Tiere hinzu.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Wir bauen Getreide, Kartoffeln und eine Vielzahl an Gemüse und
          Kräutern in unserem Hausgarten an – natürlich biologisch.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 inline-block">
          Gemeinsam leben und gestalten
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Aktuell sind wir eine bunte Gruppe aus 4–6 Menschen, die das
          Auszugshaus bewohnt. Die Gemeinschaftsräume – Küche, Bad, Wohnzimmer
          und Esszimmer – werden von uns allen genutzt.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Camp Currie ist ein Ort voller Potenzial, an dem zahlreiche Ideen
          verwirklicht werden können. Uns verbindet die Freude an der
          biologischen Landwirtschaft, an gesunder Ernährung und der Austausch
          in der Gemeinschaft.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 inline-block">
          Unsere Werte – Verantwortung, Vielfalt und Regionalität
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <p className="text-gray-700 leading-relaxed">
            Wir übernehmen Verantwortung für das, was uns nährt: den Boden. Uns
            liegt am Herzen, Lebensmittel dort zu produzieren, wo sie gebraucht
            werden, und sie frisch geerntet direkt zu genießen – im Einklang mit
            Regionalität und Saisonalität.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Unsere Felder bewirtschaften wir mit Blick auf ökologische Aspekte
            und setzen auf eine große Vielfalt an Pflanzen und Sorten. Mit jedem
            Jahr sammeln wir neue Erfahrungen, die wir in unsere Arbeit
            einfließen lassen – ein ständiger Kreislauf des Lernens und
            Wachsens.
          </p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-green-500 inline-block">
          Offen für Neues
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Bei uns kommen Menschen mit unterschiedlichen Hintergründen und
          Erfahrungen zusammen. Was uns eint, ist die Offenheit für andere und
          der Wunsch, gemeinsam zu gestalten. Camp Currie ist überparteilich,
          aber nicht unpolitisch – mit einem offenen Horizont und einer klaren
          Haltung.
        </p>
      </section>

      <footer className="text-center mt-16">
        <h2 className="text-3xl font-bold text-green-700">Mach mit!</h2>
        <p className="text-gray-700 leading-relaxed mt-6">
          Hast du Lust, Teil dieses besonderen Projekts zu werden? Wir freuen
          uns über Menschen, die unsere Vision teilen und aktiv mitgestalten
          möchten.
        </p>
      </footer>
    </div>
  );
}
