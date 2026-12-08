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
async function getManifest() { if (!manifest) manifest = await (await fetch('models/models.json')).json(); return manifest; }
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
  cache[key] = new Promise((res, rej) => loader.load('models/' + e.file, g => res(prep(g.scene)), undefined, rej));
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
const DIRS = { side: new THREE.Vector3(0, 0.06, -1), q34: new THREE.Vector3(0.95, 0.42, -0.85), top: new THREE.Vector3(0.001, 1, -0.0001) };
function fit(box, dirKey) {
  const dir = DIRS[dirKey].clone().normalize();
  const c = box.getCenter(new THREE.Vector3());
  camera.position.copy(c).addScaledVector(dir, 10); camera.up.set(0, 1, 0); camera.lookAt(c); camera.updateMatrixWorld();
  const inv = camera.matrixWorldInverse.clone();
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), tanH = tanV * camera.aspect;
  let need = 0; const p = new THREE.Vector3();
  for (let i = 0; i < 8; i++) {
    p.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
    const q = p.clone().applyMatrix4(inv); // camera space, camera at origin looking -z
    const depthFromC = q.z + 10; // positive toward the camera
    need = Math.max(need, depthFromC + Math.abs(q.x) / tanH, depthFromC + Math.abs(q.y) / tanV);
  }
  const d = need * 1.06;
  camera.position.copy(c).addScaledVector(dir, d);
  camera.near = Math.max(0.05, d / 200); camera.far = d * 50 + 500; camera.updateProjectionMatrix();
  controls.target.copy(c); controls.update();
  // fit sun shadow to the selection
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
async function select(set, v) {
  current = set; if (v) view = v; userMoved = false;
  setActive();
  statusEl.textContent = 'Loading…'; statusEl.hidden = false;
  try {
    await Promise.all(SETS[set].keys.map(ensure));
  } catch (e) { statusEl.textContent = 'Could not load the 3D model. Please reload the page.'; console.error(e); return; }
  statusEl.hidden = true;
  showOnly(set);
  const box = selectionBox(set);
  placePerson(box); fit(box.clone().expandByObject(man), view); caption(set);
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
  if (manifest && Object.keys(placed).length) { const box = selectionBox(current); if (!box.isEmpty()) fit(box.clone().expandByObject(man), view); }
}
new ResizeObserver(resize).observe(wrap);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));

document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => select(b.dataset.set)));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { view = b.dataset.view; setActive(); const box = selectionBox(current); if (!box.isEmpty()) fit(box.clone().expandByObject(man), view); window.__pf && (window.__pf.view = view); }));

renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
resize();
const params = new URLSearchParams(location.search);
const startSet = SETS[params.get('show')] ? params.get('show') : 'loco';
const startView = DIRS[params.get('view')] ? params.get('view') : 'q34';
select(startSet, startView).then(() => { window.__pfReady = true; });
