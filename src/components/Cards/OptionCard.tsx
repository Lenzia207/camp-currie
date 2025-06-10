import { theme } from "@/config/theme";

interface OptionCardProps {
  title: string;
  description: string;
  bulletList: React.ReactNode[];
}

export function OptionCard({
  title,
  description,
  bulletList,
}: OptionCardProps) {
  return (
    <div className="bg-white rounded-2xl max-w-sm text-center min-h-[480px] shadow-md">
      <h2
        className="py-5 bg-primary text-white items-center rounded-t-2xl"
        style={theme.font.titleMedium}
      >
        {title}
      </h2>

      <div className="p-10 flex flex-col h-full">
        <p
          className="text-black text-justify mb-14 whitespace-pre-line"
          style={theme.font.paragraph}
        >
          {description}
        </p>
        {bulletList && bulletList.length > 0 && (
          <ul className="list-disc text-left marker:text-primary pl-5">
            {bulletList.map((item, index) => (
              <li
                key={index}
                className="text-black [&>*]:mt-3 relative pl-2 mb-4"
                style={theme.font.paragraph}
              >
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
