"use client";
import React, { useEffect, useState } from "react";
import { getNavItems } from "@/config/navigationLinks";
import { useTranslations } from "next-intl";
import {
  navigationClass,
} from "./MainNavigationUI";
import NavItems from "./components/NavItems";
import HamburgerMenu from "./components/HamburgerMenu";
import AppLogo from "./components/AppLogo";

const MainNavigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations("NavLinks");
  const [navItems, setNavItems] = useState<{ href: string; label: string }[]>(
    []
  );

  useEffect(() => {
    // Fetch navigation items for the current page-language
    async function fetchNavItems() {
      const items = await getNavItems(t);
      setNavItems(items);
    }

    fetchNavItems();
  }, [t]);

  // Toggle the mobile menu
  const toggleMenuHandler = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  return (
    <nav className={navigationClass}>
      {/* Camp Currie Logo */}
      <AppLogo logoImage="/next.svg"/>

      {/* Only visible on mobile */}
      <HamburgerMenu toggleMenuHandler={toggleMenuHandler} />

      {/* Nav Items */}
      <NavItems isMenuOpen={isMenuOpen} navItems={navItems} />
    </nav>
  );
};

export default MainNavigation;
