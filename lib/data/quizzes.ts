/**
 * lib/data/quizzes.ts — Theory Sync Quiz Seed Data
 *
 * 3 quizzes tied to rubric items flagged as "fail" or "needs improvement".
 * The TheorySyncModule pushes these to the student dashboard.
 *
 * Each quiz has exactly 5 questions with 4 options and one correct answer.
 * In production, questions are managed via CMS and matched to rubric items by instructors.
 */

export interface QuizQuestion {
  id: string;
  q: string;
  options: string[];
  correct: number; // 0-based index of the correct option
  explanation: string;
}

export interface Quiz {
  id: string;
  topic: string;
  trigger: string;       // rubric item id that triggers this quiz
  triggerCategory: string; // Human-readable category
  description: string;
  questions: QuizQuestion[];
}

export const quizzes: Quiz[] = [
  {
    id: "quiz-intersections",
    topic: "Right of Way at Intersections",
    trigger: "int-003",
    triggerCategory: "Intersections & Right of Way",
    description: "Your instructor noted some uncertainty at 4-way stops. Let's review the rules!",
    questions: [
      {
        id: "q-int-001",
        q: "At a 4-way stop, two cars arrive at exactly the same time facing each other. Who goes first?",
        options: [
          "The car on the left always goes first",
          "The car going straight has priority over the car turning left",
          "Both cars may go at the same time if they're not crossing paths",
          "The larger vehicle goes first",
        ],
        correct: 1,
        explanation: "When two cars arrive simultaneously from opposite directions, the car going straight or turning right has priority over the car turning left.",
      },
      {
        id: "q-int-002",
        q: "Three cars arrive at a 4-way stop at the same time. How is right-of-way determined?",
        options: [
          "Whichever driver honks first",
          "The driver with the most experience",
          "The vehicle to the right has priority",
          "It's random — whoever feels confident goes",
        ],
        correct: 2,
        explanation: "When multiple vehicles arrive simultaneously, yield to the vehicle on your right.",
      },
      {
        id: "q-int-003",
        q: "You arrive at a 4-way stop at the same time as another car on your left. What do you do?",
        options: [
          "Wait for them to go first since they're on your left",
          "Proceed — you have the right of way since they're to your left",
          "Flash your lights to communicate who should go",
          "Honk to alert the other driver",
        ],
        correct: 1,
        explanation: "You have the right of way because the other vehicle is to your left. The vehicle on the right always has priority.",
      },
      {
        id: "q-int-004",
        q: "At a 4-way stop, you want to turn left. Another car arrives at the same time from the opposite direction and is going straight. What do you do?",
        options: [
          "Turn left — you arrived at the same time so it's equal priority",
          "Yield to the car going straight",
          "Make eye contact and go if they nod",
          "Both of you wait until one person decides",
        ],
        correct: 1,
        explanation: "A vehicle going straight always has priority over a vehicle making a left turn, regardless of arrival order.",
      },
      {
        id: "q-int-005",
        q: "You approach a 4-way stop when a pedestrian is crossing. What is your first priority?",
        options: [
          "Apply the stop sign right-of-way rules",
          "Wait for the pedestrian to fully clear the road before proceeding",
          "Proceed if no cars are coming",
          "Signal and wait for the pedestrian to acknowledge you",
        ],
        correct: 1,
        explanation: "Pedestrians always have the highest priority. You must fully yield until the pedestrian has completely cleared the road before considering other right-of-way rules.",
      },
    ],
  },
  {
    id: "quiz-speed",
    topic: "Speed Control & Limits",
    trigger: "spd-001",
    triggerCategory: "Speed Control",
    description: "A quick refresher on speed management in different zones.",
    questions: [
      {
        id: "q-spd-001",
        q: "What is the default speed limit in a residential area when no sign is posted?",
        options: ["50 km/h", "60 km/h", "40 km/h", "70 km/h"],
        correct: 0,
        explanation: "The default speed limit in built-up areas (residential/urban) is 50 km/h unless otherwise posted.",
      },
      {
        id: "q-spd-002",
        q: "What should you do when you see a school zone sign but school is not in session?",
        options: [
          "You can ignore it since school is out",
          "Reduce speed only if children are present",
          "Follow the posted school zone limit regardless",
          "Maintain normal speed since the sign only applies during school hours",
        ],
        correct: 2,
        explanation: "Follow the posted school zone speed limit. Unless the sign explicitly shows time restrictions, treat it as always active.",
      },
      {
        id: "q-spd-003",
        q: "During heavy rain, the posted limit is 80 km/h. What is appropriate?",
        options: [
          "80 km/h — the limit is the limit",
          "100 km/h if you feel comfortable",
          "Reduce speed below the posted limit to match road conditions",
          "Turn on hazard lights and maintain 80 km/h",
        ],
        correct: 2,
        explanation: "Posted limits are maximum speeds for ideal conditions. You must reduce speed when weather or road conditions are poor.",
      },
      {
        id: "q-spd-004",
        q: "A flashing yellow light at an intersection means:",
        options: [
          "Stop and wait for green",
          "Slow down and proceed with caution",
          "Treat it as a 4-way stop",
          "Speed up to clear the intersection quickly",
        ],
        correct: 1,
        explanation: "A flashing yellow light means slow down and proceed with caution — it's a warning signal, not a stop signal.",
      },
      {
        id: "q-spd-005",
        q: "When approaching a yellow light, you should:",
        options: [
          "Always speed up to make it through",
          "Always stop immediately",
          "Stop if it's safe to do so, or proceed carefully if stopping would be dangerous",
          "Honk to warn pedestrians and go through",
        ],
        correct: 2,
        explanation: "Stop for a yellow light if it's safe. If you're too close to stop safely, proceed with caution. Never accelerate just to beat a yellow.",
      },
    ],
  },
  {
    id: "quiz-observations",
    topic: "Mirror Checks & Blind Spot Observations",
    trigger: "obs-003",
    triggerCategory: "Observations & Awareness",
    description: "Let's review proper scanning techniques at intersections.",
    questions: [
      {
        id: "q-obs-001",
        q: "Before changing lanes on a highway, what should you always do?",
        options: [
          "Just check your side mirror",
          "Check your rear-view mirror only",
          "Check mirrors AND do a shoulder check",
          "Signal and move immediately",
        ],
        correct: 2,
        explanation: "Always check all mirrors AND perform a shoulder check. Mirrors have blind spots — the shoulder check covers the area mirrors can't see.",
      },
      {
        id: "q-obs-002",
        q: "How often should you check your mirrors while driving at highway speeds?",
        options: [
          "Every 30 seconds",
          "Every 5-8 seconds",
          "Only when changing lanes",
          "Only when another car is nearby",
        ],
        correct: 1,
        explanation: "Check your mirrors every 5-8 seconds to maintain an up-to-date picture of traffic around you. At highway speeds, situations change rapidly.",
      },
      {
        id: "q-obs-003",
        q: "Before proceeding through a green light intersection, you should:",
        options: [
          "Just go — the light is green",
          "Glance left and right to confirm cross-traffic has stopped",
          "Sound your horn as a warning",
          "Only check if you see another car approaching",
        ],
        correct: 1,
        explanation: "Even on a green light, always do a quick left-right scan before entering the intersection. Red light runners cause many serious collisions.",
      },
      {
        id: "q-obs-004",
        q: "Your mirrors are correctly adjusted when:",
        options: [
          "You can see mostly your own car in the side mirrors",
          "You can just barely see the sides of your car in the side mirrors with a full rear view",
          "The rear-view mirror shows the full rear window view",
          "Both B and C",
        ],
        correct: 3,
        explanation: "Side mirrors should barely show your own car (minimizing blind spots). The rear-view mirror should show the full rear window. Both together give the best coverage.",
      },
      {
        id: "q-obs-005",
        q: "When reversing out of a parking spot, the correct procedure is:",
        options: [
          "Check only your reversing camera",
          "Look in your rear-view mirror and back up",
          "Turn your head to look out the rear window AND check both mirrors",
          "Beep your horn to warn others, then reverse",
        ],
        correct: 2,
        explanation: "Always physically turn to look out the rear window as your primary view. Supplement with mirrors. Cameras and mirrors alone can miss low obstacles and pedestrians.",
      },
    ],
  },
];

/** Get a quiz by its id */
export function getQuizById(id: string): Quiz | undefined {
  return quizzes.find((q) => q.id === id);
}
