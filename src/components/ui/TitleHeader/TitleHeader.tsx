import { theme } from "@/config/theme";

interface TitleHeaderProps {
    title: React.ReactNode;
    centre?: boolean;
  }
  
  export default function TitleHeader({ title, centre }: Readonly<TitleHeaderProps>) {
    return (
      <div className="pb-8 pt-8" style={centre ? { textAlign: "center" } : {}}>
        <h1 style={theme.font.titleLarge}>{title}</h1>
      </div>
    );
  }