"use client";

import { useState } from "react";
import { Cat, Coffee, Laugh, Music, Shuffle, Sun, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { RetroButton } from "@/components/ui/RetroButton";
import { repairContent, repairItems, type RepairItem } from "@/data/repairShop";

const modeIcons: Record<RepairItem["id"], LucideIcon> = {
  laugh: Laugh,
  cat: Cat,
  music: Music,
  sunshine: Sun,
  chaos: Zap,
  rest: Coffee,
};

export function RepairShopExe() {
  const [mode, setMode] = useState<RepairItem["id"]>("laugh");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const chooseMode = (nextMode: RepairItem["id"]) => {
    setMode(nextMode);
    setSelectedIndex(0);
  };

  const shuffle = () => {
    const length =
      mode === "laugh"
        ? repairContent.laugh.length
        : mode === "cat"
          ? repairContent.cat.length
          : mode === "sunshine"
            ? repairContent.sunshine.length
            : mode === "chaos"
              ? repairContent.chaos.length
              : repairContent.rest.length;
    setSelectedIndex((index) => {
      if (length <= 1) return 0;
      let next = index;
      while (next === index) next = Math.floor(Math.random() * length);
      return next;
    });
  };

  const modeLabel = repairItems.find((item) => item.id === mode)?.label ?? "Laugh.exe";
  const ModeIcon = modeIcons[mode];

  return (
    <div className="repair-app">
      <nav className="repair-tabs" aria-label="Repair Shop programs">
        {repairItems.map((item) => {
          const Icon = modeIcons[item.id];
          return (
            <button
              type="button"
              key={item.id}
              className={mode === item.id ? "is-active" : ""}
              aria-pressed={mode === item.id}
              onClick={() => chooseMode(item.id)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      <div className="repair-display" aria-live="polite">
        <div className="repair-display-icon" aria-hidden="true">
          <ModeIcon size={30} />
        </div>
        <div className="repair-display-content">
          <p className="repair-kicker">{modeLabel}</p>

          {mode === "laugh" ? (
            <p className="repair-message">{repairContent.laugh[selectedIndex % repairContent.laugh.length]}</p>
          ) : null}

          {mode === "cat" ? (
            <div className="repair-cat">
              <pre>{repairContent.cat[selectedIndex % repairContent.cat.length].art}</pre>
              <p>{repairContent.cat[selectedIndex % repairContent.cat.length].caption}</p>
            </div>
          ) : null}

          {mode === "music" ? (
            <div className="repair-message">
              <p>Pick a feel-good playlist and let the system handle the rhythm.</p>
              <a
                className="retro-button repair-link"
                href="https://open.spotify.com/playlist/37i9dQZF1DX3rxVfibe1L0"
                target="_blank"
                rel="noreferrer"
              >
                Open Mood Booster
              </a>
            </div>
          ) : null}

          {mode === "sunshine" ? (
            <p className="repair-message">
              {repairContent.sunshine[selectedIndex % repairContent.sunshine.length]}
            </p>
          ) : null}

          {mode === "chaos" ? (
            <p className="repair-message repair-chaos">
              {repairContent.chaos[selectedIndex % repairContent.chaos.length]}
            </p>
          ) : null}

          {mode === "rest" ? (
            <p className="repair-message">
              {repairContent.rest[selectedIndex % repairContent.rest.length]}
            </p>
          ) : null}
        </div>
      </div>

      {mode !== "music" ? (
        <div className="repair-actions">
          <RetroButton type="button" onClick={shuffle}>
            <span className="flex items-center gap-2">
              <Shuffle size={14} aria-hidden="true" />
              Next
            </span>
          </RetroButton>
        </div>
      ) : null}
    </div>
  );
}
