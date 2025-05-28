import { theme } from "@/config/theme";

interface TitleHeaderProps {
  title: React.ReactNode;
  fontSize?: "large" | "medium" | "small";
}

export default function TitleHeader({
  title,
  fontSize = "large",
}: Readonly<TitleHeaderProps>) {
  if (fontSize === "small") {
    return (
      <div className="pb-4 pt-4 text-black">
        <h1 style={theme.font.titleSmall}>{title}</h1>
      </div>
    );
  }

  if (fontSize === "medium") {
    return (
      <div className="pb-6 pt-6 text-black">
        <h1 style={theme.font.titleMedium}>{title}</h1>
      </div>
    );
  }

  if (fontSize === "large") {
    return (
      <div className="pb-8 pt-8 text-black">
        <h1 style={theme.font.titleLarge}>{title}</h1>
      </div>
    );
  }
}
