import { log } from 'console';
import React from 'react';

interface AutoLinkOptions {
  text: string;
  className?: string;
}

/**
 * Wandelt URLs im Text automatisch in <a>-Tags um.
 * Gibt entweder den Ursprungs-String (wenn keine URLs gefunden)
 * oder ein Array aus React-Nodes zurück (ohne nulls!).
 */
export function findLinksAndMakeHref({
  text,
  className = "text-blue-500 hover:underline",
}: AutoLinkOptions): string | React.ReactNode[] {
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/g;

  // Wenn keine URL im Text, gib den reinen String zurück:
  if (!urlRegex.test(text)) {
    return text;
  }

  // Split auf URLs (capturing regex liefert URLs als eigene Elemente)
  const parts = text
    .split(urlRegex)
    // filtert leere Strings weg, es entstehen so keine nulls
    .filter((part) => part !== undefined && part !== "");

  // Mappt jeden Teil zu Text-Fragment oder <a>
  const nodes = parts.map((part, i) => {
    if (urlRegex.test(part)) {
      const url = part.startsWith("www.") ? `https://${part}` : part;
      return (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });

  console.log("Finde Link",nodes);
  

  return nodes;
}
