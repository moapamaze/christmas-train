// Pulsipher Farms Christmas Train - true-scale 3D viewer (PROPOSED design).
// Units are metres. Rail top is y = 0. The loco front is at x = 0 and the train runs toward -x.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const wrap = document.getElementById('viewer');
const statusEl = document.getElementById('v-status');
const capEl = document.getElementById('v-caption');
const srcEl = document.getElementById('v-source');
const isPhone = Math.min(screen.width, screen.height) < 700;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 2 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 2000);
// Start from a 3/4 view of the loco (never at the origin, which would look straight down into the track).
camera.position.set(12, 5.5, -15); camera.lookAt(-5.5, 1.8, 0);

// --- Sky, sun and environment light (natural daylight) ---
const sky = new Sky();
sky.scale.setScalar(1500);
const sun = new THREE.Vector3();
const U = sky.material.uniforms;
U.turbidity.value = 4; U.rayleigh.value = 1.2; U.mieCoefficient.value = 0.004; U.mieDirectionalG.value = 0.8;
const elev = 32, azim = 205;
sun.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(azim));
U.sunPosition.value.copy(sun);
scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
const sky2 = new Sky(); sky2.scale.setScalar(1500); sky2.material.uniforms.sunPosition.value.copy(sun);
['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG'].forEach(k => sky2.material.uniforms[k].value = U[k].value);
envScene.add(sky2);
const groundEnv = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: 0x6b5a46 }));
groundEnv.rotation.x = -Math.PI / 2; groundEnv.position.y = -1; envScene.add(groundEnv);
scene.environment = pmrem.fromScene(envScene, 0.02).texture;
scene.environmentIntensity = 0.9;

const sunLight = new THREE.DirectionalLight(0xfff1dc, 3.0);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(isPhone ? 1024 : 2048, isPhone ? 1024 : 2048);
sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.02; sunLight.shadow.radius = 4;
scene.add(sunLight, sunLight.target);
scene.add(new THREE.HemisphereLight(0xbfd6ff, 0x5a4a3a, 0.35));

// --- Ground, ballast, ties, rails (36 in gauge, 60 lb ASCE 6040 rail, 6x8 in x 6 ft ties at 552.75 mm) ---
const TIE_TOP = -0.1207, TIE_H = 0.1524, TIE_W = 0.2032, TIE_L = 1.8288, TIE_PITCH = 0.55275;
const GROUND_Y = TIE_TOP - TIE_H;
const X0 = 8, X1 = -74; // track from 8 m ahead of the loco to past the last coach
const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600),
  new THREE.MeshStandardMaterial({ color: 0x8a7458, roughness: 1, metalness: 0 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = GROUND_Y - 0.002; ground.receiveShadow = true; scene.add(ground);
const ballastShape = new THREE.Shape();
ballastShape.moveTo(-1.75, GROUND_Y); ballastShape.lineTo(-1.25, TIE_TOP - 0.01); ballastShape.lineTo(1.25, TIE_TOP - 0.01); ballastShape.lineTo(1.75, GROUND_Y);
const ballastGeo = new THREE.ExtrudeGeometry(ballastShape, { depth: X0 - X1, bevelEnabled: false });
ballastGeo.rotateY(Math.PI / 2); ballastGeo.translate(X1, 0, 0);
const ballast = new THREE.Mesh(ballastGeo, new THREE.MeshStandardMaterial({ color: 0x77706a, roughness: 1 }));
ballast.receiveShadow = true; scene.add(ballast);
const nTies = Math.floor((X0 - X1) / TIE_PITCH);
const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(TIE_W, TIE_H, TIE_L),
  new THREE.MeshStandardMaterial({ color: 0x4a3b2e, roughness: 0.95 }), nTies);
const m4 = new THREE.Matrix4();
for (let i = 0; i < nTies; i++) { m4.makeTranslation(X0 - 0.3 - i * TIE_PITCH, TIE_TOP - TIE_H / 2, 0); ties.setMatrixAt(i, m4); }
ties.castShadow = true; ties.receiveShadow = true; scene.add(ties);
// simplified 6040 rail section from the track basis dims (H 107.95, base 107.95, head 60.3 x 31.0, web 12.3)
const rs = new THREE.Shape(), hb = 0.05398, hh = 0.03015, wb = 0.00615;
rs.moveTo(-hb, -0.10795); rs.lineTo(hb, -0.10795); rs.lineTo(hb, -0.0985); rs.lineTo(wb, -0.085);
rs.lineTo(wb, -0.040); rs.lineTo(hh, -0.031); rs.lineTo(hh, -0.004); rs.lineTo(hh - 0.004, 0); rs.lineTo(-hh + 0.004, 0);
rs.lineTo(-hh, -0.004); rs.lineTo(-hh, -0.031); rs.lineTo(-wb, -0.040); rs.lineTo(-wb, -0.085); rs.lineTo(-hb, -0.0985);
const railMat = new THREE.MeshStandardMaterial({ color: 0x5b5048, metalness: 0.8, roughness: 0.55 });
for (const s of [-1, 1]) {
  const g = new THREE.ExtrudeGeometry(rs, { depth: X0 - X1, bevelEnabled: false });
  g.rotateY(Math.PI / 2); g.translate(X1, 0, s * (0.4572 + hh));
  const r = new THREE.Mesh(g, railMat); r.castShadow = true; r.receiveShadow = true; scene.add(r);
  const head = new THREE.Mesh(new THREE.BoxGeometry(X0 - X1, 0.003, 0.05), new THREE.MeshStandardMaterial({ color: 0xb8b4ae, metalness: 1, roughness: 0.25 }));
  head.position.set((X0 + X1) / 2, -0.001, s * (0.4572 + hh)); scene.add(head);
}

// --- 6 ft (1.829 m) person, true scale ---
function person() {
  const H = 1.8288, g = new THREE.Group();
  const body = new THREE.Shape();
  const pts = [[0.06, 1.575], [0.225, 1.5], [0.255, 1.3], [0.27, 0.86], [0.205, 0.86], [0.19, 1.28], [0.165, 1.0], [0.17, 0.0], [0.04, 0.0], [0.0, 0.84]];
  body.moveTo(-0.06, 1.575);
  for (const [x, y] of pts) body.lineTo(x, y);
  for (const [x, y] of pts.slice().reverse().slice(1)) body.lineTo(-x, y);
  const mat = new THREE.MeshStandardMaterial({ color: 0x2e3a46, roughness: 0.8 });
  const bg = new THREE.ExtrudeGeometry(body, { depth: 0.22, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
  bg.translate(0, 0, -0.11);
  const b = new THREE.Mesh(bg, mat); b.castShadow = true; g.add(b);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), mat);
  head.scale.set(0.9, 1.1, 1); head.position.y = H - 0.121; head.castShadow = true; g.add(head);
  return g;
}
const man = person(); scene.add(man);

// --- Vehicles ---
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
let manifest = null; const cache = {}; const placed = {};
// Retry a failed download a few times (a dropped mobile connection or a stale cache entry can fail once).
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function fetchRetry(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, i ? { cache: 'reload' } : undefined);
      if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
      return r;
    } catch (e) { last = e; console.warn('3D viewer: download failed, retrying', url, e); await sleep(600 * (i + 1)); }
  }
  throw last;
}
async function getManifest() { if (!manifest) manifest = await (await fetchRetry('models/models.json')).json(); return manifest; }
function prep(root) {
  root.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = true;
      const m = o.material; if (m) { m.envMapIntensity = 1.0; if (m.transparent) { o.castShadow = false; m.depthWrite = false; } }
    }
  });
  return root;
}
async function loadModel(key) {
  if (cache[key]) return cache[key];
  const man = await getManifest(); const e = man.models[key];
  cache[key] = (async () => {
    const buf = await (await fetchRetry('models/' + e.file)).arrayBuffer();
    const g = await loader.parseAsync(buf, 'models/');
    return prep(g.scene);
  })();
  cache[key].catch(() => { delete cache[key]; });
  return cache[key];
}
async function ensure(key) {
  if (placed[key]) return placed[key];
  const man = await getManifest(); const e = man.models[key]; const base = await loadModel(key);
  const offs = e.offsets_x || [e.offset_x];
  const grp = new THREE.Group(); grp.name = key;
  offs.forEach((x, i) => { const c = i === 0 ? base : base.clone(); c.position.x = x; grp.add(c); });
  scene.add(grp); placed[key] = grp; return grp;
}

const SETS = {
  train:  { keys: ['loco', 'tender', 'coach', 'coachA'], label: 'Whole train (loco, tender, coaches C1-C4)' },
  loco:   { keys: ['loco'], label: 'Locomotive No. 27' },
  tender: { keys: ['tender'], label: 'Tender' },
  coach:  { keys: ['coach'], label: 'Coach C1 (C2 and C3 are the same)', only: 0 },
  coachA: { keys: ['coachA'], label: 'Coach C4 (accessible)' },
};
let current = 'loco', view = 'q34', userMoved = false;

function ftin(m) { const tin = Math.round(m / 0.0254); const ft = Math.floor(tin / 12), inch = tin - ft * 12; return inch ? `${ft} ft ${inch} in` : `${ft} ft`; }
function selectionBox(set) {
  const box = new THREE.Box3();
  for (const k of SETS[set].keys) {
    const g = placed[k]; if (!g) continue;
    g.children.forEach((c, i) => { if (SETS[set].only === undefined || i === SETS[set].only) box.expandByObject(c); });
  }
  return box;
}
function showOnly(set) {
  for (const [k, g] of Object.entries(placed)) {
    const on = SETS[set].keys.includes(k); g.visible = on;
    if (on && SETS[set].only !== undefined) g.children.forEach((c, i) => c.visible = i === SETS[set].only);
    else g.children.forEach(c => c.visible = true);
  }
}
// View directions (from the target toward the camera). 3/4 is a low front-side view so the side and front both show.
const DIRS = {
  side: new THREE.Vector3(0, 0.035, -1),
  q34:  new THREE.Vector3(0.95, 0.30, -0.85),
  top:  new THREE.Vector3(0.001, 1, -0.0001),
};
// Fit the 8 box corners in screen space (NDC). Each round: pull back / move in so the largest
// |NDC| is 1/margin, then slide the target across the view so the projected box is centred.
// Sliding keeps the distance, so the box stays inside after centring.
function fitCorners(box, dir, margin) {
  const cam = new THREE.PerspectiveCamera(camera.fov, camera.aspect, 0.05, 5000);
  cam.up.set(0, 1, 0);
  const tgt = box.getCenter(new THREE.Vector3());
  const pts = [];
  for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z));
  let dist = Math.max(box.getSize(new THREE.Vector3()).length(), 5);
  const lim = 1 / margin;
  const ext = () => {
    cam.position.copy(tgt).addScaledVector(dir, dist); cam.lookAt(tgt); cam.updateMatrixWorld(); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { const q = p.clone().project(cam); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    return { x0, x1, y0, y1, m: Math.max(Math.abs(x0), Math.abs(x1), Math.abs(y0), Math.abs(y1)) };
  };
  for (let k = 0; k < 12; k++) {
    let e = ext();
    dist *= e.m / lim;
    e = ext();
    const dx = (e.x0 + e.x1) / 2, dy = (e.y0 + e.y1) / 2;
    if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4 && Math.abs(e.m - lim) < 1e-4) break;
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    const zc = tgt.clone().applyMatrix4(cam.matrixWorldInverse).z; // negative
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), tanH = tanV * camera.aspect;
    tgt.addScaledVector(right, dx * (-zc) * tanH).addScaledVector(up, dy * (-zc) * tanV);
  }
  // final safety: make sure nothing is outside the margin
  for (let k = 0; k < 4; k++) { const e = ext(); if (e.m <= lim * 1.001) break; dist *= e.m / lim; }
  return { tgt, dist };
}
function fit(box, dirKey) {
  const dir = DIRS[dirKey].clone().normalize();
  const { tgt, dist } = fitCorners(box, dir, 1.05);
  camera.position.copy(tgt).addScaledVector(dir, dist);
  camera.up.set(0, 1, 0);
  camera.near = Math.max(0.05, dist / 200); camera.far = dist * 50 + 500; camera.updateProjectionMatrix();
  controls.target.copy(tgt); controls.update();
  // fit sun shadow to the selection
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()); const r = Math.max(size.x, size.z) * 0.6 + 3;
  sunLight.position.copy(c).addScaledVector(sun, 60); sunLight.target.position.copy(c);
  const sc = sunLight.shadow.camera; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 160; sc.updateProjectionMatrix();
}
function placePerson(box) {
  man.position.set(box.max.x + 1.2, GROUND_Y, -1.9); man.rotation.y = 0;
}
function caption(set) {
  const box = selectionBox(set); const s = box.getSize(new THREE.Vector3());
  const man = manifest;
  capEl.innerHTML = `<b>${SETS[set].label}</b>: ${ftin(s.x)} long (${s.x.toFixed(2)} m), ${ftin(box.max.y)} tall above the rail (${box.max.y.toFixed(2)} m), ${ftin(s.z)} wide (${s.z.toFixed(2)} m). Measured from the 3D model. The person is 6 ft tall; the track is 3 ft gauge.`;
  srcEl.innerHTML = 'Model source: ' + SETS[set].keys.map(k => `${man.models[k].label} — ${man.models[k].rev}`).join('; ') + '. PROPOSED design, not for fabrication.';
}
// Box used for framing: the selected car(s). The 6 ft person beside the track is added only if it
// makes the framing distance grow by at most 45 %, so the car fills the viewer and the person stays in view.
function frameBox(box) {
  const withMan = box.clone().expandByObject(man);
  const dir = DIRS[view].clone().normalize();
  const a = fitCorners(box, dir, 1.05).dist, b = fitCorners(withMan, dir, 1.05).dist;
  return b <= a * 1.45 ? withMan : box.clone();
}
async function select(set, v) {
  current = set; if (v) view = v; userMoved = false;
  setActive();
  statusEl.textContent = 'Loading…'; statusEl.hidden = false;
  try {
    await Promise.all(SETS[set].keys.map(ensure));
  } catch (e) {
    statusEl.textContent = 'Could not load the 3D model. Please reload the page.';
    window.__pfError = String(e && e.message || e);
    console.error('3D viewer: model load failed', e); return;
  }
  statusEl.hidden = true;
  showOnly(set);
  const box = selectionBox(set);
  placePerson(box); fit(frameBox(box), view); caption(set);
  window.__pf = { box: box.clone(), set, view, camera: camera.position.clone() };
}
function setActive() {
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === current));
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = 0.08; controls.screenSpacePanning = true;
controls.maxPolarAngle = THREE.MathUtils.degToRad(88); controls.minDistance = 1.5; controls.maxDistance = 400;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
controls.addEventListener('start', () => { userMoved = true; });

function resize() {
  const w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (manifest && Object.keys(placed).length) { const box = selectionBox(current); if (!box.isEmpty()) fit(frameBox(box), view); }
}
new ResizeObserver(resize).observe(wrap);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));

document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => select(b.dataset.set)));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { view = b.dataset.view; setActive(); const box = selectionBox(current); if (!box.isEmpty()) fit(frameBox(box), view); window.__pf && (window.__pf.view = view); }));

renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
resize();
const params = new URLSearchParams(location.search);
const startSet = SETS[params.get('show')] ? params.get('show') : 'loco';
const startView = DIRS[params.get('view')] ? params.get('view') : 'q34';
select(startSet, startView).then(() => { window.__pfReady = true; });
