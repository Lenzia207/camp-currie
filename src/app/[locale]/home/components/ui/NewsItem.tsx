import { theme } from "@/config/theme";
import Link from "next/link";
import Image from "next/image";

interface NewsItemProps {
  image: string;
  date: string;
  title: string;
  href: string;
}

export default function NewsItem({ image, date, title, href }: NewsItemProps) {
  return (
    <Link href={href}>
      <div className="relative group cursor-pointer">
        {/* Background card (orange) */}
        <div className="absolute top-1 left-1 w-full h-full bg-primary rounded-2xl transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />

        {/* Foreground card (white) */}
        <div className="relative bg-white rounded-2xl transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
          <Image
            src={image}
            alt={title}
            width={1920}
            height={1080}
            className="rounded-t-2xl"
          />
          <div className="p-8">
            <p className="text-black mb-5" style={theme.font.paragraphLight}>
              {date}
            </p>
            <h3
              className="text-black line-clamp-2"
              style={theme.font.titleMediumSmall}
            >
              {title}
            </h3>
          </div>
        </div>
      </div>
    </Link>
  );
}
