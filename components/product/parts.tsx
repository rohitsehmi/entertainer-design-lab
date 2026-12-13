import type { ReactNode } from "react";
import { marqueeAsset } from "@/contracts/marquee";

type TextSize = "body" | "small" | "caption";
type TextTone = "primary" | "secondary";

export function Media({ a11yLabel }: { label: string; a11yLabel?: string }) {
  return (
    <div className="offer-media">
      {/* Filed photograph. The image optimizer would rewrite it. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={marqueeAsset.src} alt={a11yLabel ?? ""} />
    </div>
  );
}

export function Heading({ children, size = "title" }: { children: ReactNode; size?: "title" | "price" }) {
  if (size === "price") return <span className="type-h2">{children}</span>;
  return <h3 className="type-h4">{children}</h3>;
}

export function Text({
  children,
  size = "body",
  tone = "secondary",
  as = "p",
  className = "",
  dir,
}: {
  children: ReactNode;
  size?: TextSize;
  tone?: TextTone;
  as?: "p" | "span";
  className?: string;
  dir?: "ltr";
}) {
  const type = size === "caption" ? "type-caption" : size === "small" ? "type-body-small" : "type-body";
  const colour = tone === "secondary" ? "secondary" : "";
  const Tag = as;
  return (
    <Tag className={`${type} ${colour} ${className}`.trim()} dir={dir}>
      {children}
    </Tag>
  );
}

export function Status({ children }: { children: ReactNode }) {
  return <p className="offer-status type-body-small">{children}</p>;
}
