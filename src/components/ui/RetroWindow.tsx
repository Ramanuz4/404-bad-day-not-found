import type { HTMLAttributes, ReactNode } from "react";

type RetroWindowProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  icon?: ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  minimized?: boolean;
  maximized?: boolean;
  active?: boolean;
  onTitlePointerDown?: React.PointerEventHandler<HTMLDivElement>;
  onTitlePointerMove?: React.PointerEventHandler<HTMLDivElement>;
  onTitlePointerUp?: React.PointerEventHandler<HTMLDivElement>;
  children: ReactNode;
};

export function RetroWindow({
  title,
  icon,
  onClose,
  onMinimize,
  onMaximize,
  minimized = false,
  maximized = false,
  active = true,
  onTitlePointerDown,
  onTitlePointerMove,
  onTitlePointerUp,
  children,
  className = "",
  ...props
}: RetroWindowProps) {
  if (minimized) return null;

  return (
    <section
      className={`retro-window ${active ? "is-active" : "is-inactive"} ${className}`.trim()}
      {...props}
    >
      <header
        className="retro-titlebar"
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        style={{ touchAction: "none" }}
      >
        <div className="flex min-w-0 items-center gap-2">
          {icon ? <span className="shrink-0">{icon}</span> : null}
          <span className="truncate">{title}</span>
        </div>
        <div className="flex shrink-0 gap-1">
          {onMinimize ? (
            <button
              type="button"
              className="retro-window-action"
              aria-label={`Minimize ${title}`}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onMinimize}
            >
              _
            </button>
          ) : null}
          {onMaximize ? (
            <button
              type="button"
              className="retro-window-action"
              aria-label={`${maximized ? "Restore" : "Maximize"} ${title}`}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onMaximize}
            >
              {maximized ? "[]" : "[]"}
            </button>
          ) : null}
          {onClose ? (
            <button
              type="button"
              className="retro-window-action"
              aria-label={`Close ${title}`}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onClose}
            >
              x
            </button>
          ) : null}
        </div>
      </header>
      <div className="retro-window-inner m-1">{children}</div>
    </section>
  );
}
