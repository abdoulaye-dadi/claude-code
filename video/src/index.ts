// This is your entry file! Refer to it when you render:
// npx remotion render Presentation out/video.mp4

// Self-hosted brand fonts (Cinzel Bold for titles, Montserrat for body).
// Imported here so the weights are bundled locally and available to every
// composition without any external font CDN request.
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/400-italic.css";

import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";

registerRoot(RemotionRoot);
