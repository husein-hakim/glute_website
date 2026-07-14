export type Guide = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  primaryKeyword: string;
  readingTime: string;
  intro: string;
  takeaways: string[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  appSteps: string[];
  faqs: { question: string; answer: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-grow-glutes",
    title: "How to Grow Your Glutes: A Practical Plan That Progresses",
    eyebrow: "Glute growth guide",
    description:
      "Learn how to grow your glutes with progressive training, recovery, exercise selection, and a plan tailored to your equipment.",
    primaryKeyword: "how to grow glutes",
    readingTime: "8 min read",
    intro:
      "Growing your glutes is less about finding one magic exercise and more about repeating the right movement patterns, training them hard enough, and gradually asking your body to do more. A useful plan balances hip extension, exercises that load the glutes in a stretched position, abduction work, and enough recovery to improve from session to session.",
    takeaways: [
      "Train glutes consistently across two or three weekly sessions.",
      "Repeat a small group of useful exercises so progress is measurable.",
      "Add reps, resistance, sets, or control over time instead of changing workouts constantly.",
      "Support training with sufficient protein, food, sleep, and recovery.",
    ],
    sections: [
      {
        heading: "Start with movement patterns, not random exercises",
        paragraphs: [
          "A complete glute plan normally includes a hip-thrust or bridge pattern, a hinge such as a Romanian deadlift, a glute-biased squat or split-squat pattern, and abduction work for the side glutes. These movements challenge the glutes in different positions and make the program easier to progress.",
          "You do not need a new routine every week. Keeping a compact exercise roster lets you compare performance and see whether you are actually getting stronger.",
        ],
      },
      {
        heading: "Use progressive overload you can recover from",
        paragraphs: [
          "Progressive overload can mean adding a small amount of weight, completing another controlled rep, using a harder variation, adding a set, or shortening rest slightly. Change one variable at a time and keep form consistent.",
          "If performance falls, soreness never settles, or every workout feels worse than the last, more volume is unlikely to be the answer. Recovery is part of the program.",
        ],
      },
      {
        heading: "Match the plan to your real life",
        paragraphs: [
          "The best plan is one you can repeat with your schedule and equipment. Home training can begin with bodyweight, bands, dumbbells, and single-leg variations. A gym expands loading options, but it does not replace consistency.",
        ],
        bullets: [
          "Beginner: two focused sessions with simple repeatable movements.",
          "Intermediate: two or three sessions with planned weekly progression.",
          "Busy week: preserve the highest-value exercises and reduce extras.",
        ],
      },
    ],
    appSteps: [
      "Tell ButtMaxx your goal, experience, schedule, and available equipment.",
      "Complete a clothes-on baseline scan to identify visual focus areas such as upper shape, side-glute fullness, projection, lift, and symmetry.",
      "Follow the personalized 14-day block and log completed sets so Coach Ava can see adherence.",
      "Rescan after 14 days; ButtMaxx compares the new baseline and refreshes exercise priority, progression, and recovery.",
    ],
    faqs: [
      {
        question: "How long does it take to grow glutes?",
        answer:
          "Timelines vary with training history, genetics, nutrition, sleep, and consistency. Focus first on measurable strength and rep improvements over several training blocks rather than promising a fixed visual deadline.",
      },
      {
        question: "Can I grow my glutes without growing my quads as much?",
        answer:
          "You cannot completely isolate one lower-body muscle, but exercise selection and technique can bias training toward hip extension, hinging, abduction, and glute-focused unilateral work while limiting quad-dominant volume.",
      },
    ],
  },
  {
    slug: "glute-workout-at-home-no-equipment",
    title: "Glute Workout at Home With No Equipment",
    eyebrow: "Home workout guide",
    description:
      "A progressive no-equipment glute workout at home, with bodyweight exercise choices and ways to make each movement harder.",
    primaryKeyword: "glute workout at home no equipment",
    readingTime: "7 min read",
    intro:
      "A no-equipment glute workout can build strength and establish the technique you need for later loading. The key is making bodyweight exercises progressively harder through single-leg work, longer ranges of motion, slower lowering, pauses, and higher-quality reps close to your current capacity.",
    takeaways: [
      "Use bridges, split squats, lunges, hinges, and abduction patterns.",
      "Progress through leverage, tempo, range, reps, and single-leg variations.",
      "Stop a set when technique changes—not when the rep counter says so.",
      "Move to bands or weights when bodyweight variations no longer challenge you.",
    ],
    sections: [
      {
        heading: "A simple bodyweight glute session",
        paragraphs: [
          "Warm up with easy hinges, bridges, and hip movement. Then perform three controlled rounds of the following exercises, resting enough to keep each repetition stable.",
        ],
        bullets: [
          "Single-leg glute bridge: 8–15 reps per side.",
          "Reverse lunge or split squat: 8–15 reps per side.",
          "Bodyweight Romanian deadlift reach: 10–15 reps per side.",
          "Side-lying hip abduction: 12–25 reps per side.",
          "Frog pump with a pause: 15–30 reps.",
        ],
      },
      {
        heading: "How to keep progressing without weights",
        paragraphs: [
          "Slow the lowering phase to three seconds, pause where the exercise is hardest, use one leg, elevate a foot on a safe stable surface, or add reps within a planned range. When a movement becomes easy even with these changes, external resistance is the clearest next step.",
        ],
      },
      {
        heading: "How often to do this workout",
        paragraphs: [
          "Start with two nonconsecutive sessions per week. Add a third only when you are recovering well and performance remains steady. More sessions are not automatically more effective if they reduce effort or recovery.",
        ],
      },
    ],
    appSteps: [
      "Choose Home and No equipment during ButtMaxx setup.",
      "Set the number of days you can realistically train.",
      "ButtMaxx constrains every generated exercise to bodyweight-only options.",
      "Log the variation and reps you complete so the next block can increase difficulty without assuming you own equipment.",
    ],
    faqs: [
      {
        question: "Can you actually grow glutes at home without equipment?",
        answer:
          "Beginners can make meaningful strength and muscle progress with challenging bodyweight variations. Over time, adding bands, dumbbells, or another safe resistance source usually makes progressive overload easier.",
      },
      {
        question: "What is the best no-equipment glute exercise?",
        answer:
          "There is no single best choice. Single-leg bridges, split squats, reverse lunges, and side-lying abductions cover complementary functions and are more useful as a small program than as isolated moves.",
      },
    ],
  },
  {
    slug: "3-day-glute-workout-plan",
    title: "3-Day Glute Workout Plan for Women",
    eyebrow: "Weekly plan guide",
    description:
      "Build a balanced 3-day glute workout plan with strength, stretch-loaded training, side-glute work, and enough recovery.",
    primaryKeyword: "3 day glute workout plan",
    readingTime: "8 min read",
    intro:
      "A three-day glute plan works well when each session has a distinct job. Instead of repeating the same high-fatigue workout, distribute heavy hip extension, stretched-position exercises, unilateral work, and side-glute training across the week.",
    takeaways: [
      "Leave at least one recovery day between demanding glute sessions when possible.",
      "Use different emphases while repeating key lifts for measurable progress.",
      "Count difficult working sets, not warm-ups or easy activation drills.",
      "Reduce volume before adding a fourth day when recovery is poor.",
    ],
    sections: [
      {
        heading: "Day 1: strength and projection",
        paragraphs: [
          "Anchor the first session with a hip thrust or bridge, then add a hinge and a glute-biased unilateral movement. Finish with a small amount of abduction work.",
        ],
        bullets: ["Hip thrust", "Romanian deadlift", "Reverse lunge", "Cable or band abduction"],
      },
      {
        heading: "Day 2: lengthened glute work and control",
        paragraphs: [
          "Use movements that challenge the glutes through a deeper hip range while keeping loads appropriate for your technique. Split squats, step-ups, and hinge variations fit well here.",
        ],
        bullets: ["Bulgarian split squat", "Single-leg Romanian deadlift", "Step-up", "Side-lying abduction"],
      },
      {
        heading: "Day 3: repeat, progress, and refine",
        paragraphs: [
          "Repeat one key lift from earlier in the week and aim for a small rep or load improvement. Pair it with lower-fatigue isolation work for upper and side-glute focus.",
        ],
        bullets: ["Hip thrust variation", "45-degree hip extension", "Glute kickback", "Hip abduction"],
      },
    ],
    appSteps: [
      "Select 2–3 training days in ButtMaxx onboarding.",
      "Add your gym or home equipment so exercise choices are realistic.",
      "Coach Ava distributes the 14-day plan around training and rest days rather than copying one session three times.",
      "Use the Light, Standard, or Hard session option when time or energy changes without abandoning the week.",
    ],
    faqs: [
      {
        question: "Is three days a week enough to grow glutes?",
        answer:
          "Yes. Three well-structured sessions can provide ample weekly training when sets are challenging, progression is tracked, and recovery and nutrition support the work.",
      },
      {
        question: "Can I train glutes three days in a row?",
        answer:
          "It is usually easier to maintain performance by separating demanding sessions. Consecutive days may work only when fatigue and movement overlap are deliberately managed.",
      },
    ],
  },
  {
    slug: "upper-glute-exercises",
    title: "Upper Glute Exercises for a More Complete Program",
    eyebrow: "Exercise guide",
    description:
      "Learn which upper glute exercises train hip extension and abduction, and how to program them without chasing random burnouts.",
    primaryKeyword: "upper glute exercises",
    readingTime: "6 min read",
    intro:
      "The area people call the upper glutes involves fibers that contribute to hip extension, abduction, and pelvic control. A complete plan combines strong compound patterns with direct abduction rather than relying only on small-band finishers.",
    takeaways: [
      "Train both hip extension and hip abduction.",
      "Use stable positions that let you control the pelvis.",
      "Choose exercises you can progress, not only ones that create a burn.",
      "Keep upper-glute work inside a balanced lower-body plan.",
    ],
    sections: [
      {
        heading: "Useful upper-glute exercise categories",
        paragraphs: [
          "Upper-glute programming can include hip thrusts, glute-biased back extensions, diagonal cable kickbacks, step-ups, and hip abduction variations. Exact emphasis changes with body position, anatomy, and technique, so use performance and comfort as guides.",
        ],
        bullets: [
          "Hip thrust or glute bridge variations",
          "Step-ups and stable unilateral work",
          "Cable or band abduction",
          "Side-lying hip abduction",
          "Glute-biased hip extension",
        ],
      },
      {
        heading: "How to program upper-glute work",
        paragraphs: [
          "Place your heaviest stable movement early in the session. Add one direct abduction exercise later for controlled moderate or higher reps. Two to four useful exercises across the week are usually easier to progress than a long circuit of similar movements.",
        ],
      },
      {
        heading: "What to avoid",
        paragraphs: [
          "Do not assume soreness or a burning sensation proves growth. Avoid twisting the pelvis to move more weight during abduction and do not turn every session into high-rep fatigue that makes your primary lifts worse.",
        ],
      },
    ],
    appSteps: [
      "Choose Rounder upper shape as your ButtMaxx goal or let the scan identify it as a current focus area.",
      "ButtMaxx prioritizes upper-shape exercises that fit your equipment.",
      "Form cues and exercise tutorials help you keep the intended movement consistent.",
      "The next scan compares focus-area scores and can rebalance the following block.",
    ],
    faqs: [
      {
        question: "What exercises target the upper glutes?",
        answer:
          "A useful mix includes hip thrusts or bridges, step-ups, glute-biased hip extensions, and direct hip-abduction variations. No exercise isolates one visual region perfectly.",
      },
      {
        question: "How often should I train upper glutes?",
        answer:
          "Spread direct and indirect upper-glute work across two or three weekly sessions, then adjust based on performance, soreness, and your total glute volume.",
      },
    ],
  },
  {
    slug: "side-glute-exercises",
    title: "Side Glute Exercises for Strength and Fullness",
    eyebrow: "Exercise guide",
    description:
      "Use side glute exercises to train hip abduction and stability with gym, band, or bodyweight options.",
    primaryKeyword: "side glute exercises",
    readingTime: "6 min read",
    intro:
      "Side-glute training usually centers on the gluteus medius and minimus, which contribute to hip abduction and help control the pelvis. Direct exercises are useful, but they work best beside loaded lower-body movements rather than replacing them.",
    takeaways: [
      "Control the pelvis instead of chasing the largest possible range.",
      "Use cable, machine, band, or bodyweight variations based on availability.",
      "Train both stable abduction and single-leg control.",
      "Progress resistance or reps while keeping technique repeatable.",
    ],
    sections: [
      {
        heading: "Best side-glute exercise options",
        paragraphs: [
          "Side-lying abduction is accessible at home. Cable abduction and abduction machines offer convenient resistance progression at the gym. Lateral step-ups and controlled single-leg work also challenge pelvic stability.",
        ],
        bullets: [
          "Side-lying hip abduction",
          "Standing cable abduction",
          "Seated hip-abduction machine",
          "Band lateral walk",
          "Lateral step-up",
        ],
      },
      {
        heading: "Technique that keeps tension where you want it",
        paragraphs: [
          "Use a range you can control without rolling the trunk or turning the toes dramatically to create momentum. A slower lowering phase and a short pause can make light resistance more useful.",
        ],
      },
      {
        heading: "Where side-glute work fits",
        paragraphs: [
          "Add one direct side-glute movement after a primary lift in two or three sessions. If it reduces performance or irritates the hip, lower the dose and reassess the variation.",
        ],
      },
    ],
    appSteps: [
      "Select Side-glute fullness during setup or use the scan-led recommendation.",
      "Tell ButtMaxx whether you have no equipment, bands, dumbbells, or a full gym.",
      "Follow the plan’s repeatable side-glute movements and log completed work.",
      "Coach Ava uses adherence and the next scan to decide whether to maintain, increase, or change the focus.",
    ],
    faqs: [
      {
        question: "What are the side glutes called?",
        answer:
          "The gluteus medius and gluteus minimus contribute strongly to the side-glute area, hip abduction, and pelvic stability, while the gluteus maximus also influences overall shape.",
      },
      {
        question: "Do band walks grow side glutes?",
        answer:
          "Band walks can train the side glutes, especially for beginners, but long-term progress is easier when resistance and technique can be increased systematically alongside other exercises.",
      },
    ],
  },
  {
    slug: "how-often-should-you-train-glutes",
    title: "How Often Should You Train Glutes?",
    eyebrow: "Programming guide",
    description:
      "Find a realistic glute training frequency based on weekly volume, recovery, experience, and schedule.",
    primaryKeyword: "how often should you train glutes",
    readingTime: "6 min read",
    intro:
      "For many people, two or three glute sessions per week is a practical starting point. Frequency is not the whole answer: weekly hard sets, exercise overlap, effort, sleep, nutrition, and recovery determine whether those sessions lead to progress.",
    takeaways: [
      "Begin with two sessions if you are new to structured training.",
      "Use three sessions to distribute volume when recovery is good.",
      "Do not add days simply because progress feels slow for one week.",
      "Adjust the plan when performance and recovery trend downward.",
    ],
    sections: [
      {
        heading: "Two days versus three days",
        paragraphs: [
          "Two days can be enough for beginners and busy schedules. Three days can make it easier to distribute exercises and maintain set quality without packing too much work into one session.",
        ],
      },
      {
        heading: "Signs your frequency may be too high",
        paragraphs: [
          "Persistent soreness, falling performance, poor sleep, joint irritation, and low motivation can signal that the current combination of frequency, volume, and effort is too demanding. Reduce workload and seek qualified medical help for sharp, persistent, or worsening pain.",
        ],
      },
      {
        heading: "Frequency should fit the whole week",
        paragraphs: [
          "Squats, lunges, hinges, and other lower-body training already involve the glutes. Count that overlap before adding dedicated glute days, and protect time for recovery.",
        ],
      },
    ],
    appSteps: [
      "Tell ButtMaxx how often you currently train and how many days you can sustain.",
      "The generated block includes intentional rest days rather than treating every day as a glute day.",
      "Use session adjustments when energy or time is lower.",
      "Coach Ava can lighten the next block when logged adherence shows the current plan is too difficult to finish.",
    ],
    faqs: [
      {
        question: "Can I train glutes every day?",
        answer:
          "Daily hard glute training is unnecessary for most people and can reduce recovery. Easy mobility or activation is different from repeated demanding strength sessions.",
      },
      {
        question: "Is twice a week enough for glute growth?",
        answer:
          "Yes. Two high-quality sessions can support growth when weekly work is appropriate, exercises progress, and recovery and nutrition are sufficient.",
      },
    ],
  },
  {
    slug: "hip-thrust-form-glute-activation",
    title: "Hip Thrust Form: How to Feel Your Glutes Working",
    eyebrow: "Form guide",
    description:
      "Improve hip thrust form with practical setup, foot-position, rib, pelvis, and load adjustments.",
    primaryKeyword: "how to feel hip thrusts in glutes",
    readingTime: "7 min read",
    intro:
      "If hip thrusts are mostly reaching your quads, hamstrings, or lower back, the solution is usually a setup or load adjustment—not forcing a bigger arch. Use a stable bench, control the pelvis, and find a foot position that lets you reach hip extension without losing your trunk position.",
    takeaways: [
      "Use a stable support around the lower shoulder-blade area.",
      "Adjust foot position until the top position feels balanced and controlled.",
      "Keep ribs and pelvis controlled instead of extending through the lower back.",
      "Lower the weight when range or control disappears.",
    ],
    sections: [
      {
        heading: "Set up before adding weight",
        paragraphs: [
          "Place the upper back on a stable padded edge and plant the feet evenly. Practice the movement unloaded. At the top, the torso and thighs should form a controlled line without turning the finish into a lower-back arch.",
        ],
      },
      {
        heading: "Adjust foot position by sensation and control",
        paragraphs: [
          "Feet too close can shift more work toward the quads; feet too far away may increase hamstring involvement. Move them a few centimeters at a time and keep the full foot connected to the floor.",
        ],
      },
      {
        heading: "Use load you can own",
        paragraphs: [
          "A heavier hip thrust is not automatically a better hip thrust. Keep the lowering controlled, reach a repeatable top position, and stop the set when the pelvis or rib position changes. Seek a qualified professional if the exercise causes sharp or worsening pain.",
        ],
      },
    ],
    appSteps: [
      "Open the hip thrust inside a ButtMaxx workout.",
      "Review the exercise’s form cues, common mistakes, tempo, and tutorial link.",
      "Log the load and completed reps rather than guessing next session.",
      "Ask Coach Ava for an equipment-appropriate substitution if the setup is unavailable or uncomfortable.",
    ],
    faqs: [
      {
        question: "Why do I feel hip thrusts in my quads?",
        answer:
          "Your feet may be too close, the load may be too heavy, or you may be losing the intended hip movement. Move the feet slightly forward, reduce load, and test a controlled glute bridge variation.",
      },
      {
        question: "Should my lower back hurt during hip thrusts?",
        answer:
          "No. Stop if you feel sharp, persistent, or worsening pain. Review setup and load, and consult a qualified medical or training professional when pain continues.",
      },
    ],
  },
  {
    slug: "beginner-glute-workout-plan",
    title: "Beginner Glute Workout Plan: Start Without Guessing",
    eyebrow: "Beginner guide",
    description:
      "A beginner glute workout plan built around simple movement patterns, two weekly sessions, and steady progression.",
    primaryKeyword: "beginner glute workout plan",
    readingTime: "8 min read",
    intro:
      "A beginner plan should make training easier to repeat, not overwhelm you with dozens of exercises. Start with two sessions, learn a bridge, hinge, squat or split-squat pattern, and a side-glute movement, then add difficulty gradually.",
    takeaways: [
      "Begin with two nonconsecutive sessions each week.",
      "Learn four or five movement patterns before chasing variety.",
      "Keep one or two reps in reserve while technique is developing.",
      "Track repetitions and resistance so progression is visible.",
    ],
    sections: [
      {
        heading: "Beginner workout A",
        paragraphs: [
          "Use a comfortable range and controlled tempo. Rest long enough that the next set looks similar to the first.",
        ],
        bullets: ["Glute bridge", "Goblet squat or sit-to-stand", "Romanian deadlift pattern", "Side-lying abduction"],
      },
      {
        heading: "Beginner workout B",
        paragraphs: [
          "Repeat one familiar movement and introduce one simple unilateral exercise. Consistency matters more than making the two days completely different.",
        ],
        bullets: ["Hip thrust or bridge", "Supported reverse lunge", "Step-up", "Band walk or side-lying abduction"],
      },
      {
        heading: "Your first progression rule",
        paragraphs: [
          "Choose a rep range such as 8–12. When every set reaches the top of the range with consistent form, add a small amount of resistance or use a slightly harder variation and return to the lower end.",
        ],
      },
    ],
    appSteps: [
      "Choose Starting from scratch during ButtMaxx onboarding.",
      "Select Home, Gym, or Both and list only equipment you actually have.",
      "Follow Coach Ava’s focused plan with exercise cues, rest timing, and set logging.",
      "Use the 14-day check-in to review consistency and update the next block without rebuilding everything yourself.",
    ],
    faqs: [
      {
        question: "How many glute exercises should a beginner do?",
        answer:
          "Three to five well-chosen exercises in a session are usually enough to practice key patterns without turning the workout into unproductive repetition.",
      },
      {
        question: "Should a beginner train glutes two or three times a week?",
        answer:
          "Two sessions are a strong starting point. Add a third only after technique, recovery, and consistency are reliable.",
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug);
