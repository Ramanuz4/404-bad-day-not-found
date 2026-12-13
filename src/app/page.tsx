"use client";

import { useEffect, useState } from "react";
import { Monitor } from "lucide-react";
import { DesktopEnvironment } from "@/components/desktop/DesktopEnvironment";
import { RetroProgress } from "@/components/ui/RetroProgress";
import { RetroButton } from "@/components/ui/RetroButton";

const bootMessages = [
  "Starting 404 OS...",
  "Checking for bad days...",
  "Clearing unnecessary worries...",
  "Loading wholesome distractions...",
  "Finding absolutely nothing...",
  "Desktop ready.",
];

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [booted, setBooted] = useState(false);
  const [shutdownStage, setShutdownStage] = useState<"desktop" | "shutting-down" | "off">("desktop");

  useEffect(() => {
    if (booted || shutdownStage !== "desktop") return;

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 2, 100);
        if (next === 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setBooted(true), 450);
        }
        return next;
      });
    }, 90);

    return () => window.clearInterval(timer);
  }, [booted, shutdownStage]);

  const messageIndex = Math.min(
    bootMessages.length - 1,
    Math.floor(progress / (100 / bootMessages.length)),
  );

  const skipBoot = () => {
    setProgress(100);
    window.setTimeout(() => setBooted(true), 100);
  };

  const reboot = () => {
    setProgress(0);
    setBooted(false);
    setShutdownStage("desktop");
  };

  const shutdown = () => {
    setShutdownStage("shutting-down");
  };

  useEffect(() => {
    if (shutdownStage !== "shutting-down") return;
    const timer = window.setTimeout(() => setShutdownStage("off"), 1800);
    return () => window.clearTimeout(timer);
  }, [shutdownStage]);

  if (shutdownStage === "shutting-down") {
    return (
      <main className="shutdown-screen" aria-live="polite">
        <section className="shutdown-panel">
          <p>404 OS is closing applications...</p>
          <div className="shutdown-progress" aria-label="Saving progress">
            <span />
          </div>
          <p>Saving local progress</p>
        </section>
      </main>
    );
  }

  if (shutdownStage === "off") {
    return (
      <main className="shutdown-screen">
        <section className="shutdown-panel shutdown-off">
          <Monitor size={32} aria-hidden="true" />
          <h1>It is now safe to feel okay.</h1>
          <p>No bad days were found or saved.</p>
          <RetroButton type="button" onClick={reboot}>Restart 404 OS</RetroButton>
        </section>
      </main>
    );
  }

  if (booted) {
    return (
      <DesktopEnvironment onReboot={reboot} onShutdown={shutdown} />
    );
  }

  return (
    <main className="boot-screen">
      <button
        type="button"
        className="boot-skip"
        onClick={skipBoot}
        aria-label="Skip startup sequence"
      >
        Skip
      </button>

      <section className="boot-console" aria-label="Operating system startup">
        <div className="boot-brand">
          <div className="boot-pixel-icon" aria-hidden="true">
            <Monitor size={34} />
          </div>
          <div>
            <p className="boot-brand-small">404 Industries presents</p>
            <h1>404 OS</h1>
            <p className="boot-brand-version">Version 98.404</p>
          </div>
        </div>

        <div className="boot-status" aria-live="polite">
          <p>{bootMessages[messageIndex]}</p>
          <RetroProgress value={progress} label="Starting system" />
        </div>

        <p className="boot-hint">Press Skip to begin immediately</p>
      </section>
    </main>
  );
}
