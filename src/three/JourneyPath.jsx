import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { curve, frameAt } from "./path";
import { scroll } from "./scroll";
import { pathVert, pathFrag, nodeVert, nodeFrag } from "./shaders";

const MAX_NODES = 32;
// How far ahead of the camera (as a path fraction) a node sits when its card is centred.
const LEAD = 0.034;
const damp = (dt, rate) => 1 - Math.exp(-dt * rate);

const P = new THREE.Vector3();
const T = new THREE.Vector3();
const R = new THREE.Vector3();

/**
 * The glowing trail the camera follows, plus one node per journey milestone.
 * Nodes are positioned from the DOM: the Journey section reports where each card
 * sits in the scroll (scroll.milestones), so the star you fly past is the card you are reading.
 */
export default function JourneyPath({ mobile }) {
  const seen = useRef(-1);
  const count = useRef(0);

  const { tube, tubeMat, nodeGeo, nodeMat } = useMemo(() => {
    const ember = new THREE.Color("#ff6a45");
    const amber = new THREE.Color("#ffb454");
    const dim = new THREE.Color("#8ea6ff");
    const fade = mobile ? 0.55 : 1;

    const tube = new THREE.TubeGeometry(curve, 900, 0.016, 6, false);
    const tubeMat = new THREE.ShaderMaterial({
      vertexShader: pathVert,
      fragmentShader: pathFrag,
      uniforms: {
        uProg: { value: 0 },
        uFade: { value: fade },
        uEmber: { value: ember },
        uAmber: { value: amber },
        uDim: { value: dim },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX_NODES * 3), 3));
    nodeGeo.setAttribute("aLit", new THREE.BufferAttribute(new Float32Array(MAX_NODES), 1));
    nodeGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(MAX_NODES).fill(1), 1));
    nodeGeo.setDrawRange(0, 0);

    const nodeMat = new THREE.ShaderMaterial({
      vertexShader: nodeVert,
      fragmentShader: nodeFrag,
      uniforms: {
        uTime: { value: 0 },
        uPx: { value: 1 },
        uFade: { value: fade },
        uEmber: { value: ember },
        uAmber: { value: amber },
        uDim: { value: dim },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { tube, tubeMat, nodeGeo, nodeMat };
  }, [mobile]);

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05);
    tubeMat.uniforms.uProg.value = scroll.u;
    nodeMat.uniforms.uTime.value = state.clock.elapsedTime;
    nodeMat.uniforms.uPx.value = state.gl.getPixelRatio();

    const pos = nodeGeo.attributes.position;
    const lit = nodeGeo.attributes.aLit;
    const size = nodeGeo.attributes.aSize;

    // The Journey section re-measures itself on resize / font load → rebuild positions.
    if (seen.current !== scroll.version) {
      seen.current = scroll.version;
      const ms = scroll.milestones;
      const n = Math.min(MAX_NODES, ms.length);
      for (let i = 0; i < n; i++) {
        frameAt(Math.min(0.99, ms[i] + LEAD), P, T, R);
        const side = i % 2 ? 0.55 : -0.28;
        pos.setXYZ(i, P.x + R.x * side, P.y + ((i % 3) - 1) * 0.32, P.z + R.z * side);
      }
      pos.needsUpdate = true;
      nodeGeo.setDrawRange(0, n);
      count.current = n;
    }

    const ms = scroll.milestones;
    let active = -1;
    for (let i = 0; i < count.current; i++) if (scroll.progress >= ms[i] - 0.004) active = i;
    for (let i = 0; i < count.current; i++) {
      lit.array[i] += ((i <= active ? 1 : 0) - lit.array[i]) * damp(dt, 5);
      size.array[i] += ((i === active ? 1.7 : 1) - size.array[i]) * damp(dt, 6);
    }
    lit.needsUpdate = true;
    size.needsUpdate = true;
  });

  return (
    <>
      <mesh geometry={tube} material={tubeMat} frustumCulled={false} renderOrder={3} />
      <points geometry={nodeGeo} material={nodeMat} frustumCulled={false} renderOrder={4} />
    </>
  );
}
