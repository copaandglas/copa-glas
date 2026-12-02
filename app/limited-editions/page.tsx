"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

interface Edition {
  slug: string;
  name: string;
  designer: string;
  dimension: string;
  price: string;
  image: string;
  hoverImage?: string;
  objectPosition?: string;
  aspectRatio?: string;
  tagline: string;
  leadTime: string;
  edition: string;
}

const principles = [
  { title: "Numbered", text: "Each work carries its number within the edition, from 1/10 to 10/10, engraved on its copper plate." },
  { title: "Signed", text: "Signed by Anthony McCarty, Master Craftsman, and recorded in the studio register before it leaves the workshop." },
  { title: "Certificated", text: "Accompanied by a certificate of authenticity on cotton rag paper, bearing the same number as the plate." },
  { title: "Closed", text: "Once complete, an edition is not made again in any size, colour or finish." },
];

const editions: Edition[] = [
  {
    slug: "prairie-mirror",
    name: "The Prairie Mirror",
    designer: "Copa + Glas Studio",
    dimension: "31.5 × 91cm",
    price: "Price on request",
    image: "/prairie-mirror-wallpaper.webp",
    aspectRatio: "1027/1532",
    tagline:
      "An architectural homage: prairie geometries in copper, silvered glass and art glass.",
    leadTime: "Made to order",
    edition: "Edition of ten",
  },
  {
    slug: "rotation-confetti-mirror",
    name: "The Rotation Confetti Mirror",
    designer: "Copa + Glas Studio",
    dimension: "97cm Ø",
    price: "Price on request",
    image: "/rotation-confetti-mirror.png",
    tagline:
      "A celebratory version of the Rotation, in coloured art glass.",
    leadTime: "Made to order",
    edition: "Edition of ten",
  },
];

export default function LimitedEditionsPage() {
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
          <span className="opacity-90">Editions</span>
        </nav>

        <h1
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] 3xl:text-[3.75rem]
            font-normal leading-[1.08] -tracking-[0.005em]
            max-w-3xl mb-5 md:mb-7 lg:mb-8
          "
        >
          Editions of ten
        </h1>

        <p
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-lg 3xl:text-[19px]
            leading-[1.75] max-w-xl
          "
        >
          Each work is made in a single edition of ten, numbered and signed by hand,
          with a certificate on cotton rag paper and a copper provenance plate. Once
          complete, an edition is closed.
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
            grid grid-cols-1 sm:grid-cols-2
            gap-x-5 sm:gap-x-5 md:gap-x-6 lg:gap-x-8 3xl:gap-x-10
            gap-y-10 sm:gap-y-10 md:gap-y-12 lg:gap-y-14
          "
        >
          {editions.map((piece, i) => (
            <div className=""
              key={piece.slug}
            >
              <Link
                href={`/product/${piece.slug}`}
                className="group block text-inherit no-underline"
                aria-label={`View ${piece.name}`}
              >
                {/* Uniform image tile */}
                <div
                  className="relative w-full overflow-hidden bg-muted"
                  style={{ aspectRatio: piece.aspectRatio ?? "4/5" }}
                >
                  <Image
                    src={piece.image}
                    alt={`${piece.name}, ${piece.tagline}`}
                    fill
                    priority={i < 2}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className={`
                      object-cover will-change-[transform,opacity]
                      transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                      group-hover:scale-[1.03] group-hover:duration-[1500ms]
                      ${piece.hoverImage ? "sm:group-hover:opacity-0" : ""}
                    `}
                    style={piece.objectPosition ? { objectPosition: piece.objectPosition } : undefined}
                  />

                  {piece.hoverImage && (
                    <Image
                      src={piece.hoverImage}
                      alt=""
                      aria-hidden
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="
                        hidden sm:block object-cover will-change-[transform,opacity]
                        opacity-0
                        transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                        group-hover:opacity-100 group-hover:scale-[1.03]
                        group-hover:duration-[1500ms]
                        pointer-events-none
                      "
                    />
                  )}

                  <div
                    className="
                      absolute inset-0 bg-black/0 sm:group-hover:bg-black/15
                      transition-colors duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                      group-hover:duration-[1100ms]
                    "
                  />

                  {/* Desktop hover overlay - tagline + cue */}
                  <div
                    className="
                      hidden sm:flex
                      absolute inset-x-0 bottom-0 p-4 md:p-5
                      items-end justify-between gap-3
                      opacity-0 translate-y-3
                      group-hover:opacity-100 group-hover:translate-y-0
                      transition-[opacity,transform] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
                      group-hover:duration-[1300ms]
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
                      {piece.tagline}
                    </p>
                  </div>
                </div>

                {/* Meta */}
                <div className="pt-4 sm:pt-4 md:pt-5 lg:pt-6">
                  <h2
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[1.375rem] sm:text-[1.25rem] md:text-[1.5rem]
                      lg:text-[1.625rem] 3xl:text-[1.75rem]
                      font-normal leading-[1.2] tracking-[0.01em]
                      mb-2 sm:mb-1.5 md:mb-2
                    "
                  >
                    {piece.name}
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
                    {piece.tagline}
                  </p>

                  <div
                    className="
                      flex items-baseline justify-between gap-3
                      text-[12px] sm:text-[11px] md:text-[12px]
                      pt-3 sm:pt-0 border-t sm:border-t-0 border-black/[0.08]
                    "
                  >
                    <span className="opacity-75">
                      {piece.dimension}
                    </span>
                    <span
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[14px] sm:text-[13px] md:text-[14px] tabular-nums opacity-80
                      "
                    >
                      {piece.price}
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
      </div>

      {/* ---- The edition ---- */}
      <section
        aria-labelledby="edition-heading"
        className="
          border-t border-black/[0.06]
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
          "
        >
          <h2
            id="edition-heading"
            className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[1.75rem] md:text-[2.125rem] lg:text-[2.5rem] 3xl:text-[2.75rem]
              font-normal leading-[1.12] -tracking-[0.005em]
              max-w-2xl mb-10 md:mb-14
            "
          >
            How the editions are made
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-10 gap-y-8 md:gap-y-10">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-black/[0.1] pt-5">
                <dt className="text-[13px] opacity-75 mb-3">
                  {item.title}
                </dt>
                <dd
                  className="
                    m-0
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[15px] md:text-base leading-[1.7] opacity-[0.88]
                  "
                >
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- Enquiry prompt ---- */}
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
              Acquiring an edition
            </h2>
            <p
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px]
                leading-[1.75] opacity-[0.88]
              "
            >
              Editions are released quietly, and collectors on our{" "}
              <Link
                href="/private-list"
                className="text-inherit underline underline-offset-[3px] decoration-black/25 hover:decoration-black/60 transition-colors duration-300"
              >
                private list
              </Link>{" "}
              hear of new works first. To enquire about a work within an open
              edition, or to be introduced to a forthcoming work, please write to us
              directly.
            </p>
          </div>

          <Link
            href="/contact"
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
            <span>Enquire about an edition</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
