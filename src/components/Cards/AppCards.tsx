import { IconCard } from "./IconCard";
import { InfoCard } from "./InfoCard";
import { ImageCard } from "./ImageCard";
import { ShopCard } from "./ShopCard";
import { OptionCard } from "./OptionCard";
import { ImageHoverCard } from "./ImageHoverCard";

type IconProps = {
  variant: "icon";
  href?: string | null;
  action?: string | null;
  title: string;
  description?: string;
  iconName: string;
  iconColor?: string;
  withIconBackground?: boolean;
  titleHover?: string;
  iconHover?: string;
  newTab?: boolean;
  onMobileText?: string;
  onMobileButton?: string;
};

type ImageProps = {
  href?: string | null;
  variant: "image";
  image: string;
  title: string;
  titleSize?: "medium" | "small";
  description?: string | React.ReactNode;
};
type ImageHoverProps = {
  href?: string | null;
  variant: "imageHover";
  imageUrl: string;
  title: string;
  children: React.ReactNode | string;
  childrenClassName?: string;
  isInCenter?: boolean;
  isMobile?: boolean;
};

type InfoProps = {
  variant: "info";
  title: string;
  description: string;
};
type OptionProps = {
  variant: "optionInfo";
  title: string;
  description: string;
  bulletList: React.ReactNode[];
};

type ShopProps = {
  href?: string | null;
  variant: "shop";
  image: string;
  title: string;
  titleSize?: "medium" | "small";
  product: string;
  badgeText: string;
  price: string;
};

type AppCardProps =
  | IconProps
  | ImageProps
  | ImageHoverProps
  | InfoProps
  | OptionProps
  | ShopProps;

export default function AppCard(props: AppCardProps) {
  switch (props.variant) {
    case "icon":
      return <IconCard {...props} />;
    case "image":
      return <ImageCard {...props} />;
    case "imageHover":
      return <ImageHoverCard {...props} />;
    case "info":
      return <InfoCard {...props} />;
    case "optionInfo":
      return <OptionCard {...props} />;
    case "shop":
      return <ShopCard {...props} />;
    default:
      return null;
  }
}
