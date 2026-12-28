/**
 * The school's own films, optimised for the web.
 * Originals live in public/VIDEOS/ (untouched); these are the streamed copies
 * and the hand-picked poster frames.
 */
export type SchoolVideo = {
  src: string;
  poster: string;
  posterAlt: string;
  title: string;
  /** Short label shown above the title and on the poster. */
  meta: string;
  summary: string;
  points: readonly string[];
  width: number;
  height: number;
  note: string;
};

export const campusTourVideo: SchoolVideo = {
  src: "/videos/campus-tour.mp4",
  poster: "/images/videos/campus-tour-poster.jpg",
  posterAlt:
    "A Future Jewels School pupil in a white lab coat smiling beside a microscope in the school science lab",
  title: "A tour of our Kwabenya campus",
  meta: "Watch · 1 min 54 s",
  summary:
    "A guided walk through everyday school life in Franco Estates — from the courtyard play area and basketball hoop into classrooms, the reading corner and library, the science lab and walkways, ending at the gate as pupils arrive for the day.",
  points: ["Classrooms & reading corner", "Science lab", "Morning arrival"],
  width: 360,
  height: 640,
  note: "With sound · Tap to play",
};

export const welcomeVideo: SchoolVideo = {
  src: "/videos/school-welcome.mp4",
  poster: "/images/videos/school-welcome-poster.jpg",
  posterAlt:
    "Faustina Agyeman-Duah, School Director of Future Jewels School, welcoming viewers in the school courtyard",
  title: "Welcome to Future Jewels School",
  meta: "Watch · 1 min 29 s",
  summary:
    "The school director opens with a warm welcome in the courtyard, then teachers and staff introduce themselves across the campus — in the classrooms, library and garden. The film closes on what makes Future Jewels different: small class sizes, qualified staff, project-based learning, Oxford International, public speaking, coding & robotics, arts & crafts and reading.",
  points: ["Meet the team", "Nursery to Lower Secondary", "Learning by doing"],
  width: 360,
  height: 640,
  note: "With sound · Tap to play",
};
