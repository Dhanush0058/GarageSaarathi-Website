import React from "react";

interface Z9LogoProps {
  variant?: "on-white" | "on-gold";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Z9 Automotive vector emblem:
 * Bold yellow-gold "Z9" + aerodynamic car silhouette above "AUTOMOTIVE"
 * with stylized automotive wheel rims for the two "O"s.
 */
export function Z9Logo({
  variant = "on-white",
  size = "md",
  className = "",
}: Z9LogoProps) {
  const heights = {
    sm: "h-9",
    md: "h-11",
    lg: "h-14",
  };

  const wordColor = variant === "on-gold" ? "#FFFFFF" : "#111111";
  const z9Color = variant === "on-gold" ? "#FFFFFF" : "#EAB308";
  const carColor = variant === "on-gold" ? "#111111" : "#F5C518";
  const rimOuter = variant === "on-gold" ? "#111111" : "#CA8A04";
  const rimInner = variant === "on-gold" ? "#FFFFFF" : "#FEF9C3";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 360 88"
        className={`${heights[size]} w-auto`}
        role="img"
        aria-label="Z9 Automotive Logo"
      >
        {/* Bold Z9 */}
        <text
          x="6"
          y="41"
          fill={z9Color}
          fontSize="36"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-1"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          Z9
        </text>

        {/* Sleek Yellow-Gold Car Silhouette */}
        <path
          d="M78 32 C108 16, 152 10, 196 15 C222 18, 240 24, 268 27 C295 29, 314 34, 326 42 L292 42 C266 32, 224 27, 178 29 C145 31, 114 38, 86 42 Z"
          fill={carColor}
        />
        <path
          d="M118 27 C148 19, 184 18, 212 24 C188 26, 150 28, 118 27 Z"
          fill="#FFFFFF"
          opacity="0.85"
        />

        {/* AUTOMOTIVE with wheel O's */}
        <text
          x="6"
          y="74"
          fill={wordColor}
          fontSize="28"
          fontWeight="900"
          letterSpacing="3"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          AUT
        </text>

        {/* Wheel 1 (O) */}
        <g transform="translate(107, 63)">
          <circle cx="0" cy="0" r="13" fill={rimOuter} />
          <circle cx="0" cy="0" r="9.5" fill={rimInner} />
          <circle cx="0" cy="0" r="3" fill={rimOuter} />
          <line x1="-8" y1="0" x2="8" y2="0" stroke={rimOuter} strokeWidth="1.6" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke={rimOuter} strokeWidth="1.6" />
          <line x1="-6" y1="-6" x2="6" y2="6" stroke={rimOuter} strokeWidth="1.4" />
          <line x1="-6" y1="6" x2="6" y2="-6" stroke={rimOuter} strokeWidth="1.4" />
        </g>

        <text
          x="127"
          y="74"
          fill={wordColor}
          fontSize="28"
          fontWeight="900"
          letterSpacing="3"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          M
        </text>

        {/* Wheel 2 (O) */}
        <g transform="translate(177, 63)">
          <circle cx="0" cy="0" r="13" fill={rimOuter} />
          <circle cx="0" cy="0" r="9.5" fill={rimInner} />
          <circle cx="0" cy="0" r="3" fill={rimOuter} />
          <line x1="-8" y1="0" x2="8" y2="0" stroke={rimOuter} strokeWidth="1.6" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke={rimOuter} strokeWidth="1.6" />
          <line x1="-6" y1="-6" x2="6" y2="6" stroke={rimOuter} strokeWidth="1.4" />
          <line x1="-6" y1="6" x2="6" y2="-6" stroke={rimOuter} strokeWidth="1.4" />
        </g>

        <text
          x="198"
          y="74"
          fill={wordColor}
          fontSize="28"
          fontWeight="900"
          letterSpacing="3"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          TIVE
        </text>
      </svg>
    </div>
  );
}
