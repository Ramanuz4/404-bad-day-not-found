"use client";

import { useEffect, useRef, useState } from "react";
import { Gamepad2, RotateCcw } from "lucide-react";
import { RetroButton } from "@/components/ui/RetroButton";

type GameId = "catch" | "memory" | "bonk" | "npc";

const gameCards: { id: GameId; title: string; description: string }[] = [
  { id: "catch", title: "Catch the Happiness", description: "Tap falling joy before it lands." },
  { id: "memory", title: "Memory Match", description: "Pair four matching retro symbols." },
  { id: "bonk", title: "Bonk the Thoughts", description: "Hit 12 quick thoughts in 20 seconds." },
  { id: "npc", title: "NPC Showdown", description: "Rock, paper, or scissors." },
];

function CatchGame() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(20);
  const [position, setPosition] = useState({ x: 50, y: 18 });
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const restart = () => {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    setScore(0);
    setTime(20);
    setPosition({ x: 50, y: 18 });
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setTime((current) => {
        if (current <= 1) {
          setRunning(false);
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
          return 0;
        }
        return current - 1;
      });
      setPosition({
        x: 8 + Math.random() * 84,
        y: 12 + Math.random() * 62,
      });
    }, 650);
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, [running]);

  const catchJoy = () => {
    if (!running) return;
    setScore((current) => current + 1);
    setPosition({ x: 8 + Math.random() * 84, y: 12 + Math.random() * 62 });
  };

  return (
    <div className="arcade-game">
      <div className="game-scorebar"><span>Score: {score}</span><span>Time: {time}s</span></div>
      <div className="catch-field" aria-label="Catch the Happiness play field">
        {running ? (
          <button type="button" className="joy-target" style={{ left: `${position.x}%`, top: `${position.y}%` }} onClick={catchJoy} aria-label="Catch happiness">
            +
          </button>
        ) : (
          <div className="game-message">{time === 0 ? `Final score: ${score}` : "Ready for happiness?"}</div>
        )}
      </div>
      <RetroButton type="button" onClick={restart}>Start / Restart</RetroButton>
    </div>
  );
}

function MemoryGame() {
  const symbols = ["★", "♥", "!", "?"];
  const [cards, setCards] = useState(() => [...symbols, ...symbols].map((symbol, index) => ({ id: index, symbol, matched: false })));
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const restart = () => {
    setCards((current) => {
      const shuffled = [...current]
        .sort(() => Math.random() - 0.5)
        .map((card) => ({ ...card, matched: false }));
      return shuffled;
    });
    setOpen([]);
    setMoves(0);
  };

  const flip = (index: number) => {
    if (open.length === 2 || cards[index].matched || open.includes(index)) return;
    const next = [...open, index];
    setOpen(next);
    if (next.length === 2) {
      setMoves((current) => current + 1);
      const [first, second] = next;
      if (cards[first].symbol === cards[second].symbol) {
        setTimeout(() => {
          setCards((current) => current.map((card, cardIndex) => cardIndex === first || cardIndex === second ? { ...card, matched: true } : card));
          setOpen([]);
        }, 220);
      } else {
        setTimeout(() => setOpen([]), 650);
      }
    }
  };

  const complete = cards.every((card) => card.matched);
  return (
    <div className="arcade-game">
      <div className="game-scorebar"><span>Moves: {moves}</span><span>{complete ? "Complete!" : ""}</span></div>
      <div className="memory-grid">
        {cards.map((card, index) => (
          <button type="button" key={`${card.id}-${card.symbol}`} className={`memory-card ${open.includes(index) || card.matched ? "is-open" : ""}`} onClick={() => flip(index)} aria-label={open.includes(index) || card.matched ? card.symbol : "Hidden card"}>
            {open.includes(index) || card.matched ? card.symbol : "?"}
          </button>
        ))}
      </div>
      <RetroButton type="button" onClick={restart}>Restart</RetroButton>
    </div>
  );
}

function BonkGame() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(20);
  const [active, setActive] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const intervalRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
  }, []);

  const restart = () => {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    setScore(0);
    setTime(20);
    setActive(true);
    intervalRef.current = window.setInterval(() => {
      setTime((current) => {
        if (current <= 1) {
          setActive(false);
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
  };

  const bonk = () => {
    if (!active) return;
    setScore((current) => current + 1);
    setPosition({ x: 10 + Math.random() * 80, y: 15 + Math.random() * 65 });
  };

  return (
    <div className="arcade-game">
      <div className="game-scorebar"><span>Bonks: {score}</span><span>Time: {time}s</span></div>
      <div className="bonk-field">
        {active ? <button type="button" className="bonk-target" style={{ left: `${position.x}%`, top: `${position.y}%` }} onClick={bonk}>THINK</button> : <div className="game-message">{time === 0 ? `Final bonks: ${score}` : "Clear your thoughts!"}</div>}
      </div>
      <RetroButton type="button" onClick={restart}>Start / Restart</RetroButton>
    </div>
  );
}

function NpcGame() {
  const choices = ["Rock", "Paper", "Scissors"] as const;
  const [result, setResult] = useState("Choose an attack");
  const [wins, setWins] = useState(0);
  const [round, setRound] = useState(0);

  const play = (choice: (typeof choices)[number]) => {
    const npc = choices[(round + choices.indexOf(choice)) % choices.length];
    const win =
      (choice === "Rock" && npc === "Scissors") ||
      (choice === "Paper" && npc === "Rock") ||
      (choice === "Scissors" && npc === "Paper");
    const tie = choice === npc;
    setRound((current) => current + 1);
    if (win) setWins((current) => current + 1);
    setResult(tie ? `Tie: both chose ${npc}` : win ? `You win! NPC chose ${npc}` : `NPC wins: ${npc} beats ${choice}`);
  };

  const reset = () => {
    setWins(0);
    setRound(0);
    setResult("Choose an attack");
  };

  return (
    <div className="arcade-game">
      <div className="game-scorebar"><span>Wins: {wins}</span><span>Rounds: {round}</span></div>
      <div className="npc-display" aria-live="polite">{result}</div>
      <div className="npc-actions">
        {choices.map((choice) => <RetroButton type="button" key={choice} onClick={() => play(choice)}>{choice}</RetroButton>)}
      </div>
      <RetroButton type="button" onClick={reset}><RotateCcw size={14} /> Reset</RetroButton>
    </div>
  );
}

export function ArcadeExe() {
  const [game, setGame] = useState<GameId | null>(null);

  return (
    <div className="arcade-app">
      {game ? (
        <>
          <div className="arcade-backbar">
            <button type="button" onClick={() => setGame(null)}>← Arcade</button>
            <strong>{gameCards.find((item) => item.id === game)?.title}</strong>
          </div>
          {game === "catch" ? <CatchGame /> : null}
          {game === "memory" ? <MemoryGame /> : null}
          {game === "bonk" ? <BonkGame /> : null}
          {game === "npc" ? <NpcGame /> : null}
        </>
      ) : (
        <div className="arcade-launcher">
          <header className="arcade-header">
            <Gamepad2 size={28} aria-hidden="true" />
            <div><p>404 Entertainment Division</p><h2>Arcade.exe</h2></div>
          </header>
          <div className="arcade-grid">
            {gameCards.map((item) => (
              <button type="button" key={item.id} onClick={() => setGame(item.id)}>
                <span>{item.title.charAt(0)}</span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
