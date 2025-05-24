"use client";
import React, { useEffect, useState } from "react";
import { getNavItems } from "@/config/navigationLinks";
import { useTranslations } from "next-intl";
import { navigationClass } from "./MainNavigationUI";
import NavItems from "./components/NavItems";
import HamburgerMenu from "./components/HamburgerMenu";
import AppLogo from "./components/AppLogo";
import { routing } from '@/i18n/routing';


const MainNavigation: React.FC = () => {
  const t = useTranslations("NavLinks");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [navItems, setNavItems] = useState<
    { href: keyof typeof routing.pathnames; label: string }[]
  >([]);

  useEffect(() => {
    // Fetch navigation items for the current page-language
    async function fetchNavItems() {
      const items = await getNavItems(t);
      setNavItems(items);
    }

    fetchNavItems();
  }, [t]);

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

  // Toggle the mobile menu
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

      {/* Only visible on mobile */}
      <HamburgerMenu toggleMenuHandler={toggleMenuHandler} />

      <NavItems isMenuOpen={isMenuOpen} navItems={navItems} />
    </nav>
  );
};

export default MainNavigation;
