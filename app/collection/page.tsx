"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

interface CollectionCategory {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  hoverImage?: string;
  desktopImage?: string;
  objectPosition?: string;
  href?: string;
  cta?: string;
}

const categories: CollectionCategory[] = [
  {
    slug: "mirrors",
    name: "Mirrors",
    tagline: "In silvered glass and copper.",
    description:
      "Compositions in hand-cut silvered glass, held within solid, hand-formed copper.",
    image: "/mondrian-mirror.png",
    hoverImage: "/mondrian-mirror-close.png",
  },
  {
    slug: "limited-editions",
    name: "Editions",
    tagline: "Editions of ten.",
    description:
      "Each work is made in a single edition of ten, numbered and signed by hand. Once an edition is complete, it is closed.",
    image: "/mirror-thumbnail.png",
  },
  {
    slug: "unique-works",
    href: "/bespoke",
    name: "Bespoke",
    tagline: "By commission.",
    description:
      "For private collectors, designers, and architects. Each is drawn for its client and made by hand in the studio.",
    image: "/aureole-mirror-commission.png",
    cta: "Begin a commission",
  },
  {
    slug: "lighting",
    name: "Lighting",
    tagline: "In copper and art glass.",
    description:
      "Sculptural wall lights made in the studio, in the same copper and glass as our mirrors.",
    image: "/aura-wall-light-interior.webp",
    desktopImage: "/aura-wall-light-interior-off.webp",
  },
];

export default function CollectionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="dark" />

      {/* ---- Page header ---- */}
      <div
        className="
          pt-28 md:pt-36 lg:pt-44 3xl:pt-48
          pb-10 md:pb-14 lg:pb-16
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
          max-w-[1400px] 3xl:max-w-[1680px] mx-auto
        "
      >
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-y-1.5 text-[13px] mb-6 md:mb-8"
        >
          <Link
            href="/"
            className="text-inherit no-underline opacity-50 hover:opacity-90 transition-opacity"
          >
            Home
          </Link>
          <span className="opacity-25 mx-2">/</span>
          <span className="opacity-90">Collection</span>
        </nav>

        <h1
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] 3xl:text-[3.75rem]
            font-normal leading-[1.08] -tracking-[0.005em]
            max-w-3xl mb-5 md:mb-7 lg:mb-8
          "
        >
          Works of art in copper and glass
        </h1>

        <p
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-lg 3xl:text-[19px]
            leading-[1.75] max-w-xl
          "
        >
          Our mirrors and lighting take three forms: the Studio Collection,
          made to order; editions, each limited to ten; and bespoke works,
          designed for a single client. Everything is made by hand in our East
          London workshop.
        </p>
      </div>

      {/* ---- Category cards ---- */}
      <div
        className="
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
          pb-20 md:pb-28 lg:pb-32
          max-w-[1400px] 3xl:max-w-[1680px] mx-auto
        "
      >
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4
            gap-x-5 md:gap-x-6 lg:gap-x-8 3xl:gap-x-12
            gap-y-12
          "
        >
          {categories.map((category, i) => (
            <div
              key={category.slug}
              className="h-full"
            >
              <Link
                href={category.href ?? `/${category.slug}`}
                className="group flex flex-col h-full text-inherit no-underline"
                aria-label={category.cta ?? `Browse ${category.name}`}
              >
                <div className="relative w-full aspect-[4/5] shrink-0 overflow-hidden bg-muted">
                  <Image
                    src={category.image}
                    alt={`${category.name}, ${category.tagline}`}
                    fill
                    priority={i < 4}
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className={`
                      object-cover will-change-[transform,opacity]
                      transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                      group-hover:scale-[1.035] group-hover:duration-[900ms]
                      ${category.desktopImage ? "sm:opacity-0 sm:group-hover:opacity-100" : category.hoverImage ? "sm:group-hover:opacity-0" : ""}
                    `}
                    style={category.objectPosition ? { objectPosition: category.objectPosition } : undefined}
                  />

                  {category.desktopImage && (
                    <Image
                      src={category.desktopImage}
                      alt="" aria-hidden fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      className="
                        hidden sm:block object-cover will-change-[transform,opacity]
                        transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                        group-hover:opacity-0 group-hover:scale-[1.035] group-hover:duration-[900ms]
                        pointer-events-none
                      "
                    />
                  )}

                  {!category.desktopImage && category.hoverImage && (
                    <Image
                      src={category.hoverImage}
                      alt=""
                      aria-hidden
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      className="
                        hidden sm:block object-cover will-change-[transform,opacity]
                        opacity-0
                        transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                        group-hover:opacity-100 group-hover:scale-[1.035]
                        group-hover:duration-[900ms]
                        pointer-events-none
                      "
                    />
                  )}

                  <div
                    className="
                      absolute inset-0 bg-black/0 sm:group-hover:bg-black/15
                      transition-colors duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                      group-hover:duration-[700ms]
                    "
                  />
                </div>

                <div className="pt-6 md:pt-7 lg:pt-8 flex flex-col flex-1 min-h-0">
                  <h2
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[1.75rem] md:text-[1.875rem] lg:text-[1.875rem] 3xl:text-[2.125rem]
                      font-normal leading-[1.1] tracking-[0.01em]
                      mb-3 md:mb-4
                    "
                  >
                    {category.name}
                  </h2>

                  <p
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[15px] md:text-base lg:text-[17px]
                      leading-[1.55] opacity-[0.88]
                      mb-3 md:mb-4 max-w-[38ch]
                    "
                  >
                    {category.tagline}
                  </p>

                  <p
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[14px] md:text-[15px] leading-[1.7]
                      opacity-[0.82] max-w-[48ch]
                    "
                  >
                    {category.description}
                  </p>

                  <div
                    className="
                      mt-auto pt-5 md:pt-6
                      inline-flex items-center gap-2 self-start
                      whitespace-nowrap
                      pb-1 border-b border-black/25
                      text-[13px] 2 md:
                      transition-[border-color,transform] duration-500
                      ease-[cubic-bezier(0.16,1,0.3,1)]
                      group-hover:border-black/80
                    "
                  >
                    <span>{category.cta ?? `Browse ${category.name}`}</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
