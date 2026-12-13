export type DiagnosticReport = {
  title: string;
  brainUsage: number;
  unnecessaryThoughts: number;
  potatoCount: string;
  warning: string;
  recommendation: string;
};

export const diagnosticReports: DiagnosticReport[] = [
  {
    title: "Unusually Okay",
    brainUsage: 97,
    unnecessaryThoughts: 482,
    potatoCount: "Unknown",
    warning: "Motivation.exe is not responding.",
    recommendation: "Try snacks, stretching, and one complete exhale.",
  },
  {
    title: "Suspiciously Wholesome",
    brainUsage: 72,
    unnecessaryThoughts: 163,
    potatoCount: "Exactly enough",
    warning: "Minor heroism detected in background processes.",
    recommendation: "Continue existing; no heroic action required.",
  },
  {
    title: "Peak Potato Mode",
    brainUsage: 38,
    unnecessaryThoughts: 804,
    potatoCount: "Six-ish",
    warning: "Task pressure exceeds couch capacity.",
    recommendation: "Lower the stakes and schedule a dramatic snack.",
  },
  {
    title: "Mood Buffer Overflow",
    brainUsage: 88,
    unnecessaryThoughts: 221,
    potatoCount: "Still counting",
    warning: "Too much pretending to have it all figured out.",
    recommendation: "Close three imaginary tabs and drink some water.",
  },
];
