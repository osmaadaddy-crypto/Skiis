import React from 'react';
import { useCurrentFrame } from 'remotion';
import { GroundedShadow } from '../components/GroundedShadow';

export interface CJWalkingRigProps {
  scale?: number;
  speed?: number;
  mode?: 'walk' | 'run';
  rimColor?: string;
  keyLightSide?: 'left' | 'right';
}

/**
 * Foot-Locked 2-Joint CJ Side-Profile Walking Rig
 * (Pelvis -> Thigh -> Calf -> Foot & Torso -> UpperArm -> Forearm -> Hand)
 */
export const CJWalkingRig: React.FC<CJWalkingRigProps> = ({
  scale = 1,
  speed = 0.21,
  mode = 'walk',
  rimColor = '#FFF3CC',
  keyLightSide = 'left',
}) => {
  const frame = useCurrentFrame();
  const t = frame * speed;
  const isRun = mode === 'run';

  const hipAmp = isRun ? 42 : 25;
  const kneeAmp = isRun ? 54 : 26;
  const armAmp = isRun ? 46 : 22;
  const elbowAmp = isRun ? 44 : 18;

  const frontThigh = Math.sin(t) * hipAmp;
  const frontCalf = Math.max(2, (Math.sin(t - 0.8) * 0.5 + 0.5) * kneeAmp);
  const frontFoot = -frontThigh * 0.35 - frontCalf * 0.35;

  const backThigh = Math.sin(t + Math.PI) * hipAmp;
  const backCalf = Math.max(2, (Math.sin(t + Math.PI - 0.8) * 0.5 + 0.5) * kneeAmp);
  const backFoot = -backThigh * 0.35 - backCalf * 0.35;

  const frontUpperArm = Math.sin(t + Math.PI) * armAmp;
  const frontForearm = -Math.max(8, (Math.sin(t + Math.PI - 0.8) * 0.5 + 0.5) * elbowAmp + (isRun ? 34 : 14));
  const backUpperArm = Math.sin(t) * armAmp;
  const backForearm = -Math.max(8, (Math.sin(t - 0.8) * 0.5 + 0.5) * elbowAmp + (isRun ? 34 : 14));

  const hipBobY = -Math.abs(Math.cos(t)) * (isRun ? 12 : 6.5);
  const torsoLean = isRun ? 15 : 4.5 + Math.sin(t * 2) * 1.1;

  return (
    <svg width="240" height="360" viewBox="0 0 240 360" style={{ transform: `scale(${scale})`, transformOrigin: '120px 334px', overflow: 'visible' }}>
      <GroundedShadow cx={120} cy={334} width={96} castDirection={keyLightSide === 'left' ? 'right' : 'left'} />

      <g transform={`translate(120, ${198 + hipBobY})`}>
        {/* Back Arm */}
        <g transform={`rotate(${torsoLean}) translate(4, -76) rotate(${backUpperArm})`}>
          <path d="M -9 -4 C -9 -12 9 -12 9 -4 L 8 48 L -8 48 Z" fill="#784B30" stroke="#14100E" strokeWidth={2.5} />
          <g transform={`translate(0, 48) rotate(${backForearm})`}>
            <path d="M -7 -2 L 7 -2 L 6 44 L -6 44 Z" fill="#784B30" stroke="#14100E" strokeWidth={2.5} />
          </g>
        </g>

        {/* Back Leg */}
        <g transform={`translate(-4, 4) rotate(${backThigh})`}>
          <path d="M -14 -6 C -14 -16 14 -16 14 -6 L 12 58 L -11 58 Z" fill="#2A405C" stroke="#14100E" strokeWidth={2.6} />
          <g transform={`translate(0, 58) rotate(${backCalf})`}>
            <path d="M -10 -4 L 10 -4 L 8 56 L -8 56 Z" fill="#253852" stroke="#14100E" strokeWidth={2.6} />
            <g transform={`translate(0, 56) rotate(${backFoot})`}>
              <path d="M -9 -2 L 9 -2 L 12 10 L 28 13 C 32 14 32 20 26 20 L -11 20 Z" fill="#E6E1D8" stroke="#14100E" strokeWidth={2.6} />
            </g>
          </g>
        </g>

        {/* Front Leg */}
        <g transform={`translate(4, 4) rotate(${frontThigh})`}>
          <path d="M -15 -6 C -15 -16 15 -16 15 -6 L 13 58 L -12 58 Z" fill="#3B5B82" stroke="#14100E" strokeWidth={2.6} />
          <g transform={`translate(0, 58) rotate(${frontCalf})`}>
            <path d="M -11 -4 L 11 -4 L 8 56 L -8 56 Z" fill="#345175" stroke="#14100E" strokeWidth={2.6} />
            <g transform={`translate(0, 56) rotate(${frontFoot})`}>
              <path d="M -9 -2 L 9 -2 L 12 10 L 29 13 C 33 14 33 20 27 20 L -11 20 Z" fill="#F2EEE6" stroke="#14100E" strokeWidth={2.6} />
            </g>
          </g>
        </g>

        {/* Torso + Clean Side-Profile Head + Rim Highlight */}
        <g transform={`rotate(${torsoLean})`}>
          <path d="M -19 -88 C -14 -94 14 -94 20 -86 L 18 -6 L -18 -6 Z" fill="#EFECE5" stroke="#14100E" strokeWidth={2.6} />
          {/* Inner Rim-Sheen on Back/Front Edge */}
          <path d={keyLightSide === 'left' ? 'M -16 -84 L -15 -10' : 'M 17 -84 L 16 -10'} stroke={rimColor} strokeWidth={3.2} opacity={0.85} strokeLinecap="round" />

          {/* Clean Proportionate Side-Profile Head (NO Giant Triangle Nose!) */}
          <g transform="translate(3, -94)">
            <path d="M -9 -14 L 8 -14 L 10 4 L -10 4 Z" fill="#9E6846" stroke="#14100E" strokeWidth={2.4} />
            <path
              d="M -16 -48 C -16 -66 12 -68 20 -52 L 22 -39 L 25 -34 C 26 -32 24 -30 21 -30 L 21 -22 C 20 -15 14 -12 4 -12 L -8 -14 C -15 -18 -18 -32 -16 -48 Z"
              fill="#A8704D"
              stroke="#14100E"
              strokeWidth={2.6}
            />
            <path d="M 11 -42 L 19 -42" stroke="#14100E" strokeWidth={2} strokeLinecap="round" />
            <circle cx="16" cy="-38" r="1.7" fill="#14100E" />
            <path d="M 15 -23 L 21 -23" stroke="#14100E" strokeWidth={1.3} strokeLinecap="round" />
            <path d="M -17 -46 C -18 -64 6 -68 18 -56 L 8 -50 L -2 -48 L -4 -36 L -12 -32 Z" fill="#1A1513" />
          </g>

          {/* Front Arm */}
          <g transform={`translate(-2, -76) rotate(${frontUpperArm})`}>
            <path d="M -10 -4 C -10 -12 10 -12 10 -4 L 9 48 L -9 48 Z" fill="#A8704D" stroke="#14100E" strokeWidth={2.6} />
            <g transform={`translate(0, 48) rotate(${frontForearm})`}>
              <path d="M -8 -2 L 8 -2 L 7 44 L -7 44 Z" fill="#A8704D" stroke="#14100E" strokeWidth={2.6} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
