import { theme } from "@/config/theme";

interface TitleHeaderProps {
  title: React.ReactNode;
  subTitle?: React.ReactNode;
  paragraph?: React.ReactNode;
  textColor?: string;
  centred?: boolean;
}

export default function TitleHeader({
  title,
  subTitle,
  paragraph,
  textColor = "text-black",
  centred = false,
}: Readonly<TitleHeaderProps>) {
  return (
    <div
      className={`flex flex-col my-4 lg:mb-10 gap-6 lg:gap-10 
        ${centred ? "items-center" : ""}`}
    >
      <div className={`${textColor} ${centred ? "text-center" : ""}`}>
        <h1 className={"title-md lg:title-lg"}>{title}</h1>
        {subTitle && (
          <p className={"title-annie-md lg:title-annie-lg"}>{subTitle}</p>
        )}
      </div>

      {paragraph && (
        <p
          className={`paragraph-sm lg:paragraph ${textColor} leading-relaxed whitespace-pre-line text-justify`}
        >
          {paragraph}
        </p>
      )}
    </div>
  );
}
