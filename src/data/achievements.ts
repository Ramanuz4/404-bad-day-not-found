export type AchievementId =
  | "first-boot"
  | "app-explorer"
  | "terminal-user"
  | "arcade-player"
  | "developer"
  | "konami";

export type Achievement = {
  id: AchievementId;
  title: string;
  description: string;
};

export const achievements: Achievement[] = [
  { id: "first-boot", title: "Bad-Day Free", description: "Completed the startup sequence." },
  { id: "app-explorer", title: "Window Hopper", description: "Opened three different applications." },
  { id: "terminal-user", title: "Prompt Pal", description: "Used Terminal.exe." },
  { id: "arcade-player", title: "High Score Hopeful", description: "Opened the arcade." },
  { id: "developer", title: "Developer Mode", description: "Found the hidden desktop logo." },
  { id: "konami", title: "Secret Sequence", description: "Entered the Konami code." },
];
