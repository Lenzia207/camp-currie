import { getIconByName } from "@/app/utils/utils";

export default function HoverOverlayImage({ iconName }: { iconName: string }) {
  const Icon = getIconByName(iconName);

  return (
    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-80 rounded-full p-2">
        {Icon && <Icon size={40} className="text-black" />}
      </div>
    </div>
  );
}
