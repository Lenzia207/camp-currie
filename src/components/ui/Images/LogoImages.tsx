import Link from "next/link";
import Image from "next/image";

interface LogoImagesProps {
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export default function LogoImages({
  href,
  image,
  alt,
  width,
  height,
}: LogoImagesProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:opacity-80 duration-300 hover:-translate-y-1 inline-block"
    >
      <Image src={image} width={width} height={height} alt={alt} />
    </Link>
  );
}
