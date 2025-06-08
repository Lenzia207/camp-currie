import React from "react";
import { findLinksAndMakeHref, makeTextHref } from "../utils";

export type ManualLink = {
  searchText: string;
  href: string;
  icon?: string;
  className?: string;
};

/** 
 * Uses makeTextHref() method to create a given href to a text that is searched for in the data
*/
export function applyManualLink(text: string, link: ManualLink): React.ReactNode[] | string {
  return makeTextHref({ text, ...link });
}

/** 
 * return string → [string];
 * Nodes are not edited
*/
export function normalizeInput(
  input: string | React.ReactNode[]
): React.ReactNode[] {
  return typeof input === "string" ? [input] : input;
}

/**
 * @param nodes 
 * @returns [A] → A, otherwise Array
 */
export function unwrapType(nodes: React.ReactNode[]): React.ReactNode | React.ReactNode[] {
  return nodes.length === 1 ? nodes[0] : nodes;
}

/**
 * * recursives mapping: Text → autolinks, elements → procceses the inner childs inside the element to fetch also the data
 */
export function processNode(
  node: React.ReactNode,
  key: string,
  className?: string
): React.ReactNode[] {
  if (typeof node === "string") {
    return linkify(node, key, className);
  }

if (React.isValidElement(node)) {
  // 1) Element-Typ bennenen
  const element = node as React.ReactElement<{ children?: React.ReactNode }>;

  // 2) Child verarbeiten
  const children = React.Children
    .toArray(element.props.children)
    .flatMap((child, i) =>
      processNode(child, `${key}-${i}`, className)
    );

  // 3) cloneElement ohne ...element.props, key wird gemerged
  return [
    React.cloneElement(
      element,
      { key },   // nur key, die bestehenden props bleiben erhalten
      ...children
    )
  ];
}
  return [node];
}


/**
 * uses findLinksAndMakeHref() and sorgt für Schlüssel
 */
export function linkify(
  text: string,
  key: string,
  className?: string
): React.ReactNode[] {
  const result = findLinksAndMakeHref({ text, className });

  if (typeof result === "string") {
    return [<React.Fragment key={key}>{result}</React.Fragment>];
  }

  return result.map((n, i) =>
    typeof n === "string"
      ? <React.Fragment key={`${key}-${i}`}>{n}</React.Fragment>
      : React.cloneElement(n as React.ReactElement, { key: `${key}-${i}` })
  );
}
