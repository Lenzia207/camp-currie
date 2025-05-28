import { theme } from "@/config/theme";
import Link from "next/link";
import { Breed } from "../types/animals-types";
import AppCard from "@/components/Cards/AppCards";

interface BreedsOverlayPageProps {
  title: string;
  cards: Breed[];
  slugBreedDetail: string;
}

export default function BreedsOverlayPage({
  title,
  cards,
  slugBreedDetail,
}: BreedsOverlayPageProps) {
  return (
    <div className="py-20 px-10">
      {/* Title */}
      <div className="text-center mb-20">
        <h1 className="text-2xl" style={theme.font.titleLarge}>
          Unsere {title}
        </h1>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <Link href={slugBreedDetail + card.slug} key={index}>
            <AppCard
              key={index}
              variant="image"
              image={card.image}
              title={card.name}
              description={card.description}
              titleSize="small"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
