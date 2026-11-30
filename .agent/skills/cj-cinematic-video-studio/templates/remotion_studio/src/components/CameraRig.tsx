import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface CameraRigProps {
  panX?: number;
  panY?: number;
  zoom?: number;
  rotation?: number;
  shakeStartFrame?: number;
  shakeDuration?: number;
  shakeIntensity?: number;
  blurPx?: number;
  children: React.ReactNode;
}

/**
 * Studio CameraRig: smooth gliding transforms + exponential damped micro-shake
 * for red stamp slams + optical Depth-of-Field blur.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  panX = 0,
  panY = 0,
  zoom = 1,
  rotation = 0,
  shakeStartFrame = -999,
  shakeDuration = 5,
  shakeIntensity = 0,
  blurPx = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  let sx = 0;
  let sy = 0;
  let sr = 0;

  if (shakeIntensity > 0 && frame >= shakeStartFrame && frame < shakeStartFrame + shakeDuration) {
    const t = frame - shakeStartFrame;
    const decay = Math.exp(-t * 0.58);
    sx = Math.sin(t * 21.7) * shakeIntensity * decay;
    sy = Math.cos(t * 27.3) * shakeIntensity * decay;
    sr = Math.sin(t * 15.9) * (shakeIntensity * 0.045) * decay;
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${panX + sx}px, ${panY + sy}px, 0) scale(${zoom}) rotate(${rotation + sr}deg)`,
        transformOrigin: 'center center',
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
        willChange: 'transform, filter',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
