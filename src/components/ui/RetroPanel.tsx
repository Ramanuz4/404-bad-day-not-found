import type { HTMLAttributes, ReactNode } from "react";

type RetroPanelProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function RetroPanel({ children, className = "", ...props }: RetroPanelProps) {
  return (
    <div className={`retro-inset ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
