import React from 'react';

export interface RimSheenShapeProps {
  id: string;
  d: string;
  baseStops: [string, string, string];
  rimColor?: string;
  rimOpacity?: number;
  keyLightSide?: 'left' | 'right';
  dualRightRimColor?: string;
  outlineWidth?: number;
  children?: React.ReactNode;
}

/**
 * THE 4-LAYER RIM-SHEEN SANDWICH:
 * 1. Directional Gradient Base Fill (lit -> mid -> shadow)
 * 2. Optional Interior Cel Shadow Planes (children)
 * 3. Clipped Inner Specular Rim-Sheen (silky glow strictly inside shape!)
 * 4. Crisp Black CJ Ink Outline (#14100E) drawn LAST on top.
 */
export const RimSheenShape: React.FC<RimSheenShapeProps> = ({
  id,
  d,
  baseStops,
  rimColor = '#DCF3FF',
  rimOpacity = 0.9,
  keyLightSide = 'left',
  dualRightRimColor,
  outlineWidth = 3,
  children,
}) => {
  const isLeft = keyLightSide === 'left';

  return (
    <g>
      <defs>
        <linearGradient
          id={`${id}-base`}
          x1={isLeft ? '0' : '1'}
          y1="0"
          x2={isLeft ? '1' : '0'}
          y2="0.18"
        >
          <stop offset="0%" stopColor={baseStops[0]} />
          <stop offset="52%" stopColor={baseStops[1]} />
          <stop offset="100%" stopColor={baseStops[2]} />
        </linearGradient>

        <linearGradient
          id={`${id}-rim`}
          x1={isLeft ? '0' : '1'}
          y1="0"
          x2={isLeft ? '1' : '0'}
          y2="0"
        >
          <stop offset="0%" stopColor={rimColor} stopOpacity={rimOpacity} />
          <stop offset="22%" stopColor={rimColor} stopOpacity={rimOpacity * 0.3} />
          <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
        </linearGradient>

        {dualRightRimColor && (
          <linearGradient id={`${id}-rim2`} x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor={dualRightRimColor} stopOpacity={rimOpacity} />
            <stop offset="24%" stopColor={dualRightRimColor} stopOpacity={rimOpacity * 0.25} />
            <stop offset="100%" stopColor={dualRightRimColor} stopOpacity={0} />
          </linearGradient>
        )}

        <filter id={`${id}-bloom`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.0" result="soft" />
          <feMerge>
            <feMergeNode in="soft" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id={`${id}-clip`}>
          <path d={d} />
        </clipPath>
      </defs>

      {/* Layer 1: Directional Gradient Base */}
      <path d={d} fill={`url(#${id}-base)`} />

      {/* Layer 2: Interior Cel Shadows */}
      <g clipPath={`url(#${id}-clip)`}>{children}</g>

      {/* Layer 3: Clipped Inner Specular Rim-Sheen */}
      <g clipPath={`url(#${id}-clip)`} filter={`url(#${id}-bloom)`}>
        <path
          d={d}
          fill="none"
          stroke={`url(#${id}-rim)`}
          strokeWidth={7.5}
          transform={`translate(${isLeft ? 2 : -2}, 0)`}
        />
        {dualRightRimColor && (
          <path
            d={d}
            fill="none"
            stroke={`url(#${id}-rim2)`}
            strokeWidth={7.5}
            transform="translate(-2, 0)"
          />
        )}
      </g>

      {/* Layer 4: Crisp CJ Black Ink Outline ON TOP */}
      <path
        d={d}
        fill="none"
        stroke="#14100E"
        strokeWidth={outlineWidth}
        strokeLinejoin="round"
      />
    </g>
  );
};
