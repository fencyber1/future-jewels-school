/**
 * Single source of truth for Future Jewels School details.
 *
 * TODO(domain): Set VITE_SITE_URL (or edit the fallback below) to the school's
 * confirmed domain before launch, then update public/robots.txt and
 * public/sitemap.xml to match.
 */
const configuredSiteUrl = String(import.meta.env["VITE_SITE_URL"] ?? "")
  .trim()
  .replace(/\/+$/, "");

export const SITE_URL = configuredSiteUrl || "https://futurejewelsschool.com";
export const SITE_NAME = "Future Jewels School";
export const SITE_SHORT_NAME = "FJS";
export const MOTTO = "Our future is bright";
export const SITE_TAGLINE = "Every child is a jewel with extraordinary potential waiting to shine.";
export const SITE_EMAIL = "futurejewelsschool@gmail.com";
export const PHONE_MAIN = "+233277444422";
export const PHONE_DISPLAY = "+233 27 744 4422";
export const PHONE_LOCAL = "027 744 4422";
export const PHONE_HREF = `tel:${PHONE_MAIN}`;
export const PHONE_ALT_MAIN = "+233277202323";
export const PHONE_ALT_DISPLAY = "+233 27 720 2323";
export const PHONE_ALT_LOCAL = "027 720 2323";
export const PHONE_ALT_HREF = `tel:${PHONE_ALT_MAIN}`;
export const WHATSAPP_NUMBER = "233277444422";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Future Jewels School, I would like to ask about admissions.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE,
)}`;
export const FACEBOOK_URL = "https://www.facebook.com/p/Future-Jewels-School-100047138564051";
export const INSTAGRAM_URL = "https://www.instagram.com/future_jewels_school/";

export const ADDRESS_SHORT = "Franco Estates, off ACP–Kwabenya Road, Kwabenya, Accra";
export const ADDRESS_LONG =
  "Franco Estates, off ACP–Kwabenya Road (near the ACP roofing tiles junction), Kwabenya, Greater Accra Region, Ghana";
export const ADDRESS_LOCALITY = "Kwabenya, Accra";
export const ADDRESS_REGION = "Greater Accra Region";
export const ADDRESS_COUNTRY = "GH";
export const SCHOOL_LATITUDE = 5.6783243;
export const SCHOOL_LONGITUDE = -0.2637091;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Future+Jewels+School+Franco+Estates+Kwabenya&query_place_id=ChIJraNpAFaf3w8RcqFqdtzZ5JQ";
export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=5.6783243,-0.2637091&z=17&hl=en&output=embed";
export const VISIT_NOTE =
  "Visits are by appointment — call, WhatsApp or email us to arrange a time.";
export const FOUNDED_YEAR = "2018";
export const FOUNDER_NAME = "Faustina Agyeman-Duah";
export const FOUNDER_ROLE = "Founder & School Director";
export const FOUNDER_IMAGE_PATH = "/images/founder-faustina-agyeman-duah.webp";
export const COFOUNDER_NAME = "Kwaku Agyeman-Duah";
export const COFOUNDER_ROLE = "Co-Founder";
export const COFOUNDER_IMAGE_PATH = "/images/cofounder-kwaku-agyeman-duah.webp";

export const OG_IMAGE_PATH = "/og-image.jpg";
export const OG_IMAGE = `${SITE_URL}${OG_IMAGE_PATH}`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const LOGO_URL = `${SITE_URL}/logo.png`;

/** Social crawlers need an absolute image URL reachable on the host being shared. */
export function resolveOgImage(origin?: string) {
  if (!origin) return OG_IMAGE;
  try {
    return new URL(OG_IMAGE_PATH, origin).href;
  } catch {
    return OG_IMAGE;
  }
}

export function pageUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function seoPage(opts: {
  title: string;
  description: string;
  path: string;
  origin?: string;
}) {
  const url = pageUrl(opts.path);
  const image = resolveOgImage(opts.origin);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: String(OG_IMAGE_WIDTH) },
      { property: "og:image:height", content: String(OG_IMAGE_HEIGHT) },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: `${SITE_NAME} — ${MOTTO}` },
      { property: "og:locale", content: "en_GH" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: image },
      { name: "theme-color", content: "#f3f0ea" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const schoolSchema = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SITE_NAME,
  alternateName: "FJS",
  slogan: MOTTO,
  description:
    "Future Jewels School is a Christian-based early childhood and basic school in Franco Estates, Kwabenya, Accra, teaching Ghana's NaCCA national curriculum alongside Oxford International curriculum materials through child-centred, activity-based learning.",
  url: SITE_URL,
  logo: LOGO_URL,
  image: OG_IMAGE,
  email: SITE_EMAIL,
  telephone: PHONE_MAIN,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: PHONE_MAIN,
      contactType: "admissions",
      areaServed: "GH",
      availableLanguage: "English",
    },
    {
      "@type": "ContactPoint",
      telephone: PHONE_ALT_MAIN,
      contactType: "admissions",
      areaServed: "GH",
      availableLanguage: "English",
    },
  ],
  foundingDate: FOUNDED_YEAR,
  founder: [
    {
      "@type": "Person",
      name: FOUNDER_NAME,
      jobTitle: FOUNDER_ROLE,
      image: `${SITE_URL}${FOUNDER_IMAGE_PATH}`,
      worksFor: { "@type": "School", name: SITE_NAME },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of Ghana" },
        { "@type": "CollegeOrUniversity", name: "University of Cape Coast" },
        { "@type": "CollegeOrUniversity", name: "University of Education, Winneba" },
      ],
    },
    {
      "@type": "Person",
      name: COFOUNDER_NAME,
      jobTitle: COFOUNDER_ROLE,
      image: `${SITE_URL}${COFOUNDER_IMAGE_PATH}`,
      worksFor: { "@type": "School", name: SITE_NAME },
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS_SHORT,
    addressLocality: ADDRESS_LOCALITY,
    addressRegion: ADDRESS_REGION,
    addressCountry: ADDRESS_COUNTRY,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SCHOOL_LATITUDE,
    longitude: SCHOOL_LONGITUDE,
  },
  areaServed: "Kwabenya and the ACP area, Accra, Ghana",
  sameAs: [FACEBOOK_URL, INSTAGRAM_URL],
};

/**
 * Shared between the visible FAQ on the Admissions page and the FAQPage
 * structured data, so the two can never drift apart.
 */
export const faqItems = [
  {
    q: "Where is Future Jewels School located?",
    a: `We are in ${ADDRESS_LONG}.`,
  },
  {
    q: "What kind of school is Future Jewels School?",
    a: "We are a Christian-based early childhood and basic school. Our approach combines child-centred, activity-based learning with Christian values, character education and community involvement.",
  },
  {
    q: "What curriculum do you teach?",
    a: "We teach Ghana's NaCCA national curriculum alongside Oxford International curriculum materials — including history, creative arts, and religious and moral education — so children build strong foundations while understanding their own culture and world.",
  },
  {
    q: "What activities are offered beyond core lessons?",
    a: "Our programs include swimming, arts, dance, gardening, coding and robotics, public speaking, drama and creative writing. Children also take part in computing and keyboarding, computing assessments, virtual reality (VR) exposure trips and other confidence-building activities as part of our enrichment offering.",
  },
  {
    q: "How do I apply, and how do I find out which classes are available?",
    a: `Call or WhatsApp ${PHONE_DISPLAY} or call ${PHONE_ALT_DISPLAY}, or email ${SITE_EMAIL}. We will confirm which classes currently have space, the requirements for your child and the current fee schedule.`,
  },
  {
    q: "Can I visit the school before enrolling?",
    a: `Yes. ${VISIT_NOTE} We would love to meet you and show you around.`,
  },
] as const;

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const breadcrumbLabels: Record<string, string> = {
  "/about": "About",
  "/programs": "Programs & Curriculum",
  "/admissions": "Admissions",
  "/gallery": "Gallery",
  "/contact": "Contact Us",
};

export function breadcrumbSchema(pathname: string) {
  const label = breadcrumbLabels[pathname];
  if (!label) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl(pathname) },
    ],
  };
}
