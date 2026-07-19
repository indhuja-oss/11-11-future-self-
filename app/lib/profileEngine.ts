export type Trait =
  | "leadership"
  | "confidence"
  | "curiosity"
  | "purpose"
  | "risk";

export interface Profile {
  leadership: number;
  confidence: number;
  curiosity: number;
  purpose: number;
  risk: number;
}

export interface FutureResult {
  primaryTrait: Trait;
  secondaryTrait: Trait;
  primaryScore: number;
  secondaryScore: number;
  confidence: number;

  archetype: {
    title: string;
    subtitle: string;
  };

  analysis: string;
  hiddenStrength: string;

  strengths: string[];

  blindSpot: string;

  timeline: string[];

  prediction: {
    timeline: string;
    text: string;
  };
}

export function buildFutureProfile(
  profile: Profile
): FutureResult {
  const sorted = Object.entries(profile).sort(
    (a, b) => b[1] - a[1]
  );

  const primaryTrait = sorted[0][0] as Trait;
  const secondaryTrait = sorted[1][0] as Trait;

  const primaryScore = sorted[0][1];
  const secondaryScore = sorted[1][1];

  const confidence = Math.min(
    99,
    Math.max(
      82,
      85 + (primaryScore - secondaryScore) * 3
    )
  );

  const data: Record<Trait, Omit<
    FutureResult,
    | "primaryTrait"
    | "secondaryTrait"
    | "primaryScore"
    | "secondaryScore"
    | "confidence"
  >> = {
    leadership: {
      archetype: {
        title: "The Leader",
        subtitle:
          "You naturally inspire people to move forward."
      },

      analysis:
        "You instinctively take ownership and enjoy helping people succeed.",

      hiddenStrength:
        "People trust your judgement even before you notice it.",

      strengths: [
        "Leadership",
        "Communication",
        "Ownership",
        "Influence"
      ],

      blindSpot:
        "You sometimes carry too much responsibility yourself.",

      timeline: [
        "Lead your first major project.",
        "Become the team's trusted voice.",
        "Mentor others.",
        "Lead meaningful change."
      ],

      prediction: {
        timeline: "3–5 Years",
        text:
          "You'll naturally move into leadership because people rely on your judgement."
      }
    },

    curiosity: {
      archetype: {
        title: "The Builder",
        subtitle:
          "You grow through learning and continuous improvement."
      },

      analysis:
        "Your curiosity pushes you to constantly evolve.",

      hiddenStrength:
        "You absorb new ideas remarkably quickly.",

      strengths: [
        "Fast learner",
        "Creative",
        "Adaptable",
        "Growth mindset"
      ],

      blindSpot:
        "Too many ideas can sometimes delay action.",

      timeline: [
        "Discover a new passion.",
        "Develop valuable expertise.",
        "Become known for your ideas.",
        "Turn curiosity into mastery."
      ],

      prediction: {
        timeline: "3–5 Years",
        text:
          "Your commitment to learning will create opportunities others never notice."
      }
    },

    confidence: {
      archetype: {
        title: "The Challenger",
        subtitle:
          "You believe in yourself before others do."
      },

      analysis:
        "Confidence allows you to move while others hesitate.",

      hiddenStrength:
        "You recover quickly from setbacks.",

      strengths: [
        "Self-belief",
        "Bold decisions",
        "Resilience",
        "Independence"
      ],

      blindSpot:
        "Occasionally slow down and consider alternative viewpoints.",

      timeline: [
        "Take bigger opportunities.",
        "Build influence.",
        "Earn trust.",
        "Lead confidently."
      ],

      prediction: {
        timeline: "3–5 Years",
        text:
          "Your confidence will help you achieve goals many avoid."
      }
    },

    purpose: {
      archetype: {
        title: "The Visionary",
        subtitle:
          "You care about meaningful long-term impact."
      },

      analysis:
        "Purpose guides nearly every important decision you make.",

      hiddenStrength:
        "Your consistency compounds over time.",

      strengths: [
        "Discipline",
        "Focus",
        "Patience",
        "Integrity"
      ],

      blindSpot:
        "Remember to celebrate progress, not just the destination.",

      timeline: [
        "Clarify your mission.",
        "Build momentum.",
        "Create impact.",
        "Leave a legacy."
      ],

      prediction: {
        timeline: "3–5 Years",
        text:
          "Your long-term thinking will produce meaningful success."
      }
    },

    risk: {
      archetype: {
        title: "The Explorer",
        subtitle:
          "You grow by embracing uncertainty."
      },

      analysis:
        "You're comfortable stepping into the unknown.",

      hiddenStrength:
        "You adapt faster than most people.",

      strengths: [
        "Courage",
        "Adaptability",
        "Initiative",
        "Opportunity seeking"
      ],

      blindSpot:
        "Not every opportunity deserves your energy.",

      timeline: [
        "Take a bold step.",
        "Find unexpected success.",
        "Grow through challenge.",
        "Create your own path."
      ],

      prediction: {
        timeline: "3–5 Years",
        text:
          "Calculated risks will become one of your greatest advantages."
      }
    }
  };

  return {
    primaryTrait,
    secondaryTrait,
    primaryScore,
    secondaryScore,
    confidence,
    ...data[primaryTrait]
  };
}