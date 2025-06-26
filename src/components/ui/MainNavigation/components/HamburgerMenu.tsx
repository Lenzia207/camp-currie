interface HamburgerMenuProps {
  readonly toggleMenuHandler: () => void;
}

export default function HamburgerMenu({
  toggleMenuHandler,
}: HamburgerMenuProps) {
  return (
    <button
      className={"lg:hidden flex flex-col items-center justify-center w-8 h-8"}
      onClick={toggleMenuHandler}
      type="button"
    >
      <div className="flex flex-col justify-between h-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <span key={index} className="block w-11 h-[2px] bg-black" />
        ))}
      </div>
    </button>
  );
}
