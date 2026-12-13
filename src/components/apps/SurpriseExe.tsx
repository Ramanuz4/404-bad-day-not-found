"use client";

import { useState } from "react";
import { Gift, Shuffle } from "lucide-react";
import { RetroButton } from "@/components/ui/RetroButton";
import { surprises, type Surprise } from "@/data/surprises";

const typeLabels: Record<Surprise["type"], string> = {
  message: "Wholesome Message",
  challenge: "Tiny Challenge",
  reminder: "Gentle Reminder",
  fact: "Random Fact",
};

export function SurpriseExe() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const surprise = surprises[index];

  const reveal = () => {
    setIndex((current) => {
      if (surprises.length <= 1) return 0;
      let next = current;
      while (next === current) next = Math.floor(Math.random() * surprises.length);
      return next;
    });
    setRevealed(true);
  };

  return (
    <div className="surprise-app">
      <div className="surprise-stage" aria-live="polite">
        <div className={`surprise-box ${revealed ? "is-revealed" : ""}`}>
          <Gift size={revealed ? 26 : 34} aria-hidden="true" />
          {revealed ? (
            <div className="surprise-content">
              <p>{typeLabels[surprise.type]}</p>
              <h2>{surprise.text}</h2>
            </div>
          ) : (
            <p>Unknown surprise detected</p>
          )}
        </div>
      </div>
      <div className="surprise-actions">
        <RetroButton type="button" onClick={reveal}>
          <span className="flex items-center gap-2">
            <Shuffle size={14} aria-hidden="true" />
            {revealed ? "Surprise me again" : "Reveal surprise"}
          </span>
        </RetroButton>
      </div>
    </div>
  );
}
