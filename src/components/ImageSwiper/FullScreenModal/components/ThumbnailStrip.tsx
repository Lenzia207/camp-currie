import Image from "next/image";

export default function ThumbnailStrip({
  thumbnails,
  activeIndex,
  onThumbnailClick,
}: {
  thumbnails: string[];
  activeIndex: number;
  onThumbnailClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2 bg-black bg-opacity-50 p-2 rounded-lg">
      {thumbnails.map((thumbnail, index) => (
        <button
          key={index}
          onClick={onThumbnailClick}
          className={`relative w-12 h-8 rounded overflow-hidden ${
            index === activeIndex
              ? "ring-2 ring-white"
              : "opacity-60 hover:opacity-80"
          }`}
        >
          <Image
            src={thumbnail}
            alt={`Thumbnail ${index + 1}`}
            fill
            className="object-cover"
          />
        </button>
      ))}
    </div>
  );
}
