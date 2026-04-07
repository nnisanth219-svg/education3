"use client";
import React, { useRef, useEffect } from "react";

interface TherapistCardProps {
  name: string;
  title: string;
  story: string;
  specialty: string[];
  color: string;
  accentColor: string;
  illustration: React.ReactNode;
  quote: string;
  index: number;
}

export default function TherapistCard({
  name,
  title,
  story,
  specialty,
  color,
  accentColor,
  illustration,
  quote,
  index,
}: TherapistCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };
    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`bloom-card shadow-bloom p-8 md:p-10 ${isEven ? "" : ""}`}
      style={{ border: `2px solid rgba(138,132,226,0.15)` }}
    >
      <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-start`}>
        {/* Illustration side */}
        <div className="flex-shrink-0 flex flex-col items-center gap-4">
          <div
            className="w-40 h-40 avatar-blob flex items-center justify-center overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${color}22, ${accentColor}33)`, border: `3px solid ${color}30` }}
          >
            {illustration}
          </div>
          <div className="text-center">
            <div className="font-fraunces font-semibold text-[var(--text-primary)] text-lg">{name}</div>
            <div className="text-[var(--text-muted)] text-sm mt-0.5">{title}</div>
          </div>
          <div className="flex flex-wrap gap-1.5 justify-center max-w-[160px]">
            {specialty.map((s) => (
              <span
                key={s}
                className="tag-pill"
                style={{ background: `${color}18`, color: color }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Story side */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Pull quote */}
          <div
            className="relative pl-5 py-1"
            style={{ borderLeft: `3px solid ${accentColor}` }}
          >
            <p className="font-fraunces italic text-xl text-[var(--text-primary)] leading-snug">
              "{quote}"
            </p>
          </div>

          <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
            {story}
          </p>

          <a
            href="#book"
            className="text-sm font-semibold inline-flex items-center gap-2 group"
            style={{ color: color }}
          >
            Meet {name.split(" ")[0]} on your first call
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}