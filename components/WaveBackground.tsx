"use client";

// Slow, soft waves of colour in the site's light palette, drawn with WebGL: glacier at the top easing down into
// a light brand blue, with a thin ember line now and then and the edges between the shades drifting like water. Drawn at half the screen's CSS pixels
// and scaled up (there is no fine detail to lose), about 30 frames a second, paused off screen. Reduced motion
// gets one still frame; without WebGL the CSS gradient underneath stays.
import { useEffect, useRef } from "react";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uWarm;

float hash(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}
// bottom to top: the deepest shade to the lightest
vec3 palette(float x) {
  x = clamp(x, 0.0, 1.0) * 3.0;
  vec3 c = mix(uC0, uC1, smoothstep(0.0, 1.0, clamp(x, 0.0, 1.0)));
  c = mix(c, uC2, smoothstep(0.0, 1.0, clamp(x - 1.0, 0.0, 1.0)));
  return mix(c, uC3, smoothstep(0.0, 1.0, clamp(x - 2.0, 0.0, 1.0)));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 1.7;
  float t = uTime;
  p += 0.4 * (vec2(fbm(p * 1.5 + 3.1), fbm(p * 1.5 + vec2(5.2, 1.3))) - 0.5);
  float y = uv.y * 1.05 - 0.04
    + sin(uv.x * 5.0 + t * 0.45) * 0.09
    + sin(uv.x * 2.1 - t * 0.3 + 1.7) * 0.07
    + (fbm(p * 1.6 + vec2(t * 0.05, -t * 0.035)) - 0.5) * 0.28;
  vec3 col = palette(y);
  // light ribbons that follow the waves, each with a soft shadow just under it, so the folds read
  float wave = y * 14.0 - t * 0.2;
  float ribbon = pow(0.5 + 0.5 * sin(wave), 12.0);
  float shadow = pow(0.5 + 0.5 * sin(wave - 0.9), 10.0);
  col = mix(col, uC0 * 0.94, shadow * 0.18);
  col = mix(col, uC3, ribbon * 0.6 * smoothstep(-0.1, 0.6, y));
  // now and then a thin ember line runs along a wave, the brand's one warm note
  float warm = pow(0.5 + 0.5 * sin(y * 7.0 - t * 0.15 + 2.0), 40.0);
  col = mix(col, uWarm, warm * 0.22 * smoothstep(0.05, 0.35, y) * (1.0 - smoothstep(0.65, 0.95, y)));
  gl_FragColor = vec4(col, 1.0);
}`;

export default function WaveBackground({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // one triangle that covers the screen
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const at = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = at("uRes");
    const uTime = at("uTime");

    // The shades come from the site's tokens, read as sRGB whatever notation they are written in:
    // glacier at the top, glacier-200 mixed a little more with the brand's steel blue (tint-1) toward the
    // bottom, and ember for the odd thin warm line.
    const probe = document.createElement("span");
    probe.style.display = "none";
    document.body.appendChild(probe);
    const pick = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (pick) {
      const rgb = (name: string) => {
        probe.style.color = `var(${name})`;
        pick.clearRect(0, 0, 1, 1);
        pick.fillStyle = getComputedStyle(probe).color;
        pick.fillRect(0, 0, 1, 1);
        const d = pick.getImageData(0, 0, 1, 1).data;
        return [d[0] / 255, d[1] / 255, d[2] / 255];
      };
      const g200 = rgb("--glacier-200");
      const blue = rgb("--tint-1");
      const top = rgb("--glacier");
      const mixed = (k: number) => g200.map((c, i) => c + (blue[i] - c) * k);
      gl.uniform3fv(at("uC0"), mixed(0.22));
      gl.uniform3fv(at("uC1"), mixed(0.1));
      gl.uniform3fv(at("uC2"), mixed(0.03));
      gl.uniform3fv(at("uC3"), top);
      gl.uniform3fv(at("uWarm"), rgb("--ember-400"));
    }
    probe.remove();

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = 0.5;
    let time = 8;
    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (w === canvas.width && h === canvas.height) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      if (still) draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    draw();
    canvas.classList.add("is-ready");
    if (still) return () => ro.disconnect();

    let raf = 0;
    let last = 0;
    let running = false;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? now - last : 33;
      if (dt < 30) return; // the waves are slow; 30 frames a second is plenty
      last = now;
      time += Math.min(dt, 60) / 1000;
      draw();
    };
    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      io.disconnect();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
