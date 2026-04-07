"use client";
import React, { useState } from "react";
import Icon from "@/components/ui/AppIcon";

const days = [
  { label: "Mon", date: "Mar 3", slots: ["9:00 AM", "10:30 AM", "2:00 PM"] },
  { label: "Tue", date: "Mar 4", slots: ["11:00 AM", "3:30 PM"] },
  { label: "Wed", date: "Mar 5", slots: ["9:30 AM", "1:00 PM", "4:00 PM"] },
  { label: "Thu", date: "Mar 6", slots: ["10:00 AM", "2:30 PM"] },
  { label: "Fri", date: "Mar 7", slots: ["9:00 AM", "11:30 AM"] },
];

export default function BookingSection() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    if (selectedSlot) {
      setBooked(true);
    }
  };

  if (booked) {
    return (
      <div className="text-center py-10 flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[var(--cloud-warm)] flex items-center justify-center">
          <span className="text-3xl">📞</span>
        </div>
        <h3 className="font-fraunces text-xl font-semibold text-[var(--text-primary)]">
          You're on the calendar!
        </h3>
        <p className="text-[var(--text-secondary)] text-sm max-w-xs">
          {selectedSlot} on {days?.[selectedDay]?.date} — check your email for the call details.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Day picker */}
      <div>
        <p className="text-sm font-medium text-[var(--text-secondary)] mb-3">Pick a day</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {days?.map((day, i) => (
            <button
              key={i}
              onClick={() => { setSelectedDay(i); setSelectedSlot(""); }}
              className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border-2 text-sm transition-all duration-200 cursor-pointer ${
                selectedDay === i
                  ? "border-[var(--indigo-deep)] bg-[var(--indigo-deep)] text-white"
                  : "border-[var(--border-soft)] bg-white text-[var(--text-secondary)] hover:border-[var(--periwinkle)]"
              }`}
            >
              <span className="font-semibold text-xs tracking-wide">{day?.label}</span>
              <span className="text-xs opacity-80">{day?.date}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Time slots */}
      <div>
        <p className="text-sm font-medium text-[var(--text-secondary)] mb-3">Available 15-min slots</p>
        <div className="flex flex-wrap gap-2">
          {days?.[selectedDay]?.slots?.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`time-slot ${selectedSlot === slot ? "selected" : ""}`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={handleBook}
        disabled={!selectedSlot}
        className={`btn-indigo justify-center py-4 transition-all ${
          !selectedSlot ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        <Icon name="PhoneIcon" size={18} />
        Book {selectedSlot || "a slot"} — Free 15-min Chat
      </button>
      <p className="text-center text-xs text-[var(--text-muted)]">
        No commitment · Talk to a real therapist · We call you
      </p>
    </div>
  );
}