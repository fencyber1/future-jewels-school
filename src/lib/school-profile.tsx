import {
  Award,
  Bot,
  Cpu,
  Drama,
  Feather,
  Flower2,
  Glasses,
  Heart,
  HeartHandshake,
  Keyboard,
  Megaphone,
  Music,
  Palette,
  ShieldCheck,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

/** Official school statements, kept in one place so every page stays aligned. */
export const SCHOOL_MOTTO_FULL = "Future Jewels — our future is bright.";

export const SCHOOL_MISSION =
  "To provide quality child care while focusing on each child’s physical, mental, social, emotional and moral development in an academic rich environment to bring out their potentials at a very young age.";

export const SCHOOL_VISION =
  "To become one of the leading global preschools in providing good quality, result-oriented educational programs.";

export const SCHOOL_GOAL = "To raise a confident, creative and independent child.";

export type SchoolValue = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const SCHOOL_VALUES: readonly SchoolValue[] = [
  {
    icon: HeartHandshake,
    title: "Children first",
    text: "We place the interest of the child first in everything.",
  },
  {
    icon: Users,
    title: "Collaborative partnership with parents and associates",
    text: "We work in collaborative partnership with parents and associates.",
  },
  {
    icon: Award,
    title: "Excellence",
    text: "We strive for excellence.",
  },
  {
    icon: Heart,
    title: "Love",
    text: "We teach children to choose and respond in love always.",
  },
  {
    icon: ShieldCheck,
    title: "Professional conduct",
    text: "We treat everyone with respect and dignity.",
  },
] as const;

export type SchoolProgram = {
  icon: LucideIcon;
  name: string;
  text: string;
};

export const SCHOOL_PROGRAMS: readonly SchoolProgram[] = [
  {
    icon: Waves,
    name: "Swimming",
    text: "Building water confidence and pool skills.",
  },
  {
    icon: Palette,
    name: "Arts",
    text: "Creative expression through drawing, painting and craft.",
  },
  {
    icon: Music,
    name: "Dance",
    text: "Movement, rhythm and confidence on the move.",
  },
  {
    icon: Flower2,
    name: "Gardening",
    text: "Hands-on growing that teaches patience and care for the world around us.",
  },
  {
    icon: Bot,
    name: "Coding & Robotics",
    text: "Hands-on programming and robotics projects that make problem-solving fun.",
  },
  {
    icon: Megaphone,
    name: "Public Speaking",
    text: "Finding a clear voice and confidence in front of others.",
  },
  {
    icon: Drama,
    name: "Drama",
    text: "Storytelling, role-play and stage confidence.",
  },
  {
    icon: Feather,
    name: "Creative Writing",
    text: "Imagination, storytelling and the joy of putting ideas into words.",
  },
] as const;

/** Existing future-ready offerings retained alongside the official programs. */
export const EXTRA_ENRICHMENT: readonly SchoolProgram[] = [
  {
    icon: Keyboard,
    name: "Computing & keyboarding",
    text: "Regular computer assessments and keyboarding build confident, practical digital skills from an early age.",
  },
  {
    icon: Glasses,
    name: "VR exposure trips",
    text: "Virtual reality trips take learners beyond the classroom, bringing lessons and new places to life.",
  },
  {
    icon: Cpu,
    name: "Computing assessments",
    text: "Practical check-ins that help children grow comfortable with computers and celebrate their progress.",
  },
] as const;
