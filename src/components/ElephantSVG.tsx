'use client';

import React from 'react';

interface ElephantSVGProps {
  className?: string;
  size?: number;
}

export default function ElephantSVG({ className = '', size = 300 }: ElephantSVGProps) {
  return (
    <svg
      viewBox="0 0 400 350"
      width={size}
      height={size * 0.875}
      className={className}
      aria-label="Cute cartoon elephant"
    >
      {/* Background circle for depth */}
      <circle cx="200" cy="175" r="140" fill="#e2e8f0" opacity="0.3" />

      {/* Body */}
      <ellipse cx="200" cy="220" rx="100" ry="80" fill="#94a3b8" />

      {/* Back legs */}
      <rect x="130" y="260" width="35" height="60" rx="15" fill="#64748b" />
      <rect x="235" y="260" width="35" height="60" rx="15" fill="#64748b" />

      {/* Front legs */}
      <rect x="155" y="265" width="35" height="55" rx="15" fill="#94a3b8" />
      <rect x="210" y="265" width="35" height="55" rx="15" fill="#94a3b8" />

      {/* Feet */}
      <ellipse cx="147" cy="318" rx="20" ry="8" fill="#475569" />
      <ellipse cx="252" cy="318" rx="20" ry="8" fill="#475569" />
      <ellipse cx="172" cy="318" rx="20" ry="8" fill="#64748b" />
      <ellipse cx="227" cy="318" rx="20" ry="8" fill="#64748b" />

      {/* Toenails */}
      <circle cx="140" cy="316" r="4" fill="#cbd5e1" />
      <circle cx="148" cy="318" r="4" fill="#cbd5e1" />
      <circle cx="156" cy="316" r="4" fill="#cbd5e1" />

      <circle cx="245" cy="316" r="4" fill="#cbd5e1" />
      <circle cx="253" cy="318" r="4" fill="#cbd5e1" />
      <circle cx="261" cy="316" r="4" fill="#cbd5e1" />

      {/* Head */}
      <ellipse cx="200" cy="130" rx="75" ry="65" fill="#94a3b8" />

      {/* Left ear with animation class */}
      <g className="ear-animate">
        <ellipse cx="110" cy="120" rx="45" ry="55" fill="#94a3b8" />
        <ellipse cx="115" cy="125" rx="30" ry="40" fill="#fda4af" />
      </g>

      {/* Right ear with animation class */}
      <g className="ear-animate" style={{ animationDelay: '0.2s' }}>
        <ellipse cx="290" cy="120" rx="45" ry="55" fill="#94a3b8" />
        <ellipse cx="285" cy="125" rx="30" ry="40" fill="#fda4af" />
      </g>

      {/* Trunk with animation */}
      <g className="trunk-animate">
        <path
          d="M200 155 Q200 180 190 200 Q180 220 175 250 Q173 265 185 270 Q195 270 197 255 Q200 235 210 215 Q220 195 215 170"
          fill="#94a3b8"
          stroke="#64748b"
          strokeWidth="2"
        />
        {/* Trunk tip */}
        <ellipse cx="185" cy="268" rx="12" ry="8" fill="#64748b" />
      </g>

      {/* Eyes */}
      <g>
        {/* Left eye */}
        <ellipse cx="170" cy="115" rx="18" ry="20" fill="white" />
        <ellipse cx="173" cy="118" rx="10" ry="12" fill="#1e293b" />
        <circle cx="177" cy="112" r="4" fill="white" />

        {/* Right eye */}
        <ellipse cx="230" cy="115" rx="18" ry="20" fill="white" />
        <ellipse cx="227" cy="118" rx="10" ry="12" fill="#1e293b" />
        <circle cx="231" cy="112" r="4" fill="white" />
      </g>

      {/* Eyebrows */}
      <path d="M155 95 Q170 88 185 95" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M215 95 Q230 88 245 95" stroke="#475569" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Cheeks (blush) */}
      <ellipse cx="145" cy="135" rx="12" ry="8" fill="#fda4af" opacity="0.6" />
      <ellipse cx="255" cy="135" rx="12" ry="8" fill="#fda4af" opacity="0.6" />

      {/* Tusks */}
      <path d="M165 165 Q155 185 145 175 Q148 160 165 165" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1" />
      <path d="M235 165 Q245 185 255 175 Q252 160 235 165" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1" />

      {/* Tail */}
      <path
        d="M95 220 Q70 230 65 250 Q63 260 70 265"
        stroke="#64748b"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      {/* Tail tuft */}
      <ellipse cx="68" cy="268" rx="8" ry="12" fill="#475569" />

      {/* Sparkles around elephant */}
      <g className="sparkle">
        <polygon points="320,80 323,90 333,90 325,96 328,106 320,100 312,106 315,96 307,90 317,90" fill="#fbbf24" />
      </g>
      <g className="sparkle" style={{ animationDelay: '0.5s' }}>
        <polygon points="80,180 82,187 89,187 84,191 86,198 80,194 74,198 76,191 71,187 78,187" fill="#fbbf24" />
      </g>
      <g className="sparkle" style={{ animationDelay: '1s' }}>
        <polygon points="330,200 332,207 339,207 334,211 336,218 330,214 324,218 326,211 321,207 328,207" fill="#38bdf8" />
      </g>

      {/* Small hearts */}
      <path
        d="M340 140 C340 135 345 130 350 135 C355 130 360 135 360 140 C360 148 350 155 350 155 C350 155 340 148 340 140"
        fill="#f472b6"
        className="float-animation"
      />
    </svg>
  );
}
