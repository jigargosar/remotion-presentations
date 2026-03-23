import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({ frame, fps, durationInFrames: 20 });

  return (
    <div className="flex h-full w-full items-center justify-center bg-black">
      <h1 className="text-6xl font-bold text-white" style={{ opacity }}>
        Hello, Remotion
      </h1>
    </div>
  );
};
