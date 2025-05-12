import { IconCard } from "./IconCard";
import { InfoCard } from "./InfoCard";

type IconProps = {
  variant: "icon";
  title: string;
  description: string;
  iconName: string;
};

type ImageProps = {
  variant: "image";
  title: string;
  description: string;
  imageUrl: string;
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
    // case "image":
    //   return <ImageCard {...props} />;
    case "info":
      return <InfoCard {...props} />;
    default:
      return null;
  }
}
