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
      <div className="group cursor-pointer h-full">
        {/* Foreground card (white) */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-shadow duration-200 h-full flex flex-col">
          <Image
            src={image}
            alt={title}
            width={1920}
            height={1080}
            className="rounded-t-2xl object-cover aspect-[16/9]"
          />
          <div className="p-4 lg:p-8 flex-1 flex flex-col justify-between">
            <div>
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
      </div>
    </Link>
  );
}
