import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const AtmosphericParticles: React.FC<{
  type: 'dust' | 'embers' | 'bokeh';
  count?: number;
  seed?: number;
  opacity?: number;
}> = ({ type, count = 40, seed = 1, opacity = 1 }) => {
  const frame = useCurrentFrame();

  const items = useMemo(() => {
    const rand = (s: number) => {
      const v = Math.sin(s * 127.1 + 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
    return Array.from({ length: count }, (_, i) => {
      const r1 = rand(seed * 97 + i * 5 + 1);
      const r2 = rand(seed * 97 + i * 5 + 2);
      const r3 = rand(seed * 97 + i * 5 + 3);
      const r4 = rand(seed * 97 + i * 5 + 4);
      const colors =
        type === 'embers'
          ? ['#FF7A29', '#FFB347', '#E84A27', '#FFE082']
          : type === 'bokeh'
          ? ['#FFF3D1', '#F7C97E', '#C9ECFF', '#E8B86D']
          : ['#FFF2D6', '#E8D2A8'];
      return {
        id: i,
        x: r1 * 1920,
        y: r2 * 1080,
        r: type === 'bokeh' ? 9 + r3 * 22 : 1.6 + r3 * 3.4,
        vx: type === 'embers' ? -1.4 - r4 * 2.0 : -0.6 - r4 * 0.8,
        vy: type === 'embers' ? -2.0 - r3 * 3.0 : -0.25 - r3 * 0.45,
        phase: r1 * Math.PI * 2,
        alpha: type === 'bokeh' ? 0.12 + r3 * 0.2 : 0.25 + r3 * 0.55,
        color: colors[i % colors.length],
      };
    });
  }, [type, count, seed]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <filter id={`pBlur-${type}-${seed}`}>
            <feGaussianBlur stdDeviation={type === 'bokeh' ? 6 : 1.0} />
          </filter>
        </defs>
        <g filter={`url(#pBlur-${type}-${seed})`}>
          {items.map((p) => {
            const rx = (p.x + frame * p.vx + Math.sin(frame * 0.04 + p.phase) * 16) % 1980;
            const ry = (p.y + frame * p.vy + Math.cos(frame * 0.03 + p.phase) * 12) % 1140;
            const cx = rx < -30 ? rx + 1980 : rx;
            const cy = ry < -30 ? ry + 1140 : ry;
            const pulse = 0.65 + 0.35 * Math.sin(frame * 0.08 + p.phase);
            return (
              <circle key={p.id} cx={cx} cy={cy} r={p.r} fill={p.color} opacity={p.alpha * pulse} />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
