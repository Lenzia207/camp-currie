import { IconCard } from "./IconCard";
import { InfoCard } from "./InfoCard";
import { ImageCard } from "./ImageCard";

type IconProps = {
  variant: "icon";
  href?: string | null;
  title: string;
  description: string;
  iconName: string;
  iconColor?: string;
  withIconBackground?: boolean;
};

type ImageProps = {
  href?: string | null;
  variant: "image";
  image: string;
  title: string;
  titleSize?: "medium" | "small";
  description?: string | React.ReactNode;
};

type InfoProps = {
  variant: "info";
  title: string;
  description: string;
};

type AppCardProps = IconProps | ImageProps | InfoProps;

export default function AppCard(props: AppCardProps) {
  switch (props.variant) {
    case "icon":
      return <IconCard {...props} />;
    case "image":
      return <ImageCard {...props} />;
    case "info":
      return <InfoCard {...props} />;
    default:
      return null;
  }
}
