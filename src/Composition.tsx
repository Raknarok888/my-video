import { AbsoluteFill } from "remotion";
import { Video } from "@remotion/media";
import { staticFile } from "remotion";

export const MyComposition = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Video
        src={staticFile("buffalo.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          // The CSS filter below makes the video very bright and white/grayscale
          filter: "grayscale(100%) brightness(300%) contrast(150%)",
        }}
      />
    </AbsoluteFill>
  );
};
