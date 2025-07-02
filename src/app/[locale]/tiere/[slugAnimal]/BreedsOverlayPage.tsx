import { Breed } from "../types/animals-types";
import AppCard from "@/components/Cards/AppCards";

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
    <div className="py-20 lg:py-20 px-6 lg:px-10">
      {/* Title */}
      <div className="title-md lg:title-lg text-center mb-10 lg:mb-20">
        <h1>Unsere {name}</h1>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-none">
        {breeds.map((card, index) => {
          console.log("LEZY" + slugBreedDetail + card.slug);
          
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
