import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";

interface PageWrapperProps {
  readonly pageContent: ReactNode;
}

export default function PageWrapper({ pageContent }: PageWrapperProps) {
  return (
    <div className="bg-background">
      <MainNavigation />

      <div className="pt-10 pl-20 pr-20">{pageContent}</div>

      {/* Footer Incoming */}
    </div>
  );
}
