"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { getReferral } from "@/app/lib/referral";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── Bespoke commission form types ───────────────────────────────────────── */
type CommissionType = "private" | "architectural" | "trade" | "other";
type Timeline = "within-3" | "3-6" | "later-year" | "exploring";

interface BespokeFormState {
  commissionType: CommissionType;
  name: string;
  email: string;
  telephone: string;
  location: string;
  timeline: Timeline | "";
  message: string;
  website: string;
}

const initialForm: BespokeFormState = {
  commissionType: "private",
  name: "",
  email: "",
  telephone: "",
  location: "",
  timeline: "",
  message: "",
  website: "",
};

const COMMISSION_TYPES: { id: CommissionType; label: string; hint: string }[] = [
  { id: "private",       label: "Private commission", hint: "A work for your home or personal space" },
  { id: "architectural", label: "Architectural",      hint: "Hospitality, retail, or large-scale installation" },
  { id: "trade",         label: "Interior / Trade",   hint: "Architects, designers, and specifiers" },
  { id: "other",         label: "Something else",     hint: "Anything else you have in mind" },
];

const TIMELINE_OPTIONS: { id: Timeline; label: string }[] = [
  { id: "within-3",   label: "Within 3 months" },
  { id: "3-6",        label: "3 to 6 months" },
  { id: "later-year", label: "Later this year" },
  { id: "exploring",  label: "Still exploring" },
];

const MESSAGE_PLACEHOLDER: Record<CommissionType, string> = {
  private:       "Tell us about the space, the brief, and what you have in mind.",
  architectural: "Tell us about the project, the scope, and the team involved.",
  trade:         "Tell us about the practice and the project.",
  other:         "Tell us what you are thinking about.",
};

type FieldKey = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Light form styling */
const LABEL    = "block text-[13px] mb-2.5 text-black/70";
const OPTIONAL = "text-black/55 ml-2 text-[13px]";
const INPUT    = "w-full py-3.5 px-4 bg-white border border-black/[0.16] text-[15px] leading-[1.4] font-[family-name:var(--font-newsreader),Georgia,serif] text-black placeholder:text-black/30 focus:border-black focus:shadow-[0_0_0_1px_rgb(0_0_0)] transition-[border-color,box-shadow] duration-200 box-border outline-none";
const INPUT_ERR = "border-[#8a1f1f]/60 focus:border-[#8a1f1f] focus:shadow-[0_0_0_1px_rgb(138_31_31)]";

export default function BespokePage() {

  /* ── Form state ──────────────────────────────────────────────────────── */
  const [form, setForm] = useState<BespokeFormState>(initialForm);
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = <K extends keyof BespokeFormState>(key: K, value: BespokeFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "name" || key === "email" || key === "message") {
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
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = "Please check the email address.";
    if (!form.message.trim()) errs.message = "A short note about the project.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "sending") return;
    if (form.website.trim().length > 0) { setSubmitState("sent"); return; }
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitError(null);
    setSubmitState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          telephone: form.telephone.trim() || null,
          location: form.location.trim() || null,
          timeline: form.timeline || null,
          enquiryType: "commission",
          message: `[${COMMISSION_TYPES.find((c) => c.id === form.commissionType)?.label ?? "Bespoke"}]\n\n${form.message.trim()}`,
          newsletter: false,
          product: null,
          source: typeof window !== "undefined"
            ? { url: window.location.href, path: window.location.pathname }
            : null,
          referral: getReferral(),
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Something didn't send.");
      }
      setSubmitState("sent");
    } catch (err) {
      setSubmitState("error");
      setSubmitError(err instanceof Error && err.message ? err.message : "Something didn't send.");
    }
  };

  const firstName = form.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="min-h-screen bg-white text-dark">
      <Header variant="dark" />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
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
          className="flex items-center text-[13px] mb-14 md:mb-20"
        >
          <Link
            href="/"
            className="opacity-45 hover:opacity-90 transition-opacity duration-400 no-underline text-inherit"
          >
            Home
          </Link>
          <span className="opacity-20 mx-2">/</span>
          <span className="opacity-85">Bespoke</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_38%] gap-12 lg:gap-16 xl:gap-24 items-start">
          {/* Headline + body */}
          <div>
            <h1
              className="font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2.5rem,6.4vw,5.25rem)]
                leading-[1.03] -tracking-[0.01em] font-normal
                mb-10 md:mb-12
              "
            >
              Commissioned works
            </h1>


            <div
              className="max-w-[34rem]
                space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px]
                leading-[1.85] text-black/80
              "
            >
              <p>
                Every Copa + Glas commission begins with a conversation about the
                space, the light, and what you are hoping to achieve.
              </p>
              <p>
                We work with interior designers, architects and private clients to
                design and make work that could not exist anywhere else. Each
                commission is led by Anthony McCarty, our Master Craftsman, who
                brings four decades of architectural glazing experience to every
                project.
              </p>
              <p>
                We can begin from your specification or develop a design entirely in
                the studio. Detailed drawings and material samples are provided
                throughout, and everything is made by hand in our East London
                workshop. A standard commission takes six to eight weeks.
              </p>
            </div>
          </div>

          {/* Workshop photograph */}
          <figure className="m-0">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src="/workshopfilm.jpg"
                alt="Working drawings pinned to the wall of the Copa + Glas workshop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-black/60">Workshop, 2023</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Café Royal twin images ──────────────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <div
          className="mb-10 md:mb-14"
        >
          <p className="text-[13px] text-black/60 mb-4">
            Architectural commission, 2012
          </p>
          <p
            className="
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em]
              font-normal text-black/90
            "
          >
            Hotel Café Royal, London
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
          {[
            { id: "lightwell-i",  title: "Café Royal Lightwell I",  src: "/cafe-royal-lightwell-1.jpg" },
            { id: "lightwell-ii", title: "Café Royal Lightwell II", src: "/cafe-royal-lightwell-2.jpg" },
          ].map((item, i) => (
            <figure
              key={item.id}
              className="flex flex-col"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-muted">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            </figure>
          ))}
        </div>

        <div
          className="mt-10 md:mt-14"
        >
          <p
            className="
              max-w-xl
              font-[family-name:var(--font-newsreader),Georgia,serif]
              text-[15.5px] md:text-[17px] leading-[1.65] text-black/75
              mb-8 md:mb-10
            "
          >
            More than one thousand handmade copper and glass screens, installed
            across four floors of the lightwell at Hotel Café Royal and commissioned
            by David Chipperfield Architects. It is one of the capital&rsquo;s most
            storied addresses, and one of our most demanding commissions to date.
          </p>

        </div>
      </section>

      {/* ── Private Residential Commissions ──────────────────────────── */}
      <section
        className="
          border-t border-black/[0.06]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <div
          className="mb-12 md:mb-16"
        >
          <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.15] -tracking-[0.005em] font-normal text-black/90">
            Shaped by the room
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-10 items-start">
          <div
          >
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-muted">
              <Image
                src="/art-mirror-commission.png"
                alt="Art Mirror, a Copa + Glas private residential commission, London"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5">
              <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[1.1rem] font-normal text-black/88 mb-2">
                Art Mirror, private residence
              </p>
              <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15px] md:text-[16px] leading-[1.6] text-black/70 max-w-[42ch]">
                A bespoke copper-framed mirror, shaped around the room and the art
                already within it.
              </p>
            </div>
          </div>

          <div
            className="md:mt-16"
          >
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-muted">
              <Image
                src="/aureole-mirror-commission.png"
                alt="Aureole Mirror, a Copa + Glas private residential commission"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5">
              <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[1.1rem] font-normal text-black/88 mb-2">
                Aureole Mirror, private residence
              </p>
              <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15px] md:text-[16px] leading-[1.6] text-black/70 max-w-[42ch]">
                A copper edge around softly tinted glass.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Craft (dark) ─────────────────────────────────────────── */}
      <section className="bg-dark text-white">
        <div
          className="
            max-w-[1440px] mx-auto
            grid grid-cols-1 lg:grid-cols-[45%_1fr]
            gap-10 md:gap-16 lg:gap-20
            items-stretch
            px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
            py-16 md:py-20 lg:py-24
          "
        >
          {/* Left: media placeholder */}
          <div
          >
            <div className="relative w-full aspect-[1/1] overflow-hidden">
              <Image
                src="/anthony-saudi-arabia-1983.jpg"
                alt="Anthony McCarty installing stained glass dome, Riyadh, 1983"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[13px] text-white/65 leading-[1.7]">
              Anthony McCarty installing stained glass dome in a private residence,
              Riyadh, Saudi Arabia. 1983
            </p>
          </div>

          {/* Right: text */}
          <div
            className="flex flex-col justify-center"
          >

            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2rem,4.5vw,3.5rem)]
                leading-[1.08] -tracking-[0.005em] font-normal
                mb-9 text-white/95
              "
            >
              Four decades in copper and glass
            </h2>


            <div
              className="
                max-w-[34rem]
                space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px]
                leading-[1.85] text-white/82
              "
            >
              <p>
                Anthony McCarty has been working in architectural copper and
                glass since 1980. His restoration commissions include Big Ben,
                the Natural History Museum, and a glass dome in Saudi Arabia.
              </p>
              <p>
                He leads every Copa + Glas commission from the first sketch through
                to final installation, working alongside our team of skilled
                craftspeople.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Private commission ──────────────────────────────── */}
      <section className="bg-[#ede9e2]">
        <div
          className="
            max-w-[1440px] mx-auto
            grid grid-cols-1 lg:grid-cols-[45%_1fr]
            gap-10 md:gap-16 lg:gap-20
            items-center
            px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
            py-16 md:py-20 lg:py-24
          "
        >
          {/* Left: white-card placeholder */}
          <div
          >
            <div>
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src="/anthony-cutting-glass.jpg"
                  alt="Anthony cutting glass for a commission"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-[13px] text-black/60">
              Hand-cutting glass for a private commission
            </p>
          </div>

          {/* Right: text */}
          <div
          >

            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2rem,4.5vw,3.5rem)]
                leading-[1.08] -tracking-[0.005em] font-normal
                mb-9 text-black/90
              "
            >
              Made for one client, one space
            </h2>


            <div
              className="
                max-w-[34rem]
                space-y-5
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15px] md:text-base lg:text-[17px]
                leading-[1.85] text-black/80
              "
            >
              <p>
                Our private commissions begin with a conversation. You tell us about
                the space, its light, and what you want the room to feel like.
                Anthony sends material samples and drawings, and most clients know
                exactly what they want after a single exchange.
              </p>
              <p>
                The Aura Wall Light was developed for a private client who wanted
                something that did not yet exist: a wall light in copper and glass
                that changed the quality of light in a room. That is the kind of
                brief we welcome, and the Aura has since joined the Studio
                Collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How a commission works ──────────────────────────────────── */}
      <section
        className="
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
          max-w-[1440px] mx-auto
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-[42%_1fr] gap-10 md:gap-14 lg:gap-16 xl:gap-20 items-start">
          <figure className="m-0 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden bg-muted">
              <Image
                src="/heroimage.png"
                alt="Finishing a copper mirror frame at the workshop bench"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </figure>

          <div>
            <h2 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[clamp(2rem,4vw,3rem)] leading-[1.1] -tracking-[0.005em] font-normal text-black/90 mb-8 md:mb-10">
              How a commission works
            </h2>

            <ol className="list-none m-0 p-0">
              {[
                {
                  title: "Enquiry",
                  body: "Tell us about the project, the space, and what you are hoping to achieve. We respond to every enquiry personally, usually within two working days.",
                },
                {
                  title: "Samples and drawings",
                  body: "Material samples and drawings are prepared for your project, and Anthony advises on each decision, from the glass and the copper finish to scale and proportion. Most briefs are resolved in a single exchange. Terms are confirmed in writing before any work begins.",
                },
                {
                  title: "Making",
                  body: "Once the brief is agreed, the studio begins making under Anthony's direction. We share progress at the midpoint, and the work is delivered or installed on completion.",
                },
              ].map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.25rem_1fr] md:grid-cols-[3.5rem_1fr] border-t border-accent/45 py-6 md:py-7 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="
                      font-[family-name:var(--font-newsreader),Georgia,serif]
                      text-[1.4rem] md:text-[1.6rem] leading-[1.2] text-accent
                    "
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[1.35rem] md:text-[1.6rem]
                        leading-[1.2] font-normal text-black/90 mb-2.5
                      "
                    >
                      {step.title}
                    </h3>
                    <p
                      className="
                        font-[family-name:var(--font-newsreader),Georgia,serif]
                        text-[15.5px] md:text-[17px]
                        leading-[1.65] text-black/75 max-w-[54ch]
                      "
                    >
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Enquiry ─────────────────────────────────────────────────── */}
      <section
        className="
          bg-[#ede9e2]
          py-16 md:py-20 lg:py-24
          px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20
        "
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[clamp(2rem,4vw,3rem)]
                leading-[1.1] -tracking-[0.005em] font-normal
                mb-5 text-black/90
              "
            >
              Tell us about your project
            </h2>
            <p
              className="
                font-[family-name:var(--font-newsreader),Georgia,serif]
                text-[15.5px] md:text-[17px] leading-[1.65] text-black/75
              "
            >
              Every bespoke enquiry receives a personal reply from the studio, and
              each commission is priced individually.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 md:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            {submitState === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
                className="text-center py-10"
              >
                <p className="text-[13px] text-accent mb-5">Received</p>
                <h3 className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[2rem] md:text-[2.5rem] leading-[1.1] -tracking-[0.005em] font-normal mb-6 text-black/90">
                  Thank you, {firstName}.
                </h3>
                <p className="font-[family-name:var(--font-newsreader),Georgia,serif] text-[15px] md:text-base leading-[1.75] text-black/80 max-w-[42ch] mx-auto mb-10">
                  Your enquiry has reached the studio. We&rsquo;ll be in touch
                  personally, usually within two working days.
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
                  Send another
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
                {/* Commission type */}
                <div className="mb-7 md:mb-8">
                  <span className={LABEL}>Type of commission</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {COMMISSION_TYPES.map((type) => {
                      const active = form.commissionType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => update("commissionType", type.id)}
                          aria-pressed={active}
                          className={`
                            text-left px-4 py-4 border
                            transition-[border-color,background-color] duration-300
                            cursor-pointer
                            ${active
                              ? "border-black bg-offwhite"
                              : "border-black/[0.14] bg-white hover:border-black/35 hover:bg-faint"}
                          `}
                        >
                          <span className={`block text-[13px] md:text-[14px] tracking-[0.02em] mb-1.5 ${active ? "text-black" : "text-black/75"}`}>
                            {type.label}
                          </span>
                          <span className="block text-[11px] md:text-[12px] leading-[1.45] text-black/60">
                            {type.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-black/[0.06] my-6 md:my-7" />

                {/* Name */}
                <div className="mb-5">
                  <label htmlFor="b-name" className={LABEL}>Name</label>
                  <input
                    id="b-name"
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
                    <p className="mt-2 text-[12px] text-[#8a1f1f]">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="mb-5">
                  <label htmlFor="b-email" className={LABEL}>Email</label>
                  <input
                    id="b-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`${INPUT} ${fieldErrors.email ? INPUT_ERR : ""}`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-2 text-[12px] text-[#8a1f1f]">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Telephone + Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4 mb-5">
                  <div>
                    <label htmlFor="b-tel" className={LABEL}>
                      Telephone <span className={OPTIONAL}>optional</span>
                    </label>
                    <input
                      id="b-tel"
                      type="tel"
                      autoComplete="tel"
                      value={form.telephone}
                      onChange={(e) => update("telephone", e.target.value)}
                      placeholder="Including country code"
                      className={INPUT}
                    />
                  </div>
                  <div>
                    <label htmlFor="b-location" className={LABEL}>
                      Location <span className={OPTIONAL}>optional</span>
                    </label>
                    <input
                      id="b-location"
                      type="text"
                      autoComplete="address-level2"
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                      placeholder="City, Country"
                      className={INPUT}
                    />
                  </div>
                </div>

                {/* Timeline */}
                <div className="mb-6">
                  <span className={LABEL}>
                    Timeline <span className={OPTIONAL}>optional</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {TIMELINE_OPTIONS.map((opt) => {
                      const active = form.timeline === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => update("timeline", active ? "" : opt.id)}
                          aria-pressed={active}
                          className={`
                            text-[13px] md:text-[14px] tracking-[0.02em]
                            py-3.5 px-4 text-left border
                            transition-[border-color,background-color] duration-200 cursor-pointer
                            ${active
                              ? "border-black bg-offwhite text-black"
                              : "border-black/[0.14] bg-white text-black/60 hover:border-black/35 hover:bg-faint"}
                          `}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="mb-7">
                  <label htmlFor="b-message" className={LABEL}>Tell us about the project</label>
                  <textarea
                    id="b-message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder={MESSAGE_PLACEHOLDER[form.commissionType]}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`${INPUT} resize-y min-h-[10rem] leading-[1.65] ${fieldErrors.message ? INPUT_ERR : ""}`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-2 text-[12px] text-[#8a1f1f]">{fieldErrors.message}</p>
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
                  <div role="alert" className="mb-6 px-4 py-3.5 border border-[#8a1f1f]/25 bg-[#8a1f1f]/[0.035] text-[13px] leading-[1.55] text-[#6e1818]">
                    {submitError || "Something didn't send. Please try again."}
                    {" "}
                    <a
                      href="mailto:studio@copaandglas.com"
                      className="underline decoration-[#6e1818]/40 underline-offset-2 hover:decoration-[#6e1818]"
                    >
                      Write to us directly.
                    </a>
                  </div>
                )}

                {/* CTA */}
                <div className="pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitState === "sending"}
                    className="
                      group inline-flex items-center justify-center
                      py-4 px-9 md:py-[1.125rem] md:px-12
                      sm:min-w-[14rem]
                      text-[13px]
                      text-white no-underline bg-dark border-none cursor-pointer
                      hover:bg-dark/90 transition-colors duration-300
                      disabled:opacity-60 disabled:cursor-not-allowed
                    "
                  >
                    <span>{submitState === "sending" ? "Sending…" : "Send enquiry"}</span>
                  </button>

                  <p className="text-[13px] text-black/60 leading-[1.7]">
                    We respond within 2 working days
                    <span className="block mt-1">
                      <a
                        href="mailto:studio@copaandglas.com"
                        className="text-black/75 no-underline hover:text-black transition-colors duration-300"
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
      </section>

      <Footer />
    </div>
  );
}
