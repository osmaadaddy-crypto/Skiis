import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Mandatory 4-Layer Theater Stage World:
 * Plane 4 (0.15x): 100% Lineless Golden Sunset Sky, 3-Tone Clouds & Misty Hills
 * Plane 3 (0.65x): Midground Porch Houses, Era Signage & Cluster-of-3 Props
 * Plane 2 (1.00x): Textured Street/Dirt Path + Hero CJ Character Layer
 * Plane 1 (1.25x): Blurred Dark Foreground Palms & Fence Post IN FRONT of CJ
 */
export const World4PlaneScene: React.FC<{
  scrollX: number;
  characterNode?: React.ReactNode;
}> = ({ scrollX, characterNode }) => {
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#F2A85C' }}>
      {/* PLANE 4: 100% LINELESS GOLDEN SUNSET SKY + VIOLET-HAZY HILLS (0.15x) */}
      <svg width="2600" height="1080" viewBox="0 0 2600 1080" style={{ position: 'absolute', inset: 0, transform: `translate3d(${-scrollX * 0.15}px, 0, 0)` }}>
        <defs>
          <linearGradient id="goldenSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5D3D68" />
            <stop offset="42%" stopColor="#C96D59" />
            <stop offset="78%" stopColor="#F5B46B" />
            <stop offset="100%" stopColor="#FFD694" />
          </linearGradient>
        </defs>
        <rect width="2600" height="1080" fill="url(#goldenSky)" />
        {/* Low Backlit Sun Disc */}
        <circle cx="1520" cy="440" r="150" fill="#FFF4CF" opacity={0.85} />
        {/* Lineless Violet-Tinted Distant Rolling Hills (NEVER brown!) */}
        <path d="M 0 650 Q 420 470 860 550 T 1780 500 T 2600 560 L 2600 1080 L 0 1080 Z" fill="#684B6E" opacity={0.78} />
        <path d="M 0 720 Q 520 580 1080 640 T 2160 590 L 2600 630 L 2600 1080 L 0 1080 Z" fill="#4E3858" opacity={0.88} />
      </svg>

      {/* PLANE 3: MIDGROUND HOUSES, ERA SIGNAGE & CLUSTER-OF-3 PROPS (0.65x) */}
      <svg width="3600" height="1080" viewBox="0 0 3600 1080" style={{ position: 'absolute', inset: 0, transform: `translate3d(${-scrollX * 0.65}px, 0, 0)` }}>
        {[260, 1180, 2140].map((hx, idx) => (
          <g key={idx} transform={`translate(${hx}, 435)`}>
            {/* Recessed House Body */}
            <rect x="0" y="95" width="460" height="310" fill="#6D5E52" stroke="#1A1412" strokeWidth={2.5} />
            {/* Roof Gable */}
            <polygon points="-24,100 230,10 484,100" fill="#3E3238" stroke="#1A1412" strokeWidth={2.5} />
            {/* Glowing Warm Interior Windows */}
            <rect x="64" y="162" width="96" height="82" fill="#FFD382" stroke="#1A1412" strokeWidth={2.2} />
            <rect x="300" y="162" width="96" height="82" fill="#2A2029" stroke="#1A1412" strokeWidth={2.2} />
            {/* Recessed Doorway */}
            <rect x="190" y="218" width="80" height="186" fill="#281E1A" stroke="#1A1412" strokeWidth={2.2} />
            {/* Cluster-of-3 Yard Props: Big Crate + Medium Hydrant + Small Trash Bag */}
            <rect x="492" y="330" width="68" height="68" fill="#7D5C3E" stroke="#1A1412" strokeWidth={2} />
            <rect x="572" y="352" width="24" height="46" rx="6" fill="#B8352A" stroke="#1A1412" strokeWidth={2} />
            <ellipse cx="614" cy="388" rx="18" ry="12" fill="#2A262D" stroke="#14100E" strokeWidth={1.8} />
          </g>
        ))}
        {/* Era Street Sign */}
        <g transform="translate(880, 560)">
          <rect x="0" y="0" width="10" height="280" fill="#3C363B" stroke="#14100E" strokeWidth={2} />
          <rect x="-48" y="12" width="176" height="36" rx="4" fill="#2C5E3B" stroke="#F4EFE6" strokeWidth={2} />
          <text x="40" y="36" textAnchor="middle" fill="#FFFDF8" fontSize="18" fontWeight="700" fontFamily="Georgia, serif">GROVE ST</text>
        </g>
      </svg>

      {/* PLANE 2: HORIZONTAL GROUND & STREET PATH (1.0x) */}
      <svg width="4200" height="1080" viewBox="0 0 4200 1080" style={{ position: 'absolute', inset: 0, transform: `translate3d(${-scrollX}px, 0, 0)` }}>
        <rect x="0" y="828" width="4200" height="252" fill="#464E38" />
        <rect x="0" y="868" width="4200" height="134" fill="#5A555C" />
        <rect x="0" y="864" width="4200" height="10" fill="#A69B8E" />
        {Array.from({ length: 28 }, (_, i) => (
          <rect key={i} x={60 + i * 150} y={930} width={74} height={7} fill="#E6B85C" opacity={0.75} />
        ))}
      </svg>

      {/* HERO CHARACTER LAYER */}
      {characterNode && <AbsoluteFill style={{ pointerEvents: 'none' }}>{characterNode}</AbsoluteFill>}

      {/* PLANE 1: BLURRED FOREGROUND LENS FRAME IN FRONT OF CHARACTER (1.25x) */}
      <svg
        width="4800"
        height="1080"
        viewBox="0 0 4800 1080"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${-scrollX * 1.25}px, 0, 0)`,
          filter: 'blur(3.2px)',
          pointerEvents: 'none',
        }}
      >
        {[120, 1860, 3540].map((tx, i) => (
          <path key={i} d={`M ${tx} -20 Q ${tx + 28} 540 ${tx - 18} 1100 L ${tx + 78} 1100 Q ${tx + 110} 540 ${tx + 68} -20 Z`} fill="#1D1622" />
        ))}
        {[240, 1100, 2120, 3220].map((fx, i) => (
          <path key={i} d={`M ${fx} 1090 Q ${fx - 50} 960 ${fx - 120} 940 Q ${fx - 20} 1020 ${fx} 1090 Q ${fx + 40} 945 ${fx + 115} 930 Q ${fx + 30} 1015 ${fx} 1090 Z`} fill="#1D221A" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
