import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { stations } from "./stations";

export function studio(
  canvas: HTMLCanvasElement,
  inspect: (id: number) => void,
  nearest: (id: number) => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });
  renderer.setSize(1280, 720, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 16 / 9, 0.05, 50);
  camera.position.set(0, 3.95, 9.25);
  camera.lookAt(0, 1.32, -1);
  scene.background = new T.Color("#dbeafe");
  const sun = new T.DirectionalLight(0xfff1d7, 2.05);
  sun.position.set(-5, 8, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  sun.shadow.normalBias = 0.015;
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xe4d5c1, 1.95));
  const ink = "#182535",
    white = "#fbfaf5",
    oak = "#b78256",
    blue = "#2463cf",
    mint = "#36d2ad",
    gold = "#ffb53e",
    steel = "#64788d";
  const cube = new T.BoxGeometry(),
    orb = new T.SphereGeometry(0.5, 20, 14),
    drum = new T.CylinderGeometry(0.5, 0.5, 1, 24);
  const materials = new Map<string, T.MeshStandardMaterial>();
  let parent: T.Object3D = scene;
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    geo: T.BufferGeometry = cube,
  ) {
    if (!materials.has(c))
      materials.set(
        c,
        new T.MeshStandardMaterial({ color: c, roughness: 0.68 }),
      );
    const mesh = new T.Mesh(geo, materials.get(c));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function soft(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    r = 0.05,
  ) {
    return box(x, y, z, 1, 1, 1, c, new RoundedBoxGeometry(w, h, d, 2, r));
  }
  function panel(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    paint: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const sheet = document.createElement("canvas");
    sheet.width = 768;
    sheet.height = 432;
    const pen = sheet.getContext("2d")!;
    paint(pen);
    const map = new T.CanvasTexture(sheet);
    map.colorSpace = T.SRGBColorSpace;
    const face = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map }),
    );
    face.position.set(x, y, z);
    parent.add(face);
  }
  function pot(x: number, y: number, z: number, s: number) {
    box(x, y + 0.21 * s, z, 0.48 * s, 0.42 * s, 0.48 * s, white, drum);
    box(x, y + 0.425 * s, z, 0.42 * s, 0.02 * s, 0.42 * s, ink, drum);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4;
      const leaf = box(
        x + Math.sin(a) * 0.16 * s,
        y + (0.68 + (i % 3) * 0.09) * s,
        z + Math.cos(a) * 0.16 * s,
        0.17 * s,
        (0.66 + (i % 3) * 0.16) * s,
        0.15 * s,
        ["#255d42", "#52964b", "#80b457"][i % 3],
        orb,
      );
      leaf.rotation.set(Math.cos(a) * 0.66, 0, -Math.sin(a) * 0.66);
    }
  }
  for (let i = 0; i < 25; i++) {
    for (let j = 0; j < 4; j++)
      box(
        -4.8 + i * 0.4,
        -0.06,
        -2.24 + j * 3.5 - (i % 3) * 1.12,
        0.398,
        0.12,
        3.49,
        ["#d9af83", "#e4bf98", "#deb78c", "#e8c59e", "#efcdab"][
          (i * 3 + j) % 5
        ],
      );
  }
  box(0, 2.65, -4.08, 10, 5.3, 0.16, "#efeae0");
  box(5.08, 2.65, 0, 0.16, 5.3, 8, "#eee9dc");
  box(0, 5.31, 0, 10, 0.1, 8, white);
  for (const y of [0.1, 5.12]) {
    box(0, y, -3.94, 10, 0.18, 0.1, oak);
    for (const x of [-4.94, 4.94]) box(x, y, 0, 0.1, 0.18, 8, oak);
  }
  // Daylight through a mullioned window
  box(-5, 0.5, 0, 0.15, 1, 8, white);
  for (let k = 0; k < 9; k++) box(-5, 3, k - 4, 0.15, 4, 0.09, white);
  for (const y of [1, 2.9, 4.8]) box(-5, y, 0, 0.2, 0.1, 8, white);
  for (let i = 0; i < 12; i++)
    box(-7, 0, i - 7, 1, 2 + (i % 4), 0.85, "#bccfdd");
  for (let i = 0; i < 9; i++)
    box(
      -4.81,
      2.52,
      -3.9 + i * 0.106,
      0.12,
      5,
      0.17,
      i % 2 ? "#dbcbb4" : "#f0e7d7",
      drum,
    );
  function table(x: number, z: number, w: number, d: number) {
    soft(x, 1, z, w, 0.12, d, white);
    for (const dx of [-1, 1])
      for (const dz of [-1, 1])
        box(
          x + dx * (w / 2 - 0.14),
          0.48,
          z + dz * (d / 2 - 0.14),
          0.1,
          0.96,
          0.1,
          oak,
        );
  }
  table(-3.45, -0.94, 2.85, 1.38);
  table(-3.26, 1.57, 1.65, 1.12);
  pot(-4.15, 0, -2.7, 1.75);
  pot(-3.74, 1.06, 1.45, 0.7);
  pot(4.38, 0, -2.85, 1.7);
  const groups = stations.map((_, i) => {
    const g = new T.Group();
    g.userData.id = i;
    scene.add(g);
    return g;
  });
  parent = groups[0];
  for (const [x, w] of [
    [-3.95, 1.32],
    [-2.68, 1.12],
  ]) {
    box(x, 1.29, -1.23, 0.1, 0.44, 0.09, steel);
    box(x, 1.09, -1.23, 0.48, 0.05, 0.25, ink);
    soft(x, 1.77, -1.22, w, 0.86, 0.09, ink);
    panel(x, 1.77, -1.16, w - 0.07, 0.78, (p) => {
      p.fillStyle = ink;
      p.fillRect(0, 0, 768, 432);
      p.fillStyle = "white";
      p.font = "bold 34px monospace";
      p.fillText(x < -3 ? "PROJECTS / 08" : "BUILD  ✓", 40, 62);
      for (let i = 0; i < 10; i++) {
        p.fillStyle = [mint, "#99bcff", "#f6ad67"][i % 3];
        p.fillRect(48 + (i % 3) * 26, 95 + i * 31, 125 + ((i * 87) % 420), 10);
      }
    });
  }
  box(-3.27, 1.09, -0.62, 1, 0.055, 0.35, ink);
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 4; j++)
      box(-3.71 + i * 0.08, 1.12, -0.74 + j * 0.08, 0.068, 0.014, 0.065, steel);
  box(-2.48, 1.11, -0.6, 0.15, 0.1, 0.24, white, orb);
  parent = groups[1];
  box(-2.92, 2.66, -3.89, 3.05, 1.97, 0.12, oak);
  panel(-2.92, 2.66, -3.81, 2.96, 1.88, (p) => {
    p.fillStyle = white;
    p.fillRect(0, 0, 768, 432);
    p.fillStyle = ink;
    p.font = "bold 46px sans-serif";
    p.fillText("SPQR  /  #1992", 45, 78);
    p.fillStyle = blue;
    p.font = "28px monospace";
    p.fillText("POSTGRESQL   →   METRICS", 45, 133);
    for (let j = 0; j < 3; j++) {
      p.beginPath();
      p.strokeStyle = [blue, mint, gold][j];
      p.lineWidth = 6;
      for (let i = 0; i < 24; i++)
        p.lineTo(
          48 + 28 * i,
          350 - j * 35 - i * 4 + Math.sin(i * 2.7 + j) * 28,
        );
      p.stroke();
    }
  });
  parent = groups[2];
  box(0, 0.15, -3.18, 3, 0.3, 1.15, white);
  box(0, 2.09, -3.92, 3, 3.7, 0.14, "#bedbe8");
  box(0, 3.93, -3.29, 3.1, 0.13, 1.3, white);
  for (let i = -1; i <= 1; i++) {
    box(i, 0.87, -3.23, 0.79, 1.25, 0.78, white);
    box(i, 1.5, -3.23, 0.79, 0.06, 0.78, blue);
    const light = new T.SpotLight(0xcdeaff, 5.5, 3.65, 0.51, 0.78);
    light.position.set(i, 3.76, -3.05);
    light.target.position.set(i, 1.18, -3.6);
    parent.add(light, light.target);
    box(i, 3.83, -3.2, 0.55, 0.06, 0.55, white, drum);
    if (!i) {
      for (let j = 0; j < 3; j++) {
        const slab = soft(0, 1.94 + j * 0.24, -3.23, 0.55, 0.19, 0.55, blue);
        slab.rotation.y = 0.54;
      }
    } else if (i < 0) {
      const ring = new T.Mesh(
        new T.TorusGeometry(0.34, 0.065, 12, 40),
        new T.MeshStandardMaterial({ color: mint }),
      );
      ring.position.set(i, 2.18, -3.23);
      parent.add(ring);
      box(i, 2.18, -3.23, 0.34, 0.34, 0.34, ink, orb);
    } else {
      for (let k = 0; k < 3; k++)
        box(
          i - 0.24 + k * 0.24,
          2 + k * 0.1,
          -3.23,
          0.16,
          0.42 + k * 0.2,
          0.23,
          [ink, blue, mint][k],
        );
    }
    panel(i, 1.22, -2.83, 0.72, 0.29, (p) => {
      p.fillStyle = ink;
      p.fillRect(0, 0, 768, 432);
      p.fillStyle = white;
      p.font = "bold 106px sans-serif";
      p.textAlign = "center";
      p.fillText(["Revealr", "OSA", "Pipeline"][i + 1], 384, 245);
    });
  }
  parent = groups[3];
  soft(3.12, 2.74, -3.86, 2.64, 2, 0.17, white);
  [
    "Go",
    "Docker",
    "SQL",
    "Linux",
    "K8s",
    "Python",
    "Git",
    "Helm",
    "Bash",
  ].forEach((label, i) => {
    const x = 2.32 + (i % 3) * 0.8,
      y = 3.32 - Math.floor(i / 3) * 0.58;
    soft(x, y, -3.73, 0.73, 0.5, 0.1, ink);
    panel(x, y, -3.67, 0.69, 0.45, (p) => {
      p.fillStyle = ink;
      p.fillRect(0, 0, 768, 432);
      p.fillStyle = ["#89bbff", "#71f3db", "#ffc273"][i % 3];
      p.font = "bold 164px sans-serif";
      p.textAlign = "center";
      p.fillText(label, 384, 270);
    });
  });
  parent = groups[4];
  soft(3.63, 1.14, -1.44, 1.34, 2.28, 1.21, white);
  box(3.63, 1.15, -0.81, 1.18, 2.09, 0.07, ink);
  for (let i = 0; i < 8; i++) {
    box(3.63, 0.32 + i * 0.235, -0.76, 1.06, 0.19, 0.04, steel);
    box(3.53, 0.32 + i * 0.235, -0.73, 0.77, 0.13, 0.03, ink);
    for (let j = 0; j < 3; j++)
      box(
        3.99 + j * 0.05,
        0.32 + i * 0.235,
        -0.73,
        0.028,
        0.052,
        0.02,
        j ? mint : gold,
      );
  }
  parent = groups[5];
  soft(-2.98, 1.17, 1.62, 0.74, 0.23, 0.61, blue);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 4; j++)
      box(-3.07 + 0.098 * i, 1.3, 1.57 + j * 0.08, 0.074, 0.045, 0.058, white);
  soft(-2.98, 1.46, 1.42, 0.87, 0.13, 0.16, "#ee5537");
  for (const x of [-3.31, -2.65])
    soft(x, 1.38, 1.43, 0.21, 0.2, 0.24, "#ee5537");
  const cable = new T.CatmullRomCurve3(
    [
      [-3.37, 1.42],
      [-3.51, 1.16],
      [-3.49, 1.11],
      [-3.28, 1.11],
    ].map(([x, y], i) => new T.Vector3(x, y, 1.44 + i * 0.14)),
  );
  parent.add(
    new T.Mesh(
      new T.TubeGeometry(cable, 28, 0.023, 8, false),
      materials.get(ink),
    ),
  );
  parent = scene;
  // Bookcase on the right
  for (const y of [0.1, 0.68, 1.27]) box(4.24, y, 1.7, 1.4, 0.09, 2.5, oak);
  for (const z of [0.49, 2.91]) box(4.24, 0.68, z, 1.4, 1.3, 0.08, white);
  for (let i = 0; i < 16; i++)
    box(
      3.84,
      0.36 + 0.58 * (i % 2),
      0.72 + i * 0.13,
      0.48,
      0.4,
      0.106,
      [blue, ink, white, steel, gold][i % 5],
    );
  pot(4, 1.32, 1.36, 0.87);
  parent = groups[6];
  // Tool chest
  soft(2.95, 0.48, 1.28, 1.02, 0.96, 0.77, ink);
  for (let i = 0; i < 4; i++) {
    soft(2.95, 0.15 + i * 0.215, 1.68, 0.94, 0.185, 0.04, blue);
    box(2.95, 0.2 + i * 0.215, 1.72, 0.6, 0.033, 0.05, white);
  }
  soft(2.95, 1.22, 1.28, 1.03, 0.48, 0.78, blue);
  box(2.95, 1.43, 1.28, 1.04, 0.07, 0.79, ink);
  soft(2.95, 1.56, 1.28, 0.46, 0.08, 0.12, ink);
  for (const x of [2.75, 3.15]) box(x, 1.49, 1.28, 0.068, 0.18, 0.11, ink);
  for (const x of [2.64, 3.26]) box(x, 1.31, 1.68, 0.13, 0.17, 0.05, gold);
  parent = groups[7];
  // Leather briefcase
  soft(2.43, 0.43, 2.45, 1.06, 0.82, 0.32, "#9a4c29");
  soft(2.43, 0.64, 2.49, 1.08, 0.39, 0.32, "#b86a35");
  soft(2.43, 0.97, 2.45, 0.37, 0.07, 0.1, ink);
  for (const x of [2.28, 2.58]) box(x, 0.9, 2.45, 0.064, 0.15, 0.086, ink);
  for (const x of [2.12, 2.74]) box(x, 0.45, 2.66, 0.12, 0.14, 0.035, gold);
  const player = new T.Group();
  scene.add(player);
  parent = player;
  player.position.z = 1.35;
  const skin = "#bb764e",
    hair = "#302422";
  soft(0, 1, 0, 0.57, 0.68, 0.37, blue, 0.14);
  box(0, 1.22, 0.13, 0.6, 0.3, 0.37, white, orb);
  box(0, 1.55, 0, 0.6, 0.66, 0.59, skin, orb);
  box(0, 1.69, 0.045, 0.66, 0.55, 0.64, hair, orb);
  for (let i = 0; i < 8; i++)
    box(
      0.23 * Math.cos(i * 0.85),
      1.8 + 0.05 * Math.sin(i * 4),
      0.21 * Math.sin(i * 0.85),
      0.27,
      0.24,
      0.28,
      hair,
      orb,
    );
  const limbs: T.Group[] = [];
  for (const sign of [-1, 1]) {
    box(sign * 0.29, 1.53, 0, 0.1, 0.15, 0.085, skin, orb);
    box(sign * 0.112, 1.54, -0.27, 0.048, 0.063, 0.04, ink, orb);
    const leg = new T.Group();
    leg.position.set(sign * 0.15, 0.72, 0);
    player.add(leg);
    parent = leg;
    limbs.push(leg);
    soft(0, -0.28, 0, 0.238, 0.68, 0.27, ink);
    soft(0, -0.61, -0.04, 0.25, 0.18, 0.37, white);
    soft(0, -0.56, -0.05, 0.25, 0.12, 0.37, blue);
    const arm = new T.Group();
    arm.position.set(sign * 0.33, 1.22, 0);
    player.add(arm);
    parent = arm;
    limbs.push(arm);
    soft(0, -0.23, 0, 0.185, 0.62, 0.26, blue, 0.09);
    box(0, -0.56, 0, 0.16, 0.21, 0.17, skin, orb);
    parent = player;
  }
  const ring = new T.Mesh(
    new T.RingGeometry(0.51, 0.54, 50),
    new T.MeshBasicMaterial({ color: white }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.012;
  player.add(ring);
  // Soft contact shadow at the character's feet.
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const ctx = shade.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#20140788");
  gradient.addColorStop(1, "#20140700");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.12, 0.85),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shade),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.position.y = 0.008;
  shadow.rotation.x = -Math.PI / 2;
  player.add(shadow);
  const keys = new Set<string>(),
    ray = new T.Raycaster();
  let frame = 0,
    last = 0,
    step = 0,
    near = -1,
    goal: T.Vector3 | null = null;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Integrate at input transitions too, so missed frames do not lose key presses.
  function advance(now: number) {
    const dt = Math.min(2, Math.max(0, now - last) / 1000);
    last = now;
    const pos = player.position;
    const direction = goal
      ? goal.clone().sub(pos)
      : new T.Vector3(
          Number(keys.has("d")) - Number(keys.has("a")),
          0,
          Number(keys.has("s")) - Number(keys.has("w")),
        );
    if (direction.length() > 0.04) {
      const amount = goal ? Math.min(direction.length(), dt * 3) : dt * 3;
      pos.addScaledVector(direction.normalize(), amount);
      pos.z = T.MathUtils.clamp(pos.z, -2.05, 2.35);
      pos.x = T.MathUtils.clamp(pos.x, -2.14, pos.z > 1.8 ? 1.52 : 2.03);
      player.rotation.y = Math.atan2(-direction.x, -direction.z);
      step += amount * 4;
      if (!reduced.matches)
        limbs.forEach(
          (l, i) =>
            (l.rotation.x =
              Math.sin(step) * 0.49 * (i === 0 || i === 3 ? 1 : -1)),
        );
      if (goal && pos.distanceTo(goal) < 0.05) goal = null;
      schedule();
    } else {
      limbs.forEach((l) => (l.rotation.x = 0));
      goal = null;
    }
    const distances = stations.map((s) => Math.hypot(pos.x - s.x, pos.z - s.z));
    const closest = distances.indexOf(Math.min(...distances));
    if (closest !== near) {
      near = closest;
      nearest(near);
    }
  }
  function draw() {
    frame = 0;
    advance(performance.now());
    renderer.render(scene, camera);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function hit(e: PointerEvent | MouseEvent) {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - b.left) * 2) / b.width - 1,
        1 - ((e.clientY - b.top) * 2) / b.height,
      ),
      camera,
    );
    return ray.intersectObjects(groups)[0]?.object.parent?.userData.id as
      number | undefined;
  }
  canvas.onpointermove = (e) => {
    canvas.style.cursor = hit(e) !== undefined ? "pointer" : "default";
  };
  canvas.onclick = (e) => {
    const id = hit(e);
    if (id !== undefined) {
      inspect(id);
      return;
    }
    const point = ray.ray.intersectPlane(
      new T.Plane(new T.Vector3(0, 1, 0), 0),
      new T.Vector3(),
    );
    if (
      point &&
      Math.abs(point.x) < (point.z > 1.8 ? 1.5 : 2) &&
      point.z >= -2 &&
      point.z <= 2.35
    ) {
      keys.clear();
      last = performance.now();
      goal = point;
      schedule();
    }
  };
  function stop() {
    keys.clear();
    goal = null;
  }
  window.addEventListener("blur", stop);
  draw();
  return {
    move(key: string, down: boolean) {
      if (!["w", "a", "s", "d"].includes(key)) return;
      goal = null;
      if (keys.has(key) === down) return;
      const now = performance.now();
      if (keys.size) advance(now);
      else last = now;
      if (down) keys.add(key);
      else keys.delete(key);
      schedule();
    },
    stop,
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener("blur", stop);
      canvas.onclick = canvas.onpointermove = null;
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
