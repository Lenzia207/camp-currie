import { theme } from "@/config/theme";

interface InfoCardProps {
  title: string;
  description: string;
}

export function InfoCard({ title, description }: InfoCardProps) {
  return (
    <div className="bg-background h-full rounded-2xl justify-center p-6 lg:p-10 max-w-sm text-center">
      <h2
        className="pb-10 text-primary justify-center"
        style={theme.font.titleMedium}
      >
        {title}
      </h2>
      <p className="paragraph-sm lg:paragraph text-black text-justify whitespace-pre-line">
        {description}
      </p>
    </div>
  );
}
