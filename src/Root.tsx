import "./index.css";
import { Composition, Still } from "remotion";
import { MyComposition } from "./Composition";
import { Poster } from "./Poster";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
      <Still id="Poster" component={Poster} width={2480} height={3508} />
    </>
  );
};
