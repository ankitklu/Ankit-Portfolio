// A tiny mutable store shared by the DOM and the 3D scene.
// It is deliberately NOT React state: the render loop reads it every frame,
// and writing to it must never trigger a React re-render.

export const scroll = {
  target: 0, // 0..1 raw page scroll
  progress: 0, // smoothed in the render loop
  u: 0, // position on the flight path actually used by the camera
  tx: 0, // pointer, -1..1 (raw)
  ty: 0,
  mx: 0, // pointer, smoothed
  my: 0,
  // Scroll fractions (0..1) at which each journey milestone is centred on screen.
  milestones: [],
  version: 0,
  // Section tint for the starfield (sRGB 0..1), eased toward tintTarget.
  tint: [1, 0.55, 0.38],
  tintTarget: [1, 0.55, 0.38],
};

export function setMilestones(list) {
  scroll.milestones = list;
  scroll.version += 1;
}

const TINTS = {
  ember: [1.0, 0.55, 0.38],
  amber: [1.0, 0.75, 0.38],
  peri: [0.56, 0.65, 1.0],
  teal: [0.24, 0.88, 0.75],
  rose: [1.0, 0.56, 0.69],
};

export function setTint(name) {
  scroll.tintTarget = TINTS[name] ?? TINTS.ember;
}
