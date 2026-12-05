import { ReactNode } from "react";

/**
 * Visible marker for legal information that must be completed or confirmed
 * manually before going live. Search the code base for "ZU ERGÄNZEN" /
 * "ZU PRÜFEN" to find all open items.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-yellow/60 px-1 rounded" data-legal-todo="true">
      [ZU ERGÄNZEN: {children}]
    </mark>
  );
}

export function Check({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-yellow/30 px-1 rounded" data-legal-todo="true">
      [ZU PRÜFEN: {children}]
    </mark>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="title-sm pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline break-words"
    >
      {children}
    </a>
  );
}
