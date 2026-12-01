"use client";

import Image from "next/image";
import Link from "next/link";

import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export default function CollaborativePage() {

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant="dark" />

      <section
        className="
          pt-28 md:pt-36 lg:pt-40
          pb-16 md:pb-20 lg:pb-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-y-1.5 text-[13px] mb-10 md:mb-14"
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

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_52%] gap-12 lg:gap-16 xl:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <h1
              className="font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.6rem,5vw,4.5rem)]
                leading-[1.03] -tracking-[0.01em] font-normal
                mb-8
              "
            >
              Made in partnership
            </h1>

            <div
              className="space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[16px] md:text-[17px]
                leading-[1.7] text-black/80 max-w-[46ch]
              "
            >
              <p>
                Beyond the collection, the studio works selectively with artists and
                designers whose vision and feeling for material align with our own.
                Each collaboration has a shared brief and a shared standard, and the
                work could only exist because of who made it together.
              </p>
              <p>
                The studio invites a small number of artists and designers whose
                work resonates with copper, glass and the discipline of making by
                hand. Together we develop works that sit between disciplines. New
                collaborations are announced as they are confirmed.
              </p>
            </div>
          </div>

          <div>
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
                mt-5 inline-block pb-1
                text-[13px] text-black no-underline
                border-b border-black/25 hover:border-black/80
                transition-colors duration-300
              "
            >
              View the work
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="
          border-t border-black/[0.06]
          bg-[#ede9e2]
          py-16 md:py-20 lg:py-24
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
              If you are an artist or designer with a brief worth making together,
              we welcome a conversation.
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
