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
      //   key={`cc-${index}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image src={image} width={width} height={height} alt={alt} />
    </Link>
  );
}
