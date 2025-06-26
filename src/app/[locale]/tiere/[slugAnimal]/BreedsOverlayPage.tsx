import { theme } from "@/config/theme";
import { Breed } from "../types/animals-types";
import AppCard from "@/components/Cards/AppCards";
import { log } from "console";

interface BreedsOverlayPageProps {
  name: string;
  breeds: Breed[];
  slugBreedDetail: string;
}

export default function BreedsOverlayPage({
  name,
  breeds,
  slugBreedDetail,
}: BreedsOverlayPageProps) {
  return (
    <div className="py-20 px-10">
      {/* Title */}
      <div className="text-center mb-20">
        <h1 style={theme.font.titleLarge}>Unsere {name}</h1>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 justify-items-center gap-6">
        {breeds.map((card, index) => {
          console.log("Link:", slugBreedDetail + card.slug);
          
          return (
            <AppCard
              key={index}
              href={slugBreedDetail + card.slug}
              variant="image"
              image={card.image}
              title={card.name}
              titleSize="small"
            />
          );
        })}
      </div>
    </div>
  );
}
