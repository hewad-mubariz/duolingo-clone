export type LessonType =
  | "practice"
  | "video"
  | "reading"
  | "listening"
  | "gift"
  | "game"
  | "speaking"
  | "conversation"
  | "cup";

export type SectionTheme = "purple" | "green" | "blue" | "yellow" | "gray";

export type LessonListItem = {
  id: string;
  globalIndex: number;
  sectionItemIndex: number;
  type: LessonType;
  sectionTheme: SectionTheme;
  status: LessonStatus;
  isCurrent: boolean;
  progressSegments: number;
};

export type LessonStatus = "completed" | "current" | "locked";

export type SectionDataItem = {
  title: string;
  theme: SectionTheme;
  displayTheme: SectionTheme;
  data: LessonListItem[];
};

const BASE_PATTERN: LessonType[] = [
  "practice",
  "video",
  "practice",
  "reading",
  "gift",
  "practice",
  "practice",
  "listening",
  "practice",
  "game",
  "practice",
  "speaking",
  "practice",
  "gift",
  "practice",
  "game",
  "practice",
  "conversation",
  "practice",
  "practice",
  "practice",
  "practice",
  "practice",
  "cup",
];

const sectionConfigs: Array<{
  title: string;
  theme: SectionTheme;
  displayTheme: SectionTheme;
}> = [
  // --- UNLOCKED / COMPLETED UNITS ---
  {
    title: "Unit 1: Describe the weather",
    theme: "green",
    displayTheme: "green",
  },
  { title: "Unit 2: Shop at market", theme: "purple", displayTheme: "purple" },

  // --- LOCKED UNITS (Theme is gray, but sticky headers keep their color) ---
  { title: "Unit 3: Talk about family", theme: "gray", displayTheme: "blue" },
  {
    title: "Unit 4: Order at restaurant",
    theme: "gray",
    displayTheme: "yellow",
  },
  { title: "Unit 5: Navigate the city", theme: "gray", displayTheme: "green" },
  { title: "Unit 6: Discuss hobbies", theme: "gray", displayTheme: "purple" },
  { title: "Unit 7: Plan a vacation", theme: "gray", displayTheme: "blue" },
  { title: "Unit 8: Talk about work", theme: "gray", displayTheme: "yellow" },
  {
    title: "Unit 9: Discuss your routine",
    theme: "gray",
    displayTheme: "green",
  },
  { title: "Unit 10: Express feelings", theme: "gray", displayTheme: "purple" },
  { title: "Unit 11: Talk about health", theme: "gray", displayTheme: "blue" },
  {
    title: "Unit 12: Describe your home",
    theme: "gray",
    displayTheme: "yellow",
  },
  {
    title: "Unit 13: Discuss travel plans",
    theme: "gray",
    displayTheme: "green",
  },
  {
    title: "Unit 14: Talk about the past",
    theme: "gray",
    displayTheme: "purple",
  },
  { title: "Unit 15: Express opinions", theme: "gray", displayTheme: "blue" },
  {
    title: "Unit 16: Describe memories",
    theme: "gray",
    displayTheme: "yellow",
  },
  {
    title: "Unit 17: Talk about the future",
    theme: "gray",
    displayTheme: "green",
  },
  {
    title: "Unit 18: Discuss relationships",
    theme: "gray",
    displayTheme: "purple",
  },
  { title: "Unit 19: Talk about culture", theme: "gray", displayTheme: "blue" },
  {
    title: "Unit 20: Describe technology",
    theme: "gray",
    displayTheme: "yellow",
  },
];

const CURRENT_USER_LEVEL = 45;

// --- THE PURE FUNCTIONAL FIX ---
// 1. Find which section is the first "gray" section
const firstGraySectionIndex = sectionConfigs.findIndex(
  (s) => s.theme === "gray",
);

let targetCurrentGlobalIndex = -1; // Default fallback

// 2. If a gray section exists, calculate the exact global index of its first valid item
if (firstGraySectionIndex !== -1) {
  // Find where this section starts mathematically
  const sectionStartGlobalIndex =
    firstGraySectionIndex === 0 ? 0 : 25 + (firstGraySectionIndex - 1) * 24;

  const pattern =
    firstGraySectionIndex === 0
      ? (["practice", ...BASE_PATTERN] as LessonType[])
      : BASE_PATTERN;

  // Find the offset of the first item in this section that is NOT a gift
  const firstEligibleItemOffset = pattern.findIndex((type) => type !== "gift");

  // Lock in the exact mathematical coordinate
  targetCurrentGlobalIndex = sectionStartGlobalIndex + firstEligibleItemOffset;
}
// -------------------------------

export const sectionData = sectionConfigs.map(
  ({ title, theme, displayTheme }, sectionIndex): SectionDataItem => {
    const pattern =
      sectionIndex === 0
        ? ["practice" as LessonType, ...BASE_PATTERN]
        : BASE_PATTERN;

    const startGlobalIndex =
      sectionIndex === 0 ? 0 : 25 + (sectionIndex - 1) * 24;

    const data: LessonListItem[] = pattern.map((lessonType, itemIndex) => {
      const currentGlobalIndex = startGlobalIndex + itemIndex;

      // Base status logic
      let itemStatus: LessonStatus =
        currentGlobalIndex <= CURRENT_USER_LEVEL ? "completed" : "locked";

      // 3. PURE CHECK: If this item is exactly the coordinate we calculated, mark it!
      if (currentGlobalIndex === targetCurrentGlobalIndex) {
        itemStatus = "current";
      }

      return {
        id: `level-${currentGlobalIndex}`,
        globalIndex: currentGlobalIndex,
        sectionItemIndex: itemIndex,
        type: lessonType,
        sectionTheme: theme,
        status: itemStatus,
        isCurrent: itemStatus === "current",
        progressSegments: itemStatus === "current" ? 2 : 0,
      };
    });

    return { title, theme, displayTheme, data };
  },
);
