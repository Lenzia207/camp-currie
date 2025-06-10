import React from "react";
import { applyManualLink, ManualLink, normalizeInput, processNode, unwrapType } from "./service-text";

type Options = {
  manualLink?: ManualLink;
  autoDetectUrls?: boolean;
  className?: string;
};

// Hauptfunktion: minimal verschachtelt, early returns
export function processLinksInText(
  text: string,
  options: Options = {}
): React.ReactNode | React.ReactNode[] {
  const input = options.manualLink
    ? applyManualLink(text, options.manualLink)
    : text;

  const nodes = normalizeInput(input);

  if (!options.autoDetectUrls) {
    return unwrapType(nodes);
  }

  const linked = nodes.flatMap((node, idx) =>
    processNode(node, `node-${idx}`, options.className)
  );

  return unwrapType(linked);
}

















