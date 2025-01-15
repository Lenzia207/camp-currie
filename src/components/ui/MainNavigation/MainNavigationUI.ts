export const hamburgerMenuClass =
  "md:hidden flex flex-col items-center justify-center w-8 h-8" as string;
export const navigationClass =
  "flex items-center justify-between h-16 px-5 bg-white relative" as string;
export const imageSizes = 100 as number;
export const logoContainer = "flex-shrink-0" as string;
export const navItemContainer = "md:mx-2" as string;
export const navItemLinkClass =
  "block px-4 py-2 text-gray-700 hover:text-gray-900" as string;
export const navItemsDivClass = `
        absolute top-16 right-0 w-40 h-[100vh] bg-white shadow 
        flex flex-col 
        transform transition-transform duration-300 
        
        md:static md:translate-x-0 md:flex-row md:w-auto 
        md:h-auto md:bg-transparent md:shadow-none md:flex` as string;
