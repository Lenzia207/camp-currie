import React, { useState, useEffect } from "react";
import { Link, routing, usePathname } from "@/i18n/routing";

interface NavItemsProps {
  isMenuOpen: boolean;
  navItems: ReadonlyArray<{
    href: keyof typeof routing.pathnames;
    label: string;
  }>;
}

const NavItems: React.FC<NavItemsProps> = ({ isMenuOpen, navItems }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const pathname = usePathname();

  // Load activeIndex from localStorage on first render
  useEffect(() => {
    const storedIndex = localStorage.getItem("activeNavIndex");

    if (storedIndex !== null) {
      setActiveIndex(parseInt(storedIndex));
    }
  }, []);

  // Clear active index when on home page
  useEffect(() => {
    if (pathname === "/") {
      setActiveIndex(null);
    }
  }, [pathname]);

  return (
    <ul
      className={`
        fixed bottom-[5rem] left-0 right-0 w-full text-center bg-white shadow-sm lg:shadow-lg border-t border-gray-200 z-10 
        transform transition-all duration-300 ease-in-out
        ${
          isMenuOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-full opacity-0 pointer-events-none"
        }
        lg:static lg:bottom-auto lg:left-auto lg:right-auto lg:translate-y-0 lg:opacity-100 lg:pointer-events-auto lg:flex-row lg:w-auto
        lg:h-auto lg:shadow-none lg:border-t-0 lg:flex lg:bg-transparent
      `}
    >
      {navItems.map((item, index) => (
        <li
          key={item.href.toString()}
          className={"lg:mx-2 lg:bg-white lg:rounded"}
        >
          <Link
            href={item.href}
            onClick={() => {
              setActiveIndex(index);
              localStorage.setItem("activeNavIndex", index.toString());
            }}
            className={`block px-6 py-4 transition-colors duration-200 ${
              activeIndex === index
                ? "text-primary"
                : "text-black hover:text-primary hover:bg-gray-50"
            }`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
