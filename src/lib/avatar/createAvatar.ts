// Avatar 3D do Gabriel
// Base: modelo "BONECO" de DAPENHA (CC BY 4.0) — https://sketchfab.com/3d-models/boneco-2dd8e66fe41f4a5090a35cdb320b89bf
// O modelo vem sem cor e com cabeça e corpo em malhas sem esqueleto. Aqui ele ganha:
// pele clara, olhos castanhos, cabelo loiro curto com topete baixo, sorriso,
// moletom branco com cordões laranja, camiseta azul-marinho por baixo e calça escura.
// Tudo é gerado em código (cores, cabelo, boca), sem editar o arquivo 3D original.
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";

export const H = 4; // altura do boneco na cena

const COLORS = {
  skin: 0xf6c9a8,
  skinShade: 0xe7a98c,
  brow: 0x9a7448,
  eye: 0x2b1609,
  hoodie: 0xf3f4f7,
  hoodieRib: 0xe2e5ec,
  tee: 0x16233f,
  pants: 0x1b2335,
  belt: 0x1b2335,
  shoes: 0xf1f1ee,
  string: 0xffffff,
  aglet: 0xff7a1a,
  hair: [0xe0b569, 0xe8c27a, 0xd6a95c, 0xedcd8b, 0xd9ad62],
};

// ---------- utilidades ----------
function rng(seed: number) {
  // mulberry32: aleatório repetível
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fabric = (color: THREE.ColorRepresentation, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.9,
    sheen: 0.5,
    sheenRoughness: 0.7,
    sheenColor: 0xbcd0ff,
    ...extra,
  });
const skinMaterial = () =>
  new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.55,
    sheen: 0.35,
    sheenColor: 0xffc2a8,
    sheenRoughness: 0.5,
    clearcoat: 0.05,
  });

// pinta cada vértice com a cor devolvida por fn(posição)
function vertexPaint(geo: THREE.BufferGeometry, fn: (p: THREE.Vector3) => THREE.ColorRepresentation) {
  const pos = geo.attributes.position;
  const arr = new Float32Array(pos.count * 3);
  const c = new THREE.Color(),
    p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    c.set(fn(p));
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
}

// empurra vértices na direção da normal (dá volume de roupa)
function puff(geo: THREE.BufferGeometry, fn: (p: THREE.Vector3) => number) {
  const pos = geo.attributes.position,
    nor = geo.attributes.normal,
    p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const a = fn(p);
    if (a) pos.setXYZ(i, p.x + nor.getX(i) * a, p.y + nor.getY(i) * a, p.z + nor.getZ(i) * a);
  }
  pos.needsUpdate = true;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
}

// tubo com espessura variável ao longo da curva
type TubeOpts = { segs?: number; radial?: number; profile?: (u: number) => number; flat?: number };
function tube(curve: THREE.Curve<THREE.Vector3>, radius: number, { segs = 40, radial = 10, profile = () => 1, flat = 1 }: TubeOpts = {}) {
  const frames = curve.computeFrenetFrames(segs, false);
  const verts: number[] = [],
    idx: number[] = [];
  const P = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    curve.getPointAt(u, P);
    const r = radius * profile(u);
    const N = frames.normals[i],
      B = frames.binormals[i];
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a) * r * flat,
        cy = Math.sin(a) * r;
      verts.push(P.x + N.x * cy + B.x * cx, P.y + N.y * cy + B.y * cx, P.z + N.z * cy + B.z * cx);
    }
  }
  for (let i = 0; i < segs; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j,
        b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------- giro da cabeça sem esqueleto ----------
// Os vértices acima do pescoço giram em volta de um pivô; a transição é suave.
function headTurnable<M extends THREE.Material>(material: M, uniforms: Record<string, THREE.IUniform>): M {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform mat3 uHeadRot; uniform vec3 uPivot; uniform float uNeckY; uniform float uSoft;
        float headW(vec3 p){ return smoothstep(uNeckY - uSoft, uNeckY + uSoft, p.y); }`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        `#include <beginnormal_vertex>
        objectNormal = normalize(mix(objectNormal, uHeadRot * objectNormal, headW(position)));`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        transformed = mix(transformed, uPivot + uHeadRot * (transformed - uPivot), headW(position));`,
      );
  };
  material.customProgramCacheKey = () => "headTurn";
  return material;
}

// ---------- montagem ----------
let cached: Promise<GLTF> | null = null;

export type AvatarHandle = {
  object: THREE.Group;
  update: (t: number, dt: number, target?: { x: number; y: number }) => void;
  hop: () => void;
  nod: () => void;
  headCenter: THREE.Vector3;
  height: number;
};

export async function createAvatar({
  low = false,
  url = "/models/boneco.glb",
}: { low?: boolean; url?: string } = {}): Promise<AvatarHandle> {
  cached ??= new GLTFLoader().loadAsync(url);
  const gltf = await cached;
  gltf.scene.updateMatrixWorld(true);

  // junta as malhas já na orientação final (Y para cima)
  const geos: THREE.BufferGeometry[] = [];
  gltf.scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      const g = mesh.geometry.clone();
      // o arquivo vem compactado (posições e normais em inteiros): volta para float antes de transformar
      for (const name of ["position", "normal"]) {
        const a = g.getAttribute(name);
        if (a && (a.normalized || "isInterleavedBufferAttribute" in a || !(a.array instanceof Float32Array))) {
          const out = new Float32Array(a.count * 3);
          for (let i = 0; i < a.count; i++) {
            out[i * 3] = a.getX(i);
            out[i * 3 + 1] = a.getY(i);
            out[i * 3 + 2] = a.getZ(i);
          }
          g.setAttribute(name, new THREE.BufferAttribute(out, 3));
        }
      }
      g.applyMatrix4(mesh.matrixWorld);
      geos.push(g);
    }
  });
  const box = new THREE.Box3();
  geos.forEach((g) => {
    g.computeBoundingBox();
    box.union(g.boundingBox!);
  });
  const s = H / (box.max.y - box.min.y);
  const cx = (box.min.x + box.max.x) / 2,
    cz = (box.min.z + box.max.z) / 2;
  geos.forEach((g) => {
    g.translate(-cx, -box.min.y, -cz);
    g.scale(s, s, s);
    g.computeBoundingBox();
    g.computeBoundingSphere();
    if (!g.attributes.normal) g.computeVertexNormals();
  });

  // ordem das malhas no arquivo
  const [features, shoes, hemFront, eyes, hemBack, body, shorts, headArms] = geos;
  const yf = (p: THREE.Vector3) => p.y / H; // altura relativa (0 = pés, 1 = topo)
  const NECK = 0.735;

  // medidas
  const p = new THREE.Vector3();
  const headBox = new THREE.Box3(),
    torso = new THREE.Box3();
  const neck = new THREE.Vector3();
  let nNeck = 0,
    neckR = 0,
    wristY = Infinity,
    shoulderY = 0;
  const hp = headArms.attributes.position,
    bp = body.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    p.fromBufferAttribute(hp, i);
    if (yf(p) < NECK) wristY = Math.min(wristY, p.y);
    if (yf(p) > 0.745) headBox.expandByPoint(p);
    if (yf(p) > 0.725 && yf(p) < 0.742 && Math.abs(p.x) < 0.1 * H) {
      neck.add(p);
      nNeck++;
    }
  }
  neck.divideScalar(Math.max(1, nNeck));
  for (let i = 0; i < hp.count; i++) {
    p.fromBufferAttribute(hp, i);
    if (yf(p) > 0.725 && yf(p) < 0.742 && Math.abs(p.x) < 0.1 * H) neckR = Math.max(neckR, Math.hypot(p.x - neck.x, p.z - neck.z));
  }
  for (let i = 0; i < bp.count; i++) {
    p.fromBufferAttribute(bp, i);
    if (yf(p) < 0.745) shoulderY = Math.max(shoulderY, p.y);
    if (yf(p) > 0.5 && yf(p) < 0.73 && Math.abs(p.x / H) <= 0.17) torso.expandByPoint(p);
  }
  const headC = headBox.getCenter(new THREE.Vector3());
  const headHalf = headBox.getSize(new THREE.Vector3()).multiplyScalar(0.5);

  const uniforms = {
    uHeadRot: { value: new THREE.Matrix3() },
    uPivot: { value: new THREE.Vector3(neck.x, NECK * H, neck.z) },
    uNeckY: { value: NECK * H },
    uSoft: { value: 0.012 * H },
  };

  const root = new THREE.Group(); // tudo
  const bodyG = new THREE.Group(); // parado
  const headPivot = new THREE.Group(); // gira junto com a cabeça
  headPivot.position.copy(uniforms.uPivot.value);
  const headG = new THREE.Group();
  headG.position.copy(uniforms.uPivot.value).negate();
  headPivot.add(headG);
  root.add(bodyG, headPivot);

  const add = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
    const m = new THREE.Mesh(geo, headTurnable(mat, uniforms));
    bodyG.add(m);
    return m;
  };

  // pele + rosto: testa/rosto em tom de pele, bochechas levemente rosadas, sobrancelhas loiro-escuro
  const cheek = new THREE.Color(COLORS.skinShade),
    skinC = new THREE.Color(COLORS.skin),
    tmpC = new THREE.Color();
  const skinAt = (q: THREE.Vector3): number => {
    // rosado nas bochechas e no nariz (frente do rosto, meia altura da cabeça)
    const dx = Math.abs(q.x - headC.x) / headHalf.x,
      dy = (q.y - headC.y) / headHalf.y;
    const front = (q.z - headC.z) / headHalf.z;
    if (front > 0.55 && dy < 0.05 && dy > -0.45 && dx > 0.25 && dx < 0.7) {
      const k = Math.max(0, 1 - Math.hypot((dx - 0.48) / 0.24, (dy + 0.2) / 0.22));
      return tmpC
        .copy(skinC)
        .lerp(cheek, k * 0.55)
        .getHex();
    }
    return COLORS.skin;
  };

  vertexPaint(features, (q) => (yf(q) < 0.6 ? COLORS.belt : yf(q) > 0.912 ? COLORS.brow : skinAt(q)));
  add(features, skinMaterial());

  eyes.computeBoundingBox();
  const eyeCenter = eyes.boundingBox!.getCenter(new THREE.Vector3());
  eyes.translate(-eyeCenter.x, -eyeCenter.y, -eyeCenter.z);
  // olhos ficam no grupo da cabeça (giram junto) e podem piscar com escala
  const eyesMesh = new THREE.Mesh(
    eyes,
    new THREE.MeshPhysicalMaterial({ color: COLORS.eye, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }),
  );
  eyesMesh.position.copy(eyeCenter);
  headG.add(eyesMesh);
  // brilho nos olhos (deixa o olhar vivo) e íris castanha
  const ep = eyes.attributes.position,
    half = [new THREE.Box3(), new THREE.Box3()];
  for (let i = 0; i < ep.count; i++) {
    p.fromBufferAttribute(ep, i);
    half[p.x < 0 ? 0 : 1].expandByPoint(p);
  }
  const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const iris = new THREE.MeshPhysicalMaterial({ color: 0x8b5a2b, roughness: 0.3, clearcoat: 1, emissive: 0x2a1405 });
  const pupil = new THREE.MeshBasicMaterial({ color: 0x120904 });
  for (const b of half) {
    const c = b.getCenter(new THREE.Vector3()),
      sz = b.getSize(new THREE.Vector3());
    const ir = new THREE.Mesh(new THREE.CircleGeometry(1, 32), iris);
    ir.scale.set(sz.x * 0.4, sz.y * 0.4, 1);
    ir.position.set(c.x, c.y - sz.y * 0.04, b.max.z + 0.0015 * H);
    const pu = new THREE.Mesh(new THREE.CircleGeometry(1, 28), pupil);
    pu.scale.set(sz.x * 0.19, sz.y * 0.19, 1);
    pu.position.set(c.x, c.y - sz.y * 0.04, b.max.z + 0.0022 * H);
    eyesMesh.add(pu);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 20), shine);
    sh.scale.setScalar(sz.x * 0.12);
    sh.position.set(c.x + sz.x * 0.14, c.y + sz.y * 0.16, b.max.z + 0.003 * H);
    eyesMesh.add(ir, sh);
  }
  add(shoes, new THREE.MeshPhysicalMaterial({ color: COLORS.shoes, roughness: 0.6 }));
  for (const g of [hemFront, hemBack, shorts]) add(g, fabric(COLORS.pants, { sheenColor: 0x6680c0 }));

  // moletom: tronco + mangas compridas
  const isTop = (q: THREE.Vector3) => yf(q) >= 0.28 && Math.abs(q.x / H) <= 0.17;
  vertexPaint(body, (q) => (!isTop(q) ? COLORS.skin : yf(q) < 0.535 ? COLORS.hoodieRib : COLORS.hoodie));
  puff(body, (q) => (isTop(q) ? 0.024 * H * THREE.MathUtils.smoothstep(yf(q), 0.5, 0.52) : 0));
  add(body, fabric(0xffffff, { vertexColors: true }));

  const cuff = wristY / H + 0.035;
  vertexPaint(headArms, (q) => (yf(q) >= NECK ? skinAt(q) : yf(q) < cuff ? COLORS.hoodieRib : COLORS.hoodie));
  puff(headArms, (q) => (yf(q) < NECK ? 0.017 * H * (1 - THREE.MathUtils.smoothstep(yf(q), NECK - 0.02, NECK)) : 0));
  add(headArms, skinMaterial());

  bodyG.add(buildHoodie({ neck, neckR, shoulderY, torso, body: new THREE.Mesh(body) }));
  headG.add(buildHair({ headMesh: new THREE.Mesh(headArms), headC, headHalf, low }));
  headG.add(buildSmile({ headMesh: new THREE.Mesh(headArms), features, headC, headHalf }));

  // ---------- animação ----------
  const look = new THREE.Euler(),
    q = new THREE.Quaternion(),
    m4 = new THREE.Matrix4();
  const state = { yaw: 0, pitch: 0, blink: 0, nextBlink: 2, hop: 0, nod: 0 };

  function update(t: number, dt: number, target = { x: 0, y: 0 }) {
    // a cabeça segue o ponteiro (limitada) com suavização
    const k = 1 - Math.exp(-dt * 6);
    state.yaw += (THREE.MathUtils.clamp(target.x, -1, 1) * 0.55 - state.yaw) * k;
    state.pitch += (THREE.MathUtils.clamp(target.y, -1, 1) * 0.3 - state.pitch) * k; // mouse abaixo = olha para baixo
    state.nod = Math.max(0, state.nod - dt * 2.2);
    const nod = Math.sin(state.nod * Math.PI * 2) * 0.18 * state.nod; // aceno com a cabeça
    look.set(state.pitch + nod + Math.sin(t * 0.7) * 0.02, state.yaw, Math.sin(t * 0.5) * 0.03);
    q.setFromEuler(look);
    headPivot.quaternion.copy(q);
    uniforms.uHeadRot.value.setFromMatrix4(m4.makeRotationFromQuaternion(q));

    // piscar
    if (t > state.nextBlink) {
      state.blink = 1;
      state.nextBlink = t + 2.2 + Math.random() * 3;
    }
    state.blink = Math.max(0, state.blink - dt * 7);
    const lid = state.blink > 0 ? Math.abs(Math.sin(state.blink * Math.PI)) : 0;
    eyesMesh.scale.set(1, 1 - lid * 0.9, 1);

    // respiração e pulinho ao clicar
    state.hop = Math.max(0, state.hop - dt * 1.6);
    const hop = Math.sin(state.hop * Math.PI) * 0.35;
    root.position.y = Math.sin(t * 1.6) * 0.02 + hop;
    root.rotation.y = state.yaw * 0.15 + (state.hop > 0 ? (1 - state.hop) * Math.PI * 2 : 0);
    bodyG.scale.y = 1 + Math.sin(t * 1.6) * 0.004;
  }

  return {
    object: root,
    update,
    hop: () => {
      if (state.hop <= 0) state.hop = 1;
    },
    nod: () => {
      state.nod = 1;
    },
    headCenter: headC.clone(),
    height: H,
  };
}

// ---------- capuz, gola da camiseta e cordões ----------
function buildHoodie({
  neck,
  neckR,
  shoulderY,
  torso,
  body,
}: {
  neck: THREE.Vector3;
  neckR: number;
  shoulderY: number;
  torso: THREE.Box3;
  body: THREE.Mesh;
}) {
  const g = new THREE.Group();
  const R = Math.min(neckR * 1.5, (torso.max.x - torso.min.x) * 0.31),
    t = R * 0.32;
  const outer = fabric(COLORS.hoodie),
    lining = fabric(COLORS.hoodieRib);

  // gola da camiseta azul-marinho aparecendo no decote
  const tee = new THREE.Mesh(new THREE.TorusGeometry(neckR * 1.0, neckR * 0.08, 12, 48), fabric(COLORS.tee, { sheenColor: 0x3355aa }));
  tee.rotation.x = Math.PI / 2 + 0.12;
  tee.scale.set(1.05, 0.95, 1);
  tee.position.set(neck.x, shoulderY - neckR * 0.12, neck.z + neckR * 0.04);
  g.add(tee);

  const ring = new THREE.Group();
  ring.position.set(neck.x, shoulderY + t * 0.25, neck.z - R * 0.1);
  ring.rotation.x = 0.3;
  const o = new THREE.Mesh(new THREE.TorusGeometry(R, t, 24, 72), outer);
  o.rotation.x = Math.PI / 2;
  o.scale.set(1.12, 1, 0.92);
  const inn = new THREE.Mesh(new THREE.TorusGeometry(R * 0.86, t * 0.55, 18, 72), lining);
  inn.rotation.x = Math.PI / 2;
  inn.position.y = t * 0.35;
  inn.scale.set(1.12, 1, 0.92);
  ring.add(o, inn);
  const back = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), outer);
  back.scale.set(R * 1.35, R * 1.05, R * 0.72);
  back.position.set(neck.x, shoulderY - R * 0.15, neck.z - R * 1.18);
  g.add(ring, back);

  // cordões descendo pelo peito, com ponteiras laranja
  const ray = new THREE.Raycaster();
  const frontZ = (x: number, y: number) => {
    ray.set(new THREE.Vector3(x, y, torso.max.z + H), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(body)[0];
    return hit ? hit.point.z : torso.max.z;
  };
  const strMat = new THREE.MeshStandardMaterial({ color: COLORS.string, roughness: 0.55 });
  const tipMat = new THREE.MeshStandardMaterial({ color: COLORS.aglet, roughness: 0.35, metalness: 0.2, emissive: 0x401800 });
  for (const sgn of [-1, 1]) {
    const x0 = neck.x + sgn * R * 0.42;
    const pts = [0, 0.05, 0.11, 0.165].map((d, i) => {
      const y = shoulderY - d * H;
      const x = x0 + sgn * (i % 2 ? 0.005 : -0.002) * H;
      return new THREE.Vector3(x, y, (i === 0 ? neck.z + R * 0.95 : frontZ(x, y)) + 0.012 * H);
    });
    g.add(new THREE.Mesh(tube(new THREE.CatmullRomCurve3(pts), 0.0055 * H, { radial: 8 }), strMat));
    const end = pts[pts.length - 1]!;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.0068 * H, 0.0068 * H, 0.024 * H, 14), tipMat);
    tip.position.set(end.x, end.y - 0.011 * H, end.z);
    g.add(tip);
  }

  // bolso canguru
  const geo = new THREE.PlaneGeometry(1, 1, 24, 12),
    pos = geo.attributes.position;
  const yTop = 0.6 * H,
    yBot = 0.54 * H,
    w = torso.max.x - torso.min.x,
    cx = (torso.min.x + torso.max.x) / 2;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5,
      v = pos.getY(i) + 0.5;
    const y = yBot + v * (yTop - yBot),
      half = w * (0.38 - 0.08 * v);
    const x = cx + (u - 0.5) * 2 * half;
    pos.setXYZ(i, x, y, frontZ(x, y) + 0.006 * H);
  }
  geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, fabric(COLORS.hoodieRib)));
  return g;
}

// ---------- cabelo loiro liso com topete ----------
// 1) uma "touca" que acompanha o formato da cabeça, com mais volume na frente (base do topete)
// 2) mechas lisas e achatadas penteadas para trás, laterais mais rentes
// 3) topete: mechas maiores que sobem da linha da testa e caem para trás
function buildHair({
  headMesh,
  headC,
  headHalf,
  low,
}: {
  headMesh: THREE.Mesh;
  headC: THREE.Vector3;
  headHalf: THREE.Vector3;
  low: boolean;
}) {
  const rand = rng(2024);
  const group = new THREE.Group();
  const ray = new THREE.Raycaster();
  const hitAt = (dir: THREE.Vector3) => {
    const d = dir.clone().multiply(headHalf).normalize();
    ray.set(headC.clone().addScaledVector(d, H), d.clone().negate());
    return ray.intersectObject(headMesh)[0];
  };
  const size = Math.min(headHalf.x, headHalf.y, headHalf.z);
  const ss = THREE.MathUtils.smoothstep;

  // onde nasce cabelo: topo, laterais altas e nuca; testa, rosto e orelhas não
  const hasHair = (d: THREE.Vector3) => {
    const front = d.z,
      side = Math.abs(d.x);
    const hairline = front > 0 ? 0.4 - 0.24 * (1 - front) : -0.35 + 0.1 * front;
    if (d.y < hairline) return false;
    if (side > 0.76 && d.y < 0.22 && front > -0.45) return false; // orelhas
    return true;
  };
  // quanto cada ponto pertence ao topete (frente e alto)
  const quiffK = (d: THREE.Vector3) => ss(d.z, 0.15, 0.7) * ss(d.y, 0.2, 0.55) * (1 - ss(Math.abs(d.x), 0.45, 0.8));

  // 1) touca
  const cap = new THREE.SphereGeometry(1, low ? 48 : 72, low ? 36 : 54);
  const cp = cap.attributes.position,
    dir = new THREE.Vector3(),
    keep = new Uint8Array(cp.count);
  for (let i = 0; i < cp.count; i++) {
    dir.fromBufferAttribute(cp, i).normalize();
    keep[i] = hasHair(dir) ? 1 : 0;
    const hit = hitAt(dir);
    let off = size * (0.04 + 0.05 * Math.max(0, dir.y) + 0.08 * quiffK(dir));
    off *= 1 - 0.4 * ss(Math.abs(dir.x), 0.55, 0.9); // laterais mais baixas
    if (hit?.face)
      cp.setXYZ(i, hit.point.x + hit.face.normal.x * off, hit.point.y + hit.face.normal.y * off, hit.point.z + hit.face.normal.z * off);
    else cp.setXYZ(i, headC.x + dir.x * headHalf.x, headC.y + dir.y * headHalf.y, headC.z + dir.z * headHalf.z);
  }
  const idx = cap.index!.array,
    kept: number[] = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i]!,
      b = idx[i + 1]!,
      c = idx[i + 2]!;
    if (keep[a] && keep[b] && keep[c]) kept.push(a, b, c);
  }
  cap.setIndex(kept);
  cap.computeVertexNormals();
  const capMat = new THREE.MeshPhysicalMaterial({ color: 0xcf9f55, roughness: 0.6, sheen: 0.7, sheenColor: 0xffe6a8, sheenRoughness: 0.4 });
  group.add(new THREE.Mesh(cap, capMat));

  // mecha lisa: comprida, achatada, quase sem onda, ponta afinando e encostando na cabeça
  const lockGeo = (() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      pts.push(new THREE.Vector3(0, 0.02 * Math.sin(u * Math.PI) - 0.16 * u * u, u));
    }
    return tube(new THREE.CatmullRomCurve3(pts), 0.12, {
      segs: 20,
      radial: 10,
      flat: 3.4,
      profile: (u) => Math.min(1, u * 5 + 0.3) * (1 - 0.5 * u * u) * Math.sqrt(Math.max(0, 1 - (Math.max(0, u - 0.8) / 0.2) ** 2)) + 0.01,
    });
  })();
  // mecha do topete: sobe e dobra para trás no fim
  const quiffGeo = (() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      pts.push(new THREE.Vector3(0.03 * u, 0.2 * Math.sin(u * Math.PI * 0.8) - 0.22 * u ** 3, u));
    }
    return tube(new THREE.CatmullRomCurve3(pts), 0.14, {
      segs: 24,
      radial: 10,
      flat: 3.2,
      profile: (u) =>
        Math.min(1, u * 4 + 0.4) * (1 - 0.45 * u * u) * Math.sqrt(Math.max(0, 1 - (Math.max(0, u - 0.78) / 0.22) ** 2)) + 0.01,
    });
  })();
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.5,
    sheen: 0.9,
    sheenColor: 0xfff2c8,
    sheenRoughness: 0.3,
    clearcoat: 0.15,
    clearcoatRoughness: 0.5,
  });
  const pal = COLORS.hair.map((h) => new THREE.Color(h));
  const tmp = new THREE.Object3D(),
    n = new THREE.Vector3(),
    f = new THREE.Vector3(),
    side = new THREE.Vector3(),
    basis = new THREE.Matrix4();
  const col = new THREE.Color();

  type Dims = { lift: number; len: number; wid: number; thick: number };
  function place(
    mesh: THREE.InstancedMesh,
    count: number,
    pick: () => THREE.Vector3 | null,
    comb: (d: THREE.Vector3, out: THREE.Vector3) => void,
    dims: (d: THREE.Vector3) => Dims,
  ) {
    let i = 0,
      tries = 0;
    while (i < count && tries++ < 40000) {
      const d = pick();
      if (!d) continue;
      const hit = hitAt(d);
      if (!hit?.face) continue;
      n.copy(hit.face.normal).normalize();
      comb(d, f);
      f.addScaledVector(n, -f.dot(n)).normalize();
      f.x += (rand() - 0.5) * 0.08;
      f.y += (rand() - 0.5) * 0.06;
      f.addScaledVector(n, -f.dot(n)).normalize();
      side.crossVectors(n, f).normalize();
      basis.makeBasis(side, n, f); // x = largura, y = para fora, z = comprimento
      tmp.quaternion.setFromRotationMatrix(basis);
      const { lift, len, wid, thick } = dims(d);
      tmp.position.copy(hit.point).addScaledVector(n, size * lift);
      tmp.scale.set(size * wid, size * thick, size * len);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
      col.copy(pal[Math.floor(rand() * pal.length)]!).offsetHSL(0, 0, (rand() - 0.5) * 0.025);
      mesh.setColorAt(i, col);
      i++;
    }
    mesh.count = i;
    group.add(mesh);
  }

  // 2) cabelo penteado para trás (lateral desce, nuca cai)
  const COUNT = low ? 300 : 520;
  place(
    new THREE.InstancedMesh(lockGeo, mat, COUNT),
    COUNT,
    () => {
      const u = rand() * 2 - 1,
        a = rand() * Math.PI * 2,
        r = Math.sqrt(1 - u * u);
      const d = new THREE.Vector3(r * Math.cos(a), u, r * Math.sin(a));
      return hasHair(d) && quiffK(d) < 0.5 ? d : null;
    },
    (d, out) => {
      const back = Math.max(0, -d.z);
      out.set(d.x * 0.15, -0.35 - 1.3 * back - 0.6 * Math.max(0, Math.abs(d.x) - 0.5), -1 + back * 0.9);
    },
    (d) => {
      const sideK = ss(Math.abs(d.x), 0.55, 0.9);
      return {
        lift: 0.02 + 0.04 * Math.max(0, d.y) * (1 - sideK) + 0.015 * rand(),
        len: 0.45 + 0.18 * rand() - 0.15 * sideK,
        wid: 0.85 + 0.25 * rand(),
        thick: 0.42,
      };
    },
  );

  // 3) topete: nasce na linha da testa, sobe e cai para trás, levemente jogado para o lado
  const Q = low ? 60 : 100;
  place(
    new THREE.InstancedMesh(quiffGeo, mat, Q),
    Q,
    () => {
      const x = -0.55 + rand() * 1.1;
      return new THREE.Vector3(x, 0.42 + rand() * 0.16 - 0.1 * Math.abs(x), 0.78).normalize();
    },
    (d, out) => out.set(0.15 + d.x * 0.15, 1, -0.9),
    (d) => ({
      lift: 0.04 + 0.03 * rand() + 0.04 * (1 - Math.abs(d.x)),
      len: 0.42 + 0.12 * rand() - 0.12 * Math.abs(d.x),
      wid: 0.85 + 0.2 * rand(),
      thick: 0.55,
    }),
  );
  return group;
}

// ---------- sorriso ----------
// Boca aberta em "D": o desenho 2D é projetado na superfície do rosto (raycast de frente),
// com uma faixa de dentes em cima e a língua embaixo.
function buildSmile({
  headMesh,
  features,
  headC,
  headHalf,
}: {
  headMesh: THREE.Mesh;
  features: THREE.BufferGeometry;
  headC: THREE.Vector3;
  headHalf: THREE.Vector3;
}) {
  // ponta do nariz = vértice mais à frente da malha de traços do rosto, na altura da cabeça
  const fp = features.attributes.position,
    p = new THREE.Vector3(),
    nose = new THREE.Vector3(0, 0, -Infinity);
  for (let i = 0; i < fp.count; i++) {
    p.fromBufferAttribute(fp, i);
    if (p.y > headC.y - headHalf.y * 0.8 && p.y < headC.y + headHalf.y * 0.3 && p.z > nose.z) nose.copy(p);
  }
  const g = new THREE.Group();
  const ray = new THREE.Raycaster();
  const W = headHalf.x * 0.3; // meia largura da boca
  const cy = nose.y - headHalf.y * 0.2; // altura da linha de cima
  const onFace = (geo: THREE.BufferGeometry, off: number) => {
    // gruda cada vértice no rosto
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      ray.set(new THREE.Vector3(x, y, headC.z + H), new THREE.Vector3(0, 0, -1));
      const hit = ray.intersectObject(headMesh)[0];
      pos.setXYZ(i, x, y, (hit ? hit.point.z : headC.z + headHalf.z) + off);
    }
    geo.computeVertexNormals();
    return geo;
  };
  const top = (x: number) => cy + 0.18 * W * (x / W) ** 2; // linha de cima, cantos sobem
  const bot = (x: number) => cy - 0.62 * W * Math.sqrt(Math.max(0, 1 - (x / W) ** 2)) + 0.18 * W * (x / W) ** 2;
  const shape = (fnTop: (x: number) => number, fnBot: (x: number) => number, w: number, n = 28) => {
    const sh = new THREE.Shape();
    for (let i = 0; i <= n; i++) {
      const x = -w + (2 * w * i) / n;
      if (i) sh.lineTo(x, fnTop(x));
      else sh.moveTo(x, fnTop(x));
    }
    for (let i = n; i >= 0; i--) {
      const x = -w + (2 * w * i) / n;
      sh.lineTo(x, fnBot(x));
    }
    return sh;
  };
  const sub = (geo: THREE.Shape) => {
    // mais vértices para acompanhar a curva do rosto
    const ng = new THREE.ShapeGeometry(geo, 24);
    return ng;
  };
  const mouth = new THREE.Mesh(
    onFace(sub(shape(top, bot, W)), 0.0012 * H),
    new THREE.MeshStandardMaterial({ color: 0x5c1a16, roughness: 0.6 }),
  );
  const teeth = new THREE.Mesh(
    onFace(
      sub(
        shape(
          (x) => top(x) - 0.02 * W,
          (x) => top(x) - 0.2 * W,
          W * 0.82,
        ),
      ),
      0.0022 * H,
    ),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }),
  );
  const tongue = new THREE.Mesh(
    onFace(
      sub(
        shape(
          (x) => cy - 0.38 * W + 0.12 * W * Math.cos((x / (W * 0.5)) * Math.PI * 0.5),
          (x) => bot(x) + 0.03 * W,
          W * 0.5,
        ),
      ),
      0.002 * H,
    ),
    new THREE.MeshStandardMaterial({ color: 0xe0606a, roughness: 0.5 }),
  );
  g.add(mouth, teeth, tongue);
  // covinhas nos cantos
  const dimpleMat = new THREE.MeshStandardMaterial({ color: 0xd99478, roughness: 0.7 });
  for (const sgn of [-1, 1]) {
    const pts = [0, 1, 2].map((k) => new THREE.Vector3(sgn * (W + 0.04 * W + k * 0.06 * W), top(W) + 0.02 * W + k * 0.05 * W, 0));
    const c = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(c, 8, 0.03 * W, 6);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      ray.set(new THREE.Vector3(pos.getX(i), pos.getY(i), headC.z + H), new THREE.Vector3(0, 0, -1));
      const hit = ray.intersectObject(headMesh)[0];
      if (hit) pos.setZ(i, hit.point.z + 0.0015 * H + pos.getZ(i));
    }
    g.add(new THREE.Mesh(geo, dimpleMat));
  }
  return g;
}
