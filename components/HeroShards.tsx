"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// WebGPU only runs in the browser, so the shards never render on the server.
const AeroShards = dynamic(() => import("./aero/AeroShards"), { ssr: false });

// Brand colours: night-800 for the glass, ember for the light that runs through it.
const SHARD = "#122130";
const EMBER = "#FF3B2F";

/*
 * How much work each frame does. The cost is mostly pixels (dpr), shard count, the depth blur and the glow.
 * A phone gets the light setting from the start; any device drops one step if the first frames run slow.
 */
type Tier = { dpr: number; count: number; depthOfField: number; glow: number };
const TIERS: Tier[] = [
  { dpr: 1.25, count: 900, depthOfField: 0.55, glow: 0.35 }, // desktop
  { dpr: 1, count: 560, depthOfField: 0.3, glow: 0.2 }, // small laptop, or a desktop that ran slow
  { dpr: 0.85, count: 380, depthOfField: 0, glow: 0 }, // phone: no blur passes, no bloom
];

function startTier() {
  const small = matchMedia("(max-width: 60rem)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency || 4;
  if (small || touch) return 2;
  if (cores <= 4 || window.innerWidth * (window.devicePixelRatio || 1) > 3000) return 1;
  return 0;
}

/** The hero background. Without WebGPU (older browsers, some phones) it removes itself and the plain night stays. */
export default function HeroShards() {
  const [failed, setFailed] = useState(false);
  const [tier, setTier] = useState<number | null>(null);

  useEffect(() => {
    setTier(startTier());
  }, []);

  // Watch the first seconds in windows of 90 frames (the intro is lighter than the steady state, so one window is not
  // enough); if a window's median frame is slower than ~45 fps, step down one tier.
  useEffect(() => {
    if (tier === null || tier >= TIERS.length - 1) return;
    let raf = 0;
    let windows = 0;
    let times: number[] = [];
    let last = 0;
    const tick = (now: number) => {
      if (last && !document.hidden && now - last < 250) times.push(now - last);
      last = now;
      if (times.length >= 90) {
        times.sort((a, b) => a - b);
        if (times[45] > 22) {
          setTier((t) => (t === null ? t : Math.min(t + 1, TIERS.length - 1)));
          return;
        }
        times = [];
        windows += 1;
        if (windows >= 6) return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wait = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 1500);
    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(raf);
    };
  }, [tier]);

  if (failed || tier === null) return failed ? null : <div className="hero-shards" aria-hidden="true" />;
  const t = TIERS[tier];
  const phone = tier === TIERS.length - 1;
  return (
    <div className="hero-shards" aria-hidden="true">
      <AeroShards
        // a new pixel ratio needs a fresh canvas; count, blur and glow change live
        key={t.dpr}
        shardColor={SHARD}
        accentColor={EMBER}
        placement="full"
        material="glass"
        markers="plus"
        count={t.count}
        depthOfField={t.depthOfField}
        glow={t.glow}
        dpr={t.dpr}
        grain={phone ? 0 : 0.06}
        vignette={0.3}
        intro={tier === startTierCache()}
        mouseInteraction={!phone}
        pulseOnClick
        holdToGather={!phone}
        style={{ position: "absolute", inset: 0 }}
        onError={(error: Error) => {
          console.warn("Hero shards off:", error.message);
          setFailed(true);
        }}
      />
    </div>
  );
}

let firstTier: number | null = null;
function startTierCache() {
  if (firstTier === null) firstTier = startTier();
  return firstTier;
}
