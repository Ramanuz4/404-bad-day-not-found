import type { ButtonHTMLAttributes, ReactNode } from "react";

type RetroButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function RetroButton({ children, className = "", ...props }: RetroButtonProps) {
  return (
    <button className={`retro-button ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
