"use client";
import React, { useEffect, useState } from "react";
import { navigationClass } from "../MainNavigationUI";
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
      className={`${navigationClass} sticky top-0 z-50 transition-all duration-300 ${
        isSticky ? "bg-white shadow-md" : "bg-transparent"
      }`}
      id="content"
    >
      <AppLogo logoImage="/logos/camp_currie_logo_big.png" />
      <HamburgerMenu toggleMenuHandler={toggleMenuHandler} />
      <NavItems isMenuOpen={isMenuOpen} navItems={navItems} />
    </nav>
  );
}
