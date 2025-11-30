"use client";

import dynamic from "next/dynamic";
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>React Player Example</h1>

      <ReactPlayer
        url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        controls
        width="100%"
        height="400px"
      />
    </div>
  );
}
