import * as T from "three";

// Three helical airfoils, swept 120 degrees around a shared vertical shaft.
// Lengths are measured in rotor radii. All blade supports rotate with the shaft.
export function helicalTurbine(radius, mast, detailed = false) {
  const base = new T.Group();
  const rotor = new T.Group();
  const white = new T.MeshStandardMaterial({
    color: 0xf9faf9,
    metalness: 0.12,
    roughness: 0.38,
    side: T.DoubleSide,
  });
  const metal = new T.MeshStandardMaterial({
    color: 0xa0acb7,
    metalness: 0.32,
    roughness: 0.32,
  });
  const dark = new T.MeshStandardMaterial({
    color: 0x46576b,
    metalness: 0.28,
    roughness: 0.42,
  });
  const tube = (group, y, rt, rb, h, mat) => {
    const m = new T.Mesh(
      new T.CylinderGeometry(rt, rb, h, detailed ? 48 : 16),
      mat,
    );
    m.position.y = y;
    group.add(m);
    return m;
  };
  tube(base, 0.07 * radius, 0.36 * radius, 0.42 * radius, 0.14 * radius, metal);
  tube(base, mast / 2, 0.14 * radius, 0.196 * radius, mast, white);
  const cap = new T.Group();
  cap.position.y = mast;
  cap.scale.setScalar(radius);
  base.add(cap);
  tube(cap, 0.025, 0.21, 0.16, 0.19, white);
  tube(cap, 0.138, 0.225, 0.225, 0.035, metal);
  tube(cap, 0.211, 0.187, 0.187, 0.128, white);
  tube(cap, 0.29, 0.137, 0.137, 0.035, dark);
  cap.add(rotor);
  rotor.position.y = 0.333;
  const height = 4.18;
  tube(rotor, height / 2, 0.064, 0.064, height + 0.093, metal);
  for (const h of [0, height]) {
    tube(rotor, h, 0.129, 0.129, 0.113, white);
    tube(rotor, h + 0.041, 0.132, 0.132, 0.024, dark);
  }
  // A rounded airfoil section tapers near the blade tips.
  const vertices = [],
    indices = [],
    levels = detailed ? 80 : 38,
    sides = detailed ? 20 : 10;
  for (let j = 0; j <= levels; j++) {
    const t = j / levels;
    const angle = (t * 2 * Math.PI) / 3;
    const chord =
      0.36 *
      (0.8 + 0.2 * Math.sin(t * Math.PI)) *
      (0.67 + 0.33 * Math.min(1, t * 56, (1 - t) * 56));
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const radial =
        1 +
        0.038 * Math.sin(a) * (1 - 0.35 * Math.cos(a)) -
        0.033 * Math.cos(a) ** 2;
      const tangent = chord * Math.cos(a);
      vertices.push(
        radial * Math.cos(angle) + tangent * Math.sin(angle),
        t * height,
        radial * Math.sin(angle) - tangent * Math.cos(angle),
      );
      const i = j * (sides + 1) + k;
      if (k < sides && j < levels)
        indices.push(
          i,
          i + sides + 1,
          i + 1,
          i + 1,
          i + sides + 1,
          i + sides + 2,
        );
    }
  }
  const foil = new T.BufferGeometry();
  foil.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  foil.setIndex(indices);
  foil.computeVertexNormals();
  for (let i = 0; i < 3; i++) {
    const blade = new T.Mesh(foil, white);
    blade.rotation.y = (i * Math.PI * 2) / 3;
    rotor.add(blade);
    for (const h of [0, height]) {
      const arm = new T.Group();
      arm.rotation.y = blade.rotation.y;
      rotor.add(arm);
      const strut = new T.Mesh(new T.BoxGeometry(0.97, 0.036, 0.089), metal);
      strut.position.set(0.5, h, 0);
      arm.add(strut);
      tube(arm, h, 0.06, 0.06, 0.053, white).position.x = 0.977;
    }
  }
  return { base, rotor };
}
