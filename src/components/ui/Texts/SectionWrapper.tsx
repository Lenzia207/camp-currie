import { theme } from "@/config/theme";

interface SectionWrapperProps {
  pageTitle: string;
  children: React.ReactNode;
}

export default function SectionWrapper({ pageTitle, children }: SectionWrapperProps) {
  return (
    <section className="py-12 px-4 md:px-8 lg:px-16">
      <h1 className="text-center text-black" style={theme.font.titleLarge}>
        {pageTitle}
      </h1>

      {children}
    </section>
  );
}
