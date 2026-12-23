import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scroll } from "./scroll";
import { orbVert, orbFrag, coronaVert, coronaFrag, ringVert, dotFrag } from "./shaders";

const damp = (dt, rate) => 1 - Math.exp(-dt * rate);

// Deterministic PRNG so the ring looks the same on every load.
function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The hero: a dark planet with an ember limb, a corona and an orbiting particle ring. */
export default function Orb({ mobile, reduced }) {
  const group = useRef();

  const { orbMat, coronaMat, ringMat, ringGeo, sphere, corona } = useMemo(() => {
    const ember = new THREE.Color("#ff6a45");
    const amber = new THREE.Color("#ffb454");

    const orbMat = new THREE.ShaderMaterial({
      vertexShader: orbVert,
      fragmentShader: orbFrag,
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1 },
        uCore: { value: new THREE.Color("#0b0d1c") },
        uCool: { value: new THREE.Color("#8ea6ff") },
        uRim: { value: ember },
        uRim2: { value: amber },
      },
    });

    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: coronaVert,
      fragmentShader: coronaFrag,
      uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, uColor: { value: ember.clone() } },
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // Ring particles
    const count = mobile ? 2600 : 6400;
    const rnd = mulberry32(7);
    const pos = new Float32Array(count * 3);
    const aR = new Float32Array(count);
    const aAng = new Float32Array(count);
    const aSize = new Float32Array(count);
    const aRand = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.0 + Math.pow(rnd(), 1.35) * 1.1;
      aR[i] = r;
      aAng[i] = rnd() * Math.PI * 2;
      aSize[i] = 0.5 + Math.pow(rnd(), 2.2) * 2.2;
      aRand[i] = rnd();
      pos[i * 3 + 1] = (rnd() - 0.5) * 0.07 * (1 + (r - 2.0) * 0.5);
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    ringGeo.setAttribute("aR", new THREE.BufferAttribute(aR, 1));
    ringGeo.setAttribute("aAng", new THREE.BufferAttribute(aAng, 1));
    ringGeo.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
    ringGeo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1));

    const ringMat = new THREE.ShaderMaterial({
      vertexShader: ringVert,
      fragmentShader: dotFrag,
      uniforms: {
        uTime: { value: 0 },
        uPx: { value: 1 },
        uFade: { value: 1 },
        uAmber: { value: amber },
        uEmber: { value: ember },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const seg = mobile ? 64 : 112;
    return {
      orbMat,
      coronaMat,
      ringMat,
      ringGeo,
      sphere: new THREE.SphereGeometry(1.5, seg, seg),
      corona: new THREE.SphereGeometry(1.5 * 1.22, 48, 48),
    };
  }, [mobile]);

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05);
    const g = group.current;
    if (!g) return;
    const t = reduced ? 4 : state.clock.elapsedTime;
    orbMat.uniforms.uTime.value = t;
    coronaMat.uniforms.uTime.value = t;
    ringMat.uniforms.uTime.value = t;
    ringMat.uniforms.uPx.value = state.gl.getPixelRatio();

    // Wide screens: planet sits right of the headline. Portrait: it floats above it.
    const aspect = state.size.width / state.size.height;
    const portrait = aspect < 0.9;
    // Visible half-height at the planet's depth (camera z ≈ 7.5, fov 45°).
    const halfH = Math.tan(THREE.MathUtils.degToRad(22.5)) * 7.5;
    const pScale = portrait ? 0.62 : Math.min(1.05, 0.72 + aspect * 0.2);
    const tx = portrait ? 0 : 1.75;
    // Portrait: tuck the planet under the nav, above the headline.
    const ty = portrait ? halfH - 1.5 * pScale - 0.62 : 0.1;
    g.position.x += (tx - g.position.x) * damp(dt, 4);
    g.position.y += (ty - g.position.y) * damp(dt, 4);
    g.scale.setScalar(pScale);

    g.rotation.y += ((reduced ? 0 : scroll.mx * 0.3) - g.rotation.y) * damp(dt, 3);
    g.rotation.x += ((reduced ? 0 : -scroll.my * 0.14) - g.rotation.x) * damp(dt, 3);

    // As the camera closes in, let the planet sink into the background so the
    // text it flies over stays readable. It never goes fully dark: About still sits on it.
    const fade = 1 - 0.82 * THREE.MathUtils.smoothstep(scroll.u, 0.004, 0.032);
    orbMat.uniforms.uFade.value = fade;
    coronaMat.uniforms.uFade.value = fade;
    ringMat.uniforms.uFade.value = fade;

    // Once the camera has flown past, stop paying for it.
    g.visible = scroll.u < 0.14;
  });

  return (
    <group ref={group} position={[1.75, 0.1, 0]}>
      <mesh geometry={corona} material={coronaMat} renderOrder={1} />
      <mesh geometry={sphere} material={orbMat} renderOrder={0} />
      <group rotation={[0.42, 0, -0.34]}>
        <points geometry={ringGeo} material={ringMat} frustumCulled={false} renderOrder={2} />
      </group>
    </group>
  );
}
