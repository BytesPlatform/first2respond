import * as React from "react";

interface RevealHeadingProps {
  children: React.ReactNode;
  delayBase?: number;
  stagger?: number;
}

/**
 * Walks children, splitting every text node into per-word spans with a staggered
 * reveal. <em> wrappers are flattened — their italic/gold-shimmer styling is
 * applied to each contained word span instead, so background-clip:text works
 * cleanly per word. Triggers when an ancestor has data-reveal="in".
 */
export function RevealHeading({
  children,
  delayBase = 0.1,
  stagger = 0.05,
}: RevealHeadingProps) {
  let wordIdx = 0;

  const splitText = (text: string, highlight: boolean): React.ReactNode[] => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((tok, k) => {
      if (!/\S/.test(tok)) return tok;
      const delay = delayBase + wordIdx * stagger;
      wordIdx += 1;
      return (
        <span
          key={`w-${k}-${wordIdx}`}
          className={highlight ? "word-rise italic gold-shimmer" : "word-rise"}
          style={{ "--wd": `${delay}s` } as React.CSSProperties}
        >
          {tok}
        </span>
      );
    });
  };

  const walk = (node: React.ReactNode, inHighlight: boolean): React.ReactNode => {
    if (node == null || typeof node === "boolean") return node;
    if (typeof node === "string" || typeof node === "number") {
      return splitText(String(node), inHighlight);
    }
    if (Array.isArray(node)) {
      return node.map((n, idx) => (
        <React.Fragment key={idx}>{walk(n, inHighlight)}</React.Fragment>
      ));
    }
    if (React.isValidElement(node)) {
      if (node.type === "br") return node;
      const isEm = node.type === "em";
      const element = node as React.ReactElement<{ children?: React.ReactNode }>;
      const inner = walk(element.props.children, inHighlight || isEm);
      if (isEm) return <>{inner}</>;
      return React.cloneElement(element, { children: inner } as { children: React.ReactNode });
    }
    return node;
  };

  return <>{walk(children, false)}</>;
}
