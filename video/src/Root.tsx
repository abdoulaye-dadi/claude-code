import "./index.css";
import { Composition } from "remotion";
import { Presentation, DURATION_IN_FRAMES } from "./AllatchiGalma/Presentation";

// Presentation vidéo institutionnelle — M. Cherif Allatchi Galma
// Ministre de la Femme et de la Petite Enfance (Tchad)
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Presentation"
        component={Presentation}
        durationInFrames={DURATION_IN_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
