import { theme } from "@/config/theme";

interface TitleHeaderProps {
    title: React.ReactNode;

  }
  
  export default function TitleHeader({ title }: Readonly<TitleHeaderProps>) {
    return (
      <div className="pb-8 pt-8" >
        <h1 style={theme.font.titleLarge}>{title}</h1>
      </div>
    );
  }