"use client";
import React, { useState } from "react";
import Icon from "@/components/ui/AppIcon";

interface ResourceCardProps {
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  pages: string;
  illustration: React.ReactNode;
  featured?: boolean;
}

export default function ResourceCard({
  title,
  description,
  category,
  categoryColor,
  pages,
  illustration,
  featured = false,
}: ResourceCardProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div
      className={`resource-card p-6 flex flex-col gap-4 ${featured ? "md:col-span-2" : ""}`}
      style={featured ? { background: "linear-gradient(135deg, #F3F0FF, #FAF8FF)" } : {}}
    >
      <div className="flex items-start justify-between">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: `${categoryColor}18` }}
        >
          {illustration}
        </div>
        <span
          className="tag-pill"
          style={{ background: `${categoryColor}18`, color: categoryColor }}
        >
          {category}
        </span>
      </div>

      <div>
        <h3 className="font-fraunces font-semibold text-[var(--text-primary)] text-[17px] leading-snug mb-1.5">
          {title}
        </h3>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{description}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-2">
        <span className="text-xs text-[var(--text-muted)] font-medium">{pages}</span>
        <button
          onClick={handleDownload}
          className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
            downloaded
              ? "bg-green-100 text-green-700" :"bg-[var(--cloud-warm)] text-[var(--indigo-deep)] hover:bg-[var(--indigo-deep)] hover:text-white"
          }`}
          style={{ transform: downloaded ? "scale(1.05)" : undefined }}
        >
          {downloaded ? (
            <>
              <Icon name="CheckIcon" size={14} />
              Downloaded!
            </>
          ) : (
            <>
              <Icon name="ArrowDownTrayIcon" size={14} />
              Free Download
            </>
          )}
        </button>
      </div>
    </div>
  );
}