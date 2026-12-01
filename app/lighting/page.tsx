"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

interface Light {
  slug: string;
  name: string;
  designer: string;
  dimension: string;
  price: string;
  image: string;
  tagline: string;
  leadTime: string;
  edition?: string;
  href?: string;
}

const lights: Light[] = [
  {
    slug: "aura-wall-light",
    name: "Aura Wall Light",
    designer: "Copa + Glas Studio",
    dimension: "Bespoke · made to order",
    price: "Enquire",
    image: "/aura-wall-light-interior.webp",
    tagline:
      "Copper and art glass, made to commission.",
    leadTime: "Made to order",
  },
];

export default function LightingPage() {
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
          <Link
            href="/collection"
            className="text-inherit no-underline opacity-50 hover:opacity-90 transition-opacity"
          >
            Collection
          </Link>
          <span className="opacity-25 mx-2">/</span>
          <span className="opacity-90">Lighting</span>
        </nav>


        <h1
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] 3xl:text-[3.75rem]
            font-normal leading-[1.08] -tracking-[0.005em]
            max-w-3xl mb-5 md:mb-7 lg:mb-8
          "
        >
          Lighting in copper and art glass
        </h1>

        <p
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-lg 3xl:text-[19px]
            leading-[1.75] max-w-xl
          "
        >
          A small, growing body of sculptural lighting. Each work is made by hand,
          to order, in our East London workshop, in the same copper and glass as our
          mirrors. By day each stands as a composition in its own right;
          illuminated, it reveals the depth and colour of the art glass.
        </p>
      </div>

      {/* ---- Grid ---- */}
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
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-x-5 sm:gap-x-5 md:gap-x-6 lg:gap-x-8 3xl:gap-x-10
            gap-y-10 sm:gap-y-10 md:gap-y-12 lg:gap-y-14
          "
        >
          {lights.map((light, i) => (
            <div className=""
              key={light.slug}
            >
              <Link
                href={light.href ?? `/product/${light.slug}`}
                className="group block text-inherit no-underline"
                aria-label={`View ${light.name}`}
              >
                <div
                  className="
                    relative w-full aspect-[4/5] overflow-hidden bg-muted
                  "
                >
                  <Image
                    src={light.image}
                    alt={`${light.name}, ${light.tagline}`}
                    fill
                    priority={i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover
                      transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]
                      group-hover:scale-[1.08]
                    "
                  />

                  <div
                    className="
                      absolute inset-0 bg-black/0 sm:group-hover:bg-black/20
                      transition-colors duration-500
                    "
                  />

                  {/* Desktop hover overlay - tagline + cue */}
                  <div
                    className="
                      hidden sm:flex
                      absolute inset-x-0 bottom-0 p-4 md:p-5
                      items-end justify-between gap-3
                      opacity-0 translate-y-2
                      group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                      pointer-events-none
                    "
                  >
                    <p
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[13px] md:text-[14px] leading-[1.45]
                        text-white/95 max-w-[24ch]
                        [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]
                      "
                    >
                      {light.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-4 sm:pt-4 md:pt-5 lg:pt-6">
                  <h2
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[1.375rem] sm:text-[1.125rem] md:text-[1.25rem]
                      lg:text-[1.375rem] 3xl:text-[1.5rem]
                      font-normal leading-[1.2] tracking-[0.01em]
                      mb-2 sm:mb-1.5 md:mb-2
                    "
                  >
                    {light.name}
                  </h2>

                  <p
                    className="
                      sm:hidden
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[15px] leading-[1.6]
                      opacity-[0.85] mb-3.5
                      max-w-[36ch]
                    "
                  >
                    {light.tagline}
                  </p>

                  <div
                    className="
                      flex items-baseline justify-between gap-3
                      text-[12px] sm:text-[11px] md:text-[12px]
                      pt-3 sm:pt-0 border-t sm:border-t-0 border-black/[0.08]
                    "
                  >
                    <span className="opacity-75">
                      {light.dimension}
                    </span>
                    <span
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[14px] sm:text-[13px] md:text-[14px] tabular-nums opacity-80
                      "
                    >
                      {light.price}
                    </span>
                  </div>

                  <div
                    className="
                      sm:hidden mt-3.5 flex items-center gap-2
                      text-[13px] opacity-85
                    "
                  >
                    <span className="pb-1 border-b border-black/25">View the work</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <p
          className="
            mt-16 md:mt-20 lg:mt-24
            font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-[17px]
            leading-[1.7] opacity-[0.75]
            max-w-[44ch]
          "
        >
          Further lighting is in development in the studio. Enquire to be the
          first to see it.
        </p>
      </div>

      {/* ---- Commission prompt ---- */}
      <section
        className="
          bg-faint border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
        "
      >
        <div
          className="
            max-w-[1400px] 3xl:max-w-[1680px] mx-auto
            px-[max(1.25rem,env(safe-area-inset-left))]
            md:px-[max(2.25rem,env(safe-area-inset-left))]
            lg:px-[max(3.5rem,env(safe-area-inset-left))]
            3xl:px-[max(5rem,env(safe-area-inset-left))]
            flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-16
          "
        >
          <div className="max-w-xl">
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[1.75rem] md:text-[2.125rem] lg:text-[2.5rem] 3xl:text-[2.75rem]
                font-normal leading-[1.12] -tracking-[0.005em] mb-5 md:mb-6
              "
            >
              Lighting by commission
            </h2>
            <p
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px]
                leading-[1.75] opacity-[0.88]
              "
            >
              Every light can be scaled, finished or reconfigured to suit a
              particular place or an architectural brief. We welcome conversations
              with
              collectors, interior designers and architects.
            </p>
          </div>

          <Link
            href="/bespoke"
            className="
              inline-flex items-center gap-2
              text-[13px]
              text-inherit no-underline
              py-4 px-6 md:py-[1.125rem] md:px-8
              bg-black text-white
              transition-colors duration-200
              hover:bg-[#1a1a1a]
              self-start lg:self-end
            "
            style={{ color: "#fff" }}
          >
            <span>Enquire about a commission</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
