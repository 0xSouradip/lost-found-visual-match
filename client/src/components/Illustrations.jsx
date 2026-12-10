import React from 'react';

/**
 * Painterly Landscape Illustration
 * Renders a soft, hand-crafted SVG landscape (sky gradient, clouds, sun/moon, rolling hills).
 * If `imageSrc` is provided, renders that image instead so you can swap in custom artwork easily.
 */
export function PainterlyScene({
  variant = 'morning',
  imageSrc = null,
  alt = 'Illustrated landscape backdrop',
  className = '',
}) {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={`scene-img ${className}`}
        loading="lazy"
      />
    );
  }

  const palettes = {
    morning: {
      skyTop: '#F7E7D5',
      skyBottom: '#E6EFE8',
      sun: '#F4B886',
      hill1: '#B5CEBF',
      hill2: '#6B9982',
      hill3: '#2E5A44',
      cloud: '#FFFBF5',
    },
    dawn: {
      skyTop: '#F5DFD0',
      skyBottom: '#F9F3E9',
      sun: '#E59572',
      hill1: '#D5D8CE',
      hill2: '#89A894',
      hill3: '#3A6650',
      cloud: '#FFFFFF',
    },
    valley: {
      skyTop: '#DDE8E1',
      skyBottom: '#F5F1E8',
      sun: '#E9C496',
      hill1: '#B7CEBF',
      hill2: '#6F9A83',
      hill3: '#2B5340',
      cloud: '#FAF7F2',
    },
    dusk: {
      skyTop: '#E5DFEB',
      skyBottom: '#F6E8DE',
      sun: '#DF9173',
      hill1: '#BFC9C4',
      hill2: '#759387',
      hill3: '#27473A',
      cloud: '#FDF9F5',
    },
    meadow: {
      skyTop: '#E4EDE6',
      skyBottom: '#F8F2E7',
      sun: '#F0C08D',
      hill1: '#C5D8CB',
      hill2: '#7DA48E',
      hill3: '#244C3B',
      cloud: '#FFFFFF',
    },
    coast: {
      skyTop: '#F3E3D3',
      skyBottom: '#DCE9E6',
      sun: '#E69F7B',
      hill1: '#B2CCC6',
      hill2: '#5D8E84',
      hill3: '#1F443A',
      cloud: '#FFFDF9',
    },
    sky: {
      skyTop: '#EBD9C8',
      skyBottom: '#D6E6DF',
      sun: '#E79A74',
      hill1: '#B8CFC2',
      hill2: '#6D9984',
      hill3: '#1B4332',
      cloud: '#FFFBF5',
    },
  };

  const p = palettes[variant] || palettes.morning;
  const gradId = `sky-${variant}`;
  const blurId = `soft-${variant}`;

  return (
    <svg
      viewBox="0 0 800 480"
      preserveAspectRatio="xMidYMid slice"
      className={`scene-svg ${className}`}
      role="img"
      aria-label={alt}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBottom} />
        </linearGradient>
        <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <rect width="800" height="480" fill={`url(#${gradId})`} />

      {/* Soft painted sun */}
      <circle cx="610" cy="128" r="56" fill={p.sun} opacity="0.65" filter={`url(#${blurId})`} />
      <circle cx="610" cy="128" r="42" fill={p.sun} opacity="0.88" />

      {/* Wispy clouds */}
      <g fill={p.cloud} opacity="0.65">
        <ellipse cx="210" cy="112" rx="95" ry="26" />
        <ellipse cx="265" cy="102" rx="60" ry="22" />
        <ellipse cx="470" cy="84" rx="75" ry="18" opacity="0.7" />
      </g>

      {/* Distant misty ridge */}
      <path
        d="M0 300 Q 170 215, 360 275 T 800 245 L 800 480 L 0 480 Z"
        fill={p.hill1}
        opacity="0.82"
      />

      {/* Midground rolling hill */}
      <path
        d="M0 345 Q 240 270, 480 330 T 800 305 L 800 480 L 0 480 Z"
        fill={p.hill2}
        opacity="0.9"
      />

      {/* Foreground grounded hill */}
      <path
        d="M0 405 Q 210 355, 440 395 T 800 375 L 800 480 L 0 480 Z"
        fill={p.hill3}
      />
    </svg>
  );
}
