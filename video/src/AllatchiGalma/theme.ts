// Brand palette — from the official charte graphique
export const COLORS = {
  navy: "#0D1B3D",
  navyDeep: "#091430",
  gold: "#D4AF37",
  goldLight: "#E6C766",
  red: "#C8102E",
  light: "#F5F5F5",
  paper: "#FFFFFF",
  ink: "#0D1B3D",
} as const;

// Typography — Cinzel Bold for titles/accents, Montserrat for body.
// Fonts are self-hosted via Fontsource (see src/index.ts) so rendering
// never needs to reach an external CDN.
export const cinzel = "Cinzel";
export const montserrat = "Montserrat";

export const FPS = 30;
