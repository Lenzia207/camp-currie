import React from "react";
import { Link, routing } from "@/i18n/routing";
import {
  navItemContainer,
  navItemLinkClass,
  navItemsDivClass,
} from "../MainNavigationUI";

interface NavItemsProps {
  isMenuOpen: boolean;
  navItems: ReadonlyArray<{
    href: keyof typeof routing.pathnames;
    label: string;
  }>;
}

const NavItems: React.FC<NavItemsProps> = ({ isMenuOpen, navItems }) => {
  return (
    <ul
      className={`${navItemsDivClass} ${
        isMenuOpen ? "translate-x-0" : "translate-x-full hidden"
      }`}
    >
      {navItems.map((item) => (
        <li key={item.href.toString()} className={navItemContainer}>
          <Link href={item.href} className={navItemLinkClass}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
