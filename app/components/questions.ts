export type Trait =
  | "curiosity"
  | "leadership"
  | "confidence"
  | "purpose"
  | "risk";

export interface Option {
  text: string;
  reflection: string;
  scores: Partial<Record<Trait, number>>;
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "When was the last time you felt genuinely excited about learning something?",
    options: [
      {
        text: "Last few months",
        reflection: "Curiosity is still alive. That's a good sign.",
        scores: {
          curiosity: 3,
          confidence: 1,
        },
      },
      {
        text: "More than a year ago",
        reflection: "Sometimes we stop learning before we realize it.",
        scores: {
          curiosity: 2,
        },
      },
      {
        text: "I honestly don't remember",
        reflection: "That's more common than you think.",
        scores: {
          curiosity: 1,
        },
      },
    ],
  },

  {
    id: 2,
    question: "If nothing changed, where do you think you'd be three years from today?",
    options: [
      {
        text: "Doing work I don't enjoy",
        reflection: "You already know what you don't want.",
        scores: {
          purpose: 3,
          confidence: 1,
        },
      },
      {
        text: "Still figuring things out",
        reflection: "Most people spend years waiting for certainty.",
        scores: {
          purpose: 2,
        },
      },
      {
        text: "Exactly where I want to be",
        reflection: "Confidence is powerful—but so is reflection.",
        scores: {
          confidence: 3,
          purpose: 2,
        },
      },
    ],
  },

  {
    id: 3,
    question: "What scares you more?",
    options: [
      {
        text: "Making the wrong decision",
        reflection: "Perfection has delayed more dreams than failure.",
        scores: {
          risk: 1,
        },
      },
      {
        text: "Never making one",
        reflection: "Fear of standing still shapes many lives.",
        scores: {
          risk: 3,
          confidence: 2,
        },
      },
      {
        text: "Starting over",
        reflection: "Growth often begins where comfort ends.",
        scores: {
          risk: 2,
          confidence: 2,
        },
      },
    ],
  },

  {
    id: 4,
    question: "If money didn't matter, would you still choose your current career?",
    options: [
      {
        text: "Yes",
        reflection: "That's worth holding on to.",
        scores: {
          purpose: 3,
        },
      },
      {
        text: "Maybe",
        reflection: "Your hesitation says more than your answer.",
        scores: {
          purpose: 2,
        },
      },
      {
        text: "No",
        reflection: "Then perhaps you're chasing the wrong destination.",
        scores: {
          purpose: 1,
          curiosity: 1,
        },
      },
    ],
  },

  {
    id: 5,
    question: "What are you hoping an MBA will fix?",
    options: [
      {
        text: "Confidence",
        reflection: "Confidence grows from action, not degrees.",
        scores: {
          confidence: 3,
        },
      },
      {
        text: "Direction",
        reflection: "Direction comes before acceleration.",
        scores: {
          purpose: 3,
        },
      },
      {
        text: "Career Growth",
        reflection: "Growth starts with clarity.",
        scores: {
          leadership: 2,
          confidence: 2,
        },
      },
      {
        text: "Everything",
        reflection: "No degree fixes everything—but clarity changes everything.",
        scores: {
          curiosity: 2,
          purpose: 2,
        },
      },
    ],
  },

  {
    id: 6,
    question: "Imagine yourself three years ahead. What would make you proud?",
    options: [
      {
        text: "Leading people",
        reflection: "Leadership begins long before the title.",
        scores: {
          leadership: 3,
          confidence: 2,
        },
      },
      {
        text: "Building something",
        reflection: "Creating is one of the bravest choices.",
        scores: {
          leadership: 2,
          risk: 3,
        },
      },
      {
        text: "Financial freedom",
        reflection: "Money gives options—not purpose.",
        scores: {
          purpose: 2,
          confidence: 1,
        },
      },
      {
        text: "Knowing I tried",
        reflection: "That answer tells me everything.",
        scores: {
          curiosity: 2,
          risk: 2,
          leadership: 1,
        },
      },
    ],
  },
];