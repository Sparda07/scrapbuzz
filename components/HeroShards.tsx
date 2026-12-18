"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// WebGPU only runs in the browser, so the shards never render on the server.
const AeroShards = dynamic(() => import("./aero/AeroShards"), { ssr: false });

// Brand colours: night-800 for the glass, ember for the light that runs through it.
const SHARD = "#122130";
const EMBER = "#FF3B2F";

/** The hero background. Without WebGPU (older browsers, some phones) it removes itself and the plain night stays. */
export default function HeroShards() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="hero-shards" aria-hidden="true">
      <AeroShards
        shardColor={SHARD}
        accentColor={EMBER}
        placement="full"
        material="glass"
        markers="plus"
        count={1300}
        depthOfField={0.75}
        vignette={0.3}
        mouseInteraction
        pulseOnClick
        holdToGather
        style={{ position: "absolute", inset: 0 }}
        onError={(error: Error) => {
          console.warn("Hero shards off:", error.message);
          setFailed(true);
        }}
      />
    </div>
  );
}
