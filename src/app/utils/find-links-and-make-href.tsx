import React from 'react';

interface AutoLinkOptions {
  text: string;
  className?: string;
}

/**
 * Wandelt URLs im Text automatisch in <a>-Tags um und
 * wirft dabei abschließende Zeichen wie ), . , ; ! ? ab.
 */
export function findLinksAndMakeHref({
  text,
  className = "text-blue-500 break-all hover:underline",
}: AutoLinkOptions): string | React.ReactNode[] {
  // simpelster URL‐Regex (gleiche wie vorher)
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/g;

  if (!urlRegex.test(text)) {
    return text;
  }

  return text
    // wir splitten so, dass URLs als eigene Teile auftauchen
    .split(urlRegex)
    .filter(Boolean)
    .flatMap((part, i) => {
      if (!urlRegex.test(part)) {
        // kein Link: einfach als Text zurückgeben
        return <React.Fragment key={i}>{part}</React.Fragment>;
      }

      // 1) trailing Punctuation abtrennen
      //    alles am Ende, was nicht zur URL gehört
      const match = part.match(/^(.*?)([)\]},;!?]+)?$/);
      const urlPart = match?.[1] ?? part;
      const trail   = match?.[2] ?? "";

      // 2) build href 
      const href = urlPart.startsWith("www.")
        ? `https://${urlPart}`
        : urlPart;

      // 3) Link + ggf. trail als Fragment
      const linkNode = (
        <a
          key={`link-${i}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {urlPart}
        </a>
      );
      const trailNode = trail
        ? <React.Fragment key={`trail-${i}`}>{trail}</React.Fragment>
        : null;

      return trailNode ? [linkNode, trailNode] : [linkNode];
    });
}
