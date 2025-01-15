import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";

interface PageWrapperProps {
  readonly pageContent: ReactNode;
}

export default function PageWrapper({ pageContent }: PageWrapperProps) {
  return (
    <div className="bg-background">
      {/* Main navigation */}
      <MainNavigation />
      {pageContent}
      {/* Footer */}
    </div>
  );
}
