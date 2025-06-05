import { generateLocaleParams } from "@/app/utils/utils";
import { LocaleParams } from "@/i18n/local-params";
import type { JSX } from "react";

export const staticConfig = {
  dynamic: 'force-static' as const,
  revalidate: process.env.NODE_ENV === 'development' ? 60 : 86400,
  generateStaticParams: async () => {
    return generateLocaleParams();
  }
};

export function withStaticGeneration<P extends LocaleParams>(
  Component: (props: P) => Promise<JSX.Element> | JSX.Element
) {
  Object.assign(Component, {
    dynamic: staticConfig.dynamic,
    revalidate: staticConfig.revalidate,
    generateStaticParams: staticConfig.generateStaticParams
  });
  
  return Component;
}