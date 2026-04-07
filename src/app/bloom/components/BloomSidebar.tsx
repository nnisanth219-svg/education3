"use client";
import React, { useState, useEffect } from "react";

const sidebarItems = [
  {
    id: "motor-skills",
    label: "Motor Skills",
    emoji: "🤚",
    color: "#0891B2",
    href: "#motor-skills",
    illustration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 20 L14 6 L20 20" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.5 15 H17.5" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="22" r="2" fill="#84CC16"/>
        <circle cx="6" cy="10" r="1.5" fill="#06B6D4" opacity="0.5"/>
        <circle cx="22" cy="8" r="1" fill="#06B6D4" opacity="0.4"/>
      </svg>
    ),
  },
  {
    id: "sensory",
    label: "Sensory",
    emoji: "�",
    color: "#84CC16",
    href: "#sensory",
    illustration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 4 C8 4 4 8 4 14 C4 20 8 24 14 24 C20 24 24 20 24 14" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M14 8 C10 8 8 10 8 14" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="3" fill="#84CC16"/>
        <path d="M20 6 L22 4" stroke="#84CC16" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 10 L26 9" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "daily-living",
    label: "Daily Living",
    emoji: "🌟",
    color: "#FB7185",
    href: "#daily-living",
    illustration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 14 C8 10 10 7 14 7 C18 7 20 10 20 14 L20 22 L8 22 Z" stroke="#0891B2" strokeWidth="2" strokeLinejoin="round" fill="none"/>
        <path d="M8 22 C8 22 6 22 6 20 C6 18 8 18 8 18" stroke="#FB7185" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 22 C20 22 22 22 22 20 C22 18 20 18 20 18" stroke="#FB7185" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="5" r="2" fill="#06B6D4"/>
        <path d="M11 14 H17" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "school-ready",
    label: "School Skills",
    emoji: "�",
    color: "#0891B2",
    href: "#school-ready",
    illustration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="7" y="10" width="14" height="14" rx="3" stroke="#0891B2" strokeWidth="2"/>
        <path d="M10 10 L10 8 C10 6 12 5 14 5 C16 5 18 6 18 8 L18 10" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 17 L13.5 18.5 L16 15.5" stroke="#84CC16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="22" cy="7" r="2" fill="#06B6D4" opacity="0.5"/>
      </svg>
    ),
  },
  {
    id: "download",
    label: "Free Guide",
    emoji: "📚",
    color: "#84CC16",
    href: "#download",
    illustration: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 4 L14 18" stroke="#0891B2" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 14 L14 19 L19 14" stroke="#0891B2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 22 H23" stroke="#84CC16" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="22" cy="6" r="1.5" fill="#06B6D4" opacity="0.5"/>
      </svg>
    ),
  },
];

export default function BloomSidebar() {
  const [activeItem, setActiveItem] = useState("motor-skills");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["motor-skills", "sensory", "daily-living", "school-ready", "download"];
      for (const id of sections?.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el?.getBoundingClientRect();
          if (rect?.top <= 200) {
            setActiveItem(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside className="sidebar-fixed">
      {/* Logo mark */}
      <div className="mb-6">
        <div className="w-10 h-10 rounded-2xl bg-[var(--indigo-deep)] flex items-center justify-center shadow-lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 2 C10 2 6 5 6 10 C6 15 10 18 10 18 C10 18 14 15 14 10 C14 5 10 2 10 2Z" fill="white" opacity="0.9"/>
            <circle cx="10" cy="10" r="3" fill="#FFB627"/>
          </svg>
        </div>
      </div>
      {/* Divider */}
      <div className="w-8 h-px bg-[var(--border-soft)] mb-6" />
      {/* Nav items */}
      <div className="flex flex-col gap-3 flex-1">
        {sidebarItems?.map((item) => (
          <a
            key={item?.id}
            href={item?.href}
            onClick={() => setActiveItem(item?.id)}
            className={`sidebar-item ${activeItem === item?.id ? "active" : ""}`}
            aria-label={item?.label}
          >
            <div className={activeItem === item?.id ? "opacity-90 brightness-[10]" : ""}>
              {item?.illustration}
            </div>
            <span className="sidebar-tooltip">{item?.label}</span>
          </a>
        ))}
      </div>
      {/* Bottom divider + social */}
      <div className="w-8 h-px bg-[var(--border-soft)] mt-4 mb-4" />
      <a
        href="#book"
        className="w-10 h-10 rounded-2xl bg-[var(--marigold)] flex items-center justify-center shadow-marigold hover:scale-110 transition-transform"
        aria-label="Book a consultation"
        title="Book a Chat"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 2 C5.13 2 2 5.13 2 9 C2 12.87 5.13 16 9 16 C12.87 16 16 12.87 16 9 C16 5.13 12.87 2 9 2Z" stroke="#4B0082" strokeWidth="1.5"/>
          <path d="M9 5.5 L9 9.5 L11.5 11" stroke="#4B0082" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </aside>
  );
}