"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import AutoplayVideo from "@/app/components/AutoplayVideo";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

interface TimelineChapter {
  imageSrc: string;
  id: string;
  yearDisplay: string;
  title: string;
  body: string;
  align: "left" | "right";
}

const chapters: TimelineChapter[] = [
  {
    id: "beginning",
    yearDisplay: "1897",
    title: "Luxfer Prism Company formed",
    body:
      "In 1897, the Luxfer Prism Company introduced a new approach to architectural glazing: decorative, multi-paned fireproof windows held together by slim copper sections, a technique as precise as it was beautiful. For the first time, buildings could be designed around the controlled movement of light through structured glass.",
    imageSrc: "/luxferdoors.jpeg",
    align: "right",
  },
  {
    id: "process",
    yearDisplay: "1897",
    title: "A patented manufacturing process",
    body:
      "Luxfer's manufacturing process was protected by patent in the same year as the company's founding. Copper sections held individual panes of glass in precise geometric formations, a method both technically innovative and visually refined. It became the foundation upon which an entire tradition of architectural glazing would be built.",
    imageSrc: "/luxferprocess.webp",
    align: "left",
  },
  {
    id: "reach",
    yearDisplay: "Early 1900s",
    title: "Specified around the world",
    body:
      "The Luxfer technique spread with remarkable speed. From Shanghai to ocean liners crossing the Atlantic, architects and designers specified this glazing for its structural elegance and for the way it changed how light moved through a building. A technique born in one workshop became part of a global architectural movement.",
    imageSrc: "/shanghai.webp",
    align: "right",
  },
  {
    id: "vision",
    yearDisplay: "1904 onwards",
    title: "Frank Lloyd Wright",
    body:
      "Frank Lloyd Wright saw something in the Luxfer technique that others had not. He understood copper-section glazing as an architectural language in its own right, developing entirely new geometric compositions and introducing art glass for its colour. His Prairie Style windows, most notably at the Cheney House, Oak Park, 1903, remain among the most significant examples of the technique ever realised.",
    imageSrc: "/flwartglass.webp",
    align: "left",
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function OriginsPage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [headerVariant, setHeaderVariant] = useState<"light" | "dark">("light");

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);


  /* Header swap based on hero visibility */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeaderVariant(entry.isIntersecting ? "light" : "dark");
      },
      { threshold: 0.08 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant={headerVariant} />

      {/* ========== HERO ========== */}
      <section
        ref={heroRef}
        className="
          relative w-full bg-dark text-white overflow-hidden
          min-h-[100svh] flex flex-col
        "
      >
        {/* Soft ambient backdrop */}

        {/* Distant copper warmth, top-right */}

        {/* Film grain (SVG noise, blended over the hero) */}

        {/* Hero content — two columns on desktop */}
        <div className="relative z-10 flex-1 flex flex-col lg:flex-row">

          {/* Left: text */}
          <div
            className="
              flex flex-col justify-center
              pt-[max(7rem,calc(6.5rem+env(safe-area-inset-top)))]
              md:pt-[max(9rem,calc(7.5rem+env(safe-area-inset-top)))]
              lg:pt-[max(10.5rem,calc(8.5rem+env(safe-area-inset-top)))]
              pb-20 md:pb-24 lg:pb-32
              px-[max(1.25rem,env(safe-area-inset-left))]
              md:px-[max(2.25rem,env(safe-area-inset-left))]
              lg:px-[max(3.5rem,env(safe-area-inset-left))]
              3xl:px-[max(5rem,env(safe-area-inset-left))]
              lg:w-[58%] xl:w-[55%] flex-shrink-0
            "
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-y-1.5
                text-[13px]
                text-white/65 mb-14 md:mb-20 lg:mb-24
              "
            >
              <Link
                href="/"
                className="text-inherit no-underline hover:text-white/90 transition-colors duration-500"
              >
                Home
              </Link>
              <span className="mx-2 text-white/25">/</span>
              <span className="text-white/90">Origins</span>
            </nav>


            {/* Headline */}
            <h1
              className="font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.6rem,6.5vw,5.5rem)]
                leading-[1.02] -tracking-[0.012em] font-normal
                mb-8 md:mb-10 lg:mb-12
              "
            >
              A lineage over a century in the making
            </h1>

            {/* Thin copper rule */}

            {/* Intro paragraph */}
            <p
              className="font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-[16px] lg:text-[17px]
                leading-[1.75] text-white/82 max-w-[48ch]
              "
            >
              The glazing tradition behind Copa + Glas began in 1897, in the
              workshops of a company that changed how buildings related to light.
              The technique was later transformed by Frank Lloyd Wright, one of
              architecture&rsquo;s great visionaries.
            </p>
          </div>

          {/* Right: archival image — desktop only */}
          <div
            className="hidden lg:block flex-1 relative overflow-hidden"
          >
            <AutoplayVideo
              aria-label="Copper and glass craft work in the Copa + Glas studio"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
            >
              <source src="/copa.webm" type="video/webm" />
              <source src="/copa.mp4" type="video/mp4" />
            </AutoplayVideo>
            {/* Left edge: blend into dark bg */}
            <div className="absolute inset-y-0 left-0 w-40 xl:w-56 bg-gradient-to-r from-dark to-transparent" />
            {/* Top edge */}
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-dark to-transparent" />
            {/* Bottom edge */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-dark to-transparent" />
          </div>
        </div>

      </section>

      {/* ========== TIMELINE ========== */}
      <section ref={trackRef} className="relative bg-white">
        {/* Sticky copper progress rail (desktop) */}
        <div
          aria-hidden
          className="
            hidden lg:block
            pointer-events-none absolute top-0 left-0 h-full
            w-[max(3.5rem,env(safe-area-inset-left))]
            3xl:w-[max(5rem,env(safe-area-inset-left))]
            z-10
          "
        >
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="relative h-[60vh] w-px bg-black/[0.08] overflow-hidden">
              <motion.div
                style={{ scaleY: railScaleY, originY: 0 }}
                className="absolute inset-0 bg-accent"
              />
            </div>
          </div>
        </div>

        <div
          className="
            max-w-[1400px] 3xl:max-w-[1680px] mx-auto
            px-[max(1.25rem,env(safe-area-inset-left))]
            md:px-[max(2.25rem,env(safe-area-inset-left))]
            lg:px-[max(5rem,env(safe-area-inset-left))]
            3xl:px-[max(7rem,env(safe-area-inset-left))]
          "
        >
          {chapters.map((chapter, index) => (
            <ChapterBlock
              key={chapter.id}
              chapter={chapter}
              index={index}
              isLast={index === chapters.length - 1}
            />
          ))}
        </div>
      </section>

      {/* ========== PRESENT DAY (2024) ========== */}
      <section
        id="present"
        className="relative bg-white border-t border-accent/25"
      >
        <div
          className="
            max-w-[1400px] 3xl:max-w-[1680px] mx-auto
            grid grid-cols-1 lg:grid-cols-12
            gap-10 md:gap-14 lg:gap-20
            px-[max(1.25rem,env(safe-area-inset-left))]
            md:px-[max(2.25rem,env(safe-area-inset-left))]
            lg:px-[max(3.5rem,env(safe-area-inset-left))]
            3xl:px-[max(5rem,env(safe-area-inset-left))]
            py-20 md:py-28 lg:py-36 3xl:py-44
          "
        >
          <div
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative w-full aspect-[4/5] bg-muted overflow-hidden">
              <Image
                src="/rotation-mirror-copper-tone.webp"
                alt="Rotation Mirror in Copper Tone"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-[13px] text-black/60">Rotation Mirror in Copper Tone</p>
          </div>

          <div
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center"
          >
            <div className="flex items-baseline flex-wrap gap-x-5 gap-y-2 mb-8 md:mb-10">
              <span
                className="
                  font-[family-name:var(--font-newsreader),Georgia,serif]
                  text-[clamp(3.5rem,8vw,6rem)]
                  leading-none tracking-[-0.01em] font-normal text-accent
                "
              >
                2021
              </span>
            </div>

            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2rem,5vw,3.25rem)]
                leading-[1.08] -tracking-[0.005em] font-normal
                mb-8 md:mb-10
              "
            >
              Copa + Glas
            </h2>

            <div
              className="
                space-y-5 md:space-y-6
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px] 3xl:text-[18px]
                leading-[1.8] opacity-[0.90] max-w-[58ch]
              "
            >
              <p>
                Honouring more than a century of innovation in glass, Copa + Glas
                carries this lineage forward through hand-cut and ground mirrored
                panes. The purpose of the glass has shifted, from bringing daylight
                into buildings to reflecting the room around it.
              </p>
              <p>
                Every work is made by hand in our East London studio, using the
                slim, solid copper sections first used by Luxfer in 1897. The
                tradition and the materials are unchanged, and the intention to
                create something of lasting beauty and significance has never
                wavered.
              </p>
            </div>

            <div className="mt-12 md:mt-14 lg:mt-16">
              <Link
                href="/collection"
                className="
                  group inline-flex items-center gap-3
                  text-[13px]
                  text-white no-underline
                  py-4 px-7 md:py-[1.125rem] md:px-9
                  bg-dark
                  transition-colors duration-500
                  hover:bg-black
                "
              >
                <span>View the collection</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chapter block                                                             */
/* -------------------------------------------------------------------------- */

function ChapterBlock({
  chapter,
  index,
  isLast,
}: {
  chapter: TimelineChapter;
  index: number;
  isLast: boolean;
}) {
  const isRight = chapter.align === "right";

  return (
    <article
      id={chapter.id}
      className={`
        relative grid grid-cols-1 lg:grid-cols-12
        gap-10 md:gap-14 lg:gap-16 3xl:gap-20
        py-24 md:py-32 lg:py-40 3xl:py-48
        scroll-mt-24
        ${!isLast ? "border-b border-black/[0.05]" : ""}
      `}
      aria-labelledby={`chapter-${chapter.id}-title`}
    >
      {/* Image plate */}
      <div
        className={`
          lg:col-span-6
          ${isRight ? "lg:order-2" : "lg:order-1"}
        `}
      >
        <ImagePlate
          alt={chapter.title}
          src={chapter.imageSrc}
          priority={index === 0}
        />
      </div>

      {/* Text content */}
      <div
        className={`
          lg:col-span-6 flex flex-col justify-center
          ${isRight ? "lg:order-1" : "lg:order-2"}
        `}
      >

        {/* Year */}
        <h3
          className="
            font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[clamp(3.5rem,9vw,7rem)]
            leading-[0.92] -tracking-[0.015em] font-normal
            mb-6 md:mb-8 lg:mb-10
            text-accent
          "
        >
          {chapter.yearDisplay}
        </h3>

        {/* Title */}
        <h2
          id={`chapter-${chapter.id}-title`}
          className="
            font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[clamp(1.5rem,3.2vw,2.125rem)]
            leading-[1.18] -tracking-[0.003em] font-normal
            opacity-[0.92]
            mb-7 md:mb-9
            max-w-[26ch]
          "
        >
          {chapter.title}
        </h2>

        {/* Body */}
        <p
          className="
            font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-[17px] 3xl:text-[18px]
            leading-[1.8] opacity-[0.85]
            max-w-[58ch]
          "
        >
          {chapter.body}
        </p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Image plate (uniform, quiet)                                              */
/* -------------------------------------------------------------------------- */

function ImagePlate({
  alt,
  src,
  priority = false,
}: {
  alt: string;
  src: string;
  priority?: boolean;
}) {
  return (
    <figure
      className="
        relative w-full aspect-[4/5]
        bg-faint border border-black/[0.06]
        overflow-hidden select-none
      "
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority={priority}
        quality={82}
        className="object-contain"
      />
    </figure>
  );
}
