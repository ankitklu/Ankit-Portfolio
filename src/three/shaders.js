// GLSL for the scene. Every fragment shader ends with <colorspace_fragment> so the
// brand colours passed in as THREE.Color (linear) are written back out as sRGB and
// match the hex values used in the CSS. The Canvas is `flat` (no tone mapping).

// Ashima Arts / Ian McEwan 3D simplex noise (MIT).
export const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

// ── Hero planet: a dark, cratered body with ember cracks and a bright limb ───
// Low-frequency displacement keeps the silhouette a clean sphere; the detail
// (crust, glowing fissures) is computed per fragment from the object-space normal.
export const orbVert = /* glsl */ `
${NOISE}
uniform float uTime;
varying vec3 vN;
varying vec3 vView;
varying vec3 vObj;
void main(){
  vec3 n = normalize(normal);
  float a = snoise(n*1.1 + vec3(0.0, uTime*0.05, 0.0));
  vec3 p = position + n*(a*0.03);
  vObj = n;
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  vN = normalize(normalMatrix*n);
  vView = -mv.xyz;
  gl_Position = projectionMatrix*mv;
}
`;

export const orbFrag = /* glsl */ `
${NOISE}
uniform float uTime;
uniform float uFade;
uniform vec3 uCore;
uniform vec3 uRim;
uniform vec3 uRim2;
uniform vec3 uCool;
varying vec3 vN;
varying vec3 vView;
varying vec3 vObj;
void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(vView);
  vec3 o = normalize(vObj);

  float t1 = snoise(o*2.0 + vec3(0.0, uTime*0.03, 0.0));
  float t2 = snoise(o*5.5 - vec3(uTime*0.02, 0.0, 0.0));
  float t3 = snoise(o*13.0);
  float terr = t1*0.5 + t2*0.32 + t3*0.18;

  // Glowing fissures: thin ridges of a second noise field.
  float r = 1.0 - abs(snoise(o*3.1 + vec3(3.7, 0.0, uTime*0.025)));
  float cracks = pow(clamp(r, 0.0, 1.0), 12.0);
  cracks *= 0.55 + 0.45*smoothstep(-0.2, 0.5, t2);

  float fres = pow(1.0 - max(dot(N,V),0.0), 2.6);
  float light = max(dot(N, normalize(vec3(-0.5,0.5,0.7))), 0.0);

  vec3 crust = mix(uCore, uCool*0.22, smoothstep(-0.3,0.7,terr));
  vec3 col = crust*(0.55 + light*1.25 + terr*0.25*light);

  // Ember rim light, strongest on the lit side.
  vec3 rim = mix(uRim, uRim2, smoothstep(-0.2,0.8,terr + N.y*0.4));
  col += rim*fres*(0.9 + 1.3*light);
  col += uRim2*pow(fres, 8.0)*1.7;
  // Lava in the cracks, dimming toward the lit face so the day side stays calm.
  col += uRim*cracks*(1.05 - light*0.5);

  gl_FragColor = vec4(col*uFade,1.0);
  #include <colorspace_fragment>
}
`;

// ── Corona: back-faces of a slightly larger sphere, additive glow ────────────
export const coronaVert = /* glsl */ `
varying vec3 vN;
varying vec3 vView;
void main(){
  vec4 mv = modelViewMatrix*vec4(position,1.0);
  vN = normalize(normalMatrix*normal);
  vView = -mv.xyz;
  gl_Position = projectionMatrix*mv;
}
`;

export const coronaFrag = /* glsl */ `
uniform vec3 uColor;
uniform float uTime;
uniform float uFade;
varying vec3 vN;
varying vec3 vView;
void main(){
  float d = -dot(normalize(vN), normalize(vView));
  float a = pow(clamp(d/0.56,0.0,1.0), 2.4);
  a *= 0.88 + 0.12*sin(uTime*0.8);
  gl_FragColor = vec4(uColor, a*0.85*uFade);
  #include <colorspace_fragment>
}
`;

// ── Accretion ring: orbiting particles, Keplerian-ish speed ─────────────────
export const ringVert = /* glsl */ `
attribute float aR;
attribute float aAng;
attribute float aSize;
attribute float aRand;
uniform float uTime;
uniform float uPx;
uniform float uFade;
uniform vec3 uAmber;
uniform vec3 uEmber;
varying float vA;
varying vec3 vC;
void main(){
  float ang = aAng + uTime*(0.9/pow(aR,1.5));
  vec3 p = vec3(cos(ang)*aR, position.y, sin(ang)*aR);
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  float tw = 0.7 + 0.3*sin(uTime*2.0 + aRand*40.0);
  gl_PointSize = clamp(aSize*uPx*tw*(26.0/-mv.z), 0.0, 14.0*uPx);
  float t = smoothstep(2.0,3.1,aR);
  vC = mix(uAmber, uEmber, t);
  vA = (1.0 - t*0.55)*smoothstep(0.25,1.6,-mv.z)*uFade;
  gl_Position = projectionMatrix*mv;
}
`;

// ── Stars (shared fragment for ring + starfield) ─────────────────────────────
export const dotFrag = /* glsl */ `
varying float vA;
varying vec3 vC;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5,0.0,d);
  a = a*a + smoothstep(0.13,0.0,d)*0.7;
  gl_FragColor = vec4(vC, a*vA);
  #include <colorspace_fragment>
}
`;

export const starVert = /* glsl */ `
attribute float aSize;
attribute float aPhase;
attribute float aHue;
uniform float uTime;
uniform float uPx;
uniform vec3 uTint;
varying float vA;
varying vec3 vC;
void main(){
  vec4 mv = modelViewMatrix*vec4(position,1.0);
  float tw = 0.65 + 0.35*sin(uTime*1.3 + aPhase*6.2831);
  gl_PointSize = clamp(aSize*uPx*tw*(30.0/-mv.z), 0.0, 24.0*uPx);
  vA = smoothstep(0.4,2.6,-mv.z)*smoothstep(150.0,60.0,-mv.z)*(0.5 + 0.5*tw)*0.9;
  vec3 warm = vec3(1.0,0.88,0.76);
  vec3 cool = vec3(0.74,0.82,1.0);
  vC = mix(mix(cool, warm, aHue), uTint, 0.28);
  gl_Position = projectionMatrix*mv;
}
`;

// ── Journey trail: a glowing tube. Lit behind the camera, dim ahead. ─────────
export const pathVert = /* glsl */ `
varying float vU;
void main(){
  vU = uv.x;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`;

export const pathFrag = /* glsl */ `
uniform float uProg;
uniform float uFade;
uniform vec3 uEmber;
uniform vec3 uAmber;
uniform vec3 uDim;
varying float vU;
void main(){
  float lit = 1.0 - smoothstep(uProg-0.002, uProg+0.002, vU);
  float head = exp(-abs(vU-(uProg+0.012))*170.0);
  vec3 col = mix(uDim, mix(uEmber,uAmber,smoothstep(0.0,1.0,vU)), lit);
  float a = mix(0.14, 0.7, lit) + head*0.9;
  a *= smoothstep(0.045, 0.1, vU);
  gl_FragColor = vec4(col, a*uFade);
  #include <colorspace_fragment>
}
`;

// ── Milestone nodes: halo + ring + core, brighter once you have passed them ──
export const nodeVert = /* glsl */ `
attribute float aLit;
attribute float aSize;
uniform float uPx;
uniform float uTime;
varying float vLit;
void main(){
  vec4 mv = modelViewMatrix*vec4(position,1.0);
  vLit = aLit;
  float pulse = 1.0 + 0.08*sin(uTime*2.2 + position.z);
  gl_PointSize = clamp(aSize*pulse*uPx*(210.0/-mv.z), 0.0, 120.0*uPx);
  gl_Position = projectionMatrix*mv;
}
`;

export const nodeFrag = /* glsl */ `
uniform vec3 uEmber;
uniform vec3 uAmber;
uniform vec3 uDim;
uniform float uFade;
varying float vLit;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.12,0.08,d);
  float ring = smoothstep(0.27,0.25,d)*smoothstep(0.19,0.21,d);
  float halo = pow(smoothstep(0.5,0.0,d),2.2);
  vec3 col = mix(uDim, mix(uEmber,uAmber,0.55), vLit);
  float a = core*(0.55+0.45*vLit) + ring*(0.25+0.55*vLit) + halo*(0.12+0.55*vLit);
  gl_FragColor = vec4(col, a*uFade);
  #include <colorspace_fragment>
}
`;
