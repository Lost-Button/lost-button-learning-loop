export interface LectureTopic {
  id: string;
  name: string;
  shortName: string;
  signals: number;
  share: number;
  note: string;
}

export type ExplanationStyle = "Beginner" | "Analogy-based" | "Exam-oriented";

export const sessionCode = "OS-241";
export const sessionTitle = "Operating Systems: Process Management";

export const topics: LectureTopic[] = [
  {
    id: "scheduling",
    name: "Process Scheduling",
    shortName: "Scheduling",
    signals: 18,
    share: 31,
    note: "Choosing which process gets CPU time next",
  },
  {
    id: "deadlocks",
    name: "Deadlocks",
    shortName: "Deadlocks",
    signals: 15,
    share: 26,
    note: "When processes wait on each other forever",
  },
  {
    id: "semaphores",
    name: "Semaphores",
    shortName: "Semaphores",
    signals: 13,
    share: 22,
    note: "Coordinating access to shared resources",
  },
  {
    id: "memory",
    name: "Memory Management",
    shortName: "Memory",
    signals: 8,
    share: 14,
    note: "Giving each process the memory it needs",
  },
  {
    id: "pages",
    name: "Page Replacement",
    shortName: "Page replacement",
    signals: 4,
    share: 7,
    note: "Deciding which page leaves memory next",
  },
];

export const confusionTimeline = [
  { time: "9:00", signals: 4 },
  { time: "9:10", signals: 7 },
  { time: "9:20", signals: 5 },
  { time: "9:30", signals: 11 },
  { time: "9:40", signals: 8 },
  { time: "9:50", signals: 16 },
  { time: "10:00", signals: 12 },
  { time: "10:10", signals: 18 },
  { time: "10:20", signals: 10 },
  { time: "10:30", signals: 6 },
];

export const classroomActivity = [
  { topic: "Process Scheduling", detail: "More students asked for another example", time: "2 min ago", kind: "signal" },
  { topic: "Deadlocks", detail: "A new explanation was opened", time: "6 min ago", kind: "learn" },
  { topic: "Semaphores", detail: "Confusion signal received", time: "11 min ago", kind: "signal" },
  { topic: "Memory Management", detail: "Class revisited the last slide", time: "18 min ago", kind: "revision" },
];

export const professorInsights = [
  {
    title: "Start with a visual queue",
    text: "Process Scheduling has the most signals. A short animation comparing FCFS and Round Robin could make the handoff clearer.",
    tag: "Process Scheduling",
  },
  {
    title: "Revisit resource order",
    text: "Deadlocks and Semaphores are both trending. Connect the four deadlock conditions to one shared-resource example.",
    tag: "Deadlocks",
  },
  {
    title: "Check understanding before moving on",
    text: "Signals eased after the page-replacement walkthrough. A one-question recap can confirm the idea stuck.",
    tag: "Page Replacement",
  },
];

export const explanationSamples: Record<ExplanationStyle, { paragraphs: string[]; example: string; terms: string[] }> = {
  Beginner: {
    paragraphs: [
      "Process scheduling is how an operating system decides which program gets to use the processor next. Many programs may be ready at once, but the CPU can only work on one task at a time.",
      "The scheduler gives each ready process a turn. A good schedule keeps the computer responsive while making sure no process waits too long.",
    ],
    example: "Think of a single checkout lane: the scheduler is the person deciding who steps up next and how long each turn lasts.",
    terms: ["Ready queue", "Time slice", "Context switch"],
  },
  "Analogy-based": {
    paragraphs: [
      "Imagine the CPU as a busy kitchen with one chef and several meal tickets. The process scheduler is the head chef deciding which order gets attention next.",
      "Some tickets are served in arrival order, while others are revisited in short turns. Switching orders has a small cost, so the chef balances fairness with speed.",
    ],
    example: "Round Robin is like giving every table a short turn with the chef, then circling back so nobody is ignored.",
    terms: ["Meal ticket = process", "Turn = time slice", "Switching orders = context switch"],
  },
  "Exam-oriented": {
    paragraphs: [
      "Process scheduling selects a process from the ready queue and allocates CPU time according to a scheduling policy. Key goals include CPU utilization, throughput, turnaround time, waiting time, and response time.",
      "For a comparison question, define the policy, state whether it is preemptive, then evaluate its trade-offs. Round Robin improves response time for interactive tasks but can add context-switch overhead.",
    ],
    example: "If a question asks why Round Robin suits time-sharing systems, mention bounded waiting and responsiveness, then note that a very small quantum increases switching overhead.",
    terms: ["Preemption", "Turnaround time", "Time quantum"],
  },
};

export const quizQuestions = [
  {
    prompt: "What does the process scheduler choose?",
    options: ["The next process to use the CPU", "The size of the hard drive", "The network password"],
    answer: 0,
  },
  {
    prompt: "In Round Robin, what does each ready process receive?",
    options: ["A permanent CPU", "A short time slice", "A separate operating system"],
    answer: 1,
  },
  {
    prompt: "What can become costly when the time quantum is too small?",
    options: ["Context switching", "File naming", "Screen brightness"],
    answer: 0,
  },
];