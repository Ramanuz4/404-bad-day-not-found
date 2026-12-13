export type SurpriseType = "message" | "challenge" | "reminder" | "fact";

export type Surprise = {
  type: SurpriseType;
  text: string;
};

export const surprises: Surprise[] = [
  { type: "message", text: "You have survived every confusing screen this system has shown you." },
  { type: "challenge", text: "Find three objects in the room that are the color blue." },
  { type: "reminder", text: "You are allowed to pause before responding." },
  { type: "fact", text: "Octopuses have three hearts, but none of them operate a help desk." },
  { type: "message", text: "A tiny round of applause is appropriate right now." },
  { type: "challenge", text: "Invent an unnecessary title for your current chair." },
  { type: "reminder", text: "A lower volume is sometimes exactly the right volume." },
  { type: "fact", text: "Bananas are berries, which makes this system scientifically curious." },
  { type: "message", text: "Your bad-day software has been politely removed." },
  { type: "challenge", text: "Stand up and stretch both arms as if reaching for a virtual high-five." },
];
