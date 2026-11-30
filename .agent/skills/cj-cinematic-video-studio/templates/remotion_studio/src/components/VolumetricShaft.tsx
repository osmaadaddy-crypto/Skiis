import React from 'react';

export interface VolumetricShaftProps {
  color?: string;
  opacity?: number;
  side?: 'left' | 'right' | 'top';
  slats?: boolean;
}

export const VolumetricShaft: React.FC<VolumetricShaftProps> = ({
  color = '#FFE6B0',
  opacity = 0.34,
  side = 'left',
  slats = false,
}) => {
  const isRight = side === 'right';
  const isTop = side === 'top';

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen' }}
    >
      <defs>
        <linearGradient
          id={`volBeam-${side}`}
          x1={isTop ? '0.5' : isRight ? '0.9' : '0.1'}
          y1="0"
          x2={isTop ? '0.5' : isRight ? '0.5' : '0.45'}
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="62%" stopColor={color} stopOpacity={opacity * 0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
        <filter id={`beamBlur-${side}`}>
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <g filter={`url(#beamBlur-${side})`}>
        {isTop ? (
          <polygon points="740,-40 1180,-40 1620,1080 300,1080" fill={`url(#volBeam-${side})`} />
        ) : slats ? (
          <>
            <polygon
              points={isRight ? '1800,-40 1640,-40 980,1080 1210,1080' : '120,-40 280,-40 940,1080 710,1080'}
              fill={`url(#volBeam-${side})`}
            />
            <polygon
              points={isRight ? '1580,-40 1420,-40 700,1080 930,1080' : '340,-40 500,-40 1220,1080 990,1080'}
              fill={`url(#volBeam-${side})`}
            />
            <polygon
              points={isRight ? '1360,-40 1220,-40 440,1080 640,1080' : '560,-40 700,-40 1480,1080 1280,1080'}
              fill={`url(#volBeam-${side})`}
            />
          </>
        ) : (
          <polygon
            points={isRight ? '1740,-40 1300,-40 560,1080 1240,1080' : '180,-40 620,-40 1360,1080 680,1080'}
            fill={`url(#volBeam-${side})`}
          />
        )}
      </g>
    </svg>
  );
};
