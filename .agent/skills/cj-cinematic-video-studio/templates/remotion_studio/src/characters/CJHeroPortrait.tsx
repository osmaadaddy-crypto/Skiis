import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { RimSheenShape } from '../components/RimSheenShape';

export interface CJHeroPortraitProps {
  scale?: number;
  keyLightSide?: 'left' | 'right';
  rimColor?: string;
  dualRightRimColor?: string;
  enableBreathing?: boolean;
  blinkOffset?: number;
}

/**
 * Strict CJ (@borninlore) Adult Front-Facing Graphic-Novel Portrait
 * enhanced with the 4-Layer Clipped Inner Specular Rim-Sheen Sandwich.
 */
export const CJHeroPortrait: React.FC<CJHeroPortraitProps> = ({
  scale = 1,
  keyLightSide = 'left',
  rimColor = '#FFF3CC',
  dualRightRimColor,
  enableBreathing = true,
  blinkOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const blinkCycle = (frame + blinkOffset) % 86;
  const eyeOpen =
    blinkCycle >= 76 && blinkCycle <= 82
      ? interpolate(blinkCycle, [76, 79, 82], [1, 0.06, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;

  const breathY = enableBreathing ? Math.sin(frame * 0.085) * 2.2 : 0;
  const shoulderY = enableBreathing ? Math.sin(frame * 0.085) * 1.4 : 0;

  const torsoPath =
    'M 58 656 L 82 552 C 98 522 152 504 204 492 L 280 518 L 356 492 C 408 504 462 522 478 552 L 502 656 Z';
  const neckPath = 'M 216 422 L 212 506 L 280 526 L 348 506 L 344 422 Z';
  const headPath =
    'M 168 232 C 166 176 206 146 280 146 C 354 146 394 176 392 232 L 390 344 C 388 384 372 416 346 434 L 316 456 C 296 466 264 466 244 456 L 214 434 C 188 416 172 384 170 344 Z';
  const hairPath =
    'M 164 234 L 166 298 L 178 292 L 180 236 C 194 212 228 202 280 202 C 332 202 366 212 380 236 L 382 292 L 394 298 L 396 234 C 394 166 346 132 280 132 C 214 132 166 166 164 234 Z';

  return (
    <svg
      width="560"
      height="660"
      viewBox="0 0 560 660"
      style={{ transform: `scale(${scale})`, transformOrigin: 'center center', overflow: 'visible' }}
    >
      <defs>
        <clipPath id="cjLeftEyeClip">
          <path d="M 196 311 Q 222 298 249 309 Q 223 321 196 311 Z" />
        </clipPath>
        <clipPath id="cjRightEyeClip">
          <path d="M 364 311 Q 338 298 311 309 Q 337 321 364 311 Z" />
        </clipPath>
      </defs>

      {/* SHOULDERS & GREEN JACKET OVER WHITE TANK */}
      <g transform={`translate(0, ${shoulderY})`}>
        <RimSheenShape
          id="cj-jacket"
          d={torsoPath}
          baseStops={['#4B6D4E', '#355038', '#1F3122']}
          rimColor={rimColor}
          dualRightRimColor={dualRightRimColor}
          keyLightSide={keyLightSide}
          outlineWidth={3}
        >
          <path d="M 220 500 L 340 500 L 330 656 L 230 656 Z" fill="#EAE6DC" stroke="#14100E" strokeWidth={2} />
          <path d="M 122 572 Q 168 588 188 634" fill="none" stroke="#14100E" strokeWidth={1.2} />
          <path d="M 438 572 Q 392 588 372 634" fill="none" stroke="#14100E" strokeWidth={1.2} />
        </RimSheenShape>
      </g>

      {/* HEAD & NECK */}
      <g transform={`translate(0, ${breathY})`}>
        <RimSheenShape
          id="cj-neck"
          d={neckPath}
          baseStops={['#A8724F', '#8D5A3B', '#643C26']}
          rimColor={rimColor}
          dualRightRimColor={dualRightRimColor}
          keyLightSide={keyLightSide}
          outlineWidth={3}
        >
          {/* Crisp Horizontal Chin Cast Shadow */}
          <path d="M 212 434 Q 280 468 348 434 L 349 468 Q 280 492 211 468 Z" fill="#1E120D" opacity={0.8} />
        </RimSheenShape>

        {/* Symmetrical Ears */}
        <path d="M 166 300 C 149 298 144 316 147 344 C 150 368 159 384 172 382 Z" fill="#9B6544" stroke="#14100E" strokeWidth={3} />
        <path d="M 394 300 C 411 298 416 316 413 344 C 410 368 401 384 388 382 Z" fill="#825034" stroke="#14100E" strokeWidth={3} />

        {/* Structured Jawline Head With Rim-Sheen */}
        <RimSheenShape
          id="cj-head"
          d={headPath}
          baseStops={['#B9805A', '#9E6846', '#72462D']}
          rimColor={rimColor}
          dualRightRimColor={dualRightRimColor}
          keyLightSide={keyLightSide}
          outlineWidth={3}
        >
          {/* Cheek & Temple Cel Shadow Plane */}
          <path
            d={
              keyLightSide === 'left'
                ? 'M 344 214 L 394 226 L 390 344 C 388 384 372 416 346 434 L 316 456 L 318 420 L 346 382 L 354 322 Z'
                : 'M 216 214 L 166 226 L 170 344 C 172 384 188 416 214 434 L 244 456 L 242 420 L 214 382 L 206 322 Z'
            }
            fill="#56311E"
            opacity={0.45}
          />
          {/* Fine Tier-3 Expression Lines (0.9px) */}
          <path d="M 228 248 Q 280 243 332 248" fill="none" stroke="#3D2215" strokeWidth={0.9} opacity={0.75} />
          <path d="M 273 276 L 271 296 M 287 276 L 289 296" stroke="#2D180E" strokeWidth={0.9} />
        </RimSheenShape>

        {/* Hair Fade */}
        <RimSheenShape
          id="cj-hair"
          d={hairPath}
          baseStops={['#2E2521', '#1D1715', '#110D0C']}
          rimColor={rimColor}
          dualRightRimColor={dualRightRimColor}
          keyLightSide={keyLightSide}
          outlineWidth={3}
        />

        {/* Narrow Serious Eyes With Periodic Blinking */}
        <g>
          <path d="M 196 311 Q 222 298 249 309 Q 223 321 196 311 Z" fill="#F4EDE2" />
          <g clipPath="url(#cjLeftEyeClip)">
            <circle cx="224" cy="310" r="10" fill="#2A1D16" />
            <circle cx="224" cy="310" r="4.8" fill="#0F0B0A" />
            <circle cx="220.5" cy="306.8" r="2.1" fill="#FFFFFF" />
            <rect x="190" y={292} width="66" height={(1 - eyeOpen) * 32} fill="#8D5A3B" stroke="#14100E" strokeWidth={1.2} />
          </g>
          <path d="M 194 311 Q 222 296 251 309" fill="none" stroke="#14100E" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M 199 313 Q 223 321 247 311" fill="none" stroke="#14100E" strokeWidth={1.1} />

          <path d="M 364 311 Q 338 298 311 309 Q 337 321 364 311 Z" fill="#EFE7DB" />
          <g clipPath="url(#cjRightEyeClip)">
            <circle cx="336" cy="310" r="10" fill="#2A1D16" />
            <circle cx="336" cy="310" r="4.8" fill="#0F0B0A" />
            <circle cx="332.5" cy="306.8" r="2.1" fill="#FFFFFF" />
            <rect x="304" y={292} width="66" height={(1 - eyeOpen) * 32} fill="#7B4C30" stroke="#14100E" strokeWidth={1.2} />
          </g>
          <path d="M 366 311 Q 338 296 309 309" fill="none" stroke="#14100E" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M 361 313 Q 337 321 313 311" fill="none" stroke="#14100E" strokeWidth={1.1} />
        </g>

        {/* Furrowed Expressive Eyebrows */}
        <path d="M 184 294 L 214 282 L 262 292 L 258 302 L 215 294 L 186 301 Z" fill="#171210" />
        <path d="M 376 294 L 346 282 L 298 292 L 302 302 L 345 294 L 374 301 Z" fill="#171210" />

        {/* Sculpted Front Nose & Restrained Mouth */}
        <polygon points="276,306 284,306 285,358 275,358" fill="#D59B74" opacity={0.45} />
        <path d="M 262 358 C 254 362 254 371 264 372 Q 280 378 296 372 C 306 371 306 362 298 358" fill="none" stroke="#14100E" strokeWidth={1.5} />
        <ellipse cx="268" cy="370" rx="4.2" ry="2.2" fill="#1E120D" />
        <ellipse cx="292" cy="370" rx="4.2" ry="2.2" fill="#1E120D" />
        <path d="M 242 404 Q 280 407 318 404" fill="none" stroke="#14100E" strokeWidth={2} strokeLinecap="round" />
        <path d="M 258 418 Q 280 426 302 418 Q 280 421 258 418 Z" fill="#3B2114" opacity={0.8} />
      </g>
    </svg>
  );
};
