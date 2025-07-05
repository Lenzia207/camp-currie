interface ImageCounterProps {
    currentIndex: number;
    images: string[];
}

export default function ImageCounter({
    currentIndex,
    images
}: ImageCounterProps){

    return (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 rounded-full paragraph-sm lg:paragraph">
          {currentIndex + 1} / {images.length}
        </div>
    );
}