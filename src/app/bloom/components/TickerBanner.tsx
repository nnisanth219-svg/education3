import React from "react";

const items = [
  "✏️ Fine Motor Skills",
  "🌀 Sensory Processing",
  "🧦 Self-Care & Dressing",
  "🎒 School Readiness",
  "🖐 Handwriting Support",
  "🍽 Mealtime Strategies",
  "🔤 Visual Perceptual Skills",
  "💛 Emotional Regulation",
];

export default function TickerBanner() {
  return (
    <div className="overflow-hidden bg-[var(--indigo-deep)] py-3 relative">
      <div className="flex w-max animate-ticker">
        {[...items, ...items]?.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 text-white/80 text-[12px] font-medium tracking-wide uppercase px-8 whitespace-nowrap font-sans"
          >
            {item}
            <span className="w-1 h-1 rounded-full bg-[var(--marigold)] inline-block mx-2" />
          </span>
        ))}
      </div>
    </div>
  );
}