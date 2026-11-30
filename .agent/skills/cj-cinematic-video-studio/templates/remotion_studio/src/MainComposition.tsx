import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { CameraRig } from './components/CameraRig';
import { VolumetricShaft } from './components/VolumetricShaft';
import { AtmosphericParticles } from './components/AtmosphericParticles';
import { ChapterTitleCard, LocationBanner, SlammedRedStamp } from './components/CJMotionGraphics';
import { CJHeroPortrait } from './characters/CJHeroPortrait';
import { CJWalkingRig } from './characters/CJWalkingRig';
import { World4PlaneScene } from './environments/World4PlaneScene';

export const MainComposition: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E0B09', overflow: 'hidden' }}>
      {/* SHOT 1 (0-120): RIM-LIT HERO PORTRAIT + SLAMMED RED STAMP WITH 5-FRAME SHAKE */}
      <Sequence from={0} durationInFrames={120}>
        <CameraRig
          zoom={interpolate(frame, [0, 120], [1.02, 1.1], { extrapolateRight: 'clamp' })}
          shakeStartFrame={78}
          shakeDuration={5}
          shakeIntensity={20}
        >
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 30% 40%, #243866 0%, #0C1224 72%)' }} />
          <VolumetricShaft color="#B8E4FF" opacity={0.32} side="left" slats />
          <div style={{ position: 'absolute', left: '50%', bottom: -25, transform: 'translateX(-50%)' }}>
            <CJHeroPortrait scale={1.45} keyLightSide="left" rimColor="#DCF3FF" enableBreathing />
          </div>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SlammedRedStamp text="SOLD OUT" slamFrame={78} />
          </div>
          <AtmosphericParticles type="dust" count={36} seed={11} opacity={0.75} />
        </CameraRig>
      </Sequence>

      {/* SHOT 2 (120-195): PITCH-BLACK CJ CHAPTER TITLE CARD */}
      <Sequence from={120} durationInFrames={75}>
        <ChapterTitleCard chapterNum="CHAPTER I" title="Here We Go Again" />
      </Sequence>

      {/* SHOT 3 (195-450): 4-PLANE GOLDEN SUNSET WORLD + FOOT-LOCKED CJ WALK */}
      <Sequence from={195} durationInFrames={255}>
        <Scene3WorldWalk />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene3WorldWalk: React.FC = () => {
  const frame = useCurrentFrame();
  const scrollX = interpolate(frame, [0, 255], [0, 1180], { extrapolateRight: 'clamp' });
  const charX = interpolate(frame, [0, 255], [260, 840], { extrapolateRight: 'clamp' });

  return (
    <CameraRig zoom={interpolate(frame, [0, 255], [1.03, 1.0], { extrapolateRight: 'clamp' })}>
      <World4PlaneScene
        scrollX={scrollX}
        characterNode={
          <div style={{ position: 'absolute', left: charX, top: 562 }}>
            <CJWalkingRig scale={1.08} speed={0.21} mode="walk" keyLightSide="left" rimColor="#FFF3CC" />
          </div>
        }
      />
      <VolumetricShaft color="#FFD27A" opacity={0.24} side="left" />
      <AtmosphericParticles type="dust" count={32} seed={22} opacity={0.6} />
      <LocationBanner location="GROVE STREET, LOS SANTOS" year="MAY 1992" enterFrame={18} />
    </CameraRig>
  );
};
