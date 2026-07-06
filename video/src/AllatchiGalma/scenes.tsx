import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, cinzel, montserrat } from "./theme";
import {
  DottedTexture,
  GoldSwoosh,
  HandsIcon,
  QuoteMark,
  ShieldIcon,
  SocialRow,
  TricolorBar,
  VenusIcon,
  fadeUp,
  useEnter,
} from "./ui";

const navyBg: React.CSSProperties = {
  background: `radial-gradient(120% 120% at 50% 0%, ${COLORS.navy} 0%, ${COLORS.navyDeep} 100%)`,
};
const lightBg: React.CSSProperties = {
  background: `linear-gradient(180deg, ${COLORS.paper} 0%, ${COLORS.light} 100%)`,
};

// ===========================================================================
// SCENE 1 — INTRO / LOGO
// ===========================================================================
export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoP = useEnter(6, 14);
  const swoosh = interpolate(frame, [0, 45], [0, 1], { extrapolateRight: "clamp" });
  const barP = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: "clamp" });
  const glow = interpolate(Math.sin((frame / fps) * 1.6), [-1, 1], [0.25, 0.5]);

  return (
    <AbsoluteFill style={{ ...lightBg, alignItems: "center", justifyContent: "center" }}>
      <DottedTexture color={COLORS.navy} opacity={0.05} />
      <GoldSwoosh progress={swoosh} style={{ bottom: 40 }} />
      <div
        style={{
          transform: `scale(${0.9 + logoP * 0.1})`,
          opacity: logoP,
          filter: `drop-shadow(0 20px 60px rgba(13,27,61,${glow * 0.5}))`,
        }}
      >
        <Img src={staticFile("assets/logo.png")} style={{ width: 560 }} />
      </div>
      <div style={{ marginTop: 8, ...fadeUp(barP) }}>
        <TricolorBar width={320} height={9} progress={barP} />
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SCENE 2 — IDENTITY
// ===========================================================================
export const SceneIdentity: React.FC = () => {
  const p1 = useEnter(4);
  const p2 = useEnter(14);
  const p3 = useEnter(24);
  const p4 = useEnter(34);
  const frame = useCurrentFrame();
  const swoosh = interpolate(frame, [0, 50], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{ ...navyBg, justifyContent: "center", paddingLeft: 150, paddingRight: 150 }}
    >
      <DottedTexture opacity={0.1} />
      <GoldSwoosh progress={swoosh} style={{ top: -20 }} flip />
      <div style={{ ...fadeUp(p1), color: COLORS.gold, letterSpacing: 8, fontFamily: montserrat, fontSize: 26, fontWeight: 600 }}>
        M. CHERIF
      </div>
      <div
        style={{
          ...fadeUp(p2, 50),
          fontFamily: cinzel,
          fontWeight: 700,
          fontSize: 118,
          lineHeight: 1,
          color: COLORS.gold,
          letterSpacing: 4,
          marginTop: 6,
        }}
      >
        ALLATCHI GALMA
      </div>
      <div style={{ ...fadeUp(p3), marginTop: 30, marginBottom: 28 }}>
        <TricolorBar width={280} progress={p3} onDark />
      </div>
      <div
        style={{
          ...fadeUp(p4),
          fontFamily: montserrat,
          fontWeight: 500,
          fontSize: 34,
          color: COLORS.light,
          letterSpacing: 3,
        }}
      >
        Ministre de la Femme et de la Petite Enfance
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SCENE 3 — VISION
// ===========================================================================
export const SceneVision: React.FC = () => {
  const p1 = useEnter(2);
  const p2 = useEnter(12);
  const p3 = useEnter(22);
  const words = ["PROTÉGER", "AUTONOMISER", "SOUTENIR"];
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{ ...navyBg, justifyContent: "center", alignItems: "center", padding: "0 160px" }}
    >
      <DottedTexture opacity={0.08} />
      <div style={{ ...fadeUp(p1, 30), color: COLORS.light, fontFamily: montserrat, letterSpacing: 6, fontSize: 24, marginBottom: 30 }}>
        NOTRE VISION
      </div>
      <div
        style={{
          ...fadeUp(p2, 50),
          fontFamily: cinzel,
          fontWeight: 700,
          fontSize: 74,
          lineHeight: 1.15,
          textAlign: "center",
          color: COLORS.light,
        }}
      >
        Agir aujourd'hui pour bâtir un Tchad{" "}
        <span style={{ color: COLORS.gold }}>inclusif et prospère.</span>
      </div>
      <div style={{ display: "flex", gap: 40, marginTop: 56, alignItems: "center" }}>
        {words.map((w, i) => {
          const wp = interpolate(frame, [30 + i * 8, 48 + i * 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <React.Fragment key={w}>
              {i > 0 && (
                <div style={{ width: 8, height: 8, borderRadius: 4, background: COLORS.red, opacity: wp }} />
              )}
              <div
                style={{
                  opacity: wp,
                  transform: `translateY(${(1 - wp) * 20}px)`,
                  fontFamily: montserrat,
                  fontWeight: 600,
                  letterSpacing: 4,
                  fontSize: 30,
                  color: COLORS.gold,
                }}
              >
                {w}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ marginTop: 46, ...fadeUp(p3) }}>
        <TricolorBar width={260} progress={p3} onDark />
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SCENE 4 — THREE PILLARS
// ===========================================================================
const Pillar: React.FC<{
  icon: React.ReactNode;
  title: string;
  body: string;
  p: number;
}> = ({ icon, title, body, p }) => (
  <div
    style={{
      width: 400,
      background: COLORS.paper,
      borderRadius: 22,
      padding: "46px 38px",
      boxShadow: "0 30px 60px rgba(13,27,61,0.12)",
      border: `1px solid rgba(212,175,55,0.35)`,
      opacity: p,
      transform: `translateY(${(1 - p) * 60}px)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    <div
      style={{
        width: 104,
        height: 104,
        borderRadius: 52,
        border: `2px solid ${COLORS.gold}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 26,
        background: "rgba(212,175,55,0.06)",
      }}
    >
      {icon}
    </div>
    <div style={{ fontFamily: cinzel, fontWeight: 700, fontSize: 32, color: COLORS.navy, letterSpacing: 2 }}>
      {title}
    </div>
    <div style={{ width: 60, height: 4, background: COLORS.gold, borderRadius: 2, margin: "16px 0 18px" }} />
    <div style={{ fontFamily: montserrat, fontWeight: 400, fontSize: 21, lineHeight: 1.45, color: "#3a4256" }}>
      {body}
    </div>
  </div>
);

export const ScenePillars: React.FC = () => {
  const frame = useCurrentFrame();
  const head = useEnter(2);
  const stagger = (i: number) =>
    interpolate(frame, [14 + i * 12, 40 + i * 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill style={{ ...lightBg, justifyContent: "center", alignItems: "center" }}>
      <DottedTexture color={COLORS.navy} opacity={0.04} />
      <div style={{ ...fadeUp(head), textAlign: "center", marginBottom: 60 }}>
        <div style={{ fontFamily: cinzel, fontWeight: 700, fontSize: 52, color: COLORS.navy, letterSpacing: 3 }}>
          Nos engagements
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
          <TricolorBar width={220} progress={head} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 40 }}>
        <Pillar
          p={stagger(0)}
          icon={<ShieldIcon size={54} />}
          title="PROTÉGER"
          body="les droits des femmes et des enfants"
        />
        <Pillar
          p={stagger(1)}
          icon={<VenusIcon size={54} />}
          title="AUTONOMISER"
          body="les femmes pour leur épanouissement"
        />
        <Pillar
          p={stagger(2)}
          icon={<HandsIcon size={54} />}
          title="SOUTENIR"
          body="les enfants pour un avenir meilleur"
        />
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SCENE 5 — QUOTE
// ===========================================================================
export const SceneQuote: React.FC = () => {
  const q = useEnter(8);
  const mark = useEnter(2);
  const sig = useEnter(30);
  const frame = useCurrentFrame();
  const swoosh = interpolate(frame, [0, 55], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ ...navyBg, justifyContent: "center", alignItems: "center", padding: "0 200px" }}>
      <DottedTexture opacity={0.08} />
      <GoldSwoosh progress={swoosh} style={{ bottom: 60 }} />
      <div style={{ opacity: mark, transform: `scale(${0.7 + mark * 0.3})`, marginBottom: -10 }}>
        <QuoteMark size={130} />
      </div>
      <div
        style={{
          ...fadeUp(q, 40),
          fontFamily: cinzel,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.3,
          textAlign: "center",
          color: COLORS.light,
        }}
      >
        Investir dans les femmes et les enfants,
        <br />
        c'est investir dans{" "}
        <span style={{ color: COLORS.gold }}>l'avenir du Tchad.</span>
      </div>
      <div
        style={{
          ...fadeUp(sig),
          marginTop: 44,
          fontFamily: montserrat,
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: 30,
          color: COLORS.gold,
        }}
      >
        — M. Cherif Allatchi Galma
      </div>
    </AbsoluteFill>
  );
};

// ===========================================================================
// SCENE 6 — OUTRO
// ===========================================================================
export const SceneOutro: React.FC = () => {
  const logo = useEnter(4, 16);
  const title = useEnter(16);
  const contact = useEnter(28);
  const social = useEnter(38);
  const frame = useCurrentFrame();
  const swoosh = interpolate(frame, [0, 50], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{ ...navyBg, justifyContent: "center", alignItems: "center", textAlign: "center" }}
    >
      <DottedTexture opacity={0.09} />
      <GoldSwoosh progress={swoosh} style={{ top: 30 }} flip />
      <GoldSwoosh progress={swoosh} style={{ bottom: 20 }} />
      <div
        style={{
          opacity: logo,
          transform: `scale(${0.85 + logo * 0.15})`,
          background: COLORS.paper,
          borderRadius: 20,
          padding: 26,
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        }}
      >
        <Img src={staticFile("assets/logo.png")} style={{ width: 260 }} />
      </div>
      <div
        style={{
          ...fadeUp(title, 40),
          marginTop: 44,
          fontFamily: cinzel,
          fontWeight: 700,
          fontSize: 52,
          color: COLORS.light,
          letterSpacing: 2,
        }}
      >
        Bâtissons ensemble
        <br />
        <span style={{ color: COLORS.gold }}>un Tchad inclusif et prospère.</span>
      </div>
      <div style={{ ...fadeUp(contact), marginTop: 36, marginBottom: 24 }}>
        <TricolorBar width={260} progress={contact} onDark />
      </div>
      <div
        style={{
          ...fadeUp(contact),
          fontFamily: montserrat,
          fontWeight: 500,
          fontSize: 26,
          color: COLORS.light,
          letterSpacing: 2,
        }}
      >
        www.allatchigalma.td&nbsp;&nbsp;•&nbsp;&nbsp;N'Djamena, Tchad
      </div>
      <div style={{ marginTop: 26 }}>
        <SocialRow opacity={social} />
      </div>
    </AbsoluteFill>
  );
};
