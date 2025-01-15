import { hamburgerMenuClass } from "../MainNavigationUI";

interface HamburgerMenuProps {
  readonly toggleMenuHandler: () => void;
}

export default function HamburgerMenu({
  toggleMenuHandler,
}: HamburgerMenuProps) {
  return (
    <button className={hamburgerMenuClass} onClick={toggleMenuHandler}>
      <span className="block w-6 h-0.5 bg-black mb-1" />
      <span className="block w-6 h-0.5 bg-black mb-1" />
      <span className="block w-6 h-0.5 bg-black" />
    </button>
  );
}
