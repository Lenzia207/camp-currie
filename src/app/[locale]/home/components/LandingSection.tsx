import { theme } from "@/config/theme";
import Image from "next/image";

interface LandingSectionProps {
  title: string;
  subTitle?: string;
}

export default function LandingSection({
  title,
  subTitle,
}: LandingSectionProps) {
  return (
    <section className="relative">
      <h1
        style={theme.font.landingTitle}
        className="absolute top-10 w-[80vw] text-center center-x text-white drop-shadow"
      >
        {title}
      </h1>
      <Image
        src="/images/line-down.png"
        alt="Line Down"
        width={500}
        height={100}
        className="absolute top-36 center-x w-[30vw] h-[8vh] drop-shadow"
      />
      <p
        style={theme.font.titleAnnie}
        className="absolute top-52 w-[70vw] text-center center-x text-white drop-shadow"
      >
        {subTitle}
      </p>
      <a href="#content" className="cursor-pointer">
        <Image
          src="/icons/icon_arrow_down_circle.svg"
          alt="Icon Arrow Down"
          width={48}
          height={48}
          className="absolute bottom-20 center-x size-12 bounce"
        />
      </a>
      <Image
        src="/images/Home_Landing_blur.png"
        alt="Logo"
        width={1920}
        height={1080} 
        priority
        className="w-screen h-screen object-cover top-0 left-0 -z-10"
      />
    </section>
  );
}
