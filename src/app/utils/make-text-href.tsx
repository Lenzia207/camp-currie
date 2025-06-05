import React from "react";
import Image from "next/image";

interface TextWithLinkProps {
  text: string; // The full text to process
  searchText: string; // The text to replace with a link
  href: string; // The URL for the link
  icon?: string;
  className?: string; // Optional CSS classes for the link
}

export function makeTextHref({
  text,
  searchText,
  href,
  icon,
  className = " hover:underline",
}: TextWithLinkProps) {
  return text.split(searchText).map((part, i, arr) => {
    if (i === 0) {
      return (
        <React.Fragment key={i}>
          {part}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
            <p className="flex items-center gap-x-1">
              {icon && <Image src={icon} width={30} height={30} alt="icon" />}

              {searchText}
            </p>
          </a>
        </React.Fragment>
      );
    }
    return part;
  });
}
