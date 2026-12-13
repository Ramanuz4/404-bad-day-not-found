export type RepairItem = {
  id: "laugh" | "cat" | "music" | "sunshine" | "chaos" | "rest";
  label: string;
  shortLabel: string;
};

export const repairItems: RepairItem[] = [
  { id: "laugh", label: "Laugh.exe", shortLabel: "Laugh" },
  { id: "cat", label: "Cat.exe", shortLabel: "Cats" },
  { id: "music", label: "Music.exe", shortLabel: "Music" },
  { id: "sunshine", label: "Sunshine.exe", shortLabel: "Sun" },
  { id: "chaos", label: "Chaos.exe", shortLabel: "Chaos" },
  { id: "rest", label: "Rest.exe", shortLabel: "Rest" },
];

export const repairContent = {
  laugh: [
    "My to-do list and I have an excellent relationship. It gives me tasks and I give it fear.",
    "I asked the computer for a break. It opened 47 background processes.",
    "The best part of a bad day is discovering it was just a browser tab that needed closing.",
    "I have 100% confidence in this system. It has 98% of the evidence.",
  ],
  cat: [
    { art: "/(=^.^=)\\", caption: "Senior nap technician reporting for duty." },
    { art: "/\\_/\\\n( o.o )\n > ^ <", caption: "Currently monitoring the snack drawer." },
    { art: "(^._.^)\n   ~", caption: "Approved all required purrs." },
  ],
  sunshine: [
    "The system has detected an excellent opportunity to go gently.",
    "You do not need to solve every problem before lunch.",
    "Small progress is still progress, even when it arrives in software-update speed.",
    "A quiet minute counts as a productive minute when it restores the operator.",
  ],
  chaos: [
    "The toaster has joined the network and refuses to explain itself.",
    "A tiny moon has been found behind the recycle bin.",
    "Important update: the office plants have formed a committee.",
    "Error 404: Order of operations not found. Proceed with snacks.",
  ],
  rest: [
    "Close your eyes for ten seconds. The desktop can wait.",
    "Unclench your jaw, drop your shoulders, and breathe out slowly.",
    "Look at something distant. Let your attention become wide instead of tight.",
    "Take a water break. This is a system requirement, not a reward.",
  ],
};
