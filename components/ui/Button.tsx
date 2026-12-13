import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return `btn btn-${variant} btn-${size}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  a11yLabel?: string;
};

export function Button({ variant = "primary", size = "md", className = "", type = "button", a11yLabel, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonClass(variant, size)} ${className}`.trim()}
      {...props}
      {...(a11yLabel ? { "aria-label": a11yLabel } : {})}
    />
  );
}
