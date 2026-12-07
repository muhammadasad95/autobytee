"use client";

import { useEffect, useRef } from "react";

/**
 * The hero background: a fingerprint drawn in particles. About 24,000 points
 * sit on warped concentric ridges, lie on a tilted plane and ride a wave.
 * Two bands of ember light sweep across them, rings of light travel outward
 * from the core, and points near the cursor lift and light up.
 *
 * Drawn with plain WebGL (no 3D library). It starts when the browser is idle,
 * stops when the hero is off screen or the tab is hidden, and draws a single
 * still frame for visitors who prefer reduced motion. Without WebGL the same
 * still frame is drawn on a 2D canvas.
 */

const RINGS = 56;
/** Radius at which the print has faded out. */
const REACH = 900;
const hash = (a: number, b: number) => {
  const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

/** One (ring, angle, random) triple per particle, with gaps so the ridges break like a real print. */
function buildPoints() {
  const out: number[] = [];
  for (let i = 0; i < RINGS; i++) {
    const r = 20 + i * 15.5;
    const n = Math.floor((2 * Math.PI * r) / 6.2);
    for (let k = 0; k < n; k++) {
      const t = (k / n) * Math.PI * 2;
      if (hash(i, Math.floor(t * 5 + i * 0.7)) < 0.13) continue;
      out.push(i, t, hash(i + 3.1, k));
    }
  }
  return new Float32Array(out);
}

const VERT = `
attribute vec3 aP;
uniform float uT, uTilt, uUnit, uDpr, uSweep, uReach;
uniform vec2 uRes, uCenter, uPtr;
uniform vec4 uFade;
varying float vM;
varying float vA;
void main() {
  float i = aP.x;
  float r = 20.0 + i * 15.5;
  float dir = mod(i, 2.0) < 1.0 ? 1.0 : -1.0;
  float t = aP.y + uT * 0.03 * dir * (0.5 + aP.z);
  float rr = r * (1.0 + 0.11 * sin(2.0 * t + i * 0.16) + 0.045 * sin(5.0 * t - i * 0.42));
  float a = t + i * 0.085;
  float x = rr * cos(a) * 1.22;
  float z = rr * sin(a);
  // Rings of light leave the core every few seconds and lift the ridge they pass.
  float ripple = exp(-pow((r - mod(uT * 95.0, uReach + 160.0)) / 30.0, 2.0));
  float y = 38.0 * sin(x * 0.011 + z * 0.017 + uT * 0.85) + 16.0 * sin(z * 0.03 - uT * 0.6) + ripple * 22.0;
  float p = 1300.0 / (1300.0 + z * sin(uTilt));
  vec2 ground = uCenter + vec2(x * p, z * cos(uTilt) * p) * uUnit;
  float near = exp(-pow(distance(ground, uPtr) / (170.0 * uUnit + 50.0), 2.0));
  y += near * 26.0;
  vec2 px = uCenter + vec2(x * p, (z * cos(uTilt) - y) * p) * uUnit;
  float sweep = exp(-pow((x * 0.86 - z * 0.5 - uSweep) / 165.0, 2.0)) + 0.75 * exp(-pow((x * 0.5 + z * 0.86 + uSweep * 0.8) / 120.0, 2.0));
  vM = clamp(sweep + near + ripple * 0.85, 0.0, 1.0);
  vec2 n = px / uRes;
  float edge = max(0.0, 1.0 - pow(r / uReach, 2.2));
  float side = 0.2 + 0.8 * smoothstep(uFade.x, uFade.y, n.x);
  float top = smoothstep(uFade.z, uFade.w, n.y);
  float bottom = 1.0 - smoothstep(0.86, 1.0, n.y);
  vA = edge * side * top * bottom;
  gl_Position = vec4(n.x * 2.0 - 1.0, 1.0 - n.y * 2.0, 0.0, 1.0);
  gl_PointSize = ((1.05 + 1.6 * vM) * p * uUnit * 2.0 + 0.7) * uDpr;
}`;

const FRAG = `
precision mediump float;
varying float vM;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.2, d) * (0.5 + 0.5 * vM) * vA;
  vec3 col = mix(vec3(0.62, 0.64, 0.7), vec3(1.0, 0.416, 0.24), smoothstep(0.0, 0.7, vM));
  col = mix(col, vec3(1.0, 0.8, 0.62), vM * vM * 0.55);
  gl_FragColor = vec4(col * a, a);
}`;

type Frame = { w: number; h: number; unit: number; cx: number; cy: number; fade: [number, number, number, number] };

/** Where the print sits: its core floats above the access card of the 3D stage. */
function measure(canvas: HTMLCanvasElement): Frame {
  const host = canvas.parentElement!;
  const box = host.getBoundingClientRect();
  const stage = host.querySelector<HTMLElement>(".stage")?.getBoundingClientRect();
  const w = box.width;
  const h = box.height;
  const wide = w >= 1024;
  const unit = Math.min(1.3, Math.max(0.6, w / 1400));
  const cx = stage ? stage.left - box.left + stage.width * 0.34 : w * 0.7;
  const cy = stage ? stage.top - box.top + stage.height * 0.165 : h * 0.3;
  // Wide screens: fade toward the text on the left. Stacked: stay clear of the text above the cards.
  const top = stage ? stage.top - box.top : cy - 100;
  const fade: Frame["fade"] = wide ? [0.36, 0.6, -1, 0] : [-1, 0, (top - 36) / h, (top + 70) / h];
  return { w, h, unit, cx, cy, fade };
}

export function FingerprintField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = canvas.parentElement!;
    let dispose = () => {};

    const init = () => {
      const points = buildPoints();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      let frame = measure(canvas);
      const size = () => {
        frame = measure(canvas);
        canvas.width = Math.round(frame.w * dpr);
        canvas.height = Math.round(frame.h * dpr);
      };
      size();

      const gl = canvas.getContext("webgl", { antialias: false, alpha: true, powerPreference: "low-power" });
      if (!gl) {
        drawStill2d(canvas, points, frame, dpr);
        canvas.dataset.ready = "";
        return;
      }

      const shader = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const program = gl.createProgram()!;
      gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
      gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("FingerprintField: shader failed to link", gl.getShaderInfoLog(gl.getAttachedShaders(program)![0]));
        return;
      }
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, "aP");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      const u = (name: string) => gl.getUniformLocation(program, name);
      const uT = u("uT"), uTilt = u("uTilt"), uUnit = u("uUnit"), uDpr = u("uDpr"), uSweep = u("uSweep"), uReach = u("uReach");
      const uRes = u("uRes"), uCenter = u("uCenter"), uPtr = u("uPtr"), uFade = u("uFade");

      const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
      let clock = 0;
      let last = 0;
      let raf = 0;
      let visible = true;

      const draw = (now: number) => {
        raf = 0;
        const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
        last = now;
        clock += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
        const scrolled = Math.min(1, Math.max(0, window.scrollY / Math.max(frame.h, 1)));

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uT, clock);
        gl.uniform1f(uTilt, 0.64 + scrolled * 0.34);
        gl.uniform1f(uReach, REACH);
        gl.uniform1f(uUnit, frame.unit);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uSweep, Math.sin(clock * 0.42) * 460 - 30);
        gl.uniform2f(uRes, frame.w, frame.h);
        gl.uniform2f(uCenter, frame.cx, frame.cy - scrolled * 90);
        gl.uniform2f(uPtr, pointer.x, pointer.y);
        gl.uniform4f(uFade, ...frame.fade);
        gl.drawArrays(gl.POINTS, 0, points.length / 3);

        if (!still && visible && !document.hidden) raf = requestAnimationFrame(draw);
      };
      const wake = () => {
        if (!raf) {
          last = 0;
          raf = requestAnimationFrame(draw);
        }
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const box = host.getBoundingClientRect();
        pointer.tx = e.clientX - box.left;
        pointer.ty = e.clientY - box.top;
      };
      const onLeave = () => {
        pointer.tx = -9999;
        pointer.ty = -9999;
      };
      const watcher = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      });
      const resizer = new ResizeObserver(() => {
        size();
        wake();
      });
      watcher.observe(host);
      resizer.observe(host);
      document.addEventListener("visibilitychange", wake);
      if (!still) {
        host.addEventListener("pointermove", onMove);
        host.addEventListener("pointerleave", onLeave);
      }

      wake();
      canvas.dataset.ready = "";

      dispose = () => {
        cancelAnimationFrame(raf);
        watcher.disconnect();
        resizer.disconnect();
        document.removeEventListener("visibilitychange", wake);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerleave", onLeave);
      };
    };

    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(init, { timeout: 1200 })
        : window.setTimeout(init, 300);

    return () => {
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      dispose();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hero-field" />;
}

/** The same picture at time zero, for browsers without WebGL. */
function drawStill2d(canvas: HTMLCanvasElement, points: Float32Array, f: Frame, dpr: number) {
  const g = canvas.getContext("2d");
  if (!g) return;
  const smooth = (a: number, b: number, v: number) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, f.w, f.h);
  const tilt = 0.64;
  for (let k = 0; k < points.length; k += 3) {
    const i = points[k];
    const t = points[k + 1];
    const r = 20 + i * 15.5;
    const rr = r * (1 + 0.11 * Math.sin(2 * t + i * 0.16) + 0.045 * Math.sin(5 * t - i * 0.42));
    const a = t + i * 0.085;
    const x = rr * Math.cos(a) * 1.22;
    const z = rr * Math.sin(a);
    const y = 38 * Math.sin(x * 0.011 + z * 0.017) + 16 * Math.sin(z * 0.03);
    const p = 1300 / (1300 + z * Math.sin(tilt));
    const sx = f.cx + x * p * f.unit;
    const sy = f.cy + (z * Math.cos(tilt) - y) * p * f.unit;
    const m = Math.min(1, Math.exp(-Math.pow((x * 0.86 - z * 0.5 + 30) / 165, 2)) + 0.75 * Math.exp(-Math.pow((x * 0.5 + z * 0.86 - 24) / 120, 2)));
    const nx = sx / f.w;
    const ny = sy / f.h;
    const alpha =
      Math.max(0, 1 - Math.pow(r / REACH, 2.2)) *
      (0.2 + 0.8 * smooth(f.fade[0], f.fade[1], nx)) *
      smooth(f.fade[2], f.fade[3], ny) *
      (1 - smooth(0.86, 1, ny)) *
      (0.5 + 0.5 * m);
    if (alpha < 0.02 || nx < 0 || nx > 1 || ny < 0 || ny > 1) continue;
    g.fillStyle = `rgba(${Math.round(140 + 115 * m)},${Math.round(146 - 40 * m)},${Math.round(158 - 97 * m)},${alpha})`;
    g.beginPath();
    g.arc(sx, sy, (1.05 + 1.6 * m) * p * f.unit + 0.35, 0, 7);
    g.fill();
  }
}
