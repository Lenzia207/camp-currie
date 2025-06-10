import { theme } from "@/config/theme";
import Image from "next/image";

interface OverlayCardProps {
  iconHover: string;
  titleHover: string;
}

export default function OverlayCard({
  iconHover,
  titleHover,
}: OverlayCardProps) {
  return (
    <div>
        <div className="absolute inset-0 bg-black/95 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex flex-col items-center gap-5">
            <span className="text-white" style={theme.font.titleSmall}>
              {titleHover}
            </span>
            <span>
              <Image src={iconHover} width={80} height={80} alt={titleHover} />
            </span>
          </div>
        </div>
     
    </div>
  );
}
