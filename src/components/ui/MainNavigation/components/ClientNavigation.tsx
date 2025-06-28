"use client";
import React, { useEffect, useState } from "react";
import NavItems from "../components/NavItems";
import HamburgerMenu from "../components/HamburgerMenu";
import AppLogo from "../components/AppLogo";
import { routing } from "@/i18n/routing";

interface ClientNavigationProps {
  navItems: ReadonlyArray<{
    href: keyof typeof routing.pathnames;
    label: string;
  }>;
}

export default function ClientNavigation({ navItems }: ClientNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsSticky(offset > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenuHandler = () => {
    setIsMenuOpen((prevState) => !prevState);
  };
  return (
    <nav
      className={`flex items-center justify-between h-18 px-5 bg-white bg-opacity-100 z-50 transition-all duration-300
        fixed bottom-0 left-0 right-0 shadow-lg border-t border-gray-200
        lg:sticky lg:top-0 lg:bottom-auto lg:border-t-0 
        ${isSticky ? "lg:bg-white lg:shadow-md" : ""}
      `}
      id="content"
    >
      <AppLogo logoImage="/logos/camp_currie_logo_big.png" />
      <HamburgerMenu toggleMenuHandler={toggleMenuHandler} />
      <NavItems isMenuOpen={isMenuOpen} navItems={navItems} />
    </nav>
  );
}
