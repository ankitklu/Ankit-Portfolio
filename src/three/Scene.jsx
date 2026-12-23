import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scroll } from "./scroll";
import { frameAt } from "./path";
import Orb from "./Orb";
import Starfield from "./Starfield";
import JourneyPath from "./JourneyPath";

const P = new THREE.Vector3();
const T = new THREE.Vector3();
const R = new THREE.Vector3();
const LOOK = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

const damp = (dt, rate) => 1 - Math.exp(-dt * rate);
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Moves the camera along the flight path according to page scroll. */
function Rig({ reduced, mobile }) {
  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05);
    const s = scroll;

    s.progress += (s.target - s.progress) * damp(dt, 7);
    s.mx += (s.tx - s.mx) * damp(dt, 3);
    s.my += (s.ty - s.my) * damp(dt, 3);
    for (let i = 0; i < 3; i++) s.tint[i] += (s.tintTarget[i] - s.tint[i]) * damp(dt, 2.5);

    const u = Math.min(0.985, Math.max(0, s.progress));
    s.u = u;
    frameAt(u, P, T, R);

    // Start dead-centre on the planet, then slide left so the trail and nodes
    // occupy the right-hand side of the screen, away from the text column.
    const off = smooth(0, 0.05, u) * (mobile ? 0.55 : 1);
    const cam = state.camera;
    cam.position.copy(P).addScaledVector(R, -1.7 * off).addScaledVector(UP, 0.55 * off);
    if (!reduced) {
      cam.position.x += s.mx * 0.45;
      cam.position.y += s.my * 0.28;
    }
    LOOK.copy(cam.position).addScaledVector(T, 6);
    cam.lookAt(LOOK);
  });
  return null;
}

export default function Scene({ reduced, mobile, onReady }) {
  return (
    <Canvas
      className="scene__canvas"
      flat
      dpr={[1, mobile ? 1.4 : 1.75]}
      gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 45, near: 0.1, far: 240, position: [0, 0.2, 7.5] }}
      onCreated={({ gl }) => {
        gl.setClearColor("#05060a", 1);
        onReady?.();
      }}
    >
      <Rig reduced={reduced} mobile={mobile} />
      <Starfield reduced={reduced} mobile={mobile} />
      <Orb reduced={reduced} mobile={mobile} />
      <JourneyPath mobile={mobile} />
    </Canvas>
  );
}
