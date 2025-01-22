import { theme } from "@/config/theme";

interface InfoRowProps {
  title: string;
  description: string;
  reverse?: boolean;
}

export default function InfoRow({ title, description, reverse }: InfoRowProps) {
  return (
    <div
      className={`flex md:flex-row w-full gap-8   ${
        reverse
          ? "flex-col-reverse md:flex-row-reverse"
          : "flex-col md:flex-row"
      }`}
      style={theme.font.paragraph}
    >
      {/* Left side - Title */}
      <div className="flex-grow basis-1/3 flex items-center justify-center">
        <h2
          className="text-4xl font-bold text-gray-900"
          style={theme.font.titleLarge}
        >
          {title}
        </h2>
      </div>

      {/* Right side - Description */}
      <div className="flex-grow-2 basis-2/3 bg-gray-200 p-6 rounded-lg min-h-[18rem] flex items-center text-justify">
        <p className="text-gray-800 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
