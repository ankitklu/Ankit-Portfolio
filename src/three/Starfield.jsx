import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { curve } from "./path";
import { scroll } from "./scroll";
import { starVert, dotFrag } from "./shaders";

function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Stars hugging the flight path (so the trip feels populated) plus a wide backdrop. */
export default function Starfield({ mobile, reduced }) {
  const ref = useRef();

  const { geometry, material } = useMemo(() => {
    const count = mobile ? 2200 : 6000;
    const rnd = mulberry32(20260224);
    const pos = new Float32Array(count * 3);
    const aSize = new Float32Array(count);
    const aPhase = new Float32Array(count);
    const aHue = new Float32Array(count);
    const nearCount = Math.floor(count * 0.58);
    const p = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      if (i < nearCount) {
        curve.getPointAt(rnd(), p);
        const r = 1.4 + Math.pow(rnd(), 1.5) * 10;
        const th = rnd() * Math.PI * 2;
        pos[i * 3] = p.x + Math.cos(th) * r;
        pos[i * 3 + 1] = p.y + Math.sin(th) * r * 0.7;
        pos[i * 3 + 2] = p.z + (rnd() - 0.5) * 5;
      } else {
        pos[i * 3] = (rnd() - 0.5) * 80;
        pos[i * 3 + 1] = (rnd() - 0.5) * 46;
        pos[i * 3 + 2] = 14 - rnd() * 145;
      }
      aSize[i] = 0.5 + Math.pow(rnd(), 3) * 2.4;
      aPhase[i] = rnd();
      aHue[i] = rnd();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(aPhase, 1));
    geometry.setAttribute("aHue", new THREE.BufferAttribute(aHue, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: starVert,
      fragmentShader: dotFrag,
      uniforms: {
        uTime: { value: 0 },
        uPx: { value: 1 },
        uTint: { value: new THREE.Vector3(1, 0.55, 0.38) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry, material };
  }, [mobile]);

  useFrame((state) => {
    material.uniforms.uTime.value = reduced ? 3 : state.clock.elapsedTime;
    material.uniforms.uPx.value = state.gl.getPixelRatio();
    material.uniforms.uTint.value.set(scroll.tint[0], scroll.tint[1], scroll.tint[2]);
    if (ref.current && !reduced) {
      ref.current.rotation.y = scroll.mx * 0.025;
      ref.current.rotation.x = -scroll.my * 0.015;
    }
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}
