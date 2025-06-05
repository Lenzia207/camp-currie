import { theme } from "@/config/theme";

interface TitleHeaderProps {
  title: React.ReactNode;
  subTitle?: React.ReactNode;
  paragraph?: React.ReactNode;
  fontSize?: "large" | "medium" | "small";
  centred?: boolean;
}

export default function TitleHeader({
  title,
  subTitle,
  paragraph,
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
    <div className={`flex flex-col ${centred ? "items-center" : ""} pt-20  gap-10`}>
      <div className={`pb-4 text-black ${centred ? "text-center" : ""}`}>
        <h1 style={getTitleStyle()}>{title}</h1>
        {subTitle && <p style={getSubtitleStyle()}>{subTitle}</p>}
      </div>

      {paragraph && <p className="px-20" style={theme.font.paragraph}>{paragraph}</p>}
    </div>
  );
}
