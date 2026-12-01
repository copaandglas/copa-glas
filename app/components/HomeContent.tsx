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
  },
  {
    slug: "mondrian-mirror",
    name: "The Mondrian Mirror",
    dimension: "69.5 × 100.5cm",
    price: "£8,500.00",
    image: "/mondrian-mirror.png",
    hoverImage: "/mondrian-mirror-close.png",
    tagline: "Rectilinear panes held in a grid of hand-formed copper.",
  },
  {
    slug: "fibonacci-mirror",
    name: "Fibonacci Mirror",
    dimension: "65 × 90cm",
    price: "£5,500.00",
    image: "/fibonacci-mirror-mantel.png",
    hoverImage: "/fibonacci-mirror-close.png",
    tagline: "A spiral of panes, set out in the proportions of the Fibonacci sequence.",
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
  },
];

// Phone order: copper tone Rotation, Aura, Mondrian, Rotation, Fibonacci.
const mobileOrder = [4, 3, 1, 0, 2];

function WorkCard({
  work,
  aspect,
  sizes = "100vw",
}: {
  work: FeaturedWork;
  aspect: string;
  sizes?: string;
}) {
  return (
    <Link
      href={work.href ?? `/product/${work.slug}`}
      className="group block text-inherit no-underline"
      aria-label={`View ${work.name}`}
    >
      <div className={`relative w-full ${aspect} overflow-hidden bg-stone-50`}>
        <Image
          src={work.image}
          alt={work.tagline ? `${work.name}, ${work.tagline}` : work.name}
          fill
          sizes={sizes}
          className={`
            object-cover
            transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
            group-hover:scale-[1.025] group-hover:duration-[2000ms]
            group-hover:will-change-[transform,opacity]
            ${work.desktopImage ? "sm:opacity-0 sm:group-hover:opacity-100" : work.hoverImage ? "sm:group-hover:opacity-0" : ""}
          `}
        />
        {work.desktopImage && (
          <Image
            src={work.desktopImage}
            alt=""
            aria-hidden
            fill
            sizes={sizes}
            className="
              hidden sm:block object-cover
              transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
              group-hover:opacity-0 group-hover:scale-[1.025]
              group-hover:duration-[2000ms]
              group-hover:will-change-[transform,opacity]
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
            sizes={sizes}
            className="
              hidden sm:block object-cover opacity-0
              transition-[transform,opacity] duration-0 ease-[cubic-bezier(0.37,0,0.63,1)]
              group-hover:opacity-100 group-hover:scale-[1.025]
              group-hover:duration-[2000ms]
              group-hover:will-change-[transform,opacity]
              pointer-events-none
            "
          />
        )}
      </div>

      <div className="pt-3.5 sm:pr-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between sm:justify-start gap-x-4 gap-y-0.5">
            <h3 className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[1.15rem] md:text-[1.25rem]
              font-normal leading-[1.3] tracking-[0.01em] text-black/85
            ">
              {work.name}
            </h3>
            {work.price && (
              <span className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[14px] tabular-nums text-black/70 shrink-0
              ">
                {work.price}
              </span>
            )}
          </div>
          {work.tagline && (
            <p className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[14.5px] leading-[1.55] text-black/65 mt-1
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
          className="px-5 sm:px-10 lg:px-16 xl:px-20 pt-20 md:pt-28 lg:pt-32 pb-16 md:pb-20 lg:pb-24"
        >

          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-x-16 xl:gap-x-24">
            <h1
              className="
                lg:w-[55%] xl:w-[57%] shrink-0
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.2rem,7vw,5rem)] lg:text-[clamp(2.6rem,5vw,5rem)]
                xl:text-[clamp(2.6rem,5.25vw,5rem)]
                leading-[1.04] -tracking-[0.016em] font-normal
              "
            >
              Hand-cut glass and <span className="whitespace-nowrap">hand-formed</span> copper, made to order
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
                <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[16px] md:text-[17px] leading-[1.75] text-black/70 max-w-[36ch]">
                  Working in copper and hand-cut glass, Copa + Glas makes mirrors
                  and lighting that are works of art in their own right, made to
                  invite curiosity and conversation. Each is drawn, cut and
                  assembled in our East London workshop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Selected works" className="pb-16 md:pb-24 lg:pb-28">
          <h2
            className="
              px-5 sm:px-10 lg:px-16 xl:px-20 mb-8 md:mb-10
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal
            "
          >
            Selected works
          </h2>

          {/* Phones: a single column in its own order */}
          <div className="sm:hidden px-5 space-y-12">
            {mobileOrder.map((i) => (
              <WorkCard key={featuredWorks[i].slug} work={featuredWorks[i]} aspect="aspect-[4/5]" />
            ))}
          </div>

          {/* Larger screens: rows set close together, as on the Archive page */}
          <div className="hidden sm:flex flex-col gap-8 lg:gap-10 px-5 sm:px-10 lg:px-16 xl:px-20">
            <div className="flex gap-1">
              {[4, 3].map((i) => (
                <div key={featuredWorks[i].slug} className="flex-1 min-w-0">
                  <WorkCard work={featuredWorks[i]} aspect="aspect-[19/20]" sizes="50vw" />
                </div>
              ))}
            </div>
            <div className="flex gap-1">
              {[1, 2, 0].map((i) => (
                <div key={featuredWorks[i].slug} className="flex-1 min-w-0">
                  <WorkCard work={featuredWorks[i]} aspect="aspect-[4/5]" sizes="33vw" />
                </div>
              ))}
            </div>
          </div>

          <div
            className="px-5 sm:px-10 lg:px-16 xl:px-20 mt-10 md:mt-12"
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
              py-16 md:py-20 lg:py-24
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
                    text-[16px] md:text-[17px]
                    leading-[1.75] text-white/70 max-w-[46ch] mb-10 md:mb-14
                  "
                >
                  Any work in the collection can be scaled, refinished or wholly
                  reconceived. We can also begin with a blank page, for a private
                  residence, an architectural brief or a single work. We welcome
                  collectors, designers and architects.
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
            py-16 md:py-20 lg:py-24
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
                  A lineage over a century in the making
                </h2>
                <p
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[16px] md:text-[17px]
                    leading-[1.75] text-black/70 max-w-[46ch] mb-9 md:mb-11
                  "
                >
                  Our glazing tradition begins with the Luxfer Prism Company and the
                  copper-section technique later transformed by Frank Lloyd Wright.
                  We carry that lineage forward by hand, in the same materials and
                  with the same intention.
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
