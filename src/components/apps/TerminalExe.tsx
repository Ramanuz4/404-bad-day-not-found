"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

type TerminalLine = {
  command?: string;
  output: string[];
};

const commandResponses: Record<string, string[]> = {
  help: [
    "Available: help, about, diagnostics, joke, surprise, games, clear, credits",
  ],
  about: [
    "404 OS 98.404 - an operating system that refuses to locate a bad day.",
  ],
  diagnostics: [
    "Launching diagnostic vibes...",
    "Open Diagnostics.exe from the desktop for the full scanner.",
  ],
  joke: [
    "Why did the cursor get promoted? It always knew where to point.",
  ],
  surprise: [
    "Open Surprise.exe to receive a legally safe amount of wonder.",
  ],
  games: [
    "Arcade.exe contains games. Some are simple. None require a graphics card.",
  ],
  credits: [
    "404 Industries: software, snacks, and suspiciously good intentions.",
  ],
};

export function TerminalExe() {
  const [input, setInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commands, setCommands] = useState<string[]>([]);
  const [lines, setLines] = useState<TerminalLine[]>([
    { output: ["404 OS Terminal [Version 98.404]", "Type 'help' for a list of commands."] },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const submitCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;

    setCommands((current) => [...current, command]);
    setHistoryIndex(-1);
    setInput("");

    if (command === "clear") {
      setLines([]);
      return;
    }

    const output =
      commandResponses[command] ??
      [
        `Unknown command: '${command}'.`,
        "The system interprets this as a request for a snack.",
      ];
    setLines((current) => [...current, { command, output }]);
  };

  const recallHistory = (direction: "up" | "down") => {
    if (commands.length === 0) return;
    const nextIndex =
      direction === "up"
        ? Math.min(commands.length - 1, historyIndex + 1)
        : Math.max(-1, historyIndex - 1);
    setHistoryIndex(nextIndex);
    setInput(nextIndex === -1 ? "" : commands[commands.length - 1 - nextIndex]);
  };

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-output" aria-live="polite" aria-label="Terminal output">
        {lines.map((line, lineIndex) => (
          <div key={`${lineIndex}-${line.command ?? "header"}`}>
            {line.command ? <div className="terminal-command">C:\404&gt; {line.command}</div> : null}
            {line.output.map((output, outputIndex) => (
              <div className="terminal-output-line" key={`${lineIndex}-${outputIndex}`}>
                {output}
              </div>
            ))}
          </div>
        ))}
      </div>
      <form className="terminal-form" onSubmit={submitCommand}>
        <label htmlFor="terminal-input">C:\404&gt;</label>
        <input
          ref={inputRef}
          id="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowUp") {
              event.preventDefault();
              recallHistory("up");
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              recallHistory("down");
            }
          }}
          autoComplete="off"
          spellCheck={false}
          aria-label="Terminal command"
        />
      </form>
    </div>
  );
}
