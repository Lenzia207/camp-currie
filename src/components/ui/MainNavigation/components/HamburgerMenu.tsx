import { hamburgerMenuClass } from "../MainNavigationUI";

interface HamburgerMenuProps {
  readonly toggleMenuHandler: () => void;
}

export default function HamburgerMenu({
  toggleMenuHandler,
}: HamburgerMenuProps) {
  return (
    <button
      className={hamburgerMenuClass}
      onClick={toggleMenuHandler}
      // aria-label="Toggle Menu"
      type="button"
    >
      <div className="flex flex-col justify-between h-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <span
            key={index}
            className="block w-11 h-[2px] bg-black"
          />
        ))}
      </div>
    </button>
  );
}
