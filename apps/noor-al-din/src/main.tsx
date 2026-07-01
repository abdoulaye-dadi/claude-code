import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import NoorAlDin from "./NoorAlDin";

const el = document.getElementById("root");
if (!el) throw new Error("Élément #root introuvable");

createRoot(el).render(
  <StrictMode>
    <NoorAlDin />
  </StrictMode>,
);
