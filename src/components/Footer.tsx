import React from "react";
import AppLogo from "@/components/ui/AppLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(8,145,178,0.15)] py-8 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:pl-[calc(88px+40px)]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <AppLogo text="Thrive" size={28} className="text-[var(--teal-primary)]" />
            <span className="text-[var(--text-muted)] text-sm">·</span>
            <a href="#" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--teal-primary)] transition-colors">Privacy</a>
            <a href="#" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--teal-primary)] transition-colors">Terms</a>
            <a href="#" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--teal-primary)] transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--text-muted)]">© 2026 Thrive Pediatric Therapy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}