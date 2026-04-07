"use client";
import React from "react";
import AppLogo from "@/components/ui/AppLogo";

export default function Header() {
  return (
    <header className="fixed top-0 left-[88px] right-0 z-30 bg-white/90 backdrop-blur-md border-b border-[rgba(8,145,178,0.15)] h-16 flex items-center px-6 md:px-10 justify-between md:left-[88px] left-0">
      <AppLogo
        text="Thrive"
        size={32}
        className="text-[var(--teal-primary)]"
      />
      <nav className="hidden md:flex items-center gap-8">
        <a href="#team" className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--teal-primary)] transition-colors">Our Team</a>
        <a href="#resources" className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--teal-primary)] transition-colors">Resources</a>
        <a href="#download" className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--teal-primary)] transition-colors">Free Guide</a>
        <a href="#book" className="btn-sage text-sm py-2.5 px-5">Get Started</a>
      </nav>
      <button className="md:hidden btn-sage text-sm py-2 px-4">Start</button>
    </header>
  );
}