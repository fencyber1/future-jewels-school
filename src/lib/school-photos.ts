/**
 * Curated, verified photographs of Future Jewels School.
 * Kept in one place so captions, alt text and crops stay consistent across pages.
 */

export type SchoolPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Tailwind object-position utility when a crop needs to favour part of the frame. */
  position?: string;
};

/* ---------- Campus & facilities (saved by the school team) ---------- */

export const campusBuilding = {
  src: "/images/campus/school-building.jpg",
  alt: "The Future Jewels School building and courtyard in Franco Estates, Kwabenya, with orange columns, playground equipment and rows of potted plants",
  caption: "Our campus in Kwabenya",
  width: 1280,
  height: 720,
} as const satisfies SchoolPhoto;

export const campusClassrooms = {
  src: "/images/campus/classrooms.jpg",
  alt: "A collage of four Future Jewels School classrooms showing pupils' desks, a reading corner with cushions and books, whiteboards and colourful wall displays",
  caption: "Inside our classrooms",
  width: 1280,
  height: 720,
} as const satisfies SchoolPhoto;

export const campusFacilities = {
  src: "/images/campus/facilities.jpg",
  alt: "A collage of Future Jewels School facilities including classrooms, a reading corner, a walkway and the science room",
  caption: "Learning spaces",
  width: 1280,
  height: 720,
} as const satisfies SchoolPhoto;

export const campusLibrary = {
  src: "/images/campus/library.jpg",
  alt: "Wooden bookshelves in the Future Jewels School library filled with levelled reading books and phonics readers, with a study desk and chair beside them",
  caption: "Our school library",
  width: 1080,
  height: 810,
} as const satisfies SchoolPhoto;

/* ---------- School life ---------- */

const readingTogether = {
  src: "/images/school-reading-together.jpg",
  alt: "Four pupils in Future Jewels School uniforms reading books together in the school corridor",
  caption: "Reading together",
  width: 1080,
  height: 777,
} as const satisfies SchoolPhoto;

const classroomHandsUp = {
  src: "/images/school-classroom-hands-up.jpg",
  alt: "Pupils in Future Jewels School uniforms raising their hands and smiling during a lesson, with their teacher nearby",
  caption: "An active classroom",
  width: 1080,
  height: 720,
} as const satisfies SchoolPhoto;

const earlyYearsPlay = {
  src: "/images/school-early-years-play.jpg",
  alt: "A teacher sitting on the floor with young children in Future Jewels School uniforms, playing with colourful building blocks",
  caption: "Learning through play",
  width: 1080,
  height: 720,
} as const satisfies SchoolPhoto;

const libraryWorkbooks = {
  src: "/images/school-library-workbooks.jpg",
  alt: "A boy and a girl in Future Jewels School uniforms sitting at their desks with open workbooks in front of bookshelves",
  caption: "Focused learners",
  width: 1080,
  height: 720,
} as const satisfies SchoolPhoto;

const readingPair = {
  src: "/images/school-reading-pair.jpg",
  alt: "A girl and a boy in Future Jewels School uniforms reading an open book together in the school corridor",
  caption: "Reading side by side",
  width: 1080,
  height: 720,
} as const satisfies SchoolPhoto;

/* ---------- Competitions & awards ---------- */

const youngPublicSpeaker = {
  src: "/images/gallery/competition/young-public-speaker.jpg",
  alt: "A Future Jewels School pupil wearing a medal stands with an adult at a Young Public Speaker event",
  caption: "Young Public Speaker",
  width: 1080,
  height: 1061,
  position: "object-[50%_22%]",
} as const satisfies SchoolPhoto;

const certificateWinners = {
  src: "/images/gallery/competition/certificate-winners.jpg",
  alt: "Three pupils smile as they hold their certificates after a competition",
  caption: "Certificate winners",
  width: 1080,
  height: 1051,
} as const satisfies SchoolPhoto;

const medalAndCertificate = {
  src: "/images/gallery/competition/medal-and-certificate.jpg",
  alt: "A pupil in school uniform proudly holds a certificate and displays a medal at an awards event",
  caption: "Medal and certificate",
  width: 1075,
  height: 1080,
} as const satisfies SchoolPhoto;

const readingChallengeFeature = {
  src: "/images/gallery/competition/reading-challenge-feature.jpg",
  alt: "A newspaper feature celebrating young readers in a library reading challenge",
  caption: "Reading challenge feature",
  width: 1080,
  height: 1080,
} as const satisfies SchoolPhoto;

const ucmasNationalCompetition = {
  src: "/images/gallery/competition/ucmas-national-competition.jpg",
  alt: "A congratulatory graphic celebrating a Future Jewels School pupil's second-place finish at the UCMAS National Competition 2026",
  caption: "UCMAS National Competition",
  width: 1080,
  height: 1050,
} as const satisfies SchoolPhoto;

/* ---------- Events & culture ---------- */

export const culturalPerformance = {
  src: "/images/gallery/events/cultural-performance.jpg",
  alt: "Pupils in colourful traditional dress take part in a cultural performance on stage, with one speaking into a microphone",
  caption: "Cultural performance",
  width: 1080,
  height: 602,
  position: "object-[50%_35%]",
} as const satisfies SchoolPhoto;

const creativeArtSession = {
  src: "/images/gallery/events/creative-art-session.jpg",
  alt: "Young pupils gather around a table painting with bright colours during a creative art session",
  caption: "Creative art session",
  width: 999,
  height: 1080,
} as const satisfies SchoolPhoto;

const osagyefoMemorialVisit = {
  src: "/images/gallery/events/osagyefo-memorial-visit.jpg",
  alt: "A group of pupils in school uniform pose for a photo in front of the Osagyefo memorial during a school visit",
  caption: "Osagyefo memorial visit",
  width: 1080,
  height: 1054,
} as const satisfies SchoolPhoto;

const christmasCelebration = {
  src: "/images/gallery/events/christmas-celebration.jpg",
  alt: "Two pupils in festive hats smile through a Merry Christmas photo frame at a school celebration",
  caption: "Christmas celebration",
  width: 1301,
  height: 2312,
  position: "object-[50%_26%]",
} as const satisfies SchoolPhoto;

/* ---------- Community ---------- */

const communityCleanUp = {
  src: "/images/gallery/community/community-clean-up.jpg",
  alt: "Pupils in orange shirts sweep and tidy an outdoor area during a community clean-up",
  caption: "Community clean-up",
  width: 1080,
  height: 472,
} as const satisfies SchoolPhoto;

const shelterVisit = {
  src: "/images/gallery/community/shelter-visit.jpg",
  alt: "Pupils and staff from Future Jewels School visit a children's shelter with donations",
  caption: "Shelter visit",
  width: 1080,
  height: 1007,
} as const satisfies SchoolPhoto;

const sharingProvisions = {
  src: "/images/gallery/community/sharing-provisions.jpg",
  alt: "Care packages and provisions arranged on a table for donation to a children's shelter",
  caption: "Sharing provisions",
  width: 1080,
  height: 1019,
} as const satisfies SchoolPhoto;

const characterTalkShow = {
  src: "/images/gallery/community/character-talk-show.jpg",
  alt: "Pupils sit on stage with gifts during the FJS Character Talk Show",
  caption: "Character Talk Show",
  width: 906,
  height: 630,
} as const satisfies SchoolPhoto;

const miniLibraryProject = {
  src: "/images/gallery/community/mini-library-project.jpg",
  alt: "Pupils and a teacher stand beside a community mini library book box",
  caption: "Mini library project",
  width: 1080,
  height: 611,
} as const satisfies SchoolPhoto;

/* ---------- Extra-curricular ---------- */

const musicKeyboard = {
  src: "/images/gallery/extracurricular/music-keyboard.jpg",
  alt: "A pupil in school uniform concentrates while playing a keyboard during a music session",
  caption: "Music and keyboard",
  width: 1080,
  height: 639,
} as const satisfies SchoolPhoto;

const outdoorPainting = {
  src: "/images/gallery/extracurricular/outdoor-painting.jpg",
  alt: "Pupils paint colourful pictures at easels during an outdoor art session",
  caption: "Painting outdoors",
  width: 1080,
  height: 605,
} as const satisfies SchoolPhoto;

const swimmingLessonGroup = {
  src: "/images/gallery/extracurricular/swimming-lesson-group.jpg",
  alt: "A group of pupils in swimming gear gather beside the pool for a swimming lesson",
  caption: "Swimming lesson",
  width: 1301,
  height: 2312,
  position: "object-[50%_20%]",
} as const satisfies SchoolPhoto;

const poolsidePupil = {
  src: "/images/gallery/extracurricular/poolside-pupil.jpg",
  alt: "A young pupil in swimming gear stands beside the pool and smiles for the camera",
  caption: "Poolside confidence",
  width: 607,
  height: 1080,
  position: "object-[50%_10%]",
} as const satisfies SchoolPhoto;

const computingClass = {
  src: "/images/gallery/extracurricular/computing-class.jpg",
  alt: "Pupils work on laptops in a computing class while a teacher guides them",
  caption: "Computing class",
  width: 1080,
  height: 608,
  position: "object-[50%_35%]",
} as const satisfies SchoolPhoto;

/* ---------- Lab & computing ---------- */

const scienceLaboratory = {
  src: "/images/gallery/lab-computing/science-laboratory.jpg",
  alt: "The bright science laboratory at Future Jewels School with grouped worktables, white stools, microscopes and colourful science posters",
  caption: "Science laboratory",
  width: 1020,
  height: 574,
} as const satisfies SchoolPhoto;

const computingRoom = {
  src: "/images/gallery/lab-computing/computing-room.jpg",
  alt: "The school's computing room with rows of desktop computers and chairs ready for a lesson",
  caption: "Computing room",
  width: 1020,
  height: 574,
} as const satisfies SchoolPhoto;

const scienceResources = {
  src: "/images/gallery/lab-computing/science-resources.jpg",
  alt: "A high-angle view of the science laboratory showing microscopes on worktables and shelves of science resources",
  caption: "Science resources",
  width: 1020,
  height: 574,
} as const satisfies SchoolPhoto;

/* ---------- Per-page selections ---------- */

export const homePhotoStory = {
  lead: classroomHandsUp,
  tall: poolsidePupil,
  arts: outdoorPainting,
  play: earlyYearsPlay,
} as const;

export const aboutPhotoStory = {
  campus: campusBuilding,
  classrooms: campusClassrooms,
  lead: libraryWorkbooks,
  art: creativeArtSession,
  reading: readingPair,
  facilities: campusFacilities,
} as const;

export const programPhotoStory = {
  swimming: swimmingLessonGroup,
  arts: outdoorPainting,
  coding: computingClass,
  music: musicKeyboard,
  speaking: youngPublicSpeaker,
  garden: { ...campusBuilding, caption: "Our courtyard garden", position: "object-[50%_80%]" },
  culture: culturalPerformance,
} as const;

export const pathwayPhotos: Record<"early-childhood" | "basic-school" | "enrichment", SchoolPhoto> =
  {
    "early-childhood": {
      ...earlyYearsPlay,
      caption: "Learning through play in Early Childhood",
    },
    "basic-school": {
      ...libraryWorkbooks,
      caption: "Focused learners in Basic School",
    },
    enrichment: {
      ...computingClass,
      caption: "Computing and technology in Enrichment",
    },
  };

export const admissionsPhotos = {
  campus: {
    ...campusBuilding,
    caption: "Our Franco Estates campus",
    position: "object-[50%_42%]",
  },
  classrooms: campusClassrooms,
  performance: culturalPerformance,
} as const;

/* ---------- Gallery photo essay ---------- */

export type GalleryCategory =
  | "School life"
  | "Campus & facilities"
  | "Competitions"
  | "Events"
  | "Community"
  | "Extra-curricular"
  | "Lab & computing";

export type GalleryPlate = SchoolPhoto & {
  category: GalleryCategory;
  /** Column span inside a 12-column photo essay at sm and up. */
  span: string;
  /** Aspect ratio class applied at sm and up; all plates are 4:3 on small screens. */
  aspect: string;
  /** Optional top offset for an editorial, stepped rhythm. */
  stagger?: string;
};

export type GalleryChapter = {
  category: GalleryCategory;
  number: string;
  title: string;
  intro: string;
  plates: readonly GalleryPlate[];
};

export const galleryChapters: readonly GalleryChapter[] = [
  {
    category: "School life",
    number: "01",
    title: "School life",
    intro: "Reading corners, active lessons and the everyday rhythm of our classrooms.",
    plates: [
      {
        ...readingTogether,
        category: "School life",
        span: "sm:col-span-7",
        aspect: "aspect-[4/3]",
      },
      {
        ...classroomHandsUp,
        category: "School life",
        span: "sm:col-span-5",
        aspect: "aspect-[4/5]",
        stagger: "sm:mt-10",
      },
      { ...earlyYearsPlay, category: "School life", span: "sm:col-span-4", aspect: "aspect-[4/3]" },
      {
        ...libraryWorkbooks,
        category: "School life",
        span: "sm:col-span-4",
        aspect: "sm:aspect-square",
        stagger: "sm:mt-10",
      },
      { ...readingPair, category: "School life", span: "sm:col-span-4", aspect: "aspect-[4/3]" },
    ],
  },
  {
    category: "Campus & facilities",
    number: "02",
    title: "Campus & facilities",
    intro:
      "Our Franco Estates grounds, classrooms, reading corners, school library and science room.",
    plates: [
      {
        ...campusBuilding,
        category: "Campus & facilities",
        span: "sm:col-span-8",
        aspect: "aspect-[16/10]",
      },
      {
        ...campusClassrooms,
        category: "Campus & facilities",
        span: "sm:col-span-4",
        aspect: "aspect-[16/10]",
        stagger: "sm:mt-14",
      },
      {
        ...campusFacilities,
        category: "Campus & facilities",
        span: "sm:col-span-5",
        aspect: "aspect-[16/10]",
      },
      {
        ...campusLibrary,
        category: "Campus & facilities",
        span: "sm:col-span-7",
        aspect: "aspect-[16/10]",
        stagger: "sm:mt-12",
      },
    ],
  },
  {
    category: "Competitions",
    number: "03",
    title: "Competitions & awards",
    intro: "Pupils recognised for public speaking, reading and national academic challenges.",
    plates: [
      {
        ...youngPublicSpeaker,
        category: "Competitions",
        span: "sm:col-span-7",
        aspect: "aspect-[4/3]",
      },
      {
        ...certificateWinners,
        category: "Competitions",
        span: "sm:col-span-5",
        aspect: "sm:aspect-square",
        stagger: "sm:mt-10",
      },
      {
        ...medalAndCertificate,
        category: "Competitions",
        span: "sm:col-span-4",
        aspect: "sm:aspect-square",
      },
      {
        ...readingChallengeFeature,
        category: "Competitions",
        span: "sm:col-span-4",
        aspect: "sm:aspect-square",
        stagger: "sm:mt-10",
      },
      {
        ...ucmasNationalCompetition,
        category: "Competitions",
        span: "sm:col-span-4",
        aspect: "sm:aspect-square",
      },
    ],
  },
  {
    category: "Events",
    number: "04",
    title: "Events & culture",
    intro: "Performances, art sessions, educational visits and celebrations through the year.",
    plates: [
      {
        ...culturalPerformance,
        category: "Events",
        span: "sm:col-span-7",
        aspect: "aspect-[16/10]",
      },
      {
        ...creativeArtSession,
        category: "Events",
        span: "sm:col-span-5",
        aspect: "aspect-[4/5]",
        stagger: "sm:mt-10",
      },
      {
        ...christmasCelebration,
        category: "Events",
        span: "sm:col-span-4",
        aspect: "aspect-[3/4]",
      },
      {
        ...osagyefoMemorialVisit,
        category: "Events",
        span: "sm:col-span-8",
        aspect: "aspect-[4/3]",
        stagger: "sm:mt-12",
      },
    ],
  },
  {
    category: "Community",
    number: "05",
    title: "Community & character",
    intro: "Clean-ups, shelter visits and projects that teach children to serve others.",
    plates: [
      {
        ...communityCleanUp,
        category: "Community",
        span: "sm:col-span-8",
        aspect: "aspect-[21/9]",
      },
      {
        ...characterTalkShow,
        category: "Community",
        span: "sm:col-span-4",
        aspect: "aspect-[4/3]",
        stagger: "sm:mt-10",
      },
      {
        ...shelterVisit,
        category: "Community",
        span: "sm:col-span-4",
        aspect: "sm:aspect-square",
      },
      {
        ...sharingProvisions,
        category: "Community",
        span: "sm:col-span-4",
        aspect: "aspect-[4/5]",
        stagger: "sm:mt-10",
      },
      {
        ...miniLibraryProject,
        category: "Community",
        span: "sm:col-span-4",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    category: "Extra-curricular",
    number: "06",
    title: "Extra-curricular",
    intro: "Swimming, music, outdoor art and computing â€” where confidence grows.",
    plates: [
      {
        ...swimmingLessonGroup,
        category: "Extra-curricular",
        span: "sm:col-span-5",
        aspect: "aspect-[3/4]",
      },
      {
        ...musicKeyboard,
        category: "Extra-curricular",
        span: "sm:col-span-7",
        aspect: "aspect-[4/3]",
        stagger: "sm:mt-12",
      },
      {
        ...poolsidePupil,
        category: "Extra-curricular",
        span: "sm:col-span-4",
        aspect: "aspect-[3/4]",
      },
      {
        ...outdoorPainting,
        category: "Extra-curricular",
        span: "sm:col-span-4",
        aspect: "aspect-[4/3]",
        stagger: "sm:mt-10",
      },
      {
        ...computingClass,
        category: "Extra-curricular",
        span: "sm:col-span-4",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    category: "Lab & computing",
    number: "07",
    title: "Lab & computing",
    intro: "Our science laboratory and computing room, ready for hands-on discovery.",
    plates: [
      {
        ...scienceLaboratory,
        category: "Lab & computing",
        span: "sm:col-span-7",
        aspect: "aspect-[16/10]",
      },
      {
        ...computingRoom,
        category: "Lab & computing",
        span: "sm:col-span-5",
        aspect: "aspect-[4/3]",
        stagger: "sm:mt-10",
      },
      {
        ...scienceResources,
        category: "Lab & computing",
        span: "sm:col-span-6 sm:col-start-4",
        aspect: "aspect-[16/10]",
      },
    ],
  },
] as const;

export const galleryCategories: readonly GalleryCategory[] = galleryChapters.map(
  (chapter) => chapter.category,
);

export const allGalleryPlates: readonly GalleryPlate[] = galleryChapters.flatMap(
  (chapter) => chapter.plates,
);
