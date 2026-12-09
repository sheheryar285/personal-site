import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A point-cloud mountain range (a nod to the Karakoram) with a small network of
// nodes drifting above the peaks: mountains and models, where this story starts.

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
/** Ridged fractal noise: sharp crests like real ranges. */
function ridged(x: number, y: number) {
  let sum = 0, amp = 0.55, freq = 1, prev = 1;
  for (let i = 0; i < 5; i++) {
    let n = 1 - Math.abs(noise(x * freq, y * freq) * 2 - 1);
    n *= n;
    sum += n * amp * prev;
    prev = n;
    freq *= 2.05;
    amp *= 0.5;
  }
  return sum;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aHeight;
  varying float vHeight;
  varying float vDepth;
  varying float vScan;
  void main() {
    vec3 p = position;
    p.y += sin(p.x * 0.6 + uTime * 0.5) * 0.02;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (1.0 + aHeight * 0.6) / -mv.z;
    vHeight = aHeight;
    vDepth = -mv.z;
    // A slow scan line sweeping toward the viewer
    float scanZ = mod(uTime * 1.6, 22.0) - 18.0;
    vScan = smoothstep(0.9, 0.0, abs(p.z - scanZ));
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  varying float vHeight;
  varying float vDepth;
  varying float vScan;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    // contour bands every ~0.17 units of height
    float band = smoothstep(0.08, 0.0, abs(fract(vHeight * 6.0) - 0.5) - 0.42);
    vec3 col = mix(uLow, uHigh, smoothstep(0.25, 1.15, vHeight));
    col += band * 0.18 + vScan * vec3(0.35, 0.25, 0.12);
    float fog = smoothstep(26.0, 6.0, vDepth);
    float alpha = soft * fog * (0.35 + vHeight * 0.6 + band * 0.25 + vScan * 0.6);
    gl_FragColor = vec4(col, alpha);
  }
`;

function Terrain({ dense }: { dense: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const W = dense ? 220 : 130, D = dense ? 130 : 80;
    const positions = new Float32Array(W * D * 3);
    const heights = new Float32Array(W * D);
    let i = 0;
    for (let z = 0; z < D; z++) {
      for (let x = 0; x < W; x++) {
        const px = (x / (W - 1) - 0.5) * 26;
        const pz = -(z / (D - 1)) * 20 + 2;
        const far = Math.min(1, Math.max(0, (-pz + 1) / 14)); // ranges rise with distance
        const valley = 0.35 + 0.65 * Math.min(1, Math.abs(px) / 5 + far * 0.6); // a valley down the middle
        const h = ridged(px * 0.16 + 3.1, pz * 0.16 + 7.7) * (0.4 + far * 2.6) * valley;
        positions[i * 3] = px;
        positions[i * 3 + 1] = h - 1.4;
        positions[i * 3 + 2] = pz;
        heights[i] = h;
        i++;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aHeight", new THREE.BufferAttribute(heights, 1));
    return g;
  }, [dense]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: dense ? 38 : 46 },
      uLow: { value: new THREE.Color("#3d6a8c") },
      uHigh: { value: new THREE.Color("#f2b47a") },
    }),
    [dense],
  );

  useFrame((_, dt) => {
    if (mat.current) mat.current.uniforms.uTime.value += dt;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Nodes above the peaks, linked when close: a quiet neural-network motif. */
function Constellation() {
  const COUNT = 26;
  const base = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => new THREE.Vector3(
        (hash(i, 1) - 0.5) * 16,
        1.2 + hash(i, 2) * 2.4,
        -4 - hash(i, 3) * 10,
      )),
    [],
  );
  const pts = useRef<THREE.Points>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const nodePos = useMemo(() => new Float32Array(COUNT * 3), []);
  const linePos = useMemo(() => new Float32Array(COUNT * COUNT * 6), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    base.forEach((b, i) => {
      nodePos[i * 3] = b.x + Math.sin(t * 0.3 + i) * 0.25;
      nodePos[i * 3 + 1] = b.y + Math.cos(t * 0.4 + i * 1.7) * 0.18;
      nodePos[i * 3 + 2] = b.z;
    });
    let n = 0;
    for (let a = 0; a < COUNT; a++) {
      for (let b = a + 1; b < COUNT; b++) {
        const dx = nodePos[a * 3] - nodePos[b * 3];
        const dy = nodePos[a * 3 + 1] - nodePos[b * 3 + 1];
        const dz = nodePos[a * 3 + 2] - nodePos[b * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < 9) {
          linePos.set([nodePos[a * 3], nodePos[a * 3 + 1], nodePos[a * 3 + 2], nodePos[b * 3], nodePos[b * 3 + 1], nodePos[b * 3 + 2]], n * 6);
          n++;
        }
      }
    }
    if (pts.current) pts.current.geometry.attributes.position.needsUpdate = true;
    if (lines.current) {
      lines.current.geometry.setDrawRange(0, n * 2);
      lines.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.09} color="#f6d2ab" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#8ec5e8" transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </>
  );
}

function CameraRig() {
  useFrame(({ camera, pointer }, dt) => {
    const k = 1 - Math.exp(-dt * 2);
    camera.position.x += (pointer.x * 1.2 - camera.position.x) * k;
    camera.position.y += (1.6 + pointer.y * 0.5 - camera.position.y) * k;
    camera.lookAt(0, 0.6, -8);
  });
  return null;
}

export default function HeroScene({ still }: { still: boolean }) {
  const dense = typeof window !== "undefined" && window.innerWidth > 900;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.6, 6], fov: 55, near: 0.1, far: 60 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
      onCreated={({ camera }) => camera.lookAt(0, 0.6, -8)}
      aria-hidden
    >
      <Terrain dense={dense} />
      <Constellation />
      {!still && <CameraRig />}
    </Canvas>
  );
}
