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
      {/* Title */}
      <h1 className="absolute top-10 w-[80vw] landing-title-sm lg:landing-title-lg text-center center-x text-white drop-shadow">
        {title}
      </h1>

      {/* Arrow Image Down */}
      <Image
        src="/images/line-down.png"
        alt="Line Down"
        width={500}
        height={100}
        className="absolute top-24 lg:top-36 center-x w-[60vw] md:w-[30vw] h-[8vh] drop-shadow"
      />

      {/* Subtitle */}
      <p className="absolute top-44 lg:top-52 w-[90vw] lg:w-[70vw] title-annie-sm lg:title-annie-md text-center center-x text-white drop-shadow">
        {subTitle}
      </p>      
      
      {/* Button Down */}
      <a href="#content" className="cursor-pointer">
        <Image
          src="/icons/icon_arrow_down_circle.svg"
          alt="Icon Arrow Down"
          width={48}
          height={48}
          className="absolute bottom-24 lg:bottom-20 center-x size-12 bounce z-40"
        />
      </a>

      {/* Background Image */}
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
