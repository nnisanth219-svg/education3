"use client";
import React, { useState } from "react";
import Icon from "@/components/ui/AppIcon";

const ageRanges = [
  { id: "0-3", label: "0–3 years", emoji: "🍼" },
  { id: "3-5", label: "3–5 years", emoji: "🧩" },
  { id: "5-8", label: "5–8 years", emoji: "✏️" },
];

export default function DownloadKitForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedAge, setSelectedAge] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !selectedAge) {
      setError("Please fill in all fields and select an age range.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate delivery
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center animate-float-up">
          <span className="text-4xl">🎉</span>
        </div>
        <h3 className="font-fraunces text-2xl font-semibold text-[var(--text-primary)]">
          Check your inbox, {firstName}!
        </h3>
        <p className="text-[var(--text-secondary)] text-[15px] max-w-sm">
          Your Home Activity Kit is on its way. While you wait — meet the team below and see if a free phone chat feels right.
        </p>
        <a href="#book" className="btn-marigold mt-2">
          Book a Free Phone Chat →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="firstName" className="text-sm font-medium text-[var(--text-secondary)]">
            Your first name
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g. Maya"
            className="bloom-input"
            autoComplete="given-name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-[var(--text-secondary)]">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="bloom-input"
            autoComplete="email"
          />
        </div>
      </div>

      {/* Age range selection */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-[var(--text-secondary)]">
          My child is in this age range
        </label>
        <div className="flex flex-wrap gap-3">
          {ageRanges.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setSelectedAge(range.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedAge === range.id
                  ? "border-[var(--indigo-deep)] bg-[var(--indigo-deep)] text-white shadow-bloom"
                  : "border-[var(--border-soft)] bg-white text-[var(--text-secondary)] hover:border-[var(--periwinkle)]"
              }`}
            >
              <span>{range.emoji}</span>
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-sm flex items-center gap-2">
          <Icon name="ExclamationCircleIcon" size={16} />
          {error}
        </p>
      )}

      <div className="flex items-start gap-3 p-4 rounded-2xl bg-[var(--cloud-warm)]">
        <input
          type="checkbox"
          id="privacy"
          defaultChecked
          className="bloom-checkbox mt-0.5"
        />
        <label htmlFor="privacy" className="text-sm text-[var(--text-secondary)] leading-relaxed cursor-pointer">
          I'm happy to receive the Activity Kit and occasional helpful resources from Bloom. No spam, unsubscribe any time.
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-marigold pulse-ring relative justify-center text-base py-4"
      >
        {loading ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="7" stroke="rgba(75,0,130,0.3)" strokeWidth="2"/>
              <path d="M9 2 A7 7 0 0 1 16 9" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Sending your kit…
          </>
        ) : (
          <>
            <Icon name="ArrowDownTrayIcon" size={18} />
            Download the Home Activity Kit — Free
          </>
        )}
      </button>

      <p className="text-center text-xs text-[var(--text-muted)]">
        Delivered instantly to your inbox · No credit card needed
      </p>
    </form>
  );
}