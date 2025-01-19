import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";

interface PageWrapperProps {
  readonly pageContent: ReactNode;
  readonly headerContent?: ReactNode;
}

export default function PageWrapper({
  headerContent,
  pageContent,
}: PageWrapperProps) {
  return (
    <div className="bg-background">
      <MainNavigation />
      
      {headerContent}

      <div className="pt-10 pl-20 pr-20">{pageContent}</div>

      {/* Footer Incoming */}
    </div>
  );
}
