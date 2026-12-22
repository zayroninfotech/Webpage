import { helicalTurbine } from "./helical";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export function renderSite(host) {
  const R = new T.WebGLRenderer({ antialias: true, alpha: false });
  R.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  host.appendChild(R.domElement);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 16 / 9, 0.1, 160);
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  scene.background = new T.Color(0xdaf3ef);
  const base = new T.Group();
  scene.add(base);
  const key = new T.DirectionalLight(0xfff1da, 2.25);
  key.position.set(-6, 12, 5);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -11,
    right: 11,
    top: 11,
    bottom: -11,
    near: 0.3,
    far: 42,
  });
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.013;
  key.shadow.bias = -0.00018;
  scene.add(new T.HemisphereLight(0xecfaff, 0xbac1b0, 1.71), key);
  const rim = new T.DirectionalLight(0xdaebff, 1.1);
  rim.position.set(2, 4, -6);
  scene.add(rim);
  let seed = 1234;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mats = new Map();
  function obj(g, c, x, y, z, p = base) {
    if (!mats.has(c))
      mats.set(
        c,
        typeof c === "object"
          ? c
          : new T.MeshStandardMaterial({ color: c, roughness: 0.65 }),
      );
    const m = new T.Mesh(g, mats.get(c));
    m.position.set(x, y, z);
    p.add(m);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  const box = (x, y, z, w, h, d, c, r = 0, p) =>
    obj(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
      p,
    );
  const cylinder = (x, y, z, r1, r2, h, c, p) =>
    obj(new T.CylinderGeometry(r1, r2, h, 24), c, x, y, z, p);
  const white = 0xf3f8f7,
    green = 0x12a764,
    dark = 0x163954,
    road = 0x445c6c;
  function texture(n, draw) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = n;
    draw(cv.getContext("2d"), n);
    const t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  const shade = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: texture(128, (c) => {
      let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(5,41,42,.50)");
      g.addColorStop(0.65, "rgba(5,41,42,.12)");
      g.addColorStop(1, "rgba(5,41,42,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  });
  function ao(x, z, w, d, y = 0.007) {
    const m = obj(new T.PlaneGeometry(w, d), shade, x, y, z);
    m.rotation.x = -Math.PI / 2;
    m.castShadow = m.receiveShadow = false;
  }
  const grass = new T.MeshStandardMaterial({
    map: texture(1024, (c, n) => {
      c.fillStyle = "#89c65b";
      c.fillRect(0, 0, n, n);
      for (let i = 0; i < 43000; i++) {
        c.fillStyle = rand() > 0.5 ? "#ffffac25" : "#38853e26";
        c.fillRect(rand() * n, rand() * n, 1 + rand() * 4, 1 + rand() * 4);
      }
    }),
  });
  box(0, -1.05, 0, 190, 0.2, 190, 0xbfdedb);
  box(0, -0.54, 0, 15, 0.79, 10, 0xf2f8f3, 0.25);
  box(0, -0.26, 0, 15.02, 0.25, 10.02, 0x3a8a61, 0.115);
  box(0, -0.115, 0, 15, 0.23, 10, grass, 0.11);
  ao(0, 0, 23, 17, -0.94);
  box(0, 0.01, 0.05, 14.92, 0.05, 1.04, 0xd6dacf);
  box(0, 0.04, 0.05, 14.91, 0.02, 0.9, road);
  for (let z of [-0.35, 0.45]) box(0, 0.053, z, 14.88, 0.008, 0.018, white);
  for (let x = -7.2; x < 7.4; x += 0.45)
    box(x, 0.056, 0.05, 0.22, 0.009, 0.024, white);
  const cell = new T.MeshStandardMaterial({
    map: texture(768, (c, n) => {
      const g = c.createLinearGradient(0, 0, n, n);
      g.addColorStop(0, "#385e9c");
      g.addColorStop(0.46, "#122e60");
      g.addColorStop(1, "#0c3557");
      c.fillStyle = g;
      c.fillRect(0, 0, n, n);
      for (let i = 0; i < 36; i++) {
        c.fillStyle = i % 6 ? "#a1dcf084" : "#f2ffff";
        c.fillRect((i * n) / 36, 0, i % 6 ? 1.35 : 6, n);
        if (i % 2 === 0) c.fillRect(0, (i * n) / 36, n, i % 18 ? 2 : 6);
      }
    }),
    roughness: 0.32,
    metalness: 0.19,
  });
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      let x = -5.5 + i * 3.55,
        z = 1.27 + j * 1.17;
      for (let a of [-1, 1]) {
        box(x + a, 0.27, z, 0.07, 0.54, 0.075, 0x6c8694);
        box(x + a, 0.055, z, 0.26, 0.12, 0.24, white);
      }
      box(x, 0.5, z, 3.25, 0.083, 1, 0xe0f4fa).rotation.x = 0.39;
      box(x, 0.544, z + 0.018, 3.2, 0.017, 0.95, cell).rotation.x = 0.39;
      ao(x, z, 4.7, 1.9);
    }
  const rotors = [];
  function turbine(x, z, h, r, phase) {
    const { base: tower, rotor } = helicalTurbine(r, h);
    tower.position.set(x, 0, z);
    tower.traverse((m) => {
      if (m.isMesh) m.castShadow = m.receiveShadow = true;
    });
    scene.add(tower);
    cylinder(x, 0.07, z, 0.49, 0.59, 0.14, white);
    cylinder(x, 0.37, z, r * 0.186, r * 0.2, 0.46, green);
    ao(x, z, 2.1, 2.1, 0.016);
    rotor.rotation.y = phase;
    rotors.push([rotor, phase]);
  }
  turbine(-5.2, -2.08, 2.04, 0.84, 0.18);
  turbine(0.1, -2.8, 2.26, 0.92, 0.73);
  turbine(5.22, -2.35, 2.09, 0.81, 1.32);
  for (let x of [-2.74, 2.7]) {
    box(x, 0.075, -1.56, 2.1, 0.15, 1.34, 0xe4e9df, 0.06);
    box(x, 0.59, -1.56, 1.93, 0.91, 1.06, white, 0.04);
    for (let k = -0.8; k < 0.87; k += 0.125)
      box(x + k, 0.58, -1.02, 0.032, 0.8, 0.03, 0xaec5c8);
    for (let z = -1.94; z < -1.08; z += 0.09)
      box(x + 0.97, 0.62, z, 0.025, 0.55, 0.04, 0x67838b);
    for (let k of [-0.5, 0.5]) {
      cylinder(x + k, 1.06, -1.56, 0.315, 0.315, 0.05, 0x90acb2);
      cylinder(x + k, 1.09, -1.56, 0.256, 0.256, 0.022, dark);
    }
    box(x, 0.87, -0.985, 1.92, 0.1, 0.06, green);
    ao(x, -1.56, 3.8, 2.6);
  }
  function tree(x, z, size) {
    const c = [0x267751, 0x38884f, 0x68a633, 0x197053, 0x76ab45][
      Math.floor(rand() * 5)
    ];
    cylinder(
      x,
      0.29 * size,
      z,
      0.055 * size,
      0.077 * size,
      0.52 * size,
      0x786041,
    );
    const m = obj(
      new T.IcosahedronGeometry(0.355 * size, 1),
      c,
      x,
      0.72 * size,
      z,
    );
    m.scale.y = 1 + rand();
    m.rotation.y = rand() * 4;
    ao(x, z, size * 1.5, size * 1.5);
  }
  for (let x = -7; x <= 7; x += 0.51 + rand() * 0.21)
    tree(x, -4.32 + rand() * 0.36, 0.6 + rand() * 0.84);
  for (let x of [-6.98, 6.97, -3.9, 1.22, 4.02])
    for (let z = -3.37; z < -0.85; z += 0.63)
      tree(x + rand() * 0.14, z, 0.58 + rand() * 0.6);
  for (let x = -7; x < 7; x += 0.16 + rand() * 0.41)
    tree(x, 4.51 + rand() * 0.18, 0.17 + rand() * 0.33);
  const car = new T.Group();
  scene.add(car);
  box(0, 0.24, 0, 0.97, 0.23, 0.423, white, 0.065, car);
  box(-0.042, 0.403, 0, 0.574, 0.206, 0.376, dark, 0.079, car);
  box(-0.04, 0.498, 0, 0.467, 0.047, 0.36, white, 0.023, car);
  for (let a of [-1, 1]) {
    box(0.475, 0.262, 0.125 * a, 0.035, 0.068, 0.12, 0xffe56c, 0.012, car);
    box(-0.47, 0.262, 0.125 * a, 0.035, 0.074, 0.12, 0xe94c28, 0.01, car);
    for (let b of [-1, 1]) {
      cylinder(
        a * 0.303,
        0.16,
        b * 0.193,
        0.102,
        0.102,
        0.081,
        0x203139,
        car,
      ).rotation.x = Math.PI / 2;
      cylinder(
        a * 0.303,
        0.16,
        b * 0.236,
        0.055,
        0.055,
        0.006,
        white,
        car,
      ).rotation.x = Math.PI / 2;
    }
  }
  // Batch the stationary geometry. Moving parts keep independent transforms.
  base.updateMatrixWorld(true);
  const batches = new Map();
  base.traverse((m) => {
    if (!m.isMesh) return;
    if (!batches.has(m.material)) batches.set(m.material, []);
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    batches.get(m.material).push(g.applyMatrix4(m.matrixWorld));
  });
  scene.remove(base);
  for (const [material, pieces] of batches) {
    const m = new T.Mesh(mergeGeometries(pieces), material);
    m.castShadow = m.receiveShadow = material !== shade;
    scene.add(m);
  }

  let angle = 0.53,
    zoom = 0,
    height = 0.51,
    drag = null,
    frame = 0;
  function draw() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const d = Math.max(30, 42 / camera.aspect) + zoom;
    camera.position.set(
      Math.sin(angle) * Math.cos(height) * d,
      1.22 + Math.sin(height) * d,
      Math.cos(angle) * Math.cos(height) * d,
    );
    camera.lookAt(0, 1.22, 0);
    R.render(scene, camera);
  }
  function resize() {
    R.setSize(host.clientWidth, host.clientHeight);
    draw();
  }
  function move(turn, distance) {
    angle += turn;
    zoom = T.MathUtils.clamp(zoom + distance, -14, 10);
    draw();
  }
  const canvas = R.domElement;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    angle -= (e.clientX - drag[0]) * 0.009;
    height = T.MathUtils.clamp(
      height + (e.clientY - drag[1]) * 0.006,
      0.15,
      1.38,
    );
    drag = [e.clientX, e.clientY];
    draw();
  };
  canvas.onlostpointercapture = () => (drag = null);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let last = 0;
  function animate(t) {
    frame = requestAnimationFrame(animate);
    if (document.hidden || reduce.matches || t - last < 40) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.top > innerHeight || rect.bottom < 0) return;
    last = t;
    for (const [r, a] of rotors) r.rotation.y = a - (t * Math.PI) / 1650;
    draw();
  }
  frame = requestAnimationFrame(animate);
  return {
    move,
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((m) => {
        if (m.isMesh) {
          m.geometry.dispose();
          m.material.map?.dispose();
          m.material.dispose();
        }
      });
      key.shadow.dispose();
      R.dispose();
      canvas.remove();
    },
  };
}
