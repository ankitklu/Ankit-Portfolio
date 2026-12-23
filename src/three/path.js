import * as THREE from "three";

// The flight path the camera follows as you scroll. It starts by running straight
// at the hero planet, then sweeps left and right in long S-curves through the stars.
const POINTS = 15;
const pts = [];
for (let i = 0; i < POINTS; i++) {
  if (i === 0) pts.push(new THREE.Vector3(0, 0.2, 7.5));
  else if (i === 1) pts.push(new THREE.Vector3(0, 0.25, 2.5));
  else {
    const k = i - 2;
    pts.push(
      new THREE.Vector3(
        -Math.sin((k + 1) * 1.05) * 3.3,
        Math.cos(k * 0.8 + 0.4) * 1.1 + 0.2,
        -4.5 - k * 9.2,
      ),
    );
  }
}

export const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
curve.arcLengthDivisions = 1200; // finer arc-length table → steadier camera speed

const UP = new THREE.Vector3(0, 1, 0);

/** Position, unit tangent and "right" vector at arc-length fraction u (0..1). */
export function frameAt(u, outPos, outTan, outRight) {
  curve.getPointAt(u, outPos);
  curve.getTangentAt(u, outTan);
  outRight.crossVectors(outTan, UP).normalize();
}
