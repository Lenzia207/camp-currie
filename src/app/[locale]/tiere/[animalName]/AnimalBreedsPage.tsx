import { theme } from "@/config/theme";

interface AnimalBreedsPageProps {
  title: string;
  cards: Array<{
    name: string;
    description: string;
    image: string;
  }>;
}

export default function AnimalBreedsPage({
  title,
  cards,
}: AnimalBreedsPageProps) {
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
          <div
            key={index}
            className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
          >
            {/* Image Section */}
            {card.image && (
              <div className="h-48 bg-gray-200">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content Section */}
            <div className="p-4">
              <h3 className="mb-2" style={theme.font.titleSmall}>
                {card.name}
              </h3>
              <p className="text-gray-600" style={theme.font.paragraph}>
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
