import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SlammedRedStamp: React.FC<{
  text: string;
  slamFrame: number;
  rotateDeg?: number;
}> = ({ text, slamFrame, rotateDeg = -8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < slamFrame) return null;

  const s = spring({ frame: frame - slamFrame, fps, config: { damping: 11, stiffness: 280 } });
  const scale = interpolate(s, [0, 1], [2.45, 1]);
  const opacity = interpolate(s, [0, 0.25], [0, 0.94], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'inline-block',
        border: '10px solid #C2251D',
        padding: '18px 48px',
        color: '#C2251D',
        backgroundColor: 'rgba(22, 10, 8, 0.35)',
        fontFamily: 'Georgia, serif',
        fontSize: 82,
        fontWeight: 900,
        letterSpacing: 8,
        transform: `rotate(${rotateDeg}deg) scale(${scale})`,
        opacity,
      }}
    >
      {text}
    </div>
  );
};

export const LocationBanner: React.FC<{
  location: string;
  year: string;
  enterFrame?: number;
}> = ({ location, year, enterFrame = 15 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - enterFrame, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        right: 64,
        transform: `translateX(${interpolate(s, [0, 1], [480, 0])}px)`,
        backgroundColor: 'rgba(20, 16, 13, 0.92)',
        border: '2px solid #C9A45C',
        padding: '14px 28px',
        fontFamily: 'Georgia, serif',
      }}
    >
      <div style={{ color: '#E8C582', fontSize: 16, letterSpacing: 4 }}>{year}</div>
      <div style={{ color: '#FAF2E3', fontSize: 28, fontWeight: 700, letterSpacing: 2 }}>{location}</div>
    </div>
  );
};

export const ChapterTitleCard: React.FC<{
  chapterNum: string;
  title: string;
}> = ({ chapterNum, title }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const drift = interpolate(frame, [0, 75], [1.0, 1.045], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#050404',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fade,
        transform: `scale(${drift})`,
        fontFamily: 'Georgia, serif',
      }}
    >
      <div style={{ width: 54, height: 54, borderRadius: '50%', border: '2px solid #D8AE5E', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D8AE5E', fontSize: 26, marginBottom: 22 }}>★</div>
      <div style={{ color: '#D8AE5E', fontSize: 26, letterSpacing: 8, marginBottom: 14 }}>{chapterNum}</div>
      <div style={{ color: '#FFFFFF', fontSize: 84, fontWeight: 700, letterSpacing: 3 }}>{title}</div>
    </div>
  );
};
