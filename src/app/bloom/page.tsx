"use client";
import React, { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BloomSidebar from "./components/BloomSidebar";
import HeroIllustration from "./components/HeroIllustration";
import TherapistCard from "./components/TherapistCard";
import ResourceCard from "./components/ResourceCard";
import DownloadKitForm from "./components/DownloadKitForm";
import BookingSection from "./components/BookingSection";
import TickerBanner from "./components/TickerBanner";

import Icon from "@/components/ui/AppIcon";

// ─── Therapist data ────────────────────────────────────────────────────────────
const therapists = [
  {
    name: "Dr. Elena Rodriguez",
    title: "OTD, OTR/L · Clinical Director",
    quote: "I believe every child has their own timeline for learning and growing.",
    story:
      "Elena discovered occupational therapy through her younger brother's journey with autism. What started as helping him navigate daily routines evolved into a passion for helping families find their own path to success. With over 15 years of experience, she specializes in sensory integration and early intervention. Her approach combines evidence-based practices with deep family partnership, creating therapy plans that work not just in the clinic, but in real life.",
    specialty: ["Sensory Integration", "Early Intervention", "Family Coaching"],
    color: "#0891B2",
    accentColor: "#06B6D4",
    illustration: (
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="35" r="22" fill="#F5F5F5" stroke="#0891B2" strokeWidth="2"/>
        <path d="M28 33 Q38 15 50 18 Q62 15 72 33" fill="#0891B2" opacity="0.6"/>
        <path d="M42 33 Q46 30 50 33" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M50 33 Q54 30 58 33" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M43 41 Q50 48 57 41" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="50" cy="72" rx="22" ry="20" fill="#06B6D4" opacity="0.7" stroke="#0891B2" strokeWidth="1.5"/>
        <path d="M30 72 Q38 60 50 60 Q62 60 70 72" fill="#0891B2" opacity="0.8"/>
      </svg>
    ),
  },
  {
    name: "James Chen",
    title: "MS, OTR/L · Developmental Specialist",
    quote: "Play is how children communicate their needs and build confidence.",
    story:
      "James brings his background in child development psychology and his experience as a preschool teacher to his OT practice. He's known for turning therapy sessions into adventures that kids actually want to attend. Parents appreciate his detailed explanations and practical home strategies. James leads our social skills groups and has developed specialized programs for children transitioning to kindergarten. His calm demeanor and creative problem-solving make him a favorite among anxious children.",
    specialty: ["Social Skills", "School Readiness", "Anxiety Support"],
    color: "#84CC16",
    accentColor: "#BEF264",
    illustration: (
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="35" r="22" fill="#FAFAFA" stroke="#0891B2" strokeWidth="2"/>
        <path d="M28 30 Q40 12 50 16 Q60 12 72 30" fill="#374151" opacity="0.7"/>
        <circle cx="43" cy="33" r="3" fill="#374151"/>
        <circle cx="57" cy="33" r="3" fill="#374151"/>
        <path d="M43 43 Q50 50 57 43" stroke="#374151" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="50" cy="72" rx="22" ry="20" fill="#BEF264" opacity="0.7" stroke="#0891B2" strokeWidth="1.5"/>
        <path d="M30 72 Q38 60 50 60 Q62 60 70 72" fill="#84CC16" opacity="0.8"/>
        <path d="M60 50 L70 40 L75 45 L65 55 Z" fill="#0891B2" opacity="0.6"/>
      </svg>
    ),
  },
  {
    name: "Maya Thompson",
    title: "OTR/L · Feeding & Motor Skills Expert",
    quote: "Every mealtime struggle is an opportunity for connection and growth.",
    story:
      "Maya's journey into OT began when her own daughter faced significant feeding challenges. This personal experience gives her unique insight into the stress families face around mealtimes. She's certified in the SOS Approach to Feeding and has helped hundreds of children expand their food repertoire while making family meals enjoyable again. Maya also specializes in gross motor development and runs our popular 'Movement Explorers' program for toddlers.",
    specialty: ["Feeding Therapy", "Gross Motor", "Parent Support"],
    color: "#FB7185",
    accentColor: "#FCA5A5",
    illustration: (
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="35" r="22" fill="#F5F5F5" stroke="#0891B2" strokeWidth="2"/>
        <path d="M28 28 Q42 10 50 14 Q58 10 72 28" fill="#FB7185" opacity="0.4"/>
        <path d="M43 33 Q46 30 50 33" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M50 33 Q54 30 58 33" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M43 43 Q50 49 57 43" stroke="#0891B2" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="50" cy="72" rx="22" ry="20" fill="#FCA5A5" opacity="0.7" stroke="#0891B2" strokeWidth="1.5"/>
        <path d="M30 72 Q38 60 50 60 Q62 60 70 72" fill="#FB7185" opacity="0.8"/>
        <path d="M46 50 Q50 45 54 50" stroke="#84CC16" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
];

// ─── Resource data ─────────────────────────────────────────────────────────────
const resources = [
  {
    id: "fine-motor",
    title: "Building Strong Hands: Daily Activities for Fine Motor Development",
    description: "Simple household items become powerful tools for developing pencil grasp, buttoning skills, and hand strength through purposeful play.",
    category: "Fine Motor",
    categoryColor: "#0891B2",
    pages: "6-page activity guide",
    featured: false,
    illustration: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4 L19 10 L26 11 L21 16 L22 23 L16 20 L10 23 L11 16 L6 11 L13 10 Z" fill="#0891B2" opacity="0.8"/>
        <circle cx="16" cy="26" r="3" fill="#84CC16"/>
      </svg>
    ),
  },
  {
    id: "sensory",
    title: "Understanding Your Child's Sensory World",
    description: "A comprehensive guide to recognizing sensory processing patterns and creating environments that help your child thrive.",
    category: "Sensory",
    categoryColor: "#84CC16",
    pages: "12-page sensory toolkit",
    featured: false,
    illustration: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4 C10 4 6 9 6 16 C6 23 10 28 16 28 C22 28 26 23 26 16 C26 9 22 4 16 4Z" stroke="#0891B2" strokeWidth="2" fill="none"/>
        <circle cx="16" cy="16" r="5" fill="#84CC16"/>
        <path d="M16 8 L16 4" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 28 L16 24" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 16 L4 16" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 16 L24 16" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "self-care",
    title: "Your First Therapy Visit: What to Expect",
    description: "Step-by-step visual guide preparing your family for the initial evaluation, from parking lot to playroom.",
    category: "Getting Started",
    categoryColor: "#FB7185",
    pages: "8-page welcome guide",
    featured: true,
    illustration: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="20" rx="4" stroke="#FB7185" strokeWidth="2" fill="none"/>
        <path d="M10 14 L14 18 L22 10" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 12 L28 12" stroke="#FB7185" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="10" cy="9" r="2" fill="#84CC16"/>
        <circle cx="22" cy="9" r="2" fill="#84CC16"/>
      </svg>
    ),
  },
  {
    id: "school-ready",
    title: "Kindergarten Readiness Checklist",
    description: "Beyond ABCs and 123s - discover the foundational motor, social, and self-regulation skills for school success.",
    category: "School Success",
    categoryColor: "#0891B2",
    pages: "4-page assessment",
    featured: false,
    illustration: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 28 L8 8 L20 4 L24 8 L24 28" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M12 14 L20 14" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 18 L18 18" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 22 L20 22" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="22" cy="24" r="6" fill="#84CC16"/>
        <path d="M19 24 L21 26 L25 22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  {
    quote: "After three months of therapy, our daughter can finally zip her own coat. The confidence in her eyes when she says 'I did it myself' - that's everything.",
    name: "Sarah Mitchell",
    role: "Parent of a 5-year-old",
    initials: "SM",
    color: "#0891B2",
  },
  {
    quote: "James helped us understand our son's sensory needs instead of just managing behaviors. We went from daily meltdowns to having strategies that actually work.",
    name: "David Park",
    role: "Father of a 7-year-old",
    initials: "DP",
    color: "#84CC16",
  },
  {
    quote: "The feeding resources alone changed our family dinners. Our child went from eating 5 foods to trying new things without tears.",
    name: "Jennifer Lopez",
    role: "Parent of a 4-year-old",
    initials: "JL",
    color: "#FB7185",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BloomPage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".animate-on-scroll")?.forEach((el) => {
      observerRef?.current?.observe(el);
    });
    return () => observerRef?.current?.disconnect();
  }, []);

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Sidebar */}
      <BloomSidebar />
      {/* Header */}
      <Header />
      {/* Main content — offset by sidebar width on md+ */}
      <main className="md:pl-[88px] pt-16">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-[#FAFAFA] via-[#F5F5F5] to-[#E5E5E5] min-h-[calc(100vh-64px)] flex items-center"
        >
          {/* Background decorative blobs */}
          <div
            className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
            style={{ background: "radial-gradient(circle, #0891B2, transparent 70%)" }}
          />
          <div
            className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full opacity-15 pointer-events-none"
            style={{ background: "radial-gradient(circle, #84CC16, transparent 70%)" }}
          />

          <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

              {/* Left: text */}
              <div className="flex flex-col gap-10">
                <div className="animate-on-scroll delay-100">
                  <span
                    className="inline-flex items-center gap-3 px-4 py-3 rounded-full text-[11px] font-semibold tracking-widest uppercase"
                    style={{ background: "rgba(8,145,178,0.08)", color: "var(--teal-primary)", border: "1.5px solid rgba(8,145,178,0.15)" }}
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--sage)] inline-block" />
                    Pediatric Development Therapy
                  </span>
                </div>

                <h1 className="animate-on-scroll delay-200 font-playfair text-[3.2rem] sm:text-[4rem] lg:text-[4.8rem] leading-[1.02] text-[var(--text-primary)] tracking-tight">
                  Helping children{" "}
                  <span className="wave-underline text-[var(--teal-primary)] italic">
                    thrive in their own way
                  </span>
                </h1>

                <p className="animate-on-scroll delay-300 text-[var(--text-secondary)] text-xl leading-relaxed max-w-lg">
                  We support children ages 0–8 in building essential life skills through play-based therapy that empowers families and celebrates every milestone.
                </p>

                {/* Trust micro-proof */}
                <div className="animate-on-scroll delay-400 flex flex-wrap gap-5">
                  {[
                    { icon: "👨‍👩‍👧‍👦", text: "200+ families supported" },
                    { icon: "⭐", text: "4.9/5 parent satisfaction" },
                    { icon: "🏆", text: "15+ years experience" },
                  ]?.map((item) => (
                    <div
                      key={item?.text}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-secondary)] shadow-sm"
                    >
                      <span>{item?.icon}</span>
                      {item?.text}
                    </div>
                  ))}
                </div>

                <div className="animate-on-scroll delay-500 flex flex-wrap gap-5 pt-3">
                  <a href="#download" className="btn-sage pulse-ring relative">
                    <Icon name="ArrowDownTrayIcon" size={18} />
                    Get Free Starter Kit
                  </a>
                  <a href="#team" className="btn-teal">
                    Meet Our Team
                  </a>
                </div>

                <p className="animate-on-scroll text-xs text-[var(--text-muted)] flex items-center gap-2">
                  <Icon name="LockClosedIcon" size={12} className="text-[var(--teal-primary)]" />
                  Free guide · No signup required · Instant access
                </p>
              </div>

              {/* Right: illustration */}
              <div className="animate-on-scroll delay-300 relative">
                <HeroIllustration />

                {/* Floating resource preview cards */}
                <div
                  className="absolute -top-4 -right-4 md:right-0 bg-white rounded-2xl p-3 shadow-bloom border border-[var(--border-subtle)] w-44 animate-float-up"
                  style={{ animationDelay: "0.5s" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 rounded-xl bg-[var(--neutral-100)] flex items-center justify-center text-sm"></div>
                    <span className="text-[11px] font-semibold text-[var(--text-primary)]">Motor Skills Guide</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--neutral-200)] overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-[var(--teal-primary)]" />
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)] mt-1 block">Free for parents</span>
                </div>

                <div
                  className="absolute bottom-8 -left-4 md:left-0 bg-white rounded-2xl p-3 shadow-bloom border border-[var(--border-subtle)] w-44 animate-float-down"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 rounded-xl bg-[var(--neutral-100)] flex items-center justify-center text-sm"></div>
                    <span className="text-[11px] font-semibold text-[var(--text-primary)]">Sensory Toolkit</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--neutral-200)] overflow-hidden">
                    <div className="h-full w-3/5 rounded-full bg-[var(--sage)]" />
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)] mt-1 block">12-page guide</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TICKER ───────────────────────────────────────────────────────── */}
        <TickerBanner />

        {/* ── TEAM SECTION ─────────────────────────────────────────────────── */}
        <section id="team" className="py-20 md:py-28 bg-[var(--cloud-white)]">
          <div className="max-w-4xl mx-auto px-6 md:px-12">

            {/* Section header */}
            <div className="animate-on-scroll mb-14 text-center">
              <span className="tag-pill mb-4 inline-flex" style={{ background: "rgba(75,0,130,0.08)", color: "var(--indigo-deep)" }}>
                Meet the Team
              </span>
              <h2 className="font-fraunces text-4xl md:text-5xl text-[var(--text-primary)] leading-tight mt-3">
                The people who will{" "}
                <span className="italic text-[var(--indigo-deep)]">know your child.</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg mt-4 max-w-xl mx-auto leading-relaxed">
                We introduce ourselves not with credential lists but with the reason we do this work.
              </p>
            </div>

            {/* Therapist 1 */}
            <div className="animate-on-scroll mb-8" id="fine-motor">
              <TherapistCard {...therapists?.[0]} index={0} />
            </div>

            {/* Inline resource card 1 */}
            <div className="animate-on-scroll mb-8">
              <div className="bg-gradient-to-br from-[#F3F0FF] to-[#FAF8FF] rounded-3xl p-6 border-2 border-[rgba(138,132,226,0.2)] flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl flex-shrink-0">
                  🌀
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--periwinkle)] mb-1">Free Resource from Priya</p>
                  <h4 className="font-fraunces font-semibold text-[var(--text-primary)] text-lg">The Sensory Diet Starter Checklist</h4>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">One page. Helps you notice what calms, alerts, and overwhelms your child.</p>
                </div>
                <a
                  href="#resources"
                  className="btn-marigold text-sm py-2.5 px-5 flex-shrink-0"
                >
                  Download Free
                </a>
              </div>
            </div>

            {/* Therapist 2 */}
            <div className="animate-on-scroll mb-8">
              <TherapistCard {...therapists?.[1]} index={1} />
            </div>

            {/* Inline resource card 2 */}
            <div className="animate-on-scroll mb-8" id="sensory">
              <div className="bg-gradient-to-br from-[#FFF8E7] to-[#FAF8FF] rounded-3xl p-6 border-2 border-[rgba(255,182,39,0.25)] flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl flex-shrink-0">
                  ✏️
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--marigold-dark)] mb-1">Free Resource from Marcus</p>
                  <h4 className="font-fraunces font-semibold text-[var(--text-primary)] text-lg">Handwriting Readiness Checklist</h4>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">The 12 pre-writing skills to build before kindergarten — and how to build them at home.</p>
                </div>
                <a
                  href="#resources"
                  className="btn-indigo text-sm py-2.5 px-5 flex-shrink-0"
                >
                  Download Free
                </a>
              </div>
            </div>

            {/* Therapist 3 */}
            <div className="animate-on-scroll" id="self-care">
              <TherapistCard {...therapists?.[2]} index={2} />
            </div>
          </div>
        </section>

        {/* ── RESOURCES SECTION ────────────────────────────────────────────── */}
        <section id="resources" className="py-20 md:py-28 bg-[var(--cloud-warm)]">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="animate-on-scroll mb-12">
              <span className="tag-pill mb-4 inline-flex" style={{ background: "rgba(255,182,39,0.15)", color: "var(--marigold-dark)" }}>
                Free Resources
              </span>
              <h2 className="font-fraunces text-4xl md:text-5xl text-[var(--text-primary)] leading-tight mt-3">
                Tools you can use{" "}
                <span className="italic text-[var(--indigo-deep)]">tonight.</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg mt-4 max-w-lg leading-relaxed">
                Every resource below is free, printable, and written by our therapists — not AI, not interns. Just practical help for real families.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="school-ready">
              {resources?.map((r, i) => (
                <div key={r?.id} className={`animate-on-scroll delay-${(i + 1) * 100} ${r?.featured ? "sm:col-span-2" : ""}`}>
                  <ResourceCard {...r} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
        <section className="py-20 bg-[var(--cloud-white)]">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="animate-on-scroll text-center mb-12">
              <h2 className="font-fraunces text-3xl md:text-4xl text-[var(--text-primary)]">
                What parents say after{" "}
                <span className="italic text-[var(--indigo-deep)]">their first visit.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials?.map((t, i) => (
                <div
                  key={i}
                  className={`animate-on-scroll delay-${(i + 1) * 100} bloom-card p-6 shadow-bloom border border-[var(--border-soft)] flex flex-col gap-4`}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: t?.color }}
                  >
                    {t?.initials}
                  </div>
                  <p className="font-fraunces italic text-[var(--text-primary)] text-[15px] leading-snug flex-1">
                    "{t?.quote}"
                  </p>
                  <div className="border-t border-[var(--border-soft)] pt-3">
                    <div className="font-semibold text-[13px] text-[var(--text-primary)]">{t?.name}</div>
                    <div className="text-[12px] text-[var(--text-muted)]">{t?.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DOWNLOAD KIT FORM ────────────────────────────────────────────── */}
        <section id="download" className="py-20 md:py-28 bg-gradient-to-br from-[#EAE6FF] via-[#F3F0FF] to-[#FAF8FF] relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-8 right-8 text-6xl opacity-10 pointer-events-none animate-wiggle">🎨</div>
          <div className="absolute bottom-8 left-8 text-5xl opacity-10 pointer-events-none animate-float-down">✏️</div>

          <div className="max-w-2xl mx-auto px-6 md:px-12">
            <div className="animate-on-scroll text-center mb-10">
              <span className="tag-pill mb-4 inline-flex" style={{ background: "rgba(75,0,130,0.1)", color: "var(--indigo-deep)" }}>
                Free Download
              </span>
              <h2 className="font-fraunces text-4xl md:text-5xl text-[var(--text-primary)] leading-tight mt-3">
                The Home Activity Kit
              </h2>
              <p className="text-[var(--text-secondary)] text-lg mt-4 leading-relaxed">
                A curated set of printable activities, a sensory observation guide, and a First Visit visual story — tailored to your child's age range.
              </p>

              {/* What's inside */}
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                {[
                  "🖐 10 fine motor activities",
                  "🌀 Sensory patterns guide",
                  "📋 First Visit visual story",
                  "📝 Home observation log",
                ]?.map((item) => (
                  <span
                    key={item}
                    className="text-sm font-medium px-3 py-1.5 rounded-full bg-white border border-[var(--border-soft)] text-[var(--text-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-on-scroll bg-white rounded-3xl p-8 shadow-bloom-lg border border-[var(--border-soft)]">
              <DownloadKitForm />
            </div>
          </div>
        </section>

        {/* ── BOOK A CHAT ──────────────────────────────────────────────────── */}
        <section id="book" className="py-20 md:py-28 bg-[var(--cloud-white)]">
          <div className="max-w-4xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-start">

              {/* Left: context */}
              <div className="animate-on-scroll">
                <span className="tag-pill mb-4 inline-flex" style={{ background: "rgba(75,0,130,0.08)", color: "var(--indigo-deep)" }}>
                  Free Consultation
                </span>
                <h2 className="font-fraunces text-4xl md:text-5xl text-[var(--text-primary)] leading-tight mt-3">
                  Book a free{" "}
                  <span className="italic text-[var(--indigo-deep)]">15-minute</span>{" "}
                  parent chat.
                </h2>
                <p className="text-[var(--text-secondary)] text-lg mt-5 leading-relaxed">
                  No intake forms. No waiting. Just a real therapist on the phone, listening to what's happening at home and telling you honestly whether OT evaluation makes sense.
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  {[
                    { icon: "🎯", title: "We listen first", desc: "Tell us what you're seeing at home, at school, at mealtimes." },
                    { icon: "💡", title: "We explain clearly", desc: "We'll tell you what might be happening and whether evaluation fits." },
                    { icon: "💛", title: "No pressure, ever", desc: "This call is for you, not for us. No obligation to book." },
                  ]?.map((item) => (
                    <div key={item?.title} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-[var(--cloud-warm)] flex items-center justify-center text-lg flex-shrink-0">
                        {item?.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--text-primary)] text-[15px]">{item?.title}</div>
                        <div className="text-sm text-[var(--text-secondary)] mt-0.5">{item?.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social proof pull */}
                <div className="mt-8 p-5 rounded-2xl bg-[var(--cloud-warm)] border border-[var(--border-soft)]">
                  <p className="font-fraunces italic text-[var(--text-primary)] text-[15px] leading-snug">
                    "The phone call took 12 minutes. By the end I knew exactly what to ask for at her school IEP meeting."
                  </p>
                  <div className="mt-3 text-sm text-[var(--text-muted)]">— Tamsin O'Brien, parent of a 6-year-old</div>
                </div>
              </div>

              {/* Right: calendar */}
              <div className="animate-on-scroll delay-200">
                <div className="bg-white rounded-3xl p-7 shadow-bloom border border-[var(--border-soft)]">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--cloud-warm)] flex items-center justify-center">
                      <Icon name="CalendarDaysIcon" size={20} className="text-[var(--indigo-deep)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)] text-[15px]">Next Available Slots</div>
                      <div className="text-xs text-[var(--text-muted)]">March 2026 · Eastern Time</div>
                    </div>
                  </div>
                  <BookingSection />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA BAND ───────────────────────────────────────────────── */}
        <section className="bg-indigo-section py-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
          />
          <div className="relative max-w-xl mx-auto px-6 animate-on-scroll">
            <div className="text-5xl mb-4">🌸</div>
            <h2 className="font-fraunces text-3xl md:text-4xl text-white leading-tight">
              Your child belongs here.
            </h2>
            <p className="text-white/70 text-lg mt-3 leading-relaxed">
              Start with a free resource. Meet the team. Come in when you're ready. We'll still be here.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href="#download" className="btn-marigold">
                <Icon name="ArrowDownTrayIcon" size={18} />
                Get the Free Activity Kit
              </a>
              <a href="#book" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                Book a Phone Chat
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}