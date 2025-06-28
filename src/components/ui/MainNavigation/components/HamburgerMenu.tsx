interface HamburgerMenuProps {
  readonly toggleMenuHandler: () => void;
}

export default function HamburgerMenu({
  toggleMenuHandler,
}: HamburgerMenuProps) {
  return (
    <button
      className={"lg:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full bg-primary bg-opacity-10 hover:bg-opacity-20 transition-colors duration-200"}
      onClick={toggleMenuHandler}
      type="button"
      aria-label="Toggle navigation menu"
    >
      <div className="flex flex-col justify-between h-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <span key={index} className="block w-6 h-[2px] bg-primary rounded-full" />
        ))}
      </div>
    </button>
  );
}
