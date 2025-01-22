import { theme } from "@/config/theme";

interface WelcomeDescriptionProps {
  title: string;
  description: string;
}

export default function WelcomeDescription({
  title,
  description,
}: WelcomeDescriptionProps) {
  return (
    <header className="text-center mb-12 space-y-16">
      <h1 className="font-italiana text-7xl">
        {title} 
      </h1>
      <p className="mt-4" style={theme.font.paragraph}>
        {description}
      </p>
    </header>
  );
}
