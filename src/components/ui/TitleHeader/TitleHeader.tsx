import { theme } from "@/config/theme";

interface TitleHeaderProps {
  title: React.ReactNode;
  subTitle?: React.ReactNode;
  fontSize?: "large" | "medium" | "small";
  centred?: boolean;
}

export default function TitleHeader({
  title,
  subTitle,
  fontSize = "large",
  centred = false,
}: Readonly<TitleHeaderProps>) {
  const getTitleStyle = () => {
    switch (fontSize) {
      case "small":
        return theme.font.titleMediumSmall;
      case "large":
        return theme.font.titleLarge;
      default:
        return theme.font.titleMedium;
    }
  };

  const getSubtitleStyle = () => {
    switch (fontSize) {
      case "small":
        return theme.font.titleAnnie;
      case "large":
        return theme.font.titleLargeAnnie;
      default:
        return theme.font.titleLargeAnnie;
    }
  };

  return (
    <div className={`pb-4 text-black ${centred ? "text-center" : ""}`}>
      <h1 style={getTitleStyle()}>{title}</h1>
      {subTitle && <p style={getSubtitleStyle()}>{subTitle}</p>}
    </div>
  );
}
