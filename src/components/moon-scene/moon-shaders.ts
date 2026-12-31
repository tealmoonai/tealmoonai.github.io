/** Cheap value noise, the logo's gaps, and the ring sent out by a pulse. */
const shared = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1) * 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }

  float band(float y, float low, float high, float soft) {
    return smoothstep(low - soft, low + soft, y)
      * (1.0 - smoothstep(high - soft, high + soft, y));
  }

  float inGap(float y, float soft) {
    return band(y, -0.552, -0.494, soft) + band(y, -0.692, -0.634, soft)
      + band(y, -0.808, -0.750, soft) + band(y, -0.907, -0.860, soft)
      + band(y, -0.988, -0.942, soft);
  }

  vec3 spin(vec3 p, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  float pulseRing(vec3 unit, vec3 origin, float age) {
    float angle = acos(clamp(dot(unit, origin), -1.0, 1.0));
    float offset = (angle - age * 1.15) / 0.13;
    float ring = exp(-offset * offset);
    return ring * (1.0 - smoothstep(0.8, 2.7, age)) * smoothstep(0.0, 0.15, age);
  }
`

export const surfaceVertex = /* glsl */ `
  varying vec3 vUnit;
  varying vec3 vNormalView;
  varying vec3 vToCamera;
  varying float vHeight;

  void main() {
    vUnit = position;
    vHeight = (modelMatrix * vec4(position, 1.0)).y;
    vNormalView = normalize(normalMatrix * normal);
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vToCamera = normalize(-view.xyz);
    gl_Position = projectionMatrix * view;
  }
`

export const surfaceFragment = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uDay;
  uniform float uWater;
  uniform float uPulseAge;
  uniform vec3 uPulseOrigin;
  varying vec3 vUnit;
  varying vec3 vNormalView;
  varying vec3 vToCamera;
  varying float vHeight;
  ${shared}

  // The nearest crater: x is the distance to its center, y its size.
  vec2 crater(vec3 p) {
    vec3 cell = floor(p);
    vec2 best = vec2(9.0, 0.0);
    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        for (int z = -1; z <= 1; z++) {
          vec3 id = cell + vec3(x, y, z);
          vec3 center = id + 0.2 + 0.6 * vec3(hash(id), hash(id + 7.3), hash(id + 13.7));
          float d = distance(p, center);
          if (d < best.x) best = vec2(d, hash(id + 21.1));
        }
      }
    }
    return best;
  }

  void main() {
    float soft = fwidth(vUnit.y) * 0.75;
    float alpha = (1.0 - inGap(vUnit.y, soft)) * uIntro;
    alpha *= smoothstep(uWater - 0.02, uWater + 0.02, vHeight);
    if (alpha < 0.01) discard;

    vec3 p = spin(vUnit, -uTime * 0.05);
    float seas = noise(p * 2.0) * 0.5 + noise(p * 4.3) * 0.25
      + noise(p * 9.0) * 0.15 + noise(p * 19.0) * 0.1;
    float grain = noise(p * 46.0);
    vec2 hit = crater(p * 3.4 + 3.0);
    float size = 0.16 + 0.24 * hit.y;
    float bowl = 1.0 - smoothstep(size * 0.45, size, hit.x);
    float edge = (hit.x - size) / 0.045;
    float lip = exp(-edge * edge);

    vec3 normal = normalize(vNormalView);
    float light = smoothstep(-0.4, 1.0, dot(normal, normalize(vec3(-0.5, 0.55, 0.66))));
    float rim = pow(1.0 - clamp(dot(normal, normalize(vToCamera)), 0.0, 1.0), 3.0);
    float dusk = smoothstep(0.1, 1.0, dot(normal, normalize(vec3(0.85, -0.35, 0.25))));
    float relief = 0.62 + 0.62 * smoothstep(0.3, 0.7, seas) + 0.1 * grain - 0.16 * bowl + 0.14 * lip;

    vec3 night = mix(vec3(0.42, 0.84, 0.77), vec3(0.2, 0.62, 0.57), smoothstep(-0.7, 0.7, vUnit.y));
    night *= (0.12 + 0.95 * light) * relief;
    night += vec3(0.42, 1.0, 0.88) * rim * (0.15 + 0.55 * light);
    night += vec3(1.0, 0.58, 0.38) * dusk * (0.14 + 0.5 * rim);

    vec3 day = mix(vec3(0.13, 0.52, 0.47), vec3(0.6, 0.91, 0.85), light) * (0.55 + 0.45 * relief);
    day += vec3(1.0, 0.62, 0.42) * dusk * 0.3 + rim * light * 0.12;

    vec3 color = mix(night, day, uDay);
    color += mix(vec3(0.4, 0.95, 0.85), vec3(0.3, 0.3, 0.25), uDay)
      * pulseRing(vUnit, uPulseOrigin, uPulseAge) * 0.45;

    gl_FragColor = vec4(min(color, 1.0) * alpha, alpha);
  }
`

export const shellVertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform float uWater;
  uniform vec3 uPointer;
  uniform float uPointerPower;
  uniform float uPulseAge;
  uniform vec3 uPulseOrigin;
  attribute float aSeed;
  varying float vAlpha;
  varying float vHeat;
  ${shared}

  void main() {
    vec3 unit = spin(position, uTime * 0.05);
    vec3 center = modelMatrix[3].xyz;

    // Slow currents lift strands of points off the surface.
    float current = smoothstep(0.6, 0.86, noise(position * 3.2 + vec3(0.0, uTime * 0.14, 0.0)));
    float lift = 0.012 + current * 0.12 * aSeed;

    // Points spiral in from a wide cloud when the page opens.
    float settle = 1.0 - pow(1.0 - clamp(uIntro * 1.5 - aSeed * 0.5, 0.0, 1.0), 3.0);
    vec3 path = spin(unit, (1.0 - settle) * (1.2 + aSeed));
    vec3 world = center + path * uScale * mix(1.6 + aSeed * 2.0, 1.0 + lift, settle);

    // The pointer pushes nearby points outwards, and pulses roll through.
    float push = uPointerPower * (1.0 - smoothstep(0.0, uScale * 0.55, distance(world.xy, uPointer.xy)));
    float pulse = pulseRing(unit, uPulseOrigin, uPulseAge);
    world += unit * uScale * (push * (0.05 + 0.26 * aSeed) + pulse * (0.03 + 0.15 * aSeed));

    vec4 view = viewMatrix * vec4(world, 1.0);
    vec3 normal = normalize((viewMatrix * vec4(unit, 0.0)).xyz);
    float facing = smoothstep(-0.05, 0.4, dot(normal, normalize(-view.xyz)));

    vHeat = max(max(push, pulse), current * 0.7);
    vAlpha = mix(0.5, facing, settle) * (0.14 + 0.46 * aSeed + 0.55 * vHeat);
    vAlpha *= 1.0 - min(inGap(unit.y, 0.002), 1.0) * settle;
    vAlpha *= smoothstep(0.0, 0.15, uIntro) * smoothstep(uWater - 0.05, uWater + 0.1, world.y);

    gl_PointSize = uPixelRatio * (0.8 + 1.3 * aSeed + 1.5 * vHeat) * (12.0 / -view.z);
    gl_Position = projectionMatrix * view;
  }
`

/** Two streams circling the moon. Here position is angle, radius, height. */
export const orbitVertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform float uWater;
  attribute float aSeed;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    float turn = position.x / 6.2831853;
    float angle = position.x + uTime * 0.12;
    float radius = uScale * (1.3 + position.y * 0.06) * mix(1.5, 1.0, smoothstep(0.0, 1.0, uIntro));

    vec3 p = vec3(cos(angle) * radius, position.z * uScale * 0.03, sin(angle) * radius);
    float tilt = 0.36;
    p = vec3(p.x * cos(tilt) - p.y * sin(tilt), p.x * sin(tilt) + p.y * cos(tilt), p.z);
    p.y += p.z * 0.16;
    vec3 world = modelMatrix[3].xyz + p;

    // Each stream has a bright head and a long fading tail.
    float tail = fract(turn * 2.0 - uTime * 0.09);
    vHeat = pow(tail, 9.0);
    vAlpha = (0.05 + 0.75 * tail * tail * tail) * (0.3 + 0.7 * aSeed) * smoothstep(0.5, 1.0, uIntro);
    vAlpha *= smoothstep(uWater, uWater + 0.3, world.y);

    vec4 view = viewMatrix * vec4(world, 1.0);
    gl_PointSize = uPixelRatio * (0.9 + 1.1 * aSeed + 1.6 * vHeat) * (12.0 / -view.z);
    gl_Position = projectionMatrix * view;
  }
`

export const waterVertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform float uSpread;
  uniform vec3 uMoon;
  attribute float aSeed;
  varying float vAlpha;
  varying float vHeat;
  ${shared}

  void main() {
    vec3 p = position * vec3(uSpread, 1.0, 1.0);
    float t = uTime * 0.6;
    p.y += sin(p.x * 0.9 + t) * 0.08
      + sin(p.z * 1.7 - t * 1.4 + p.x * 0.35) * 0.1
      + (noise(vec3(p.x * 0.8, p.z * 0.8, t * 0.6)) - 0.5) * 0.3;

    // The moon's reflection: a path of light from the horizon to the viewer.
    float along = clamp((p.z - uMoon.z) / (cameraPosition.z - uMoon.z), 0.0, 1.0);
    float path = mix(uMoon.x, cameraPosition.x, along);
    float away = (p.x - path) / (uScale * mix(0.9, 0.45, along));
    float shimmer = noise(vec3(p.x * 1.6, p.z * 5.0 - t * 2.2, t));
    float glow = exp(-away * away) * smoothstep(0.32, 0.72, shimmer);

    vec4 view = viewMatrix * vec4(p, 1.0);
    vHeat = glow;
    vAlpha = (0.12 + 0.2 * aSeed + 0.9 * glow) * uIntro;
    vAlpha *= smoothstep(-26.0, -13.0, view.z) * (1.0 - smoothstep(-3.2, -1.2, view.z));

    gl_PointSize = uPixelRatio * (1.2 + 0.9 * aSeed + 1.4 * glow) * (9.0 / -view.z);
    gl_Position = projectionMatrix * view;
  }
`

export const starVertex = /* glsl */ `
  uniform float uTime;
  uniform float uIntro;
  uniform float uDay;
  uniform float uPixelRatio;
  uniform float uSpread;
  attribute float aSeed;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    vHeat = 0.4;
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.5 + aSeed) + aSeed * 40.0);
    vAlpha = uIntro * (1.0 - uDay) * (0.15 + 0.5 * aSeed) * twinkle;
    gl_PointSize = uPixelRatio * (0.8 + 1.5 * aSeed * aSeed);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * vec3(uSpread, 1.0, 1.0), 1.0);
  }
`

/**
 * Soft round points. At night they add light to what is behind them, by day
 * they cover it like ink, so the alpha they write goes from 0 to full.
 */
export const pointFragment = /* glsl */ `
  uniform float uDay;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    float disc = 1.0 - smoothstep(0.12, 0.5, length(gl_PointCoord - 0.5));
    float alpha = clamp(disc * vAlpha, 0.0, 1.0);
    float heat = clamp(vHeat, 0.0, 1.0);
    vec3 night = mix(vec3(0.36, 0.8, 0.73), vec3(0.88, 1.0, 0.96), heat);
    vec3 day = mix(vec3(0.1, 0.5, 0.46), vec3(0.0, 0.3, 0.28), heat);
    gl_FragColor = vec4(mix(night, day, uDay) * alpha, alpha * uDay);
  }
`
