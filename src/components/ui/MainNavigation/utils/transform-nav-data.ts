import { NavigationData } from "../data/nav-types";

export function transformNavData(navData: NavigationData) {
  return [
    { href: "/ueber-uns", label: navData.about },
    { href: "/haus-und-hof", label: navData.farm },
    { href: "/tiere", label: navData.animals },
    { href: "/mitmachen", label: navData.member },
    { href: "/news", label: navData.news },
    { href: "/kontakt", label: navData.contact },
  ] as const;
}