"use client";

import Image from "next/image";
import Link from "next/link";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import AutoplayVideo from "@/app/components/AutoplayVideo";

export default function AboutPage() {

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant="dark" />

      {/* ── Hero + Studio intro ──────────────────────── */}
      <section
        className="
          pt-28 md:pt-36 lg:pt-44
          pb-16 md:pb-20 lg:pb-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-y-1.5 text-[13px] mb-14 md:mb-20"
        >
          <Link href="/" className="opacity-45 hover:opacity-90 transition-opacity duration-400 no-underline text-inherit">
            Home
          </Link>
          <span className="opacity-20 mx-2">/</span>
          <span className="opacity-85">About</span>
        </nav>

        {/* Two-column: text left, founders image right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_42%] gap-12 lg:gap-16 xl:gap-20 items-stretch">

          {/* Left: headline at the top, copy level with the foot of the photograph */}
          <div className="lg:flex lg:flex-col lg:justify-between lg:pb-10">

            <h1
              className="font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.6rem,6vw,5rem)]
                leading-[1.03] -tracking-[0.01em] font-normal
                mb-8
              "
            >
              A studio of makers
            </h1>


            <div
              className="space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[17px] md:text-[19px] lg:text-[22px]
                leading-[1.55] text-black/85 max-w-[32ch]
              "
            >
              <p>
                Copa + Glas was founded in 2021 by Anthony McCarty and Bradley
                McWhinney. What began as a conversation in the workshop has grown
                into a small studio of skilled craftspeople, working with two
                materials above all others: copper and glass.
              </p>
            </div>
          </div>

          {/* Right: founders image */}
          <div
            className="lg:sticky lg:top-28"
          >
            <Image
              src="/founders.png"
              alt="Bradley McWhinney and Anthony McCarty in the East London workshop"
              width={746}
              height={1024}
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="w-full h-auto"
            />
            <p className="mt-3 text-[13px] text-black/60 flex justify-between">
              <span>Bradley McWhinney</span>
              <span>Anthony McCarty</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── The People ───────────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">

          {/* Bradley */}
          <div
          >
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.5rem,2.5vw,2rem)]
                leading-[1.15] font-normal mb-1
              "
            >
              Bradley McWhinney
            </h2>
            <p className="text-[13px] text-black/60 mb-6">
              Creative Director
            </p>
            <div
              className="
                space-y-4
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base leading-[1.85] text-black/78
              "
            >
              <p>
                Bradley&apos;s background is in design, and that sensibility runs
                through the creative side of the studio: how new ideas develop, how
                commissions are approached, and how Copa + Glas presents its work.
              </p>
              <p>
                He also oversees the day-to-day running of the business, and
                believes the commercial and the craft should never be at odds. A
                well-run studio makes better work.
              </p>
            </div>
          </div>

          {/* Anthony */}
          <div
          >
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.5rem,2.5vw,2rem)]
                leading-[1.15] font-normal mb-1
              "
            >
              Anthony McCarty
            </h2>
            <p className="text-[13px] text-black/60 mb-6">
              Master Craftsman
            </p>
            <div
              className="
                space-y-4
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base leading-[1.85] text-black/78
              "
            >
              <p>
                Anthony found his calling at sixteen. Captivated by glass, its
                structure and the precision it demands, he was apprenticed to a
                world-renowned stained glass studio in Shoreditch, East London. He
                learned early that the material asks for patience above all else.
              </p>
              <p>
                Four decades later, that discipline is the foundation of everything
                the studio makes. His past commissions include conservation work on
                Big Ben and an extensive installation at the Grade II listed Hotel
                Café Royal on Regent Street, where over a thousand handmade copper
                screens line the four floors of the hotel&apos;s celebrated
                lightwell.
              </p>
              <p>
                He specialises in reviving techniques that have been overlooked or
                forgotten, and in bringing them forward without compromise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Technique ────────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-[55%_1fr] gap-10 md:gap-14 lg:gap-16">

          {/* Video left */}
          <div
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-dark">
              <AutoplayVideo
                aria-label="Hand-cut glass being worked in the Copa + Glas studio"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
              >
                <source src="/copa.webm" type="video/webm" />
                <source src="/copa.mp4" type="video/mp4" />
              </AutoplayVideo>
            </div>
          </div>

          {/* Text right */}
          <div
            className="flex flex-col justify-center lg:py-8"
          >

            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.5rem,2.8vw,2.1rem)]
                leading-[1.3] font-normal text-black/88
                mb-8 md:mb-10
              "
            >
              The technique
            </h2>

            <div
              className="
                space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[16px] md:text-[17px]
                leading-[1.7] text-black/75
              "
            >
              <p>
                Every work is composed of hand-cut panes, set one at a time within a
                framework of pure, solid copper.
              </p>
              <p>
                The technique is precise but flexible. Scale, shape, glass and
                composition are all adapted to the commission, whether that is a
                work from the collection, an architectural brief or a private work.
                What does not change is how it is made: by hand, with full
                attention, from start to finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Commissions CTA ──────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          bg-[#ede9e2]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
        "
      >
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-20">

          <div className="max-w-[560px]">
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.75rem,3.5vw,2.75rem)]
                leading-[1.15] -tracking-[0.005em] font-normal
                mb-6 text-black/92
              "
            >
              Commissions and collaborations
            </h2>
            <p
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] leading-[1.8] text-black/72
              "
            >
              We welcome enquiries from collectors, interior designers, architects
              and partners exploring new spaces and new materials.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end shrink-0">
            <Link
              href="/contact"
              className="
                group inline-flex items-center justify-center
                py-4 px-8 md:py-[1.125rem] md:px-10
                min-w-[16rem]
                text-[13px]
                text-white no-underline bg-dark
                transition-colors duration-500 hover:bg-black
              "
            >
              <span>Begin a commission</span>
            </Link>

            <Link
              href="/contact"
              className="
                text-[13px]
                text-black/65 hover:text-black
                no-underline transition-colors duration-300
                border-b border-black/20 pb-0.5 self-start md:self-end
              "
            >
              Or contact the studio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
