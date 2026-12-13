export type GoodieType = "joke" | "fact" | "message" | "challenge";

export type Goodie = {
  type: GoodieType;
  title: string;
  text: string;
};

export const goodies: Goodie[] = [
  { type: "joke", title: "Desktop Joke", text: "Why did the window take a nap? It needed to minimize stress." },
  { type: "fact", title: "Tiny Fact", text: "A group of flamingos is called a flamboyance." },
  { type: "message", title: "Cute Signal", text: "There is a 99.7% chance you deserve a snack." },
  { type: "challenge", title: "Micro Quest", text: "Send one appreciative thought to the next person you meet." },
  { type: "joke", title: "Terminal Joke", text: "The computer kept its cool. It had plenty of fans." },
  { type: "fact", title: "Tiny Fact", text: "Wombat droppings are cube-shaped." },
  { type: "message", title: "Cute Signal", text: "You have been approved for a completely ordinary excellent moment." },
  { type: "challenge", title: "Micro Quest", text: "Name five things that are on your desk without looking." },
];
