import { Link } from "@/i18n/routing";
import Image from "next/image";
import { imageSizes, logoContainer } from "../MainNavigationUI";

interface AppLogoProps {
  readonly logoImage: string;
}

export default function AppLogo({ logoImage }: AppLogoProps) {
  return (
    <div className={logoContainer}>
      <Link href="/">
        <Image
          src={logoImage}
          alt="Logo"
          width={imageSizes}
          height={imageSizes}
          className="h-10 w-auto"
        />
      </Link>
    </div>
  );
}
