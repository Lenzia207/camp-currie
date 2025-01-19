import { theme } from "@/config/theme";

interface InfoRowProps {
    title: string;
    description: string;
  }
  
export default function InfoRow({ title, description } :InfoRowProps ) {
    return (
      <div className="flex flex-col md:flex-row w-full gap-6 text-justify"
      style={theme.font.paragraph}>
        {/* Left side - Description */}
        <div className="flex-1 bg-gray-200 p-6 rounded-lg">
          <p className="text-gray-800 leading-relaxed">
            {description}
          </p>
        </div>
        
        {/* Right side - Title */}
        <div className="flex-1 flex items-center justify-center">
          <h2 className="text-4xl font-bold text-gray-900"
          style={theme.font.titleLarge}>
            {title}
          </h2>
        </div>
      </div>
    );
  };