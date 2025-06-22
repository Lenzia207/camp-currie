import { ReactNode, Ref } from "react";
import GeneralButton from "./components/GeneralButton";
import TagButton from "./components/TagButton";
import NavigationButton from "./components/NavigationButton";

type TagButtonProps = {
  variant: "tag";
  text: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

type GeneralButtonProps = {
  [key: string]: unknown;
  variant: "general";
  type?: "button" | "submit" | "reset";
  value?: string;
  onClick?: () => void;
  text: ReactNode;
  disabled?: boolean;
  font: "titleSmall" | "paragraphLight";
};

interface NavigationButtonProps {
  variant: "navigation";
  ref: Ref<HTMLButtonElement>;
  iconName: string;
  className?: string;
  onClick?: () => void;
}

type AppCardProps = GeneralButtonProps | TagButtonProps | NavigationButtonProps;

export default function AppButton(props: AppCardProps) {
  switch (props.variant) {
    case "general":
      return <GeneralButton {...props} />;
    case "tag":
      return <TagButton {...props} />;
    case "navigation":
      return <NavigationButton {...props} />;
    default:
      return null;
  }
}
