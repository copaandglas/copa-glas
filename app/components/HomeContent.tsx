"use client";

import Image from "next/image";
import Link from "next/link";

import Footer from "@/app/components/Footer";
import AutoplayVideo from "@/app/components/AutoplayVideo";

interface FeaturedWork {
  slug: string;
  name: string;
  dimension: string;
  price: string;
  image: string;
  hoverImage?: string;
  desktopImage?: string;
  tagline: string;
  aspect: string;
  href?: string;
}

const featuredWorks: FeaturedWork[] = [
  {
    slug: "rotation-mirror",
    name: "Rotation Mirror",
    dimension: "97cm Ø",
    price: "£6,000.00",
    image: "/rotation-mirror.png",
    hoverImage: "/rotation-mirror-close.png",
    tagline: "Twenty-six hand-cut facets set in solid copper.",
    aspect: "aspect-[4/5]",
  },
  {
    slug: "mondrian-mirror",
    name: "The Mondrian Mirror",
    dimension: "69.5 × 100.5cm",
    price: "£8,500.00",
    image: "/mondrian-mirror.png",
    hoverImage: "/mondrian-mirror-close.png",
    tagline: "Rectilinear panes held in a grid of hand-formed copper.",
    aspect: "aspect-[3/4]",
  },
  {
    slug: "fibonacci-mirror",
    name: "Fibonacci Mirror",
    dimension: "65 × 90cm",
    price: "£5,500.00",
    image: "/fibonacci-mirror-mantel.png",
    hoverImage: "/fibonacci-mirror-close.png",
    tagline: "Panes set out in the proportions of the Fibonacci sequence.",
    aspect: "aspect-[5/6]",
  },
  {
    slug: "aura-wall-light",
    name: "Aura Wall Light",
    dimension: "",
    price: "",
    image: "/aura-wall-light-interior.webp",
    hoverImage: "/aura-wall-light-interior.webp",
    desktopImage: "/aura-wall-light-interior-off.webp",
    tagline: "Copper and art glass, made to commission.",
    aspect: "aspect-[3/4]",
    href: "/product/aura-wall-light",
  },
  {
    slug: "rotation-mirror-copper-tone",
    name: "Rotation Mirror in Copper Tone",
    dimension: "97cm Ø",
    price: "£7,000.00",
    image: "/rotation-mirror-copper-tone.webp",
    hoverImage: "/rotation-mirror-copper-tone-close.webp",
    tagline: "The Rotation, in copper tone glass.",
    aspect: "aspect-[4/5]",
  },
];

// Phone order: copper tone Rotation, Aura, Mondrian, Rotation, Fibonacci.
const mobileOrder = [4, 3, 1, 0, 2];

function WorkCard({ work }: { work: FeaturedWork }) {
  return (
    <Link
      href={work.href ?? `/product/${work.slug}`}
      className="group block text-inherit no-underline"
      aria-label={`View ${work.name}`}
    >
      <div className={`relative w-full ${work.aspect} overflow-hidden bg-stone-50`}>
        <Image
          src={work.image}
          alt={work.tagline ? `${work.name}, ${work.tagline}` : work.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"
          className={`
            object-cover
            transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
            group-hover:scale-[1.025] group-hover:duration-[2000ms] group-hover:will-change-[transform,opacity]
            ${work.desktopImage ? "sm:opacity-0 sm:group-hover:opacity-100" : work.hoverImage ? "sm:group-hover:opacity-0" : ""}
          `}
        />
        {work.desktopImage && (
          <Image
            src={work.desktopImage}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"
            className="
              hidden sm:block object-cover
              transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
              group-hover:opacity-0 group-hover:scale-[1.025] group-hover:duration-[2000ms] group-hover:will-change-[transform,opacity]
              pointer-events-none
            "
          />
        )}
        {work.hoverImage && !work.desktopImage && (
          <Image
            src={work.hoverImage}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 430px"
            className="
              hidden sm:block object-cover opacity-0
              transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
              group-hover:opacity-100 group-hover:scale-[1.025] group-hover:duration-[2000ms] group-hover:will-change-[transform,opacity]
              pointer-events-none
            "
          />
        )}
      </div>

      <div className="pt-4 md:pt-5 flex items-start gap-3.5">
        <div className="flex-1 min-w-0 border-t border-black/[0.09] pt-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[0.95rem] md:text-[1rem]
              font-normal leading-[1.3] tracking-[0.01em] text-black/85
            ">
              {work.name}
            </h3>
            {work.price && (
              <span className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[13px] tabular-nums text-black/60 shrink-0
              ">
                {work.price}
              </span>
            )}
          </div>
          {work.tagline && (
            <p className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[13px] leading-[1.6] text-black/60 mt-1
            ">
              {work.tagline}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function HomeContent() {

  return (
    <>
      <div className="relative z-10 bg-white text-dark w-full overflow-hidden">
        <section
          aria-label="The studio"
          className="px-5 sm:px-10 lg:px-16 xl:px-20 pt-28 md:pt-40 lg:pt-52 pb-20 md:pb-28 lg:pb-36"
        >

          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-x-16 xl:gap-x-24">
            <h1
              className="
                lg:w-[55%] xl:w-[57%] shrink-0
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.2rem,7vw,5rem)] lg:text-[clamp(2.6rem,5vw,5rem)] xl:text-[clamp(2.6rem,5.25vw,5rem)]
                leading-[1.04] -tracking-[0.016em] font-normal
              "
            >
              Hand-cut glass and hand-formed copper, made to order
            </h1>

            <div className="mt-12 lg:mt-0 flex flex-col items-start min-w-0">
              <div
                className="w-[44vw] sm:w-[32vw] lg:w-[88%] xl:w-[82%] max-w-[220px] lg:max-w-none ml-auto lg:ml-0"
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-stone-50">
                  <AutoplayVideo
                    src="/Annealing.MP4"
                    aria-label="Annealing a copper section in the Copa + Glas workshop"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-[13px] text-black/60">
                  Annealing a copper section in the workshop
                </p>
              </div>

              <div
                className="mt-12 w-full"
              >
                <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[14.5px] xl:text-[15.5px] leading-[1.75] text-black/70 max-w-[36ch]">
                  Each mirror and light is drawn, cut and assembled in our East
                  London workshop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Selected works" className="pb-24 md:pb-32 lg:pb-44">
          <p
            className="px-5 sm:px-10 lg:px-16 xl:px-20 text-[13px] text-black/60 mb-16 md:mb-20 lg:mb-24"
          >
            Selected works
          </p>

          {/* Phones: a single column in its own order */}
          <div className="sm:hidden px-5 space-y-20">
            {mobileOrder.map((i) => (
              <div
                key={featuredWorks[i].slug}
              >
                <WorkCard work={featuredWorks[i]} />
              </div>
            ))}
          </div>

          <div className="hidden sm:block">
            <div
              className="px-5 sm:px-10 lg:px-16 xl:px-20"
            >
              <div className="flex flex-col lg:flex-row lg:items-start">
                <div className="w-full sm:w-[72%] lg:w-[46%] xl:w-[36%] lg:max-w-[430px] lg:ml-[5%] shrink-0">
                  <WorkCard work={featuredWorks[4]} />
                </div>
                <div className="w-full sm:w-[52%] lg:w-[28%] xl:w-[22%] lg:max-w-[300px] sm:ml-auto lg:mr-[9%] shrink-0 mt-20 md:mt-28 lg:mt-48">
                  <WorkCard work={featuredWorks[3]} />
                </div>
              </div>
            </div>

            <div className="
              px-5 sm:px-10 lg:px-16 xl:px-20
              mt-20 md:mt-28 lg:mt-36
              flex flex-col sm:flex-row sm:items-start sm:gap-12
            ">
              <div
                className="w-full sm:w-[44%] lg:w-[280px] xl:w-[300px] shrink-0 lg:mt-16"
              >
                <WorkCard work={featuredWorks[1]} />
              </div>
              <div
                className="mt-14 sm:mt-0 w-full sm:w-[52%] lg:w-[320px] xl:w-[340px] shrink-0 lg:ml-auto lg:mr-[8%]"
              >
                <WorkCard work={featuredWorks[2]} />
              </div>
            </div>

            <div
              className="px-5 sm:px-10 lg:px-16 xl:px-20 mt-20 md:mt-28 lg:mt-36"
            >
              <div className="w-full sm:w-[65%] lg:w-[38%] xl:w-[30%] lg:max-w-[380px] lg:ml-[20%]">
                <WorkCard work={featuredWorks[0]} />
              </div>
            </div>
          </div>

          <div
            className="px-5 sm:px-10 lg:px-16 xl:px-20 mt-16 md:mt-20 lg:mt-24"
          >
            <Link
              href="/collection"
              className="
                group inline-flex items-center gap-3
                text-[13px] text-black/60 no-underline
                transition-colors duration-700 hover:text-black/70
              "
            >
              <span className="pb-px border-b border-current transition-colors duration-700">View the collection</span>
            </Link>
          </div>
        </section>

        <section
          aria-label="Bespoke and commissions"
          className="relative bg-dark text-white overflow-hidden"
        >

          <div
            className="
              relative z-10 max-w-[1440px] mx-auto
              px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
              py-24 md:py-32 lg:py-40
            "
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div
                className="lg:col-span-7 order-2 lg:order-1"
              >
                <h2
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[clamp(2rem,4.6vw,3.5rem)]
                    leading-[1.08] -tracking-[0.01em] font-normal
                    mb-9 md:mb-11 max-w-[18ch]
                  "
                >
                  Works by commission
                </h2>

                <p
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[14.5px] md:text-[15px] lg:text-[16px]
                    leading-[1.75] text-white/70 max-w-[46ch] mb-10 md:mb-14
                  "
                >
                  Any work in the collection can be made in another size or
                  finish, or redesigned. We also design from scratch, for a
                  private house or an architectural project.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
                  <Link
                    href="/bespoke"
                    className="
                      group inline-flex items-center gap-4
                      text-[13px] text-white/90 no-underline
                      pb-px border-b border-white/30
                      transition-colors duration-700 hover:text-white hover:border-white/70
                    "
                  >
                    <span>Begin a commission</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="
                      text-[13px] text-white/65 hover:text-white/65
                      no-underline transition-colors duration-500
                      pb-px border-b border-white/15 hover:border-white/35 self-start sm:self-auto
                    "
                  >
                    Contact the studio
                  </Link>
                </div>
              </div>

              <div
                className="lg:col-span-4 lg:col-start-9 order-1 lg:order-2"
              >
                <div className="w-full max-w-[300px] sm:max-w-[320px] lg:max-w-none mx-auto lg:ml-auto lg:mr-0">
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-black/40 border border-white/12">
                    <AutoplayVideo
                      aria-label="Hand-cut glass being worked in the studio"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    >
                      <source src="/copa.webm" type="video/webm" />
                      <source src="/copa.mp4" type="video/mp4" />
                    </AutoplayVideo>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <p className="mt-3 text-[13px] text-white/65">
                    Cutting glass in the workshop
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Origins"
          className="
            px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
            py-16 md:py-24 lg:py-32
          "
        >
          <div className="max-w-[1440px] mx-auto relative">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-0 lg:gap-x-0 relative z-[1]">
              <div
                className="lg:col-span-7 lg:row-start-1 lg:col-start-1 relative z-0"
              >
                <div className="relative w-full aspect-[4/5] lg:aspect-[5/6] overflow-hidden bg-faint border border-black/[0.06]">
                  <Image
                    src="/luxferdoors.jpeg"
                    alt="Archival Luxfer prism glazing, copper sections holding hand-cut glass"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-[13px] text-black/60">Luxfer, 1897</p>
              </div>

              <div
                className="
                  lg:col-span-6 lg:col-start-7 lg:row-start-1
                  relative z-10
                  lg:mt-52 lg:-ml-16 xl:-ml-24
                  bg-white
                  px-0 lg:px-10 xl:px-12 lg:py-10 xl:py-12
                  pt-8 lg:pt-10
                "
              >
                <h2
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[clamp(1.75rem,4vw,3rem)]
                    leading-[1.1] -tracking-[0.008em] font-normal mb-7 md:mb-9
                  "
                >
                  A technique from 1897
                </h2>
                <p
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[14.5px] md:text-[15px] lg:text-[16px]
                    leading-[1.75] text-black/70 max-w-[46ch] mb-9 md:mb-11
                  "
                >
                  Copper-section glazing was introduced by the Luxfer Prism
                  Company and later developed by Frank Lloyd Wright. We still
                  make it by hand, in the same materials.
                </p>
                <Link
                  href="/origins"
                  className="
                    group inline-flex items-center gap-3
                    text-[13px] text-black/60
                    no-underline pb-px border-b border-black/18
                    transition-colors duration-700 hover:text-black/75 hover:border-black/40
                  "
                >
                  <span>Read about our origins</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="relative z-20">
        <Footer />
      </div>
    </>
  );
}
