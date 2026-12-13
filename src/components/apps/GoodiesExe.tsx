"use client";

import { useState } from "react";
import { Sparkles, Shuffle } from "lucide-react";
import { RetroButton } from "@/components/ui/RetroButton";
import { goodies } from "@/data/goodies";

export function GoodiesExe() {
  const [index, setIndex] = useState(0);
  const goodie = goodies[index];

  const chooseNext = () => {
    setIndex((current) => {
      if (goodies.length <= 1) return 0;
      let next = current;
      while (next === current) next = Math.floor(Math.random() * goodies.length);
      return next;
    });
  };

  return (
    <div className="goodies-app">
      <div className="goodies-card" aria-live="polite">
        <div className="goodies-card-icon" aria-hidden="true">
          <Sparkles size={24} />
        </div>
        <p className="goodies-type">{goodie.type}</p>
        <h2>{goodie.title}</h2>
        <p className="goodies-text">{goodie.text}</p>
      </div>
      <div className="goodies-actions">
        <RetroButton type="button" onClick={chooseNext}>
          <span className="flex items-center gap-2">
            <Shuffle size={14} aria-hidden="true" />
            Draw another
          </span>
        </RetroButton>
      </div>
    </div>
  );
}
