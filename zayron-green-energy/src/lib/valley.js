import { helicalTurbine } from "./helical";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Orthographic landscape. The focal plane projects 32 units across the panorama.
export function createLandscape(host) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  // Only stationary scenery casts shadows, so a weather change needs just one shadow pass.
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-16, 16, 6, -6, 0.1, 90);
  const sky = new T.HemisphereLight(0xf0fbff, 0xa4c1b0, 1.68);
  const sun = new T.DirectionalLight(0xfff4d6, 2.25);
  sun.position.set(-9, 15, -5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -20,
    right: 20,
    bottom: -20,
    top: 20,
    near: 0.1,
    far: 54,
  });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.024;
  sun.shadow.bias = -0.00032;
  const fill = new T.DirectionalLight(0xd1f2ff, 0.79);
  fill.position.set(-1, 4, 9);
  scene.add(sun, sky, fill);

  const ground = new T.Group();
  const moving = new T.Group();
  scene.add(ground, moving);
  const rotors = [],
    pulses = [];
  let seed = 5349;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (list) => list[Math.floor(random() * list.length)];
  const v = (x, y, z) => new T.Vector3(x, y, z);
  const PI = Math.PI;
  const white = 0xf8f8ef,
    blue = 0x224a6b,
    metal = 0x9db4bb,
    green = 0x009873;
  const materials = new Map();
  const unit = new T.BoxGeometry();
  const foliage = new T.IcosahedronGeometry(1, 0);
  const oval = new T.SphereGeometry(1, 12, 8);
  function group(x, y, z, angle = 0, parent = ground) {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = angle;
    parent.add(g);
    return g;
  }
  function mesh(parent, geometry, paint, x = 0, y = 0, z = 0) {
    if (!paint.isMaterial && !materials.has(paint))
      materials.set(paint, new T.MeshLambertMaterial({ color: paint }));
    const m = new T.Mesh(
      geometry,
      paint.isMaterial ? paint : materials.get(paint),
    );
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function box(p, c, x, y, z, w, h, d, r = 0) {
    const m = mesh(
      p,
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : unit,
      c,
      x,
      y,
      z,
    );
    if (!r) m.scale.set(w, h, d);
    return m;
  }
  const cyl = (p, c, x, y, z, a, b, h, n = 12) =>
    mesh(p, new T.CylinderGeometry(a, b, h, n), c, x, y, z);
  function dot(p, c, x, y, z, w, h = w, d = w, geometry = oval) {
    const m = mesh(p, geometry, c, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function beam(p, c, start, end, r) {
    const a = v(...start),
      b = v(...end);
    const m = cyl(p, c, 0, 0, 0, r, r, a.distanceTo(b), 6);
    m.position.copy(a).lerp(b, 0.5);
    m.quaternion.setFromUnitVectors(v(0, 1, 0), b.sub(a).normalize());
  }
  function texture(w, h, draw) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  // Sloped pasture at the back, a level construction area, then the road verge.
  function elevation(x, z) {
    return (
      Math.max(0, -z - 1) *
        (0.046 + 0.029 * Math.sin(x * 0.63) + 0.025 * Math.cos(x * 0.94)) +
      Math.max(0, z - 11) * (0.085 + 0.045 * Math.sin(x * 0.92))
    );
  }
  const roadZ = (x) => 10.52 - 0.006 * x * x + 0.6 * Math.sin(x * 0.39);
  const field = new T.MeshLambertMaterial({
    map: texture(1536, 1024, (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "#a4ce67");
      gradient.addColorStop(0.3, "#94c851");
      gradient.addColorStop(0.63, "#7bbc43");
      gradient.addColorStop(1, "#56a338");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 100; i++) {
        ctx.fillStyle = pick(["#14663216", "#b7de6928", "#f9eb811a"]);
        ctx.beginPath();
        ctx.ellipse(
          random() * w,
          random() * h,
          40 + random() * 210,
          10 + random() * 50,
          -0.08,
          0,
          PI * 2,
        );
        ctx.fill();
      }
      for (let i = 0; i < 65000; i++) {
        ctx.fillStyle = pick(["#f7fcaa28", "#41872923", "#ffef9c23"]);
        ctx.fillRect(
          random() * w,
          random() * h,
          1 + random() * 4,
          1 + random() * 3,
        );
      }
      ctx.scale(w / 38, h / 24);
      ctx.translate(19, 7);
      for (const [color, width] of [
        ["#cbd8b4", 2.22],
        ["#617787", 1.89],
        ["#f3f3d9", 0.062],
      ]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (width < 1) ctx.setLineDash([0.66, 0.57]);
        ctx.beginPath();
        for (let x = -20; x <= 20; x += 0.1) ctx.lineTo(x, roadZ(x));
        ctx.stroke();
      }
    }),
  });
  const terrain = new T.PlaneGeometry(38, 24, 112, 52).rotateX(-PI / 2);
  const pos = terrain.attributes.position;
  const grass = mesh(scene, terrain, field, 0, 0, 5);
  // Depth offset places the plane between z=-7 and z=17.
  for (let i = 0; i < pos.count; i++)
    pos.setY(i, elevation(pos.getX(i), pos.getZ(i) + 5));
  terrain.computeVertexNormals();
  grass.receiveShadow = true;

  const shade = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: texture(64, 64, (ctx) => {
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#0b49367f");
      g.addColorStop(1, "#0e442900");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }),
  });
  const plane = new T.PlaneGeometry(1, 1).rotateX(-PI / 2);
  function shadow(p, w, d, y = 0.015) {
    mesh(p, plane, shade, 0, y, 0).scale.set(w, 1, d);
  }
  function tree(x, z, s) {
    const p = group(x, elevation(x, z) - 0.045, z, random() * PI);
    const c = pick([
      0x126c59, 0x25824b, 0x45983b, 0x70af31, 0x23734a, 0x538f26,
    ]);
    cyl(p, 0x80503b, 0, 0.33 * s, 0, 0.049 * s, 0.085 * s, s * 0.68, 6);
    if (random() < 0.41) {
      cyl(p, c, 0, s * 0.92, 0, 0.012 * s, s * 0.36, s * 1.39, 8);
      cyl(p, c, 0, s * 1.32, 0, 0.01 * s, s * 0.265, s, 8);
    } else {
      dot(p, c, 0, 0.87 * s, 0, 0.47 * s, 0.69 * s, 0.49 * s, foliage);
      dot(p, c, 0.28 * s, 0.68 * s, 0, 0.34 * s, 0.39 * s, 0.36 * s, foliage);
      dot(
        p,
        c,
        -0.24 * s,
        0.76 * s,
        0.03 * s,
        0.35 * s,
        0.48 * s,
        0.35 * s,
        foliage,
      );
    }
    shadow(p, 1.86 * s, 1.48 * s, 0.062);
  }
  for (let x = -18; x < 18; x += 0.18 + random() * 0.28)
    tree(x, -5.8 + random() * 0.9, 0.23 + random() * 0.48);
  for (const [start, end, z, size] of [
    [-18, -10, -2, 1.15],
    [-9, -6.1, -3.1, 0.66],
    [-3.3, -1.9, -2.8, 0.6],
    [1.5, 3, -2, 0.71],
    [6, 8, -1.8, 0.9],
    [10.3, 18, -0.8, 1.22],
    [-18, -14.4, 4, 1.7],
    [13.4, 18, 5, 1.53],
    [5.1, 6.3, 3.7, 0.82],
    [-5.2, -4, 7.4, 0.67],
  ]) {
    for (let x = start; x <= end; x += 0.38 + random() * 0.6)
      tree(x, z + random() * 0.8, (0.58 + random() * 0.72) * size);
  }
  for (let x = -19; x < 19; x += 0.32 + random() * 0.65) {
    const z = roadZ(x) + 1.62 + random() * 1.55;
    tree(x, z, 0.34 + random() * 0.64 + (Math.abs(x) > 12 ? 0.58 : 0));
  }
  for (let i = 0; i < 460; i++) {
    const x = random() * 35 - 17.5,
      z = random() * 18 - 6;
    if (Math.abs(z - roadZ(x)) < 1.27 || (z > 0 && z < 8 && Math.abs(x) < 13))
      continue;
    const y = elevation(x, z);
    const s = 0.034 + random() * 0.08;
    dot(
      ground,
      pick([0xe9d750, 0xfffabf, 0x76ac28, 0x499831]),
      x,
      y + 0.015,
      z,
      s,
      0.66 * s,
      s,
      foliage,
    );
  }

  // Use the film's vertical-axis rotor. The stationary world is batched separately.
  function turbine(x, z, h, r, phase) {
    const { base, rotor } = helicalTurbine(r, h);
    base.position.set(x, elevation(x, z), z);
    moving.add(base);
    const foot = group(x, elevation(x, z), z);
    cyl(foot, white, 0, 0.038, 0, r * 0.54, r * 0.65, 0.14);
    cyl(foot, green, 0, 0.29, 0, r * 0.186, r * 0.197, 0.38);
    shadow(foot, 2.28, 1.68, 0.068);
    rotors.push({ rotor, phase, speed: 1.32 + 0.26 / r });
  }
  turbine(-0.21, -3.7, 1.81, 0.69, 0.62);
  turbine(4.26, -1.9, 2.18, 0.88, -0.26);
  turbine(9.38, -3.5, 1.86, 0.74, 1.21);
  turbine(13.8, -4.1, 1.59, 0.58, 0.37);

  const pv = new T.MeshLambertMaterial({
    map: texture(768, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#122f6e");
      g.addColorStop(0.45, "#1f5795");
      g.addColorStop(0.6, "#245999");
      g.addColorStop(1, "#113467");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 48; i++) {
        ctx.fillStyle = i % 6 ? "#a2d9ff63" : "#b6daf4";
        ctx.fillRect(16 * i, 0, i % 6 ? 1.5 : 5, h);
        if (i < 16) ctx.fillRect(0, 16 * i, w, i % 8 ? 1.25 : 4);
      }
    }),
  });
  function panel(parent, x, y, z, w, d, pitch) {
    const rack = group(x, y, z, 0, parent);
    rack.rotation.x = pitch;
    box(rack, white, 0, 0, 0, w, 0.077, d);
    box(rack, pv, 0, 0.045, 0, w - 0.053, 0.022, d - 0.05);
  }
  const farm = group(-9.3, 0, 4.15, 0.145);
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      const row = group(i * 3.42, 0, j * 2.44, 0, farm);
      for (const x of [-1.2, 1.2]) {
        box(row, blue, x, 0.39, 0, 0.077, 0.78, 0.086);
        box(row, white, x, 0.08, 0, 0.29, 0.16, 0.37);
      }
      shadow(row, 4.94, 2.62);
      panel(row, 0, 0.74, 0, 3.22, 1.19, 0.37);
    }

  const windowLight = new T.MeshBasicMaterial({ color: 0x51839a });
  function house(x, z, s, roof, angle) {
    const p = group(x, 0, z, angle);
    p.scale.setScalar(s);
    shadow(p, 4.7, 3.9);
    box(p, 0xe2ddc4, 0, 0.073, 0, 2.8, 0.145, 2.22);
    box(p, white, 0, 0.78, 0, 2.32, 1.42, 1.86);
    const face = new T.Shape();
    face.moveTo(-1.16, 0);
    face.lineTo(0, 0.84);
    face.lineTo(1.16, 0);
    mesh(
      p,
      new T.ExtrudeGeometry(face, { depth: 1.86, bevelEnabled: false }),
      white,
      0,
      1.48,
      -0.93,
    );
    for (const k of [-1, 1]) {
      box(p, roof, k * 0.654, 1.862, 0, 1.71, 0.119, 2.16).rotation.z =
        -k * 0.623;
      box(p, metal, 0.02, 0.75, 0.944, 1.98, 0.055, 0.026);
      for (const a of [-1, 1]) {
        box(p, blue, k * 1.161, 0.82, a * 0.45, 0.051, 0.69, 0.54);
        box(p, windowLight, k * 1.19, 0.82, a * 0.45, 0.039, 0.575, 0.45);
      }
      box(p, blue, k * 0.735, 0.872, 0.945, 0.605, 0.68, 0.048);
      box(p, windowLight, k * 0.735, 0.872, 0.98, 0.498, 0.57, 0.029);
      box(p, white, k * 0.735, 0.872, 1.013, 0.036, 0.576, 0.03);
    }
    box(p, 0x885844, 0, 0.65, 0.978, 0.48, 1.09, 0.064);
    box(p, metal, 0, 0.1, 1.18, 0.75, 0.2, 0.5);
    box(p, white, 0.63, 2.01, -0.52, 0.28, 0.64, 0.32);
    box(p, roof, 0.63, 2.31, -0.52, 0.34, 0.1, 0.38);
    dot(p, windowLight, 0, 1.73, 0.935, 0.146, 0.146, 0.02);
    for (let i = 0; i < 5; i++)
      dot(
        p,
        0x528f31,
        -1.38,
        0.25,
        -0.77 + i * 0.39,
        0.29,
        0.38,
        0.31,
        foliage,
      );
  }
  house(12.1, 2.1, 1.06, 0x395678, -0.29);
  house(7.71, 2.17, 0.82, 0xe78744, -0.4);
  house(10.39, 5.34, 1.13, 0xc3582e, -0.57);
  house(13.35, 6.15, 0.84, 0x325575, -0.17);
  tree(10.36, 2, 1.13);
  tree(12.25, 6.63, 0.85);
  tree(8.17, 5.35, 0.94);
  tree(7.52, 6.79, 0.6);
  tree(14.95, 7.48, 1.38);

  function bolt(parent, x, y, z, scale) {
    const shape = new T.Shape();
    shape.moveTo(0.06, 0.6);
    shape.lineTo(-0.35, -0.06);
    shape.lineTo(-0.04, -0.06);
    shape.lineTo(-0.13, -0.63);
    shape.lineTo(0.37, 0.12);
    shape.lineTo(0.068, 0.12);
    const icon = mesh(
      parent,
      new T.ShapeGeometry(shape),
      new T.MeshBasicMaterial({ color: 0xffc127 }),
      x,
      y,
      z,
    );
    icon.scale.setScalar(scale);
  }
  // Two air-cooled storage modules and a central hybrid inverter.
  const leds = new T.MeshBasicMaterial({ color: 0x4bffbb });
  const battery = group(-1.37, 0, 5.6, -0.27);
  shadow(battery, 5.9, 3);
  box(battery, 0xd5d9ce, 0, 0.078, 0, 3.77, 0.15, 1.85, 0.045);
  box(battery, white, 0, 0.816, 0, 3.48, 1.42, 1.54, 0.076);
  box(battery, green, 0, 1.365, 0.77, 3.42, 0.121, 0.05);
  for (const k of [-1, 1]) {
    cyl(battery, metal, k * 0.92, 1.54, 0, 0.505, 0.505, 0.047, 24);
    cyl(battery, blue, k * 0.92, 1.57, 0, 0.439, 0.439, 0.037, 24);
    for (let j = -4; j <= 4; j++) {
      box(
        battery,
        metal,
        k * 0.92,
        1.598,
        j * 0.083,
        Math.sqrt(0.19 - j * j * 0.0069) * 2,
        0.016,
        0.03,
      );
      box(
        battery,
        metal,
        k * 1.186 + j * 0.106,
        0.771,
        0.774,
        0.039,
        1.036,
        0.041,
      );
      box(battery, blue, k * 1.746, 0.82 + j * 0.091, 0, 0.022, 0.052, 1.105);
    }
  }
  box(battery, blue, 0, 0.773, 0.797, 1.206, 1.02, 0.05, 0.02);
  bolt(battery, -0.25, 0.769, 0.83, 0.58);
  for (let i = 0; i < 4; i++)
    box(battery, leds, 0.273, 0.522 + i * 0.164, 0.843, 0.267, 0.096, 0.027);
  const inverter = group(-1.31, 0, 0.16, -0.26);
  shadow(inverter, 2.65, 1.72);
  box(inverter, metal, 0, 0.09, 0, 1.89, 0.18, 1.36);
  box(inverter, white, 0, 0.686, 0, 1.52, 1.151, 0.99, 0.053);
  box(inverter, green, 0, 1.178, 0, 1.541, 0.125, 1.02);
  box(inverter, blue, -0.318, 0.735, 0.503, 0.562, 0.56, 0.047);
  for (let k = 0; k < 4; k++)
    box(inverter, blue, 0.331, 0.532 + 0.125 * k, 0.506, 0.454, 0.061, 0.037);
  box(inverter, leds, -0.309, 0.777, 0.53, 0.378, 0.115, 0.027);

  // Transmission lines on the ridge.
  function pylon(x, z, s) {
    const tower = group(x, elevation(x, z), z, -0.15);
    tower.scale.setScalar(s);
    for (let k of [-1, 1]) {
      for (let l of [-1, 1])
        beam(
          tower,
          blue,
          [k * 0.64, 0, l * 0.33],
          [k * 0.124, 2.64, l * 0.12],
          0.037,
        );
      for (let j = 0; j < 4; j++)
        beam(
          tower,
          blue,
          [k * (0.64 - j * 0.129), j * 0.66, 0.15],
          [-k * (0.51 - j * 0.129), (j + 1) * 0.66, 0.15],
          0.022,
        );
      beam(tower, blue, [k * 0.127, 2.64, 0], [0, 3.23, 0], 0.042);
      beam(tower, blue, [k * 0.335, 1.66, 0], [k * 1.12, 2.11, 0], 0.032);
    }
    for (const h of [2.11, 2.71]) box(tower, blue, 0, h, 0, 2.33, 0.075, 0.16);
  }
  pylon(-5.23, -2.38, 0.9);
  pylon(-12.35, -3.21, 0.69);
  for (const xOff of [-0.92, 0.92])
    for (const top of [1.9, 2.44]) {
      const line = new T.QuadraticBezierCurve3(
        v(-12.35 + xOff * 0.76, elevation(-12.35, -3.21) + top * 0.77, -3.21),
        v(-9, top - 1, -2.76),
        v(-5.23 + xOff, elevation(-5.23, -2.38) + top, -2.38),
      );
      mesh(ground, new T.TubeGeometry(line, 25, 0.012, 4), blue);
    }

  function car(parent, paint) {
    box(parent, paint, 0, 0.437, 0, 2.18, 0.544, 1.04, 0.17);
    box(parent, blue, -0.077, 0.76, 0, 1.36, 0.595, 0.942, 0.21);
    box(parent, paint, -0.108, 1.009, 0, 1.092, 0.129, 0.846, 0.064);
    for (const k of [-1, 1]) {
      box(parent, paint, -0.12, 0.825, k * 0.469, 0.076, 0.38, 0.033);
      box(
        parent,
        0xfff2b7,
        1.064,
        0.506,
        k * 0.325,
        0.076,
        0.143,
        0.244,
        0.034,
      );
      box(
        parent,
        0xc94221,
        -1.064,
        0.517,
        k * 0.328,
        0.064,
        0.166,
        0.235,
        0.03,
      );
      for (const a of [-1, 1]) {
        cyl(
          parent,
          0x142f3c,
          0.687 * k,
          0.267,
          0.47 * a,
          0.252,
          0.252,
          0.15,
          18,
        ).rotation.x = PI / 2;
        cyl(
          parent,
          white,
          0.687 * k,
          0.267,
          0.552 * a,
          0.129,
          0.129,
          0.03,
          12,
        ).rotation.x = PI / 2;
      }
    }
  }
  // A commercial building and a workshop share the distribution connection.
  const site = group(3.5, 0, 6.22, -0.34);
  shadow(site, 5.65, 3.93);
  box(site, 0xd3dccb, 0, 0.067, 0, 4.18, 0.13, 2.83, 0.07);
  box(site, white, -0.93, 1.26, -0.16, 1.47, 2.26, 1.71, 0.034);
  box(site, blue, -0.93, 2.42, -0.16, 1.58, 0.097, 1.8);
  box(site, metal, -0.89, 2.53, -0.17, 0.77, 0.19, 0.67);
  for (let k = 0; k < 3; k++) {
    box(site, windowLight, -0.93, 0.96 + 0.55 * k, 0.704, 1.29, 0.33, 0.02);
    box(site, windowLight, -0.188, 0.96 + 0.55 * k, -0.15, 0.027, 0.33, 1.41);
  }
  for (let k = -2; k <= 2; k++)
    box(site, blue, -0.93 + k * 0.26, 1.536, 0.731, 0.024, 1.64, 0.021);
  box(site, blue, -0.91, 0.413, 0.709, 0.47, 0.596, 0.045);
  box(site, white, 0.882, 0.724, -0.135, 1.99, 1.195, 1.77);
  box(site, blue, 0.882, 1.33, -0.135, 2.13, 0.117, 1.89);
  for (let i = 0; i < 2; i++) {
    box(site, windowLight, 0.419 + i * 0.93, 0.695, 0.759, 0.74, 0.85, 0.031);
    box(site, green, 0.419 + i * 0.93, 1.137, 0.819, 0.836, 0.065, 0.158);
  }
  panel(site, 0.846, 1.5, -0.185, 1.72, 1.31, 0.171);
  tree(5.32, 8.13, 0.67);
  tree(1.36, 7.58, 0.53);
  const traffic = group(0, 0, 0, 0, moving);
  traffic.scale.setScalar(0.757);
  shadow(traffic, 3.53, 1.96, 0.044);
  car(traffic, 0xf58b22);

  // Batch by material, avoiding a draw call per tree, support or solar cell.
  const batches = new Map(),
    sources = new Set();
  ground.updateMatrixWorld(true);
  ground.traverse((m) => {
    if (!m.isMesh) return;
    if (!batches.has(m.material)) batches.set(m.material, []);
    const piece = m.geometry.index
      ? m.geometry.toNonIndexed()
      : m.geometry.clone();
    piece.deleteAttribute("uv1");
    piece.applyMatrix4(m.matrixWorld);
    batches.get(m.material).push(piece);
    sources.add(m.geometry);
  });
  scene.remove(ground);
  for (const [paint, parts] of batches) {
    const batch = mesh(scene, mergeGeometries(parts), paint);
    batch.castShadow = batch.receiveShadow = !paint.isMeshBasicMaterial;
    for (const part of parts) part.dispose();
  }
  batches.clear();
  ground.clear();
  for (const geometry of sources)
    if (geometry !== unit && geometry !== oval && geometry !== plane)
      geometry.dispose();
  sources.clear();

  // Color-coded current on the ground, with direction reversed when the battery discharges.
  function wire(kind, colour, points, count) {
    const path = new T.CatmullRomCurve3(
      points.map(([x, z]) => v(x, elevation(x, z) + 0.096, z)),
      false,
      "catmullrom",
      0.23,
    );
    const g = new T.Group();
    scene.add(g);
    mesh(
      g,
      new T.TubeGeometry(path, 60, 0.061, 7),
      new T.MeshBasicMaterial({ color: colour }),
    );
    mesh(
      g,
      new T.TubeGeometry(path, 60, 0.019, 6).translate(0, 0.057, 0),
      new T.MeshBasicMaterial({ color: 0xfcffcf }),
    );
    const sparks = [];
    const center = new T.MeshBasicMaterial({ color: 0xffffff });
    const aura = new T.MeshBasicMaterial({
      color: colour,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    for (let i = 0; i < count; i++) {
      const spark = group(0, 0, 0, 0, g);
      dot(spark, center, 0, 0, 0, 0.124);
      dot(spark, aura, 0, 0, 0, 0.205);
      sparks.push(spark);
    }
    pulses.push({ kind, g, path, sparks });
  }
  wire(
    "solar",
    0xffb000,
    [
      [-4.89, 4.18],
      [-3.74, 4.18],
      [-3.44, 3.84],
      [-3.44, 0.52],
      [-3.1, 0.18],
      [-1.31, 0.18],
    ],
    2,
  );
  wire(
    "wind",
    0x00cadf,
    [
      [9.38, -3.5],
      [9.38, -1.21],
      [9.12, -0.88],
      [4.26, -0.88],
      [0.38, -0.88],
      [0.07, -0.54],
      [0.07, 0.09],
      [-1.31, 0.09],
    ],
    4,
  );
  wire(
    "wind",
    0x00cadf,
    [
      [4.26, -1.9],
      [4.26, -0.88],
    ],
    1,
  );
  wire(
    "wind",
    0x00cadf,
    [
      [-0.21, -3.7],
      [-0.21, -1.21],
      [0.07, -0.88],
    ],
    1,
  );
  wire(
    "storage",
    0x009462,
    [
      [-1.34, 0.63],
      [-1.34, 5.63],
    ],
    2,
  );
  wire(
    "delivery",
    0x009462,
    [
      [-0.63, 0.22],
      [0.93, 0.22],
      [1.37, 0.61],
      [1.37, 2.23],
      [1.74, 2.61],
      [4.27, 2.61],
      [4.59, 2.22],
      [4.59, 0.39],
      [4.91, 0.14],
      [7.86, 0.14],
      [8.23, 0.53],
      [8.23, 1.92],
    ],
    5,
  );
  wire(
    "workshop",
    0x009462,
    [
      [2.43, 2.61],
      [2.43, 6.53],
    ],
    1,
  );

  const canvas = renderer.domElement;
  host.appendChild(canvas);
  let elapsed = 0,
    spin = 0,
    previous = 0,
    frame = 0,
    playing = false,
    weather;
  let tilt = 0,
    pan = 0,
    drag;
  const origin = v(0, 0, -1 / 0.42);
  const points = {
    solar: v(-9.9, 1.06, 2.05),
    wind: v(4.26, 2.04, -1.9),
    hybrid: v(-1.31, 1.28, 0.16),
    storage: v(-2.4, 1.56, 5.6),
    grid: v(10.31, 2.49, 5.3),
  };
  function projectPins() {
    camera.updateMatrixWorld();
    for (const [name, anchor] of Object.entries(points)) {
      const p = anchor.clone().project(camera);
      host.parentElement.style.setProperty(
        "--" + name + "-x",
        (p.x + 1) * 50 + "%",
      );
      host.parentElement.style.setProperty(
        "--" + name + "-y",
        (1 - p.y) * 50 + "%",
      );
    }
  }
  function draw() {
    const pitch = Math.asin(0.42) + tilt;
    camera.position
      .copy(origin)
      .add(
        v(
          Math.sin(pan) * Math.cos(pitch),
          Math.sin(pitch),
          Math.cos(pan) * Math.cos(pitch),
        ).multiplyScalar(40),
      );
    camera.lookAt(origin);
    for (const { rotor, phase, speed } of rotors)
      rotor.rotation.y = phase - spin * speed;
    const x = ((elapsed * 2.32 + 11) % 38) - 19,
      z = roadZ(x);
    traffic.position.set(x, elevation(x, z) + 0.042, z);
    traffic.rotation.y = -Math.atan(0.234 * Math.cos(0.39 * x) - 0.012 * x);
    for (const { kind, path, sparks } of pulses) {
      const sign = kind === "storage" && weather === "evening" ? -1 : 1;
      const distance =
        kind === "wind"
          ? spin * 2.3
          : elapsed * (kind === "solar" && weather === "windy" ? 0.88 : 2.1);
      sparks.forEach((spark, i) => {
        const progress = (distance / path.getLength() + i / sparks.length) % 1;
        spark.position.copy(
          path.getPointAt(sign < 0 ? 1 - progress : progress),
        );
      });
    }
    renderer.render(scene, camera);
  }
  function tick(now) {
    if (!playing) return;
    frame = requestAnimationFrame(tick);
    if (now - previous < 1000 / 36) return;
    const dt = previous ? Math.min((now - previous) / 1000, 0.1) : 0;
    previous = now;
    elapsed += dt;
    spin += dt * { sunny: 1.08, windy: 2.44, evening: 0.79 }[weather];
    draw();
  }
  function resize() {
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    if (weather) draw();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();
  // Limit the orbit so every technology stays in the landscape.
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, pan, tilt];
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    pan = T.MathUtils.clamp(
      drag[2] - (e.clientX - drag[0]) * 0.0017,
      -0.16,
      0.16,
    );
    tilt = T.MathUtils.clamp(
      drag[3] + (e.clientY - drag[1]) * 0.0011,
      -0.065,
      0.065,
    );
    draw();
    projectPins();
  };
  canvas.onlostpointercapture = () => {
    drag = undefined;
  };
  canvas.ondblclick = () => {
    pan = tilt = 0;
    draw();
    projectPins();
  };
  return {
    update(mode, running) {
      const night = mode === "evening",
        windy = mode === "windy";
      if (weather !== mode) {
        weather = mode;
        sky.color.set(night ? 0x9db6ff : 0xf0fbff);
        sky.groundColor.set(night ? 0x5c699c : 0xa4c1b0);
        sky.intensity = night ? 1.05 : windy ? 1.97 : 1.68;
        sun.color.set(night ? 0xffaf78 : windy ? 0xd4efff : 0xfff4d6);
        sun.intensity = night ? 0.58 : windy ? 1.02 : 2.25;
        fill.intensity = night ? 0.24 : 0.79;
        renderer.shadowMap.needsUpdate = true;
        windowLight.color.set(night ? 0xffdb70 : 0x51839a);
        pv.emissive.set(night ? 0x000000 : windy ? 0x0a1834 : 0x122953);
        for (const { kind, g } of pulses)
          g.visible = kind !== "solar" || !night;
      }
      cancelAnimationFrame(frame);
      previous = 0;
      playing = running;
      draw();
      if (playing) frame = requestAnimationFrame(tick);
    },
    destroy() {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      const assets = new Set();
      scene.traverse((m) => {
        if (m.isMesh) {
          assets.add(m.geometry);
          assets.add(m.material);
          if (m.material.map) assets.add(m.material.map);
        }
      });
      for (const asset of assets) asset.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
