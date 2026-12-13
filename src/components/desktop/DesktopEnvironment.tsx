"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  Activity,
  Gamepad2,
  Gift,
  Monitor,
  Power,
  Terminal,
  Wrench,
  FileText,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { RetroWindow } from "@/components/ui/RetroWindow";
import { DiagnosticsExe } from "@/components/apps/DiagnosticsExe";
import { RepairShopExe } from "@/components/apps/RepairShopExe";
import { SurpriseExe } from "@/components/apps/SurpriseExe";
import { GoodiesExe } from "@/components/apps/GoodiesExe";
import { TerminalExe } from "@/components/apps/TerminalExe";
import { ReadmeExe } from "@/components/apps/ReadmeExe";
import { ArcadeExe } from "@/components/apps/ArcadeExe";
import { achievements, type AchievementId } from "@/data/achievements";
import { readStringArray, writeStringArray } from "@/lib/storage";

type DesktopIcon = {
  id: string;
  label: string;
  icon: LucideIcon;
  accent: string;
};

const desktopIcons: DesktopIcon[] = [
  { id: "diagnostics", label: "Diagnostics.exe", icon: Activity, accent: "#fff06a" },
  { id: "arcade", label: "Arcade.exe", icon: Gamepad2, accent: "#9cdcff" },
  { id: "repair", label: "Repair Shop.exe", icon: Wrench, accent: "#ffb58c" },
  { id: "surprise", label: "Surprise.exe", icon: Gift, accent: "#f5a8d0" },
  { id: "goodies", label: "Goodies.exe", icon: Sparkles, accent: "#ffd76a" },
  { id: "terminal", label: "Terminal.exe", icon: Terminal, accent: "#86d58a" },
  { id: "readme", label: "Readme.txt", icon: FileText, accent: "#ffffff" },
];

type DesktopEnvironmentProps = {
  onReboot: () => void;
  onShutdown: () => void;
};

type WindowState = {
  id: string;
  label: string;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  z: number;
};

export function DesktopEnvironment({ onReboot, onShutdown }: DesktopEnvironmentProps) {
  const [startOpen, setStartOpen] = useState(false);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [unlocked, setUnlocked] = useState<string[]>(() => readStringArray("404-achievements"));
  const [achievementNotice, setAchievementNotice] = useState("");
  const [idle, setIdle] = useState(false);
  const [secretClickCount, setSecretClickCount] = useState(0);
  const idleTimer = useRef<number | null>(null);
  const konamiIndex = useRef(0);
  const topZ = useRef(10);
  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => setNow(new Date()), 0);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const resetIdle = () => {
      setIdle(false);
      if (idleTimer.current !== null) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setIdle(true), 45000);
    };
    resetIdle();
    window.addEventListener("pointerdown", resetIdle);
    window.addEventListener("keydown", resetIdle);
    return () => {
      window.removeEventListener("pointerdown", resetIdle);
      window.removeEventListener("keydown", resetIdle);
      if (idleTimer.current !== null) window.clearTimeout(idleTimer.current);
    };
  }, []);

  const unlock = useCallback((id: AchievementId) => {
    if (unlocked.includes(id)) return;
    const achievement = achievements.find((item) => item.id === id);
    if (!achievement) return;
    const next = [...unlocked, id];
    setUnlocked(next);
    writeStringArray("404-achievements", next);
    setAchievementNotice(achievement.title);
  }, [unlocked]);

  useEffect(() => {
    const sequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    const handleKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const current = konamiIndex.current;
      const next = key === sequence[current] ? current + 1 : key === sequence[0] ? 1 : 0;
      if (next === sequence.length) {
        unlock("konami");
        setSecretClickCount(99);
        konamiIndex.current = 0;
      } else {
        konamiIndex.current = next;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [unlock]);

  const openApp = (label: string) => {
    const existing = windows.find((window) => window.label === label);
    topZ.current += 1;
    if (existing) {
      setWindows((current) =>
        current.map((window) =>
          window.id === existing.id
            ? { ...window, minimized: false, z: topZ.current }
            : window,
        ),
      );
      setActiveWindowId(existing.id);
    } else {
      const app = desktopIcons.find((item) => item.label === label);
      const id = app?.id ?? label;
      const index = windows.length;
      setWindows((current) => [
        ...current,
        {
          id,
          label,
          minimized: false,
          maximized: false,
          x: 12 + (index % 4) * 16,
          y: 54 + (index % 4) * 18,
          z: topZ.current,
        },
      ]);
      setActiveWindowId(id);
    }
    if (label === "Terminal.exe") unlock("terminal-user");
    if (label === "Arcade.exe") unlock("arcade-player");
    if (windows.length >= 2) unlock("app-explorer");
    setStartOpen(false);
  };

  const bringToFront = (id: string) => {
    topZ.current += 1;
    setActiveWindowId(id);
    setWindows((current) =>
      current.map((window) => (window.id === id ? { ...window, z: topZ.current } : window)),
    );
  };

  const closeWindow = (id: string) => {
    setWindows((current) => current.filter((window) => window.id !== id));
    setActiveWindowId((current) => (current === id ? "" : current));
  };

  const minimizeWindow = (id: string) => {
    setWindows((current) =>
      current.map((window) => (window.id === id ? { ...window, minimized: true } : window)),
    );
    setActiveWindowId("");
  };

  const toggleMaximize = (id: string) => {
    bringToFront(id);
    setWindows((current) =>
      current.map((window) =>
        window.id === id ? { ...window, maximized: !window.maximized } : window,
      ),
    );
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>, id: string) => {
    if (event.button !== 0) return;
    const windowElement = event.currentTarget.closest<HTMLElement>(".desktop-window");
    if (!windowElement) return;
    const rect = windowElement.getBoundingClientRect();
    dragRef.current = {
      id,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };
    bringToFront(id);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const shell = event.currentTarget.closest<HTMLElement>(".desktop-shell");
    if (!shell) return;
    const rect = shell.getBoundingClientRect();
    const maxX = Math.max(0, rect.width - 280);
    const maxY = Math.max(0, rect.height - 46);
    setWindows((current) =>
      current.map((window) =>
        window.id === drag.id
          ? {
              ...window,
              x: Math.min(Math.max(0, event.clientX - rect.left - drag.offsetX), maxX),
              y: Math.min(Math.max(0, event.clientY - rect.top - drag.offsetY), maxY),
            }
          : window,
      ),
    );
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  };

  const clockText = now
    ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "--:--";

  return (
    <main className="desktop-shell" aria-label="404 OS desktop">
      <button
        type="button"
        className="desktop-wallpaper-mark"
        aria-label="404 OS hidden logo"
        onClick={() => {
          const next = secretClickCount + 1;
          setSecretClickCount(next);
          if (next >= 5) {
            setSecretClickCount(0);
            unlock("developer");
          }
        }}
      >
        <Monitor size={48} />
        <span>404 OS</span>
      </button>

      <div className="desktop-icons" aria-label="Desktop applications">
        {desktopIcons.map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              className="desktop-icon"
              key={item.id}
              onClick={() => openApp(item.label)}
              aria-label={`Open ${item.label}`}
            >
              <span className="desktop-icon-image" style={{ backgroundColor: item.accent }}>
                <Icon size={26} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="desktop-icon-label">{item.label}</span>
            </button>
          );
        })}
        {unlocked.includes("developer") || unlocked.includes("konami") ? (
          <button
            type="button"
            className="desktop-icon"
            onClick={() => openApp("Secret.exe")}
            aria-label="Open Secret.exe"
          >
            <span className="desktop-icon-image" style={{ backgroundColor: "#ff5f7a" }}>
              <Sparkles size={26} aria-hidden="true" />
            </span>
            <span className="desktop-icon-label">Secret.exe</span>
          </button>
        ) : null}
      </div>

      {startOpen ? (
        <aside id="start-menu" className="start-menu" aria-label="Start menu">
          <div className="start-menu-banner">
            <span>404</span>
            <strong>OS</strong>
          </div>
          <div className="start-menu-items">
            {desktopIcons.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  className="start-menu-item"
                  key={item.id}
                  onClick={() => openApp(item.label)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button type="button" className="start-menu-item start-menu-shutdown" onClick={onReboot}>
              <Power size={18} aria-hidden="true" />
              <span>Reboot...</span>
            </button>
            <button type="button" className="start-menu-item" onClick={onShutdown}>
              <Power size={18} aria-hidden="true" />
              <span>Shut Down...</span>
            </button>
          </div>
        </aside>
      ) : null}

      {achievementNotice ? (
        <div className="achievement-notice" role="status">
          <strong>Achievement unlocked</strong>
          <span>{achievementNotice}</span>
          <button type="button" aria-label="Dismiss achievement" onClick={() => setAchievementNotice("")}>x</button>
        </div>
      ) : null}

      {idle ? (
        <div className="idle-character" aria-label="Idle desktop character">
          <span aria-hidden="true">^_^</span>
          <small>zZz</small>
        </div>
      ) : null}

      {windows.map((window) => {
        const app = desktopIcons.find((item) => item.label === window.label);
        const Icon = app?.icon ?? Monitor;
        return (
          <RetroWindow
            key={window.id}
            title={window.label}
            icon={<Icon size={16} aria-hidden="true" />}
            active={activeWindowId === window.id}
            minimized={window.minimized}
            maximized={window.maximized}
            className={`desktop-window ${window.maximized ? "is-maximized" : ""}`}
            style={
              window.maximized
                ? { zIndex: window.z }
                : {
                    zIndex: window.z,
                    left: window.x,
                    top: window.y,
                  }
            }
            onMouseDown={() => bringToFront(window.id)}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onMaximize={() => toggleMaximize(window.id)}
            onTitlePointerDown={(event) =>
              window.maximized ? undefined : startDrag(event, window.id)
            }
            onTitlePointerMove={moveDrag}
            onTitlePointerUp={endDrag}
          >
            {window.label === "Diagnostics.exe" ? (
              <DiagnosticsExe />
            ) : window.label === "Repair Shop.exe" ? (
              <RepairShopExe />
            ) : window.label === "Surprise.exe" ? (
              <SurpriseExe />
            ) : window.label === "Goodies.exe" ? (
              <GoodiesExe />
            ) : window.label === "Terminal.exe" ? (
              <TerminalExe />
            ) : window.label === "Readme.txt" ? (
              <ReadmeExe />
            ) : window.label === "Arcade.exe" ? (
              <ArcadeExe />
            ) : window.label === "Secret.exe" ? (
              <div className="secret-app">
                <div className="secret-screen">404: FOUND IT</div>
                <p>Developer bonus: a tiny hidden confidence game.</p>
                <button type="button" onClick={() => unlock("konami")}>Accept High-Five</button>
              </div>
            ) : (
              <div className="window-manager-content">
                <div className="window-manager-icon" aria-hidden="true">
                  <Icon size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">404 OS</p>
                  <h2 className="mt-1 text-base font-bold">{window.label}</h2>
                  <p className="mt-2 text-sm leading-6">
                    Application window ready.
                  </p>
                </div>
              </div>
            )}
          </RetroWindow>
        );
      })}

      <footer className="taskbar" aria-label="Taskbar">
        <button
          type="button"
          className={`start-button ${startOpen ? "is-pressed" : ""}`}
          aria-expanded={startOpen}
          aria-controls="start-menu"
          onClick={() => setStartOpen((open) => !open)}
        >
          <Monitor size={17} aria-hidden="true" />
          <strong>Start</strong>
        </button>
        <div className="taskbar-divider" aria-hidden="true" />
        {windows.map((window) => (
          <button
            type="button"
            key={window.id}
            className={`taskbar-app ${activeWindowId === window.id ? "is-active" : ""}`}
            onClick={() =>
              window.minimized
                ? openApp(window.label)
                : activeWindowId === window.id
                  ? minimizeWindow(window.id)
                  : bringToFront(window.id)
            }
          >
            {window.label}
          </button>
        ))}
        {windows.length === 0 ? <span className="taskbar-empty">404 OS</span> : null}
        <time className="taskbar-clock" dateTime={now?.toISOString()}>
          {clockText}
        </time>
      </footer>
    </main>
  );
}
