"use client";

import Image from "next/image";
import Link from "next/link";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export default function CollaborativePage() {

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant="dark" />

      {/* Hero */}
      <section
        className="
          pt-28 md:pt-36 lg:pt-44
          pb-20 md:pb-28 lg:pb-36
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-y-1.5 text-[13px] mb-14 md:mb-20"
        >
          <Link
            href="/"
            className="opacity-45 hover:opacity-90 transition-opacity duration-400 no-underline text-inherit"
          >
            Home
          </Link>
          <span className="opacity-20 mx-2">/</span>
          <span className="opacity-85">Collaborations</span>
        </nav>

        <h1
          className="font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[clamp(2.6rem,6vw,5rem)]
            leading-[1.03] -tracking-[0.01em] font-normal
            mb-8 max-w-[18ch]
          "
        >
          Collaborations
        </h1>


        <div
          className="max-w-[640px] space-y-5
            font-[family-name:var(--font-newsreader),Georgia,serif]
            text-[15px] md:text-base lg:text-[17px]
            leading-[1.85] text-black/80
          "
        >
          <p>
            Beyond the collection, the studio works selectively with artists and
            designers.
          </p>
          <p>
            Each collaboration starts from a shared brief.
          </p>
        </div>
      </section>

      {/* Artists & designers */}
      <section
        className="
          border-t border-black/[0.06]
          py-20 md:py-28 lg:py-36
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
        "
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-28 items-start">
          <div
          >
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.75rem,3.5vw,2.75rem)]
                leading-[1.15] -tracking-[0.005em] font-normal
                mb-6 text-black/92
              "
            >
              Artists and designers
            </h2>
            <div
              className="
                space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base leading-[1.85] text-black/75
              "
            >
              <p>
                The studio invites a small number of artists and designers whose
                work suits copper and glass.
              </p>
              <p>
                New collaborations are announced as they are confirmed. If you are
                an artist or designer with a project in mind, please write to
                us.
              </p>
            </div>
          </div>

          <div
          >
            <div className="relative aspect-[4/5] bg-[#e8e3db] overflow-hidden">
              <Image
                src="/copaxlucywilliams.jpg"
                alt="Three Geishas, by Copa + Glas in collaboration with Lucy Williams"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-[13px] text-black/60">
              <span className="block">Three Geishas</span>
              <span className="block mt-1">In collaboration with Lucy Williams</span>
              <span className="block mt-1">Limited-edition photographic print</span>
            </p>
            <Link
              href="/product/three-geishas"
              className="
                group mt-4 inline-flex items-center gap-2
                text-[13px]
                text-black/60 no-underline
                transition-colors duration-400 hover:text-black/90
              "
            >
              <span>View the work</span>
            </Link>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section
        className="
          border-t border-black/[0.06]
          bg-[#ede9e2]
          py-20 md:py-28 lg:py-36
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
        "
      >
        <div className="max-w-[1440px] mx-auto flex flex-col gap-10">
          <div className="max-w-[560px]">
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(1.75rem,3.5vw,2.75rem)]
                leading-[1.15] -tracking-[0.005em] font-normal
                mb-6 text-black/92
              "
            >
              Propose a collaboration
            </h2>
            <p
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] leading-[1.8] text-black/72
              "
            >
              We welcome enquiries from artists and designers.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex items-center justify-center
              py-4 px-8 md:py-[1.125rem] md:px-10
              min-w-[16rem] shrink-0 self-start
              text-[13px]
              text-white no-underline bg-dark
              transition-colors duration-500 hover:bg-black
            "
          >
            <span>Contact the studio</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
