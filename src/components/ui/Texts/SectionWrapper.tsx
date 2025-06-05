import { theme } from "@/config/theme";

interface SectionWrapperProps {
  pageTitle: string;
  bg?: string;
  children: React.ReactNode;
}

export default function SectionWrapper({
  pageTitle,
  bg = "bg-background",

  children,
}: SectionWrapperProps) {
  return (
    <section className={`py-12 px-4 md:px-8 lg:px-16 ${bg}`}>
      <h1 className="text-center text-black mb-10" style={theme.font.titleLarge}>
        {pageTitle}
      </h1>

      {children}
    </section>
  );
}
