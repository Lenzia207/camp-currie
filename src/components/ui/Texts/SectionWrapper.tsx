import { text } from "stream/consumers";
import TitleHeader from "../TitleHeader/TitleHeader";

interface SectionWrapperProps {
  title: string;
  textColor?: string;
  subTitle?: string | null;
  paragraph?: string | null;
  bg?: string;
  children: React.ReactNode;
}

export default function SectionWrapper({
  title,
  textColor,
  subTitle,
  paragraph,
  bg = "bg-background",
  children,
}: SectionWrapperProps) {
  return (
    <section className={`py-4 lg:py-12 px-4 md:px-8 lg:px-16 ${bg}`}>
      <TitleHeader
        textColor={textColor}
        title={title}
        subTitle={subTitle ?? null}
        paragraph={paragraph ?? null}
        centred
      />

      {children}
    </section>
  );
}
