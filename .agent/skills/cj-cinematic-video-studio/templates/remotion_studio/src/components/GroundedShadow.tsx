import React from 'react';

export const GroundedShadow: React.FC<{
  cx: number;
  cy: number;
  width?: number;
  castDirection?: 'left' | 'right';
}> = ({ cx, cy, width = 94, castDirection = 'right' }) => {
  const skew = castDirection === 'right' ? 46 : -46;
  return (
    <g style={{ pointerEvents: 'none' }}>
      <ellipse cx={cx + skew} cy={cy + 6} rx={width * 0.96} ry={12} fill="#18121E" opacity={0.28} />
      <ellipse cx={cx} cy={cy} rx={width * 0.65} ry={10} fill="#16110E" opacity={0.35} />
      <ellipse cx={cx} cy={cy} rx={width * 0.42} ry={5} fill="#0F0B09" opacity={0.65} />
    </g>
  );
};
