import { Player } from "@remotion/player";
import { createRoot } from "react-dom/client";
import { MyComposition } from "./Composition";
import "./index.css";

const App = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-900 overflow-hidden">
      <Player
        component={MyComposition}
        durationInFrames={60}
        fps={30}
        compositionWidth={1280}
        compositionHeight={720}
        controls
        autoPlay
        loop
        style={{ width: "100%", maxWidth: 1280, aspectRatio: "16/9" }}
      />
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
