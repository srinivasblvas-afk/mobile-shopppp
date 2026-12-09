import React from "react";
import { DeviceShape } from "@/types/shop";

interface DeviceIllustrationProps {
  shape: DeviceShape;
  primaryHex: string;
  accentHex: string;
  className?: string;
}

export function DeviceIllustration({
  shape,
  primaryHex,
  accentHex,
  className = "w-32 h-32",
}: DeviceIllustrationProps) {
  switch (shape) {
    case "pro-phone":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`grad-${primaryHex.replace("#", "")}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accentHex} />
              <stop offset="55%" stopColor={primaryHex} />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Back body */}
          <rect
            x="40"
            y="14"
            width="80"
            height="152"
            rx="18"
            fill={`url(#grad-${primaryHex.replace("#", "")})`}
            stroke="#1e293b"
            strokeWidth="2.5"
          />
          {/* Inner metallic frame highlight */}
          <rect
            x="43"
            y="17"
            width="74"
            height="146"
            rx="15"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
          {/* Pro camera island */}
          <rect
            x="48"
            y="22"
            width="38"
            height="40"
            rx="10"
            fill="rgba(15,23,42,0.55)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          {/* Triple lenses */}
          <circle cx="59" cy="33" r="6.5" fill="#090d16" stroke={accentHex} strokeWidth="1.5" />
          <circle cx="59" cy="33" r="2.6" fill="#38bdf8" fillOpacity="0.65" />
          <circle cx="59" cy="51" r="6.5" fill="#090d16" stroke={accentHex} strokeWidth="1.5" />
          <circle cx="59" cy="51" r="2.6" fill="#818cf8" fillOpacity="0.65" />
          <circle cx="75" cy="42" r="6.5" fill="#090d16" stroke={accentHex} strokeWidth="1.5" />
          <circle cx="75" cy="42" r="2.6" fill="#60a5fa" fillOpacity="0.65" />
          {/* Flash */}
          <circle cx="75" cy="29" r="2.5" fill="#fef08a" />
          {/* Mag ring */}
          <circle
            cx="80"
            cy="96"
            r="16"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <rect x="78" y="116" width="4" height="9" rx="2" fill="rgba(255,255,255,0.3)" />
        </svg>
      );

    case "compact-phone":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          <rect
            x="44"
            y="20"
            width="72"
            height="140"
            rx="16"
            fill={primaryHex}
            stroke="#1e293b"
            strokeWidth="2.5"
          />
          <rect
            x="47"
            y="23"
            width="66"
            height="134"
            rx="13"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
          />
          {/* Horizontal camera visor */}
          <rect
            x="48"
            y="36"
            width="64"
            height="20"
            rx="10"
            fill="#111827"
            stroke={accentHex}
            strokeWidth="1.2"
          />
          <circle cx="62" cy="46" r="5.5" fill="#090d16" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="62" cy="46" r="2.2" fill="#38bdf8" fillOpacity="0.7" />
          <circle cx="79" cy="46" r="5.5" fill="#090d16" stroke="#94a3b8" strokeWidth="1.2" />
          <circle cx="79" cy="46" r="2.2" fill="#818cf8" fillOpacity="0.7" />
          <circle cx="99" cy="46" r="2.5" fill="#fef08a" />
          {/* Subtle logo pill */}
          <circle cx="80" cy="95" r="8" fill={accentHex} fillOpacity="0.45" />
        </svg>
      );

    case "foldable":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          {/* Left unfolded wing */}
          <rect
            x="22"
            y="22"
            width="56"
            height="136"
            rx="10"
            fill={primaryHex}
            stroke="#1e293b"
            strokeWidth="2"
          />
          {/* Right unfolded screen */}
          <rect
            x="80"
            y="22"
            width="58"
            height="136"
            rx="10"
            fill="#0f172a"
            stroke="#1e293b"
            strokeWidth="2"
          />
          {/* Hinge spine */}
          <rect x="76" y="24" width="6" height="132" rx="3" fill={accentHex} />
          {/* Display wallpaper */}
          <rect x="85" y="28" width="48" height="124" rx="6" fill="#1e293b" />
          <circle cx="109" cy="76" r="18" fill={accentHex} fillOpacity="0.35" />
          <circle cx="109" cy="100" r="14" fill="#3b82f6" fillOpacity="0.4" />
          {/* Rear camera strip on left panel */}
          <rect x="30" y="32" width="16" height="44" rx="8" fill="#090d16" />
          <circle cx="38" cy="41" r="4.5" fill="#1e293b" stroke={accentHex} strokeWidth="1.2" />
          <circle cx="38" cy="54" r="4.5" fill="#1e293b" stroke={accentHex} strokeWidth="1.2" />
          <circle cx="38" cy="67" r="4.5" fill="#1e293b" stroke={accentHex} strokeWidth="1.2" />
        </svg>
      );

    case "earbuds":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          {/* Charging case */}
          <rect
            x="38"
            y="52"
            width="84"
            height="86"
            rx="24"
            fill={primaryHex}
            stroke="#334155"
            strokeWidth="2.5"
          />
          <path d="M40 84 H120" stroke="rgba(15,23,42,0.35)" strokeWidth="2" />
          {/* Status LED */}
          <circle cx="80" cy="96" r="3" fill="#22c55e" />
          {/* Left & Right buds peeking out */}
          <rect x="52" y="34" width="16" height="32" rx="8" fill={accentHex} stroke="#334155" strokeWidth="1.8" />
          <circle cx="58" cy="42" r="9" fill={primaryHex} stroke="#334155" strokeWidth="1.8" />
          <rect x="92" y="34" width="16" height="32" rx="8" fill={accentHex} stroke="#334155" strokeWidth="1.8" />
          <circle cx="102" cy="42" r="9" fill={primaryHex} stroke="#334155" strokeWidth="1.8" />
        </svg>
      );

    case "watch":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          {/* Top & Bottom bands */}
          <rect x="56" y="14" width="48" height="36" rx="8" fill={accentHex} fillOpacity="0.85" />
          <rect x="56" y="130" width="48" height="36" rx="8" fill={accentHex} fillOpacity="0.85" />
          {/* Titanium watch chassis */}
          <rect
            x="42"
            y="42"
            width="76"
            height="96"
            rx="22"
            fill={primaryHex}
            stroke="#1e293b"
            strokeWidth="2.5"
          />
          {/* Digital crown */}
          <rect x="118" y="66" width="7" height="18" rx="3" fill={accentHex} />
          <rect x="118" y="92" width="5" height="14" rx="2" fill="#64748b" />
          {/* Screen */}
          <rect x="49" y="49" width="62" height="82" rx="16" fill="#090d16" />
          {/* Watch rings */}
          <circle cx="80" cy="84" r="18" stroke={accentHex} strokeWidth="4" strokeDasharray="88 26" />
          <circle cx="80" cy="84" r="12" stroke="#22c55e" strokeWidth="3.5" strokeDasharray="56 20" />
          <text x="80" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
            10:09
          </text>
        </svg>
      );

    case "charger":
      return (
        <svg viewBox="0 0 160 180" className={className} fill="none" aria-hidden="true">
          {/* GaN Block / Mag Stand */}
          <rect
            x="40"
            y="38"
            width="80"
            height="96"
            rx="16"
            fill={primaryHex}
            stroke="#1e293b"
            strokeWidth="2.5"
          />
          <rect
            x="46"
            y="44"
            width="68"
            height="84"
            rx="12"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          {/* USB-C Ports */}
          <rect x="64" y="64" width="32" height="10" rx="5" fill="#0f172a" stroke={accentHex} strokeWidth="1.5" />
          <rect x="64" y="82" width="32" height="10" rx="5" fill="#0f172a" stroke={accentHex} strokeWidth="1.5" />
          {/* Lightning bolt badge */}
          <path
            d="M83 101 L73 114 H80 L77 125 L88 111 H81 L83 101 Z"
            fill={accentHex}
          />
          {/* Prongs */}
          <rect x="62" y="134" width="6" height="16" rx="2" fill="#94a3b8" />
          <rect x="92" y="134" width="6" height="16" rx="2" fill="#94a3b8" />
        </svg>
      );
  }
}
