import { ReactNode } from "react";
import GeneralButton from "./GeneralButton";
import TagButton from "./TagButton";

type TagButtonProps = {
  variant: "tag";
  text: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;  
};

type GeneralButtonProps = {
  variant: "general";
  [key: string]: unknown;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  text: ReactNode;
  disabled?: boolean;
  font: "titleSmall" | "paragraphLight";
};

type AppCardProps = GeneralButtonProps | TagButtonProps;

export default function AppButton(props: AppCardProps) {

  switch (props.variant) {
    case "general":
      return <GeneralButton {...props} />;
    case "tag":
      return <TagButton {...props} />;
    default:
      return null;
  }



}

