import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";

// Block rendering until the self-hosted brand fonts are actually ready,
// so no frame is captured with a fallback font.
export const useWaitForFonts = () => {
  const [handle] = useState(() => delayRender("load-brand-fonts"));
  useEffect(() => {
    let cancelled = false;
    const faces = [
      "700 100px Cinzel",
      "600 100px Cinzel",
      "400 100px Cinzel",
      "700 100px Montserrat",
      "600 100px Montserrat",
      "500 100px Montserrat",
      "400 100px Montserrat",
      "italic 400 100px Montserrat",
    ];
    Promise.all(faces.map((f) => document.fonts.load(f)))
      .then(() => document.fonts.ready)
      .then(() => {
        if (!cancelled) continueRender(handle);
      })
      .catch(() => {
        if (!cancelled) continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [handle]);
};

// ---------------------------------------------------------------------------
// Dotted texture — echoes the halftone motif in the logo / brand board
// ---------------------------------------------------------------------------
export const DottedTexture: React.FC<{
  color?: string;
  opacity?: number;
  size?: number;
}> = ({ color = COLORS.gold, opacity = 0.14, size = 26 }) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `radial-gradient(${color} 1.6px, transparent 1.6px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// Flowing gold swoosh — the signature curved line of the identity
// ---------------------------------------------------------------------------
export const GoldSwoosh: React.FC<{
  style?: React.CSSProperties;
  progress?: number;
  flip?: boolean;
}> = ({ style, progress = 1, flip = false }) => {
  return (
    <svg
      viewBox="0 0 1920 400"
      style={{
        position: "absolute",
        width: "100%",
        transform: flip ? "scaleX(-1)" : undefined,
        ...style,
      }}
    >
      <defs>
        <linearGradient id="swooshGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.15" />
          <stop offset="45%" stopColor={COLORS.goldLight} />
          <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M -40 300 C 500 120, 1000 420, 1980 180"
        fill="none"
        stroke="url(#swooshGrad)"
        strokeWidth={14}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
      />
      <path
        d="M -40 330 C 520 170, 1040 450, 1980 230"
        fill="none"
        stroke={COLORS.gold}
        strokeOpacity={0.35}
        strokeWidth={4}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
      />
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Tricolor bar (navy / gold / red) — the recurring brand accent
// ---------------------------------------------------------------------------
export const TricolorBar: React.FC<{
  width?: number;
  height?: number;
  progress?: number;
  gap?: number;
  onDark?: boolean;
}> = ({ width = 260, height = 8, progress = 1, gap = 10, onDark = false }) => {
  const seg = (width - gap * 2) / 3;
  // On dark backgrounds the navy segment would vanish, so use a light tint.
  const first = onDark ? "rgba(245,245,245,0.92)" : COLORS.navy;
  const colors = [first, COLORS.gold, COLORS.red];
  return (
    <div style={{ display: "flex", gap, width: width * progress, overflow: "hidden" }}>
      {colors.map((c, i) => (
        <div
          key={i}
          style={{
            width: seg,
            height,
            background: c,
            borderRadius: height,
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
export const useEnter = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping }, durationInFrames: 30 });
};

export const fadeUp = (p: number, dist = 40): React.CSSProperties => ({
  opacity: p,
  transform: `translateY(${(1 - p) * dist}px)`,
});

// ---------------------------------------------------------------------------
// Gold line icons for the three pillars
// ---------------------------------------------------------------------------
const ICON_STROKE = COLORS.gold;

export const ShieldIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 5 L40 11 V24 C40 34 33 40 24 43 C15 40 8 34 8 24 V11 Z"
      stroke={ICON_STROKE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <path d="M18 24 l4 4 l8 -9" stroke={ICON_STROKE} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const VenusIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="18" r="11" stroke={ICON_STROKE} strokeWidth={2.4} />
    <path d="M24 29 V43 M17 37 H31" stroke={ICON_STROKE} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

export const HandsIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M24 16 c-3 -5 -12 -4 -12 3 c0 6 12 13 12 13 s12 -7 12 -13 c0 -7 -9 -8 -12 -3 Z"
      stroke={ICON_STROKE}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <path d="M6 40 c5 -4 9 -4 12 -2 M42 40 c-5 -4 -9 -4 -12 -2" stroke={ICON_STROKE} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);

export const QuoteMark: React.FC<{ size?: number; color?: string }> = ({
  size = 160,
  color = COLORS.gold,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill={color}>
    <path d="M18 62 C18 40 30 26 48 24 L48 34 C38 36 32 42 32 50 L44 50 L44 74 L18 74 Z" />
    <path d="M56 62 C56 40 68 26 86 24 L86 34 C76 36 70 42 70 50 L82 50 L82 74 L56 74 Z" />
  </svg>
);

// Social glyphs (row) for the outro
export const SocialRow: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const items = ["f", "𝕏", "in", "▶"];
  return (
    <div style={{ display: "flex", gap: 16, opacity }}>
      {items.map((s, i) => (
        <div
          key={i}
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            border: `1.5px solid ${COLORS.gold}`,
            color: COLORS.gold,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          {s}
        </div>
      ))}
    </div>
  );
};

export const interp = interpolate;
