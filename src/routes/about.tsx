import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";

import { HeroGem } from "@/components/hero-gem";
import { PhotoPlate } from "@/components/photo-plate";
import { VideoCard } from "@/components/video-card";
import { CtaBand, Eyebrow, PageHero, Section } from "@/components/school-shared";
import { aboutPhotoStory } from "@/lib/school-photos";
import { welcomeVideo } from "@/lib/school-videos";
import {
  SCHOOL_GOAL,
  SCHOOL_MISSION,
  SCHOOL_MOTTO_FULL,
  SCHOOL_VALUES,
} from "@/lib/school-profile";
import {
  COFOUNDER_NAME,
  FOUNDED_YEAR,
  FOUNDER_NAME,
  SITE_NAME,
  SITE_TAGLINE,
  seoPage,
} from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: ({ match }) =>
    seoPage({
      title: "About Future Jewels School | Kwabenya, Accra",
      description: `Founded by educator ${FOUNDER_NAME} and co-founder ${COFOUNDER_NAME}, ${SITE_NAME} is a Christian-based early childhood and basic school in Franco Estates, Kwabenya, Accra.`,
      path: "/about",
      origin: match.context.origin,
    }),
  component: About,
});

function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Future Jewels School"
        title="A bright start, rooted in faith and care."
        highlight="rooted in faith and care."
        intro="Future Jewels School is a Christian-based early childhood and basic school in Franco Estates, Kwabenya. We exist to raise confident, compassionate, well-rounded learners — one jewel at a time."
      />

      <Section
        eyebrow="Who we are"
        title="Total child development, one jewel at a time."
        highlight="one jewel at a time."
      >
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
            <p>
              At Future Jewels School, we believe every child is a jewel with extraordinary
              potential waiting to shine. Our work is to give that potential room to grow — through
              strong academics, Christian values and a school community where every learner is known
              and included.
            </p>
            <p>
              We describe our approach as total child development: caring for each child's physical,
              cognitive, moral and socio-emotional growth in a rich academic environment. From early
              childhood through basic school, lessons are child-centred and activity-based,
              following Ghana's NaCCA national curriculum alongside Oxford International curriculum
              materials.
            </p>
            <p>
              Our motto is “{SCHOOL_MOTTO_FULL}”. It is more than a phrase on our badge — it is the
              confidence we work to build in every child who walks through our doors.
            </p>
            <div aria-hidden="true" className="gold-rule mt-2 h-px w-28" />
          </div>

          <div className="grid gap-5">
            <article className="glass-panel facet relative overflow-hidden rounded-none p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-16 size-44 rotate-45 border border-gold/20"
              />
              <Eyebrow>Our vision</Eyebrow>
              <p className="mt-5 max-w-xl text-balance font-serif text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.015em] text-paper sm:text-[1.9rem]">
                To become one of the <span className="text-gold">leading global preschools</span> in
                providing good quality, result-oriented educational programs.
              </p>
            </article>

            <article className="facet relative overflow-hidden rounded-none border border-action/25 bg-tint p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rotate-45 bg-action shadow-[0_0_18px_var(--action)]"
                />
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Our mission
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-paper/80">{SCHOOL_MISSION}</p>
            </article>

            <article className="facet relative overflow-hidden rounded-none border border-paper/10 bg-surface p-7 sm:p-8">
              <Eyebrow>Our goal</Eyebrow>
              <p className="mt-4 max-w-md font-serif text-[1.55rem] font-semibold italic leading-snug tracking-[-0.015em] text-paper sm:text-[1.8rem]">
                {SCHOOL_GOAL}
              </p>
            </article>
          </div>
        </div>
      </Section>

      <Section
        soft
        eyebrow="What we believe"
        title="Values that shape every school day."
        highlight="every school day."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-6">
          {SCHOOL_VALUES.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className={`group relative flex h-full flex-col bg-surface p-6 transition-colors duration-300 hover:bg-night-2/80 sm:p-7 ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px w-0 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-3xl italic leading-none text-paper/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-paper">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Our story"
        title={`Rooted in Kwabenya since ${FOUNDED_YEAR}.`}
        highlight="Kwabenya"
      >
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
            <p>
              Future Jewels School was founded in {FOUNDED_YEAR} with a simple conviction: quality
              education should begin early, be rooted in strong values and be within reach of
              families in our community.
            </p>
            <p>
              Today we are a basic school in Franco Estates, off the ACP–Kwabenya Road, where
              children learn in a positive, inclusive school climate. Our teachers know their
              learners personally, and our parents are partners in every step of the journey.
            </p>
            <p>
              From computing and coding to gardening and creative arts, we want our children to be
              curious, confident and ready for the opportunities of a changing world.
            </p>
          </div>

          <figure className="facet relative overflow-hidden rounded-none border border-paper/10 bg-ink p-7 text-paper sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(242,106,27,0.22),transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-48 rotate-45 border border-paper/10"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <HeroGem className="gem-glow size-16 shrink-0 sm:size-18" />
                <span className="font-serif text-6xl font-semibold italic leading-none text-gold/80 sm:text-7xl">
                  {FOUNDED_YEAR}
                </span>
              </div>
              <blockquote className="mt-8 text-balance font-serif text-[1.85rem] font-semibold italic leading-[1.12] tracking-[-0.02em] sm:text-[2.35rem]">
                “{SITE_TAGLINE}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-paper/10 pt-5 text-sm text-paper/70">
                <span aria-hidden="true" className="inline-block size-2 rotate-45 bg-action" />
                {SITE_NAME} · Franco Estates, Kwabenya
              </figcaption>
            </div>
          </figure>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-12 sm:gap-x-6 lg:mt-16 lg:gap-x-8">
          <PhotoPlate
            photo={aboutPhotoStory.campus}
            aspect="sm:aspect-[16/10]"
            className="sm:col-span-7"
            plate="01"
            sizes="(min-width: 640px) 55vw, 100vw"
          />
          <PhotoPlate
            photo={aboutPhotoStory.classrooms}
            aspect="sm:aspect-[16/10]"
            className="sm:col-span-5 sm:mt-12"
            plate="02"
            sizes="(min-width: 640px) 38vw, 100vw"
          />
        </div>
      </Section>

      <Section
        soft
        eyebrow="Everyday life"
        title="Learning by doing, every single day."
        highlight="every single day."
      >
        <div className="grid gap-x-5 gap-y-11 sm:grid-cols-12 sm:gap-x-6 sm:gap-y-14 lg:gap-x-8">
          <PhotoPlate
            photo={aboutPhotoStory.lead}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-7"
            plate="03"
            sizes="(min-width: 640px) 55vw, 100vw"
          />
          <PhotoPlate
            photo={aboutPhotoStory.art}
            aspect="sm:aspect-[4/5]"
            className="sm:col-span-5 sm:mt-10"
            plate="04"
            sizes="(min-width: 640px) 38vw, 100vw"
          />
          <PhotoPlate
            photo={aboutPhotoStory.reading}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-5 sm:col-start-1"
            plate="05"
            sizes="(min-width: 640px) 38vw, 100vw"
          />
          <PhotoPlate
            photo={aboutPhotoStory.facilities}
            aspect="sm:aspect-[16/10]"
            className="sm:col-span-6 sm:col-start-7 sm:mt-12"
            plate="06"
            sizes="(min-width: 640px) 48vw, 100vw"
          />
        </div>
      </Section>

      <Section eyebrow="Watch" title="Meet the people behind the shine." highlight="the people">
        <VideoCard video={welcomeVideo} reverse />
      </Section>

      <Section
        eyebrow="Meet our school director"
        title="Meet our School Director: Faustina Agyeman-Duah"
        highlight="Faustina Agyeman-Duah"
      >
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
          <figure className="relative mx-auto w-full max-w-[24rem] lg:mx-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -right-5 size-40 rotate-45 border border-gold/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -top-8 size-28 rotate-45 border border-action/25"
            />
            <div className="facet relative overflow-hidden rounded-none border border-paper/10 bg-black shadow-[0_36px_90px_-40px_rgba(0,0,0,0.95)]">
              <img
                src="/images/founder-faustina-agyeman-duah.webp"
                alt="Portrait of Faustina Agyeman-Duah, Founder and School Director of Future Jewels School"
                width={1728}
                height={2160}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/70 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-serif text-xl font-semibold italic leading-tight text-white sm:text-2xl">
                    {FOUNDER_NAME}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                    Founder &amp; School Director
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mb-1 inline-block size-2.5 rotate-45 bg-action shadow-[0_0_18px_var(--action)]"
                />
              </figcaption>
            </div>
          </figure>

          <div className="flex flex-col">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              Founder &amp; School Director
            </p>
            <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.02em] text-paper sm:text-4xl">
              {FOUNDER_NAME}
            </h3>
            <div className="mt-6 flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
              <p>
                Faustina Agyeman-Duah is an accomplished educationist and the Director of Future
                Jewels School, with a strong academic background and a passion for nurturing the
                full potential of every child.
              </p>
              <p>
                She holds a Master’s Degree in Educational Administration and Management from the
                University of Education, Winneba; a Postgraduate Degree in Education from the
                University of Cape Coast; and a Bachelor’s Degree in English with Linguistics from
                the University of Ghana.
              </p>
              <p>
                With ten years of teaching experience across both international and local schools,
                Faustina brings a wealth of knowledge, experience, and educational insight to school
                leadership. Her commitment to quality education, effective school management, and
                learner-centred development continues to shape the vision and direction of Future
                Jewels School.
              </p>
            </div>

            <div className="glass-panel facet mt-8 rounded-none p-6 sm:p-7">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
                Her educational philosophy
              </p>
              <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-paper/75 sm:text-[0.95rem]">
                <p>
                  Faustina firmly believes that every child has the right to a comprehensive and
                  holistic education that nurtures their intellectual, social, emotional, moral, and
                  practical development.
                </p>
                <p>
                  She advocates for learning environments where children feel valued, supported, and
                  empowered to thrive, develop confidence, and embrace a growth mindset. To her,
                  education extends far beyond the classroom. While academic excellence is
                  important, the ability to identify challenges, think critically, solve problems,
                  and apply knowledge meaningfully in real-life situations is equally essential.
                </p>
                <p>
                  Her vision is to nurture independent, confident, responsible, and lifelong
                  learners who are equipped with the knowledge, skills, and values to make
                  meaningful contributions to society.
                </p>
                <p>
                  At Future Jewels School, she is committed to creating an environment where every
                  child is given the opportunity to discover their potential, develop their talents,
                  and shine.
                </p>
                <p className="border-t border-paper/10 pt-4 font-serif text-lg font-semibold italic leading-snug text-paper sm:text-xl">
                  Her guiding belief is simple: Every child is a jewel, deserving the opportunity to
                  thrive, grow, and shine.
                </p>
              </div>
            </div>

            <div className="glass-panel facet mt-6 rounded-none p-6 sm:p-7">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
                Education &amp; experience
              </p>
              <ul className="mt-4 grid gap-3.5 text-sm leading-relaxed text-paper/75">
                <li className="flex gap-3">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-paper">
                      Master’s Degree in Educational Administration and Management
                    </span>{" "}
                    — University of Education, Winneba
                  </span>
                </li>
                <li className="flex gap-3">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-paper">
                      Postgraduate Degree in Education
                    </span>{" "}
                    — University of Cape Coast
                  </span>
                </li>
                <li className="flex gap-3">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-paper">
                      Bachelor’s Degree in English with Linguistics
                    </span>{" "}
                    — University of Ghana
                  </span>
                </li>
                <li className="flex gap-3">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-paper">
                      Ten years of teaching experience
                    </span>{" "}
                    — international and local schools
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Meet the co-founder"
        title="Co-founded with a shared commitment to every child."
        highlight="every child."
      >
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-14">
          <figure className="relative order-first mx-auto w-full max-w-[24rem] lg:order-2 lg:mx-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-5 size-40 rotate-45 border border-gold/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 size-28 rotate-45 border border-action/25"
            />
            <div className="facet relative overflow-hidden rounded-none border border-paper/10 bg-black shadow-[0_36px_90px_-40px_rgba(0,0,0,0.95)]">
              <img
                src="/images/cofounder-kwaku-agyeman-duah.webp"
                alt="Portrait of Kwaku Agyeman-Duah, Co-Founder of Future Jewels School"
                width={1332}
                height={1672}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/70 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-serif text-xl font-semibold italic leading-tight text-white sm:text-2xl">
                    {COFOUNDER_NAME}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                    Co-Founder
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mb-1 inline-block size-2.5 rotate-45 bg-action shadow-[0_0_18px_var(--action)]"
                />
              </figcaption>
            </div>
          </figure>

          <div className="order-2 flex flex-col lg:order-1">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              Co-Founder
            </p>
            <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.02em] text-paper sm:text-4xl">
              {COFOUNDER_NAME}
            </h3>
            <div className="mt-6 flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
              <p>
                Kwaku Agyeman-Duah is the Co-Founder of Future Jewels School, which he established
                with Faustina Agyeman-Duah in {FOUNDED_YEAR}.
              </p>
              <p>
                He believes every child deserves quality education, care and the opportunity to
                reach their full potential. His commitment is to helping build a school where every
                child can learn, grow and shine.
              </p>
            </div>

            <div className="glass-panel facet mt-8 rounded-none p-6 sm:p-7">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
                At a glance
              </p>
              <ul className="mt-4 grid gap-3.5 text-sm leading-relaxed">
                <li className="flex items-start justify-between gap-4 border-b border-paper/10 pb-3.5">
                  <span className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper/60">
                    Role
                  </span>
                  <span className="text-right font-medium text-paper">Co-Founder</span>
                </li>
                <li className="flex items-start justify-between gap-4 border-b border-paper/10 pb-3.5">
                  <span className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper/60">
                    Founded
                  </span>
                  <span className="text-right font-medium text-paper">
                    {FOUNDED_YEAR}, with {FOUNDER_NAME}
                  </span>
                </li>
                <li className="flex items-start justify-between gap-4">
                  <span className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper/60">
                    Co-founded with
                  </span>
                  <span className="text-right font-medium text-paper">
                    {FOUNDER_NAME}, Founder &amp; School Director
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand highlight="see our school" />
    </main>
  );
}
