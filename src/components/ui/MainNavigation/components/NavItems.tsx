import React from "react";
import { Link, routing } from "@/i18n/routing";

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
      className={`absolute top-[4.2rem] right-0 w-full text-center bg-white shadow color-white z-10 transform transition-transform duration-1000 
      lg:static lg:translate-x-0 lg:flex-row lg:w-auto
      lg:h-auto lg:shadow-none lg:flex ${
        isMenuOpen ? "translate-x-0" : "translate-x-full hidden"
      }`}
    >
      {navItems.map((item) => (
        <li key={item.href.toString()} className={"lg:mx-2 lg:bg-white"}>
          <Link
            href={item.href}
            className={"block px-4 py-4 text-black hover:text-primary"}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
