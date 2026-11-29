import React, { useState } from 'react';

interface HangoutLogoProps {
  variant?: 'inline' | 'badge' | 'tv-only';
  className?: string;
  height?: number | string;
  showTagline?: boolean;
  animated?: boolean;
  isLive?: boolean;
  onClick?: () => void;
}

export const HangoutLogo: React.FC<HangoutLogoProps> = ({
  variant = 'inline',
  className = '',
  height = 42,
  showTagline = false,
  animated = true,
  isLive = false,
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // TV ONLY (Compact Animated TV Icon)
  if (variant === 'tv-only') {
    return (
      <div 
        className={`relative inline-flex items-center justify-center cursor-pointer select-none group ${className}`}
        style={{ height }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <svg
          viewBox="0 0 100 85"
          className="h-full w-auto overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Hangout GH Animated TV Icon"
        >
          {/* Signal Radiating Rings (Broadcast Wave Animation) */}
          {animated && (
            <g opacity={isHovered || isLive ? 1 : 0.75}>
              <circle cx="28" cy="8" r="4" stroke="#FF5A1F" fill="none" className="hangout-signal-ring" />
              <circle cx="28" cy="8" r="4" stroke="#FFBA08" fill="none" className="hangout-signal-ring-delayed" />
              <circle cx="72" cy="8" r="4" stroke="#FF5A1F" fill="none" className="hangout-signal-ring" />
              <circle cx="72" cy="8" r="4" stroke="#009739" fill="none" className="hangout-signal-ring-delayed" />
            </g>
          )}

          {/* Left Antenna */}
          <g className={animated ? 'hangout-antenna-left' : ''}>
            <line x1="42" y1="24" x2="28" y2="8" stroke="#121316" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="28" cy="8" r="3.5" fill={isHovered ? '#FF5A1F' : '#121316'} className="transition-colors duration-300" />
          </g>

          {/* Right Antenna */}
          <g className={animated ? 'hangout-antenna-right' : ''}>
            <line x1="58" y1="24" x2="72" y2="8" stroke="#121316" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="72" cy="8" r="3.5" fill={isHovered ? '#009739' : '#121316'} className="transition-colors duration-300" />
          </g>

          {/* TV Main Body */}
          <g className={animated ? 'hangout-tv-body' : ''}>
            {/* Feet */}
            <path d="M25 74 L18 82" stroke="#121316" strokeWidth="5" strokeLinecap="round" />
            <path d="M75 74 L82 82" stroke="#121316" strokeWidth="5" strokeLinecap="round" />

            {/* Cabinet Body */}
            <rect x="8" y="22" width="84" height="54" rx="14" fill="#121316" />
            
            {/* Screen Bezel Inset */}
            <rect x="13" y="27" width="58" height="44" rx="10" fill="#1E2026" />

            {/* Glowing Golden Screen */}
            <rect 
              x="15" 
              y="29" 
              width="54" 
              height="40" 
              rx="8" 
              fill="#FDB813" 
              className={animated ? 'hangout-crt-screen' : ''} 
            />

            {/* CRT Tube Reflection Curve */}
            <path 
              d="M18 33 Q 42 30 64 33 Q 66 43 65 52 Q 42 49 18 52 Z" 
              fill="#FFE885" 
              opacity="0.45" 
            />

            {/* CRT Scanline effect */}
            {animated && (
              <g clipPath="url(#screenClip)">
                <clipPath id="screenClip">
                  <rect x="15" y="29" width="54" height="40" rx="8" />
                </clipPath>
                <rect x="15" y="29" width="54" height="6" fill="#FFFFFF" opacity="0.25" className="hangout-scanline" />
              </g>
            )}

            {/* "GH" Logo Inside Screen */}
            <text
              x="42"
              y="56"
              fontFamily="system-ui, -apple-system, 'Outfit', 'Arial Black', sans-serif"
              fontWeight="900"
              fontSize="23"
              fill="#D21826"
              letterSpacing="-0.5"
              textAnchor="middle"
              className="drop-shadow-sm select-none"
            >
              GH
            </text>

            {/* Right Bezel Control Dials */}
            <circle cx="80" cy="36" r="3.2" fill={isLive ? '#FF0000' : '#D21826'} className={isLive ? 'animate-pulse' : ''} />
            <rect x="76.5" y="45" width="7" height="2.8" rx="1.2" fill="#E2E5E9" />
            <rect x="76.5" y="52" width="7" height="2.8" rx="1.2" fill="#E2E5E9" />
            <rect x="76.5" y="59" width="7" height="2.8" rx="1.2" fill="#E2E5E9" />
          </g>
        </svg>
      </div>
    );
  }

  // BADGE VARIANT (Exact reproduction of the circular badge from user's image, animated)
  if (variant === 'badge') {
    return (
      <div 
        className={`relative inline-flex flex-col items-center justify-center cursor-pointer select-none group ${className}`}
        style={{ height }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <svg
          viewBox="0 0 220 220"
          className={`h-full w-auto overflow-visible ${animated ? 'hangout-badge-animated' : ''}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Hangout GH Circular Badge"
        >
          <defs>
            <radialGradient id="sphereGrad" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#F5F7FA" />
              <stop offset="85%" stopColor="#E2E6EA" />
              <stop offset="100%" stopColor="#CCD2D9" />
            </radialGradient>

            <filter id="badgeShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="10" floodOpacity="0.18" />
              <feDropShadow dx="0" dy="1" stdDeviation="2" floodOpacity="0.1" />
            </filter>

            <clipPath id="badgeScreenClip">
              <rect x="9.5" y="21.5" width="47" height="43" rx="8" />
            </clipPath>
          </defs>

          {/* 1. Circular Disc Body (Spherical 3D shaded surface as in attachment) */}
          <circle 
            cx="110" 
            cy="110" 
            r="105" 
            fill="url(#sphereGrad)" 
            stroke="#D0D5DD" 
            strokeWidth="1.5"
            filter="url(#badgeShadow)" 
          />

          {/* 2. Soft 3D Watermark Circles / Bubbles matching the exact user image */}
          <circle cx="56" cy="54" r="18" stroke="#FFFFFF" strokeWidth="5" fill="none" opacity="0.6" />
          <circle cx="132" cy="172" r="16" stroke="#FFFFFF" strokeWidth="4.5" fill="none" opacity="0.6" />
          <circle cx="178" cy="80" r="30" fill="#FFFFFF" opacity="0.25" />
          <circle cx="40" cy="140" r="12" fill="#FFFFFF" opacity="0.3" />
          <path d="M 28 85 Q 90 120 70 190" stroke="#FFFFFF" strokeWidth="12" fill="none" opacity="0.25" strokeLinecap="round" />

          {/* 3. Scaled Logo Center Lockup */}
          <g transform="translate(10, 80) scale(0.35)">
            {/* HANG in Ghana Red (#D21826) */}
            <path
              d="M 12 12 L 31 12 L 31 38 L 57 38 L 57 12 L 76 12 L 76 76 L 57 76 L 57 53 L 31 53 L 31 76 L 12 76 Z"
              fill="#D21826"
            />
            <path
              d="M 83 76 L 102 12 L 124 12 L 143 76 L 123 76 L 118 59 L 99 59 L 95 76 Z M 104 45 L 113 45 L 108.5 28 Z"
              fill="#D21826"
            />
            <path
              d="M 150 12 L 169 12 L 190 53 L 190 12 L 208 12 L 208 76 L 189 76 L 169 36 L 169 76 L 150 76 Z"
              fill="#D21826"
            />
            <path
              d="M 260 25 L 243 35 C 237 28 229 23 221 25 C 213 27 208 36 208 45 C 208 55 214 63 223 63 C 231 63 236 59 238 53 L 225 53 L 225 40 L 256 40 L 256 66 C 247 74 233 78 220 77 C 198 77 188 64 188 45 C 188 25 201 11 221 11 C 235 11 249 17 260 25 Z"
              fill="#D21826"
            />

            {/* Central Retro TV (acting as "O") */}
            <g transform="translate(262, 0)">
              {/* Animated Broadcast Transmission Waves */}
              {animated && (
                <g opacity={isHovered || isLive ? 1 : 0.7}>
                  <circle cx="20" cy="3" r="3" stroke="#D21826" fill="none" className="hangout-signal-ring" />
                  <circle cx="20" cy="3" r="3" stroke="#FFBA08" fill="none" className="hangout-signal-ring-delayed" />
                  <circle cx="58" cy="3" r="3" stroke="#D21826" fill="none" className="hangout-signal-ring" />
                  <circle cx="58" cy="3" r="3" stroke="#009739" fill="none" className="hangout-signal-ring-delayed" />
                </g>
              )}

              {/* Antennae */}
              <g className={animated ? 'hangout-antenna-left' : ''}>
                <line x1="33" y1="18" x2="20" y2="3" stroke="#181A20" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="20" cy="3" r="3.2" fill={isHovered ? '#FF5A1F' : '#181A20'} />
              </g>
              <g className={animated ? 'hangout-antenna-right' : ''}>
                <line x1="45" y1="18" x2="58" y2="3" stroke="#181A20" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="58" cy="3" r="3.2" fill={isHovered ? '#009739' : '#181A20'} />
              </g>

              {/* Stand Legs */}
              <path d="M19 70 L12 77" stroke="#181A20" strokeWidth="5" strokeLinecap="round" />
              <path d="M59 70 L66 77" stroke="#181A20" strokeWidth="5" strokeLinecap="round" />

              {/* TV Shell */}
              <g className={animated ? 'hangout-tv-body' : ''}>
                <rect x="4" y="16" width="70" height="54" rx="14" fill="#181A20" />
                
                {/* Gold Screen */}
                <rect 
                  x="9.5" 
                  y="21.5" 
                  width="47" 
                  height="43" 
                  rx="8" 
                  fill="#FDB813" 
                  className={animated ? 'hangout-crt-screen' : ''} 
                />

                {/* CRT Scanline */}
                {animated && (
                  <g clipPath="url(#badgeScreenClip)">
                    <rect x="9.5" y="21.5" width="47" height="6" fill="#FFFFFF" opacity="0.28" className="hangout-scanline" />
                  </g>
                )}

                {/* Reflection */}
                <path d="M14 26 Q 34 23 52 26 Q 54 36 53 44 Z" fill="#FFE27A" opacity="0.4" />

                {/* Red GH */}
                <text
                  x="33"
                  y="52"
                  fontFamily="system-ui, -apple-system, 'Outfit', 'Arial Black', sans-serif"
                  fontWeight="900"
                  fontSize="23"
                  fill="#D21826"
                  letterSpacing="-0.5"
                  textAnchor="middle"
                >
                  GH
                </text>

                {/* Knobs */}
                <circle cx="63.5" cy="28" r="2.8" fill={isLive ? '#FF0000' : '#D21826'} />
                <rect x="61" y="37" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.8" />
                <rect x="61" y="43" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.8" />
                <rect x="61" y="49" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.8" />
              </g>
            </g>

            {/* UT in Ghana Green (#009739) */}
            <path
              d="M 346 12 L 365 12 L 365 53 C 365 61 370 65 378 65 C 386 65 391 61 391 53 L 391 12 L 410 12 L 410 53 C 410 71 398 78 378 78 C 358 78 346 71 346 53 Z"
              fill="#009739"
            />
            <path
              d="M 416 12 L 458 12 L 458 28 L 445 28 L 445 76 L 427 76 L 427 28 L 416 28 Z"
              fill="#009739"
            />

            {/* GH directly appended to HANGOUT */}
            <g transform="translate(470, 0)">
              <rect x="-4" y="10" width="102" height="68" rx="14" fill="#FF5A1F" fillOpacity="0.12" stroke="#FF5A1F" strokeWidth="1.5" />
              <text
                x="47"
                y="64"
                fontFamily="system-ui, -apple-system, 'Outfit', 'Arial Black', sans-serif"
                fontWeight="900"
                fontSize="54"
                fill="#FF5A1F"
                letterSpacing="-0.5"
                textAnchor="middle"
              >
                GH
              </text>
              <polygon points="47,15 48.8,19.5 53.5,19.5 49.7,22.2 51.2,26.5 47,24 42.8,26.5 44.3,22.2 40.5,19.5 45.2,19.5" fill="#121316" opacity="0.8" />
            </g>
          </g>
        </svg>

        {showTagline && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 mt-2">
            Africa's Stories. Your World.
          </span>
        )}
      </div>
    );
  }

  // DEFAULT: INLINE ANIMATED LOGO LOCKUP (For Navigation, Footer, Hero)
  return (
    <div 
      className={`relative inline-flex items-center gap-2 group cursor-pointer select-none ${className}`}
      style={{ height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 585 86"
        className="h-full w-auto overflow-visible transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Hangout GH Animated Logo"
      >
        <defs>
          <clipPath id="inlineScreenClip">
            <rect x="9.5" y="21.5" width="47" height="43" rx="8" />
          </clipPath>
        </defs>

        {/* HANG - Solid Bold Crimson Red (#D21826) */}
        {/* Letter H */}
        <path
          d="M 12 12 L 31 12 L 31 38 L 57 38 L 57 12 L 76 12 L 76 76 L 57 76 L 57 53 L 31 53 L 31 76 L 12 76 Z"
          fill="#D21826"
        />
        {/* Letter A */}
        <path
          d="M 83 76 L 102 12 L 124 12 L 143 76 L 123 76 L 118 59 L 99 59 L 95 76 Z M 104 45 L 113 45 L 108.5 28 Z"
          fill="#D21826"
        />
        {/* Letter N */}
        <path
          d="M 150 12 L 169 12 L 190 53 L 190 12 L 208 12 L 208 76 L 189 76 L 169 36 L 169 76 L 150 76 Z"
          fill="#D21826"
        />
        {/* Letter G */}
        <path
          d="M 260 25 L 243 35 C 237 28 229 23 221 25 C 213 27 208 36 208 45 C 208 55 214 63 223 63 C 231 63 236 59 238 53 L 225 53 L 225 40 L 256 40 L 256 66 C 247 74 233 78 220 77 C 198 77 188 64 188 45 C 188 25 201 11 221 11 C 235 11 249 17 260 25 Z"
          fill="#D21826"
        />

        {/* Central Retro TV as 'O' */}
        <g transform="translate(264, 0)">
          {/* Animated Broadcast Signal Pulse Waves from Antenna Tips */}
          {animated && (
            <g opacity={isHovered || isLive ? 1 : 0.75}>
              <circle cx="20" cy="3" r="3" stroke="#D21826" fill="none" className="hangout-signal-ring" />
              <circle cx="20" cy="3" r="3" stroke="#FFBA08" fill="none" className="hangout-signal-ring-delayed" />
              <circle cx="58" cy="3" r="3" stroke="#D21826" fill="none" className="hangout-signal-ring" />
              <circle cx="58" cy="3" r="3" stroke="#009739" fill="none" className="hangout-signal-ring-delayed" />
            </g>
          )}

          {/* Left Antenna */}
          <g className={animated ? 'hangout-antenna-left' : ''}>
            <line x1="33" y1="18" x2="20" y2="3" stroke="#181A20" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="20" cy="3" r="3.2" fill={isHovered ? '#FF5A1F' : '#181A20'} />
          </g>

          {/* Right Antenna */}
          <g className={animated ? 'hangout-antenna-right' : ''}>
            <line x1="45" y1="18" x2="58" y2="3" stroke="#181A20" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="58" cy="3" r="3.2" fill={isHovered ? '#009739' : '#181A20'} />
          </g>

          {/* Stand Legs */}
          <path d="M19 70 L12 77" stroke="#181A20" strokeWidth="5" strokeLinecap="round" />
          <path d="M59 70 L66 77" stroke="#181A20" strokeWidth="5" strokeLinecap="round" />

          {/* TV Cabinet Body with Gentle Hover */}
          <g className={animated ? 'hangout-tv-body' : ''}>
            {/* Dark Charcoal TV Chassis */}
            <rect x="4" y="16" width="70" height="54" rx="14" fill="#181A20" />
            
            {/* Glowing Golden Screen (#FDB813) */}
            <rect 
              x="9.5" 
              y="21.5" 
              width="47" 
              height="43" 
              rx="8" 
              fill="#FDB813" 
              className={animated ? 'hangout-crt-screen' : ''} 
            />

            {/* Moving Scanline Animation */}
            {animated && (
              <g clipPath="url(#inlineScreenClip)">
                <rect x="9.5" y="21.5" width="47" height="6" fill="#FFFFFF" opacity="0.3" className="hangout-scanline" />
              </g>
            )}

            {/* CRT Phosphor Reflection */}
            <path d="M14 26 Q 34 23 52 26 Q 54 36 53 44 Z" fill="#FFE27A" opacity="0.4" />

            {/* Bold Red "GH" Inside TV */}
            <text
              x="33"
              y="52"
              fontFamily="system-ui, -apple-system, 'Outfit', 'Arial Black', sans-serif"
              fontWeight="900"
              fontSize="23"
              fill="#D21826"
              letterSpacing="-0.5"
              textAnchor="middle"
              className="drop-shadow-sm select-none"
            >
              GH
            </text>

            {/* TV Bezel Knobs & Dial Slits */}
            <circle cx="63.5" cy="28" r="2.8" fill={isLive ? '#FF0000' : '#D21826'} className={isLive ? 'animate-pulse' : ''} />
            <rect x="61" y="37" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.85" />
            <rect x="61" y="43" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.85" />
            <rect x="61" y="49" width="5.5" height="2.2" rx="1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        {/* UT - Solid Bold Ghana Green (#009739) */}
        {/* Letter U */}
        <path
          d="M 348 12 L 367 12 L 367 53 C 367 61 372 65 380 65 C 388 65 393 61 393 53 L 393 12 L 412 12 L 412 53 C 412 71 400 78 380 78 C 360 78 348 71 348 53 Z"
          fill="#009739"
        />
        {/* Letter T */}
        <path
          d="M 418 12 L 460 12 L 460 28 L 447 28 L 447 76 L 429 76 L 429 28 L 418 28 Z"
          fill="#009739"
        />

        {/* GH - Bold Stylized Brand Letters Appended Directly to HANGOUT */}
        <g transform="translate(472, 0)">
          {/* Subtle broadcast halo */}
          <rect 
            x="-4" 
            y="10" 
            width="106" 
            height="68" 
            rx="14" 
            fill="#FF5A1F" 
            fillOpacity={isHovered ? "0.15" : "0.08"} 
            stroke="#FF5A1F" 
            strokeWidth="1.5"
            strokeOpacity={isHovered ? "0.6" : "0.25"}
            className="transition-all duration-300"
          />
          {/* "GH" Letters */}
          <text
            x="49"
            y="65"
            fontFamily="system-ui, -apple-system, 'Outfit', 'Arial Black', sans-serif"
            fontWeight="900"
            fontSize="54"
            fill="#FF5A1F"
            letterSpacing="-0.5"
            textAnchor="middle"
            className="select-none transition-transform duration-300"
          >
            GH
          </text>
          {/* Small Black Star of Ghana emblem */}
          <polygon 
            points="49,15 50.8,19.5 55.5,19.5 51.7,22.2 53.2,26.5 49,24 44.8,26.5 46.3,22.2 42.5,19.5 47.2,19.5" 
            fill="#121316" 
            opacity="0.8"
          />
        </g>
      </svg>

      {showTagline && (
        <span className="hidden md:inline-block text-[11px] font-semibold text-neutral-500 pl-3 border-l border-neutral-300">
          Africa's Stories. Your World.
        </span>
      )}
    </div>
  );
};
