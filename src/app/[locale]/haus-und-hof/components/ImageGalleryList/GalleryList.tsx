import { theme } from "@/config/theme";

interface GalleryItem {
  title: string;
  description: string;
}

interface GalleryListProps {
  items: GalleryItem[];
  setCurrentImageIndex: (index: number) => void;
  setSelectedArea: (index: number) => void;
  selectedArea: number;
}

export default function GalleryList({
  items,
  setCurrentImageIndex,
  setSelectedArea,
  selectedArea,
}: GalleryListProps) {
  return (
    <div className="w-full lg:w-1/3 flex flex-col gap-4 p-6 bg-white shadow-sm rounded-r-xl">
      {items.map((item, idx) => (
        <button
          key={idx}
          onClick={() => {
            setCurrentImageIndex(0); // Reset image index first
            setSelectedArea(idx);
          }}
          className={`w-full text-left p-4 rounded-lg transition-colors ${
            selectedArea === idx ? "bg-primary text-white" : "hover:bg-gray-100"
          }`}
        >
          <h4 style={theme.font.titleMedium}>{item.title}</h4>
          <p
            className="opacity-80 line-clamp-2"
            style={theme.font.paragraphLight}
          >
            {item.description}
          </p>
        </button>
      ))}
    </div>
  );
}
