import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { COLORS } from "./theme";
import { useWaitForFonts } from "./ui";
import {
  SceneIdentity,
  SceneIntro,
  SceneOutro,
  ScenePillars,
  SceneQuote,
  SceneVision,
} from "./scenes";

// Scene durations (frames @ 30fps)
const D = {
  intro: 130,
  identity: 165,
  vision: 195,
  pillars: 210,
  quote: 175,
  outro: 200,
};
const XFADE = 20; // crossfade length

export const DURATION_IN_FRAMES =
  D.intro + D.identity + D.vision + D.pillars + D.quote + D.outro - 5 * XFADE;

const transition = () => (
  <TransitionSeries.Transition
    timing={linearTiming({ durationInFrames: XFADE })}
    presentation={fade()}
  />
);

export const Presentation: React.FC = () => {
  useWaitForFonts();
  return (
    <AbsoluteFill style={{ background: COLORS.navyDeep }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={D.intro}>
          <SceneIntro />
        </TransitionSeries.Sequence>
        {transition()}
        <TransitionSeries.Sequence durationInFrames={D.identity}>
          <SceneIdentity />
        </TransitionSeries.Sequence>
        {transition()}
        <TransitionSeries.Sequence durationInFrames={D.vision}>
          <SceneVision />
        </TransitionSeries.Sequence>
        {transition()}
        <TransitionSeries.Sequence durationInFrames={D.pillars}>
          <ScenePillars />
        </TransitionSeries.Sequence>
        {transition()}
        <TransitionSeries.Sequence durationInFrames={D.quote}>
          <SceneQuote />
        </TransitionSeries.Sequence>
        {transition()}
        <TransitionSeries.Sequence durationInFrames={D.outro}>
          <SceneOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
