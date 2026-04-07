import React from "react";

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto">
      {/* Main illustration SVG - therapist and child on mat */}
      <svg
        viewBox="0 0 520 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Illustration of a therapist and child sitting together on a mat, the child threading beads while the therapist watches warmly"
      >
        {/* Background mat */}
        <ellipse cx="260" cy="310" rx="200" ry="40" fill="#E8E4FF" opacity="0.6"/>
        <rect x="80" y="280" width="360" height="50" rx="25" fill="#C4BEFF" opacity="0.4"/>

        {/* Wobble board in corner */}
        <ellipse cx="460" cy="310" rx="35" ry="12" fill="#FFB627" opacity="0.5"/>
        <path d="M430 310 Q460 290 490 310" stroke="#4B0082" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

        {/* Visual schedule on wall */}
        <rect x="30" y="40" width="70" height="90" rx="8" fill="white" stroke="#8A84E2" strokeWidth="2"/>
        <rect x="38" y="52" width="54" height="18" rx="4" fill="#FFB627" opacity="0.7"/>
        <rect x="38" y="76" width="54" height="14" rx="4" fill="#8A84E2" opacity="0.5"/>
        <rect x="38" y="96" width="54" height="14" rx="4" fill="#4B0082" opacity="0.3"/>
        <text x="55" y="45" fontSize="7" fill="#4B0082" fontFamily="DM Sans" fontWeight="600">SCHEDULE</text>

        {/* Fidget toy peek */}
        <circle cx="460" cy="260" r="12" fill="#FFB627" opacity="0.8"/>
        <circle cx="460" cy="260" r="7" fill="white" opacity="0.6"/>
        <circle cx="460" cy="260" r="3" fill="#4B0082" opacity="0.7"/>

        {/* Child figure - sitting cross-legged */}
        {/* Child body */}
        <ellipse cx="195" cy="248" rx="28" ry="32" fill="#FAF8FF" stroke="#4B0082" strokeWidth="2"/>
        {/* Child head */}
        <circle cx="195" cy="195" r="30" fill="#FFDBB5" stroke="#4B0082" strokeWidth="2"/>
        {/* Child hair */}
        <path d="M168 185 Q178 165 195 170 Q212 165 222 185" fill="#4B0082" opacity="0.7"/>
        {/* Child eyes */}
        <circle cx="185" cy="192" r="4" fill="#4B0082"/>
        <circle cx="205" cy="192" r="4" fill="#4B0082"/>
        <circle cx="186" cy="191" r="1.5" fill="white"/>
        <circle cx="206" cy="191" r="1.5" fill="white"/>
        {/* Child smile */}
        <path d="M185 202 Q195 210 205 202" stroke="#4B0082" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Child shirt */}
        <path d="M167 248 Q180 235 195 235 Q210 235 223 248" fill="#8A84E2" stroke="#4B0082" strokeWidth="1.5"/>
        {/* Child legs cross-legged */}
        <path d="M167 270 Q155 290 145 300 Q160 310 175 295 Q185 280 195 280 Q205 280 215 295 Q230 310 245 300 Q235 290 223 270" fill="#4B0082" opacity="0.6" stroke="#4B0082" strokeWidth="1.5"/>

        {/* Bead string in child's hands */}
        <path d="M170 255 Q185 262 200 258 Q215 254 230 260" stroke="#4B0082" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 3"/>
        {/* Beads */}
        <circle cx="178" cy="257" r="6" fill="#FFB627" stroke="#4B0082" strokeWidth="1.5"/>
        <circle cx="192" cy="260" r="6" fill="#8A84E2" stroke="#4B0082" strokeWidth="1.5"/>
        <circle cx="207" cy="257" r="6" fill="#4B0082" opacity="0.7" stroke="#4B0082" strokeWidth="1.5"/>
        <circle cx="222" cy="261" r="6" fill="#FFB627" stroke="#4B0082" strokeWidth="1.5"/>

        {/* Therapist figure - sitting cross-legged */}
        {/* Therapist body */}
        <ellipse cx="330" cy="248" rx="30" ry="34" fill="#FAF8FF" stroke="#4B0082" strokeWidth="2"/>
        {/* Therapist head */}
        <circle cx="330" cy="192" r="32" fill="#FFDBB5" stroke="#4B0082" strokeWidth="2"/>
        {/* Therapist hair - bun */}
        <path d="M300 180 Q315 158 330 162 Q345 158 360 180" fill="#4B0082" opacity="0.5"/>
        <circle cx="330" cy="160" r="10" fill="#4B0082" opacity="0.5"/>
        {/* Therapist eyes - warm, slight squint indicating warmth */}
        <path d="M319 190 Q323 187 327 190" stroke="#4B0082" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M333 190 Q337 187 341 190" stroke="#4B0082" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Therapist smile */}
        <path d="M320 202 Q330 212 340 202" stroke="#4B0082" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Therapist outfit */}
        <path d="M300 248 Q315 232 330 232 Q345 232 360 248" fill="#4B0082" opacity="0.8" stroke="#4B0082" strokeWidth="1.5"/>
        {/* Therapist legs */}
        <path d="M300 268 Q288 288 278 298 Q295 308 310 293 Q320 278 330 278 Q340 278 350 293 Q365 308 382 298 Q372 288 360 268" fill="#8A84E2" opacity="0.6" stroke="#4B0082" strokeWidth="1.5"/>

        {/* Therapist hands hovering - ready but not reaching */}
        <ellipse cx="268" cy="255" rx="14" ry="10" fill="#FFDBB5" stroke="#4B0082" strokeWidth="1.5" transform="rotate(-20 268 255)"/>
        <ellipse cx="392" cy="258" rx="14" ry="10" fill="#FFDBB5" stroke="#4B0082" strokeWidth="1.5" transform="rotate(20 392 258)"/>
        {/* Fingers suggestion */}
        <path d="M258 248 Q262 244 266 248" stroke="#4B0082" strokeWidth="1" fill="none" strokeLinecap="round"/>
        <path d="M384 250 Q388 246 392 250" stroke="#4B0082" strokeWidth="1" fill="none" strokeLinecap="round"/>

        {/* Small sparkles / warmth indicators */}
        <path d="M255 165 L258 155 L261 165 L271 168 L261 171 L258 181 L255 171 L245 168 Z" fill="#FFB627" opacity="0.8"/>
        <path d="M400 140 L402 133 L404 140 L411 142 L404 144 L402 151 L400 144 L393 142 Z" fill="#8A84E2" opacity="0.7"/>
        <circle cx="150" cy="150" r="4" fill="#FFB627" opacity="0.4"/>
        <circle cx="380" cy="180" r="3" fill="#4B0082" opacity="0.3"/>

        {/* Bloom clinic name - hand-lettered feel */}
        <text
          x="260"
          y="360"
          textAnchor="middle"
          fontSize="0"
          fill="#4B0082"
          fontFamily="Fraunces, serif"
          fontWeight="600"
        />
      </svg>

      {/* Floating decoration dots */}
      <div className="absolute top-4 right-8 w-3 h-3 rounded-full bg-[var(--marigold)] opacity-70 animate-float-up" />
      <div className="absolute top-16 left-4 w-2 h-2 rounded-full bg-[var(--periwinkle)] opacity-60 animate-float-down" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-16 right-4 w-4 h-4 rounded-full bg-[var(--periwinkle-light)] opacity-50 animate-float-up" style={{ animationDelay: '2s' }} />
    </div>
  );
}