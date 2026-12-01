"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { getReferral } from "@/app/lib/referral";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];


/* ── Form types ──────────────────────────────────────────────────────────── */
type PracticeType =
  | "interior-designer"
  | "architect"
  | "hospitality-developer"
  | "other";

interface TradeFormState {
  name: string;
  email: string;
  practiceName: string;
  practiceWebsite: string;
  vatNumber: string;
  practiceType: PracticeType | "";
  message: string;
  website: string; // honeypot
}

const initialForm: TradeFormState = {
  name: "",
  email: "",
  practiceName: "",
  practiceWebsite: "",
  vatNumber: "",
  practiceType: "",
  message: "",
  website: "",
};

const PRACTICE_TYPES: { id: PracticeType; label: string }[] = [
  { id: "interior-designer", label: "Interior Designer" },
  { id: "architect", label: "Architect" },
  { id: "hospitality-developer", label: "Hospitality & Developer" },
  { id: "other", label: "Other" },
];

type FieldKey = "name" | "email" | "practiceName" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ── Form styling ────────────────────────────────────────────────────────── */
const LABEL =
  "block text-[13px] mb-2.5 text-black/70";
const OPTIONAL = "text-black/55 ml-2 text-[13px]";
const INPUT =
  "w-full py-3.5 px-4 bg-white border border-black/[0.16] text-[15px] leading-[1.4] font-[family-name:var(--font-newsreader),Georgia,serif] text-black placeholder:text-black/30 focus:border-black focus:shadow-[0_0_0_1px_rgb(0_0_0)] transition-[border-color,box-shadow] duration-200 box-border outline-none";
const INPUT_ERR =
  "border-[#8a1f1f]/60 focus:border-[#8a1f1f] focus:shadow-[0_0_0_1px_rgb(138_31_31)]";

/* ── Programme items ─────────────────────────────────────────────────────── */
const PROGRAMME_ITEMS = [
  {
    title: "Preferential trade pricing",
    body: "Registered practices receive preferential pricing across the full collection. Rates are confirmed personally on approval.",
  },
  {
    title: "A named studio contact",
    body: "Every registered practice has a direct line to a named person at the studio, who will oversee your enquiries, commissions and specification work.",
  },
  {
    title: "Bespoke specification support",
    body: "Custom dimensions, materials and design development, led by Anthony McCarty, our Master Craftsman, whose four decades of architectural glazing experience is available to every trade partner.",
  },
  {
    title: "Full image library",
    body: "Every work at print resolution, with dimensions and material specifications, ready for client presentations and project proposals. Available immediately on approval.",
  },
  {
    title: "Project invoicing",
    body: "Project-specific invoicing and documentation are available for larger commissions and hospitality developments.",
  },
  {
    title: "Samples and drawings",
    body: "Material samples and studio drawings are available for all trade enquiries. Meetings to discuss a specification in detail can be arranged at your office or on site.",
  },
];

/* ── The studio in practice ──────────────────────────────────────────────── */
const CASE_ROWS = [
  [
    {
      title: "Hotel Café Royal, London",
      body: "Copper and glass screens for the lightwell of one of London’s most celebrated hotels, made in close collaboration with the building’s architectural team, David Chipperfield Architects, and completed in 2012.",
      src: "/cafe-royal-lightwell-1.jpg",
      alt: "Hotel Café Royal lightwell, Copa + Glas architectural commission",
      wide: true,
    },
    {
      title: "Aura Wall Light, private client",
      body: "Developed for a private client who wanted a wall light that did not yet exist, in copper and glass, to change the quality of light in a room. It has since joined the Studio Collection, and can be specified in a choice of art glass.",
      src: "/aura-green-client.png",
      alt: "Aura Wall Light, Copa + Glas private commission",
      wide: false,
    },
  ],
  [
    {
      title: "Art Mirror, private residence",
      body: "A bespoke mirror commissioned for a private London residence, in copper and hand-cut glass, its format shaped around the room and the art already within it.",
      src: "/art-mirror-commission.png",
      alt: "Art Mirror, Copa + Glas private commission, London residence",
      wide: false,
    },
    {
      title: "Aureole Mirror, private residence",
      body: "A copper edge around softly tinted glass.",
      src: "/aureole-mirror-commission.png",
      alt: "Aureole Mirror, Copa + Glas private residential commission",
      wide: false,
    },
  ],
];

/* ── Who we work with ────────────────────────────────────────────────────── */
const WHO_WE_WORK_WITH = [
  {
    title: "Interior Designers",
    body: "Design practices specifying for residential, hospitality and commercial projects. Our collection is available on preferential terms, and any work can be made to a different specification, so a brief need not be limited by what is already in production.",
  },
  {
    title: "Architects",
    body: "For architectural projects requiring bespoke copper and glass at scale, we work directly from technical drawings and site specifications. Our Master Craftsman has four decades of experience on landmark buildings across the world.",
  },
  {
    title: "Hospitality & Developers",
    body: "Hotels, restaurants and mixed-use developments need a studio that can deliver at scale without compromising on craft. The lightwell at Hotel Café Royal, with more than one thousand handmade screens, shows what is possible for a landmark property.",
  },
];

/* ── How it works ────────────────────────────────────────────────────────── */
const HOW_IT_WORKS = [
  {
    title: "Register",
    body: "Submit your practice details below. We review every application personally and respond within two working days.",
  },
  {
    title: "Approval",
    body: "On approval, your named studio contact will be in touch with trade pricing, the full image library, and everything you need to begin specifying.",
  },
  {
    title: "Specify",
    body: "Order from the collection or bring us a bespoke brief. Your contact manages the commission from specification through to delivery and installation.",
  },
  {
    title: "Deliver",
    body: "Every work is made to order in our East London studio. White glove delivery to site is available for all trade commissions, anywhere in the world.",
  },
];

/* ── Spec table ──────────────────────────────────────────────────────────── */
const SPEC_TABLE = [
  { label: "Minimum order", value: "No minimum" },
  { label: "Meetings", value: "At your office or on site" },
  { label: "Response time", value: "Within 2 working days" },
  { label: "Worldwide delivery", value: "Available on all commissions" },
];

/* ========================================================================= */
/*  Page                                                                      */
/* ========================================================================= */

export default function TradeSpecificationPage() {

  const [form, setForm] = useState<TradeFormState>(initialForm);
  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = <K extends keyof TradeFormState>(
    key: K,
    value: TradeFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (
      key === "name" ||
      key === "email" ||
      key === "practiceName" ||
      key === "message"
    ) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key as FieldKey];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const validate = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (!form.name.trim()) errs.name = "Please share your name.";
    if (!form.email.trim()) errs.email = "An email so we can reply.";
    else if (!EMAIL_RE.test(form.email.trim()))
      errs.email = "Please check the email address.";
    if (!form.practiceName.trim())
      errs.practiceName = "Please share your practice name.";
    if (!form.message.trim())
      errs.message = "A short note about the projects you work on.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "sending") return;
    if (form.website.trim().length > 0) {
      setSubmitState("sent");
      return;
    }
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitError(null);
    setSubmitState("sending");
    try {
      const practiceTypeLabel =
        PRACTICE_TYPES.find((t) => t.id === form.practiceType)?.label ?? "";
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          enquiryType: "trade",
          message: [
            `Practice: ${form.practiceName.trim()}`,
            form.practiceWebsite.trim()
              ? `Website: ${form.practiceWebsite.trim()}`
              : null,
            form.vatNumber.trim()
              ? `VAT number: ${form.vatNumber.trim()}`
              : null,
            practiceTypeLabel
              ? `Type of practice: ${practiceTypeLabel}`
              : null,
            "",
            form.message.trim(),
          ]
            .filter((l) => l !== null)
            .join("\n"),
          newsletter: false,
          product: null,
          source:
            typeof window !== "undefined"
              ? { url: window.location.href, path: window.location.pathname }
              : null,
          referral: getReferral(),
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error || "Something didn't send.");
      }
      setSubmitState("sent");
    } catch (err) {
      setSubmitState("error");
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : "Something didn't send."
      );
    }
  };

  const firstName = form.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant="dark" />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="
          bg-white
          pt-28 md:pt-36 lg:pt-44 3xl:pt-48
          pb-16 md:pb-20 lg:pb-24
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
        "
      >
        <div className="max-w-[1400px] 3xl:max-w-[1680px] mx-auto">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-y-1.5 text-[13px] mb-10 md:mb-14"
          >
            <Link
              href="/"
              className="text-inherit no-underline opacity-50 hover:opacity-90 transition-opacity duration-500"
            >
              Home
            </Link>
            <span className="opacity-25 mx-2">/</span>
            <span className="opacity-90">Trade &amp; Specification</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">

            {/* Left: headline + body + link */}
            <div className="lg:col-span-7">

              <h1
                className="font-[family-name:var(--font-newsreader),Georgia,serif]
                  text-[clamp(2.5rem,6vw,4.75rem)]
                  leading-[1.03] -tracking-[0.01em] font-normal
                  mb-10 md:mb-12
                "
              >
                Trade and specification
              </h1>


              <p
                className="max-w-[38rem]
                  font-[family-name:var(--font-newsreader),Georgia,serif]
                  text-[15px] md:text-base lg:text-[17px]
                  leading-[1.85] text-black/80
                  mb-12
                "
              >
                Copa + Glas works directly with interior designers, architects and
                hospitality practices. Registered practices receive preferential
                terms, dedicated studio support and bespoke specification, for
                projects of any scale, from a single residential commission to a
                full architectural installation.
              </p>

              <div className=""
              >
                <a
                  href="#register"
                  className="
                    group inline-flex items-center gap-4
                    py-4 px-8
                    bg-dark text-white
                    text-[13px]
                    no-underline
                    hover:bg-black transition-colors duration-500
                  "
                >
                  Register your practice
                </a>
              </div>
            </div>

            {/* Right: workshop photograph */}
            <figure className="m-0 lg:col-span-5">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src="/ammastercraftsman.jpg"
                  alt="Anthony McCarty working on a glass panel, Walthamstow workshop, 2003"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[40%_center] scale-[1.05]"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-black/60">
                Anthony McCarty, Walthamstow Workshop, 2003
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── What the Programme Includes ──────────────────────────────── */}
      <section className="bg-[#ede9e2]">
        <div
          className="
            max-w-[1400px] 3xl:max-w-[1680px] mx-auto
            px-[max(1.25rem,env(safe-area-inset-left))]
            md:px-[max(2.25rem,env(safe-area-inset-left))]
            lg:px-[max(3.5rem,env(safe-area-inset-left))]
            3xl:px-[max(5rem,env(safe-area-inset-left))]
            py-16 md:py-20 lg:py-24
          "
        >
          <h2 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal text-black/90 mb-8 md:mb-10">
            What the programme includes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16">
            {PROGRAMME_ITEMS.map((item) => (
              <div
                key={item.title}
                className="border-t border-accent/45 py-6 md:py-7"
              >
                <h3
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[1.35rem] md:text-[1.5rem]
                    leading-[1.2] font-normal text-black/90
                    mb-2.5
                  "
                >
                  {item.title}
                </h3>


                <p
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[15.5px] md:text-[16.5px]
                    leading-[1.65] text-black/75 max-w-[54ch]
                  "
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Studio in Practice ───────────────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
        "
      >
        <div className="max-w-[1400px] 3xl:max-w-[1680px] mx-auto">

          <h2 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal text-black/90 mb-8 md:mb-10">
            The studio in practice
          </h2>

          {/* Rows set close together, as on the Archive page */}
          <div className="flex flex-col gap-10 lg:gap-12">
            {CASE_ROWS.map((row) => (
              <div key={row[0].title} className="flex flex-col md:flex-row gap-10 md:gap-1">
                {row.map((item) => (
                  <div key={item.title} className={item.wide ? "md:flex-[2] min-w-0" : "md:flex-1 min-w-0"}>
                    <div className="relative w-full aspect-[3/2] md:aspect-auto md:h-[34vw] md:max-h-[480px] overflow-hidden bg-muted">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={item.wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 50vw"}
                        className="object-cover"
                      />
                    </div>
                    <div className="pt-4 md:pr-6">
                      <h3 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[1.35rem] md:text-[1.5rem] leading-[1.2] font-normal text-black/90 mb-2">
                        {item.title}
                      </h3>
                      <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15.5px] md:text-[16.5px] leading-[1.65] text-black/75 max-w-[50ch]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Work With (dark) ──────────────────────────────────── */}
      <section className="bg-dark text-white">
        <div
          className="
            max-w-[1400px] 3xl:max-w-[1680px] mx-auto
            px-[max(1.25rem,env(safe-area-inset-left))]
            md:px-[max(2.25rem,env(safe-area-inset-left))]
            lg:px-[max(3.5rem,env(safe-area-inset-left))]
            3xl:px-[max(5rem,env(safe-area-inset-left))]
            py-16 md:py-20 lg:py-24
          "
        >
          <h2 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal text-white/95 mb-8 md:mb-10">
            Who we work with
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-16">
            {WHO_WE_WORK_WITH.map((item) => (
              <div
                key={item.title}
                className="border-t border-white/25 pt-6"
              >
                <h3
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[clamp(1.25rem,2vw,1.5rem)]
                    leading-[1.2] font-normal text-white/95
                    mb-5
                  "
                >
                  {item.title}
                </h3>


                <p
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[15.5px] md:text-[16.5px]
                    leading-[1.65] text-white/75
                  "
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
        "
      >
        <div className="max-w-[1400px] 3xl:max-w-[1680px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start">
            <h2 className="lg:col-span-4 font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal text-black/90">
              How it works
            </h2>

            <ol className="lg:col-span-8 list-none m-0 p-0">
              {HOW_IT_WORKS.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.25rem_1fr] md:grid-cols-[3.5rem_1fr] border-t border-accent/45 py-6 md:py-7 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[1.4rem] md:text-[1.6rem] leading-[1.2] text-accent"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[1.35rem] md:text-[1.6rem] leading-[1.2] font-normal text-black/90 mb-2.5">
                      {step.title}
                    </h3>
                    <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15.5px] md:text-[17px] leading-[1.65] text-black/75 max-w-[54ch]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Register Your Practice ───────────────────────────────────── */}
      <section
        id="register"
        className="
          bg-[#ede9e2]
          py-16 md:py-20 lg:py-24
          px-[max(1.25rem,env(safe-area-inset-left))]
          md:px-[max(2.25rem,env(safe-area-inset-left))]
          lg:px-[max(3.5rem,env(safe-area-inset-left))]
          3xl:px-[max(5rem,env(safe-area-inset-left))]
        "
      >
        <div className="max-w-[1400px] 3xl:max-w-[1680px] mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">

            {/* Left: copy + spec table */}
            <div
              className="lg:col-span-5 flex flex-col gap-10"
            >
              <div>
                <h2
                  className="
                    font-[family-name:var(--font-newsreader),Georgia,serif]
                    text-[clamp(2rem,4vw,3.25rem)]
                    leading-[1.06] -tracking-[0.008em] font-normal
                    text-black/90 mb-8
                  "
                >
                  Register your practice
                </h2>

                <div className="space-y-5 font-[family-name:var(--font-newsreader),Georgia,serif] text-[15px] leading-[1.85] text-black/78">
                  <p>
                    We keep our trade programme deliberately small. The practices we
                    work with become long-term partners, and every commission,
                    however large or small, is given the same level of attention
                    from the studio.
                  </p>
                  <p>
                    Every application is reviewed personally by the studio and
                    answered within two working days. Terms are agreed with each
                    practice individually.
                  </p>
                </div>
              </div>

              {/* Spec table */}
              <div className="border-t border-black/[0.12]">
                {SPEC_TABLE.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-6 py-4 border-b border-black/[0.12]"
                  >
                    <span className="text-[13px] text-black/60 shrink-0">
                      {row.label}
                    </span>
                    <span className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[14px] text-black/85 text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div
              className="lg:col-span-6 lg:col-start-7 bg-white p-8 md:p-10 lg:p-12"
            >
              <AnimatePresence mode="wait">
                {submitState === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="py-6"
                  >
                    <p className="text-[13px] text-accent mb-5">
                      Application received
                    </p>
                    <h3
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[2rem] md:text-[2.5rem]
                        leading-[1.1] -tracking-[0.005em] font-normal
                        mb-6 text-black/90
                      "
                    >
                      Thank you, {firstName}.
                    </h3>
                    <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15px] leading-[1.75] text-black/78 max-w-[40ch] mb-10">
                      Your application has reached the studio. We&rsquo;ll be in touch
                      personally within two working days.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitState("idle");
                        setFieldErrors({});
                        setSubmitError(null);
                      }}
                      className="text-[13px] bg-transparent border-none cursor-pointer border-b border-black/40 pb-0.5 text-black hover:border-black transition-colors duration-300"
                    >
                      Submit another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4 mb-5">
                      <div>
                        <label htmlFor="t-name" className={LABEL}>
                          Your name
                        </label>
                        <input
                          id="t-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Your full name"
                          aria-invalid={Boolean(fieldErrors.name)}
                          className={`${INPUT} ${fieldErrors.name ? INPUT_ERR : ""}`}
                        />
                        {fieldErrors.name && (
                          <p className="mt-2 text-[11.5px] leading-[1.5] text-[#8a1f1f]">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="t-email" className={LABEL}>
                          Email address
                        </label>
                        <input
                          id="t-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="you@practice.com"
                          aria-invalid={Boolean(fieldErrors.email)}
                          className={`${INPUT} ${fieldErrors.email ? INPUT_ERR : ""}`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-2 text-[11.5px] leading-[1.5] text-[#8a1f1f]">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Practice name */}
                    <div className="mb-5">
                      <label htmlFor="t-practice" className={LABEL}>
                        Practice name
                      </label>
                      <input
                        id="t-practice"
                        type="text"
                        required
                        autoComplete="organization"
                        value={form.practiceName}
                        onChange={(e) => update("practiceName", e.target.value)}
                        placeholder="Your practice or studio name"
                        aria-invalid={Boolean(fieldErrors.practiceName)}
                        className={`${INPUT} ${fieldErrors.practiceName ? INPUT_ERR : ""}`}
                      />
                      {fieldErrors.practiceName && (
                        <p className="mt-2 text-[11.5px] leading-[1.5] text-[#8a1f1f]">
                          {fieldErrors.practiceName}
                        </p>
                      )}
                    </div>

                    {/* Practice website */}
                    <div className="mb-5">
                      <label htmlFor="t-website-practice" className={LABEL}>
                        Practice website{" "}
                        <span className={OPTIONAL}>optional</span>
                      </label>
                      <input
                        id="t-website-practice"
                        type="url"
                        autoComplete="url"
                        value={form.practiceWebsite}
                        onChange={(e) =>
                          update("practiceWebsite", e.target.value)
                        }
                        placeholder="https://yourpractice.com"
                        className={INPUT}
                      />
                    </div>

                    {/* VAT number + Type of practice */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4 mb-5">
                      <div>
                        <label htmlFor="t-vat" className={LABEL}>
                          VAT number{" "}
                          <span className={OPTIONAL}>optional</span>
                        </label>
                        <input
                          id="t-vat"
                          type="text"
                          value={form.vatNumber}
                          onChange={(e) => update("vatNumber", e.target.value)}
                          placeholder="GB 000 0000 00"
                          className={INPUT}
                        />
                      </div>
                      <div>
                        <label htmlFor="t-type" className={LABEL}>
                          Type of practice
                        </label>
                        <select
                          id="t-type"
                          value={form.practiceType}
                          onChange={(e) =>
                            update("practiceType", e.target.value as PracticeType | "")
                          }
                          className={`${INPUT} appearance-none cursor-pointer`}
                        >
                          <option value="">Select…</option>
                          {PRACTICE_TYPES.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-7">
                      <label htmlFor="t-message" className={LABEL}>
                        Tell us about your practice
                      </label>
                      <textarea
                        id="t-message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="Tell us about the kind of projects you work on and how you imagine working with Copa + Glas."
                        aria-invalid={Boolean(fieldErrors.message)}
                        className={`${INPUT} resize-y min-h-[8rem] leading-[1.65] ${fieldErrors.message ? INPUT_ERR : ""}`}
                      />
                      {fieldErrors.message && (
                        <p className="mt-2 text-[11.5px] leading-[1.5] text-[#8a1f1f]">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => update("website", e.target.value)}
                      className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0"
                      aria-hidden
                    />

                    {/* Error */}
                    {submitState === "error" && (
                      <div
                        role="alert"
                        className="mb-6 px-4 py-3.5 border border-[#8a1f1f]/25 bg-[#8a1f1f]/[0.035] text-[13px] leading-[1.55] text-[#6e1818]"
                      >
                        {submitError || "Something didn't send. Please try again."}{" "}
                        <a
                          href="mailto:studio@copaandglas.com"
                          className="underline decoration-[#6e1818]/40 underline-offset-2 hover:decoration-[#6e1818]"
                        >
                          Write to us directly.
                        </a>
                      </div>
                    )}

                    {/* Submit */}
                    <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 sm:justify-between">
                      <button
                        type="submit"
                        disabled={submitState === "sending"}
                        className="
                          group inline-flex items-center justify-center
                          py-4 px-9 md:py-[1.125rem] md:px-11
                          text-[13px]
                          text-white no-underline bg-dark border-none cursor-pointer
                          hover:bg-black transition-colors duration-300
                          disabled:opacity-60 disabled:cursor-not-allowed
                          self-start
                        "
                      >
                        <span>
                          {submitState === "sending"
                            ? "Sending…"
                            : "Submit application"}
                        </span>
                      </button>

                      <p className="text-[13px] text-black/60 leading-[1.8]">
                        We respond within 2 working days
                        <span className="block mt-1">
                          <a
                            href="mailto:studio@copaandglas.com"
                            className="text-black/70 no-underline hover:text-black transition-colors duration-300 text-[13px]"
                          >
                            studio@copaandglas.com
                          </a>
                        </span>
                      </p>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
