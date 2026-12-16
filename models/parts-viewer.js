// Pulsipher Farms Christmas Train - part-level 3D viewer (PROPOSED design, not for fabrication).
// Every part is one solid from the CAD (STEP) file, converted without adding or changing geometry.
// Units metres. Rail top y = 0. Loco front at x = 0; the train runs toward -x. glTF x = -CAD X, y = CAD Z, z = CAD Y.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const $ = id => document.getElementById(id);
const wrap = $('viewer'), statusEl = $('v-status'), capEl = $('v-caption'), treeEl = $('pv-tree'), infoEl = $('pv-info');
const isPhone = Math.min(screen.width, screen.height) < 700;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
renderer.shadowMap.enabled = !isPhone; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
wrap.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.02, 3000);
camera.position.set(8, 4, 12);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = 0.1; controls.screenSpacePanning = true;
controls.maxPolarAngle = Math.PI * 0.95;

// Daylight sky and environment light (image-based lighting for real metal and paint).
const sky = new Sky(); sky.scale.setScalar(2500);
const U = sky.material.uniforms; U.turbidity.value = 4; U.rayleigh.value = 1.2; U.mieCoefficient.value = 0.004; U.mieDirectionalG.value = 0.8;
const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(205));
U.sunPosition.value.copy(sun); scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene();
// Environment for reflections: a soft daylight dome (sky blue above, warm dirt below) plus a bright sun patch, at controlled brightness.
{
  const g = new THREE.SphereGeometry(100, 48, 24), col = [], top = new THREE.Color(0x7f97b3), hor = new THREE.Color(0xa9a399), bot = new THREE.Color(0x4a4036), c = new THREE.Color();
  const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 100; if (y > 0) c.copy(hor).lerp(top, Math.pow(y, 0.6)); else c.copy(hor).lerp(bot, Math.min(1, -y * 6)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  envScene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
}
scene.environment = pmrem.fromScene(envScene, 0.03).texture; scene.environmentIntensity = 0.7;
const sunLight = new THREE.DirectionalLight(0xfff1dc, 3.2); sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048); sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.02;
scene.add(sunLight, sunLight.target, new THREE.HemisphereLight(0xbfd6ff, 0x5a4a3a, 0.35));

// Track to the track basis: 36 in gauge, 60 lb rail (simplified section from its published size), 6x8 in x 6 ft ties at 21.8 in.
const track = new THREE.Group(); scene.add(track);
{
  const TIE_TOP = -0.1207, TIE_H = 0.1524, TIE_W = 0.2032, TIE_L = 1.8288, PITCH = 0.55275, GY = TIE_TOP - TIE_H, X0 = 10, X1 = -130;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshStandardMaterial({ color: 0x8a7458, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = GY - 0.002; ground.receiveShadow = true; track.add(ground);
  const bs = new THREE.Shape(); bs.moveTo(-1.75, GY); bs.lineTo(-1.25, TIE_TOP - 0.01); bs.lineTo(1.25, TIE_TOP - 0.01); bs.lineTo(1.75, GY);
  const bg = new THREE.ExtrudeGeometry(bs, { depth: X0 - X1, bevelEnabled: false }); bg.rotateY(Math.PI / 2); bg.translate(X1, 0, 0);
  const bal = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: 0x77706a, roughness: 1 })); bal.receiveShadow = true; track.add(bal);
  const n = Math.floor((X0 - X1) / PITCH);
  const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(TIE_W, TIE_H, TIE_L), new THREE.MeshStandardMaterial({ color: 0x4a3b2e, roughness: 0.95 }), n);
  const m4 = new THREE.Matrix4(); for (let i = 0; i < n; i++) { m4.makeTranslation(X0 - 0.3 - i * PITCH, TIE_TOP - TIE_H / 2, 0); ties.setMatrixAt(i, m4); }
  ties.receiveShadow = true; track.add(ties);
  const rs = new THREE.Shape(), hb = 0.05398, hh = 0.03015, wb = 0.00615;
  rs.moveTo(-hb, -0.10795); rs.lineTo(hb, -0.10795); rs.lineTo(hb, -0.0985); rs.lineTo(wb, -0.085); rs.lineTo(wb, -0.040); rs.lineTo(hh, -0.031);
  rs.lineTo(hh, -0.004); rs.lineTo(hh - 0.004, 0); rs.lineTo(-hh + 0.004, 0); rs.lineTo(-hh, -0.004); rs.lineTo(-hh, -0.031); rs.lineTo(-wb, -0.040); rs.lineTo(-wb, -0.085); rs.lineTo(-hb, -0.0985);
  const rm = new THREE.MeshStandardMaterial({ color: 0x5b5048, metalness: 0.8, roughness: 0.55 });
  for (const s of [-1, 1]) { const g = new THREE.ExtrudeGeometry(rs, { depth: X0 - X1, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(X1, 0, s * (0.4572 + hh)); const r = new THREE.Mesh(g, rm); r.receiveShadow = true; track.add(r); }
}

// ---------- Models ----------
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
let M = null; const glbCache = {}; const cars = []; // placed cars
const allMats = new Set();
const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
const selMat = new THREE.MeshStandardMaterial({ color: 0xffa21a, emissive: 0xff7a00, emissiveIntensity: 0.55, metalness: 0.1, roughness: 0.4 });
allMats.add(selMat);
async function fetchRetry(url, tries = 3) {
  let last; for (let i = 0; i < tries; i++) { try { const r = await fetch(url, i ? { cache: 'reload' } : undefined); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + url); return r; } catch (e) { last = e; await new Promise(r => setTimeout(r, 600 * (i + 1))); } }
  throw last;
}
async function loadGLB(key) {
  if (!glbCache[key]) glbCache[key] = (async () => {
    const buf = await (await fetchRetry('models/' + M.cars[key].file)).arrayBuffer();
    const g = await loader.parseAsync(buf, 'models/'); return g.scene;
  })();
  return glbCache[key];
}
const SETS = {
  train:  { label: 'Whole train', cars: [['loco', 'Locomotive No. 27', 0], ['tender', 'Tender', 0], ['coach', 'Coach C1', 0], ['coach', 'Coach C2', 1], ['coach', 'Coach C3', 2], ['coachA', 'Coach C4 (accessible)', 0]] },
  loco:   { label: 'Locomotive No. 27', cars: [['loco', 'Locomotive No. 27', 0]] },
  tender: { label: 'Tender', cars: [['tender', 'Tender', 0]] },
  coach:  { label: 'Coach C1 (C2 and C3 are the same)', cars: [['coach', 'Coach C1', 0]] },
  coachA: { label: 'Coach C4 (accessible)', cars: [['coachA', 'Coach C4 (accessible)', 0]] },
};
function sheetFor(key, part, asm) {
  const pages = M.sheet_pages; const m = (part || '').match(/\b([LTCKE]-\d{3}(?:\.\d)?R?|TP-6040)\b/);
  if (m) { const p = pages.find(q => q === m[1]) || pages.find(q => q.startsWith(m[1] + '-')); if (p) return p; }
  return (M.cars[key].asm_sheets || {})[asm] || null;
}
function prepCar(root, key, label, idx) {
  const car = { key, label, root, parts: [], asms: new Map() };
  root.updateMatrixWorld(true);
  root.traverse(o => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; const m = o.material; if (m) { allMats.add(m); if (m.transparent) { m.depthWrite = false; o.castShadow = false; } } }
    if (o.userData && o.userData.part) {
      const ud = o.userData; const b = new THREE.Box3().setFromObject(o);
      const p = { obj: o, name: ud.part, asm: ud.asm, ud, car, c: b.getCenter(new THREE.Vector3()), hidden: false, p0: o.position.clone() };
      o.traverse(m => { if (m.isMesh) { m.userData.partRef = p; m.userData.mat0 = m.material; } });
      car.parts.push(p);
      if (!car.asms.has(p.asm)) car.asms.set(p.asm, []); car.asms.get(p.asm).push(p);
    }
  });
  const cb = new THREE.Box3().setFromObject(root); car.c = cb.getCenter(new THREE.Vector3());
  car.asmC = new Map(); for (const [a, ps] of car.asms) { const v = new THREE.Vector3(); ps.forEach(p => v.add(p.c)); car.asmC.set(a, v.multiplyScalar(1 / ps.length)); }
  const e = M.cars[key]; const offs = e.offsets_x || [e.offset_x]; car.x0 = offs[idx] || 0;
  return car;
}
let currentSet = 'loco', explode = 0, isolate = null, selected = null;
async function showSet(name) {
  currentSet = name; statusEl.style.display = ''; statusEl.textContent = 'Loading the 3D parts…';
  for (const c of cars) scene.remove(c.root); cars.length = 0; selected = null; isolate = null; showInfo(null);
  for (const [i, [key, label, idx]] of SETS[name].cars.entries()) {
    statusEl.textContent = 'Loading ' + label + '…';
    const base = await loadGLB(key);
    const root = base.clone(true);
    const car = prepCar(root, key, label, idx); car.index = i; cars.push(car); scene.add(root);
  }
  applyExplode(); applyVis(); applyClip(); buildTree(); setView('q34'); statusEl.style.display = 'none';
  const tenderOn = cars.some(c => c.key === 'tender');
  capEl.innerHTML = '<b>' + SETS[name].label + '</b> · ' + cars.reduce((n, c) => n + c.parts.length, 0) + ' parts shown · PROPOSED, not for fabrication' +
    (tenderOn ? '<br><span class="pv-warn">Tender: powertrain being revised to a single Cummins 5.9; model shows the earlier Kubota layout.</span>' : '');
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === name));
  const u = new URL(location.href); u.searchParams.set('show', name); history.replaceState(null, '', u);
}
function applyExplode() {
  const t = explode; const train = cars.length > 1;
  for (const car of cars) {
    car.root.position.x = car.x0 - (train ? t * car.index * 9 : 0);
    for (const p of car.parts) {
      const ac = car.asmC.get(p.asm);
      const d = ac.clone().sub(car.c).multiplyScalar(0.9).add(p.c.clone().sub(ac).multiplyScalar(1.1));
      d.y += (ac.y - car.c.y) * 0.4;
      p.obj.position.copy(p.p0).addScaledVector(d, t);
    }
  }
}
function applyVis() {
  for (const car of cars) for (const p of car.parts) p.obj.visible = !p.hidden && (!isolate || isolate.has(p));
}
let clipOn = false, clipAxis = 'z', clipPos = 0.5;
function applyClip() {
  const box = visibleBox();
  const n = { x: new THREE.Vector3(-1, 0, 0), y: new THREE.Vector3(0, -1, 0), z: new THREE.Vector3(0, 0, -1) }[clipAxis];
  const lo = box.min[clipAxis], hi = box.max[clipAxis]; const at = lo + (hi - lo) * clipPos;
  clipPlane.normal.copy(n); clipPlane.constant = at;
  const planes = clipOn ? [clipPlane] : [];
  for (const m of allMats) { m.clippingPlanes = planes; m.clipShadows = true; m.side = clipOn ? THREE.DoubleSide : (m.userData.side0 ?? (m.userData.side0 = m.side)); m.needsUpdate = true; }
  track.visible = !(clipOn && clipAxis === 'y');
}
function visibleBox() {
  scene.updateMatrixWorld(true); const b = new THREE.Box3();
  for (const car of cars) for (const p of car.parts) if (p.obj.visible) b.expandByObject(p.obj);
  if (b.isEmpty()) b.set(new THREE.Vector3(-1, 0, -1), new THREE.Vector3(1, 2, 1));
  return b;
}
const DIRS = { q34: [0.75, 0.38, 0.9], side: [0, 0.05, 1], front: [1, 0.06, 0], end: [-1, 0.06, 0], top: [0.0001, 1, 0.0001] };
function setView(v) {
  const b = visibleBox(), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  const d = new THREE.Vector3(...DIRS[v]).normalize();
  const aspect = renderer.domElement.clientWidth / Math.max(1, renderer.domElement.clientHeight);
  const fov = THREE.MathUtils.degToRad(camera.fov);
  const r = 0.5 * Math.sqrt(s.x * s.x + s.y * s.y + s.z * s.z);
  let dist = r / Math.sin(fov / 2); if (aspect < 1) dist /= Math.max(0.45, aspect);
  dist *= v === 'q34' ? 0.85 : 0.8;
  camera.position.copy(c).addScaledVector(d, dist); controls.target.copy(c); camera.near = Math.max(0.01, dist / 500); camera.far = dist * 50 + 200; camera.updateProjectionMatrix(); controls.update();
  sunLight.position.copy(c).addScaledVector(sun, 60); sunLight.target.position.copy(c);
  const sc = sunLight.shadow.camera, e = Math.max(s.x, s.z) * 0.6 + 2; sc.left = -e; sc.right = e; sc.top = e; sc.bottom = -e; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
  document.querySelectorAll('[data-view]').forEach(bt => bt.setAttribute('aria-pressed', bt.dataset.view === v));
}

// ---------- Selection and info panel ----------
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function fmtIn(mm) { return (mm / 25.4).toFixed(mm < 254 ? 2 : 1) + ' in'; }
function select(p, fromTree) {
  if (selected) selected.obj.traverse(m => { if (m.isMesh) m.material = m.userData.mat0; });
  selected = p;
  if (p) p.obj.traverse(m => { if (m.isMesh) m.material = selMat; });
  showInfo(p);
  document.querySelectorAll('.pv-part.sel').forEach(e => e.classList.remove('sel'));
  if (p && p.row) { p.row.classList.add('sel'); if (!fromTree) { const det = p.row.closest('details'); if (det && !det.open) det.open = true; p.row.scrollIntoView({ block: 'nearest' }); } }
}
function showInfo(p) {
  if (!p) { infoEl.innerHTML = '<p class="small">Click a part in the model or in the list to see its name, size and drawing sheet.</p>'; return; }
  const bb = p.ud.bbox_mm, dx = bb[1] - bb[0], dy = bb[3] - bb[2], dz = bb[5] - bb[4];
  const sheet = sheetFor(p.car.key, p.name, p.asm);
  const env = /envelope|proxy/i.test(p.name);
  const mass = (M.cars[p.car.key].masses || {})[p.name];
  infoEl.innerHTML = '<h3>' + esc(p.name) + '</h3>' +
    '<p class="small">' + esc(p.car.label) + ' › ' + esc(p.asm) + '</p>' +
    '<table class="pv-tab"><tr><th>Size (box around the part)</th><td>length ' + dx.toFixed(1) + ' × width ' + dy.toFixed(1) + ' × height ' + dz.toFixed(1) + ' mm<br>' + fmtIn(dx) + ' × ' + fmtIn(dy) + ' × ' + fmtIn(dz) + '</td></tr>' +
    '<tr><th>Position on the car (CAD)</th><td>X ' + bb[0].toFixed(0) + ' to ' + bb[1].toFixed(0) + ', Y ' + bb[2].toFixed(0) + ' to ' + bb[3].toFixed(0) + ', Z ' + bb[4].toFixed(0) + ' to ' + bb[5].toFixed(0) + ' mm</td></tr>' +
    '<tr><th>Solid volume (CAD)</th><td>' + p.ud.vol_cm3.toLocaleString() + ' cm³</td></tr>' +
    '<tr><th>Mass</th><td>' + (mass ? esc(mass) : 'not mapped (the mass ledgers book grouped and change rows, not one row per CAD solid)') + '</td></tr>' +
    '<tr><th>Source CAD</th><td>' + (p.ud.src ? esc(p.ud.src) : esc((M.cars[p.car.key].source_step || '') + ' (' + (M.cars[p.car.key].rev || '') + ')')) + ' · PROPOSED</td></tr>' +
    '<tr><th>Drawing sheet</th><td>' + (sheet ? '<a href="drawings-current/' + sheet + '.html">' + sheet + '</a>' : 'no sheet page mapped yet') + '</td></tr></table>' +
    (env ? '<p class="small pv-warn">Shown as a space envelope or stand-in block in the CAD, not the final part shape.</p>' : '') +
    '<p class="btns"><button id="pv-iso1">Isolate this part</button><button id="pv-hide1">Hide this part</button><button id="pv-zoom1">Zoom to it</button></p>' +
    '<p class="small">PROPOSED, not for fabrication. Sizes are from the CAD solid; the shop drawing governs.</p>';
  $('pv-iso1').onclick = () => { isolate = new Set([p]); applyVis(); zoomTo(p); refreshRows(); };
  $('pv-hide1').onclick = () => { p.hidden = true; applyVis(); refreshRows(); };
  $('pv-zoom1').onclick = () => zoomTo(p);
}
function zoomTo(p) {
  const b = new THREE.Box3().setFromObject(p.obj), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()).length();
  const dir = camera.position.clone().sub(controls.target).normalize();
  controls.target.copy(c); camera.position.copy(c).addScaledVector(dir, Math.max(0.4, s * 1.8)); camera.near = 0.005; camera.updateProjectionMatrix(); controls.update();
}
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const objs = []; for (const car of cars) objs.push(car.root);
  let hit = ray.intersectObjects(objs, true).find(h => h.object.visible && h.object.userData.partRef && (!clipOn || clipPlane.distanceToPoint(h.point) >= -1e-4) && isShown(h.object));
  select(hit ? hit.object.userData.partRef : null);
});
function isShown(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }

// ---------- Part tree ----------
function rowHTML(label, n, kind) {
  return '<span class="pv-lbl">' + esc(label) + (n != null ? ' <span class="pv-n">' + n + '</span>' : '') + '</span>' +
    '<span class="pv-act"><button data-a="eye" title="Show or hide">' + 'Hide' + '</button><button data-a="iso" title="Show only this">Only</button></span>';
}
function buildTree() {
  treeEl.innerHTML = '';
  for (const car of cars) {
    const dc = document.createElement('details'); dc.open = cars.length === 1; dc.className = 'pv-car';
    dc.innerHTML = '<summary>' + rowHTML(car.label, car.parts.length) + '</summary>'; treeEl.appendChild(dc);
    wireRow(dc.querySelector('summary'), () => car.parts);
    car.rowEl = dc.querySelector('summary');
    for (const [a, ps] of [...car.asms].sort((x, y) => x[0].localeCompare(y[0]))) {
      const da = document.createElement('details'); da.className = 'pv-asm';
      da.innerHTML = '<summary>' + rowHTML(a, ps.length) + '</summary><div class="pv-list"></div>'; dc.appendChild(da);
      wireRow(da.querySelector('summary'), () => ps); ps.asmRow = da.querySelector('summary');
      for (const p of ps) p.asmRowEl = da.querySelector('summary');
      const fill = () => { if (da.dataset.filled) return; da.dataset.filled = 1; const L = da.querySelector('.pv-list');
        for (const p of ps.slice().sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }))) {
          const d = document.createElement('div'); d.className = 'pv-part'; d.innerHTML = rowHTML(p.name, null); p.row = d; L.appendChild(d);
          d.querySelector('.pv-lbl').onclick = () => { select(p, true); };
          wireRow(d, () => [p]);
        } refreshRows(); };
      da.addEventListener('toggle', fill); ps.fill = fill;
    }
  }
  refreshRows();
}
function wireRow(el, getParts) {
  el.querySelector('[data-a=eye]').onclick = ev => { ev.preventDefault(); ev.stopPropagation(); const ps = getParts(); const anyShown = ps.some(p => !p.hidden); ps.forEach(p => p.hidden = anyShown); applyVis(); refreshRows(); };
  el.querySelector('[data-a=iso]').onclick = ev => { ev.preventDefault(); ev.stopPropagation(); const ps = getParts(); ps.forEach(p => p.hidden = false); isolate = new Set(ps); applyVis(); refreshRows(); setView('q34'); };
  el._parts = getParts;
}
function refreshRows() {
  treeEl.querySelectorAll('summary, .pv-part').forEach(el => {
    if (!el._parts) return; const ps = el._parts(); const shown = ps.filter(p => p.obj.visible).length;
    const b = el.querySelector('[data-a=eye]'); b.textContent = ps.some(p => !p.hidden) ? 'Hide' : 'Show';
    el.classList.toggle('pv-off', shown === 0);
  });
  $('pv-showall').disabled = !isolate && !cars.some(c => c.parts.some(p => p.hidden));
}
$('pv-search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(); const res = $('pv-results');
  if (q.length < 2) { res.innerHTML = ''; res.hidden = true; treeEl.hidden = false; return; }
  const hits = []; for (const car of cars) for (const p of car.parts) if ((p.name + ' ' + p.asm).toLowerCase().includes(q)) hits.push(p);
  res.hidden = false; treeEl.hidden = true;
  res.innerHTML = '<p class="small">' + hits.length + ' parts match' + (hits.length > 200 ? ' (first 200 listed)' : '') + ' · <button id="pv-isohits">Show only these</button></p>';
  for (const p of hits.slice(0, 200)) { const d = document.createElement('div'); d.className = 'pv-part'; d.innerHTML = '<span class="pv-lbl">' + esc(p.name) + ' <span class="pv-n">' + esc(p.car.label) + '</span></span>'; d.onclick = () => select(p, true); res.appendChild(d); }
  $('pv-isohits').onclick = () => { isolate = new Set(hits); applyVis(); refreshRows(); setView('q34'); };
});
$('pv-showall').onclick = () => { isolate = null; for (const c of cars) c.parts.forEach(p => p.hidden = false); applyVis(); refreshRows(); };

// ---------- Controls ----------
document.querySelectorAll('[data-set]').forEach(b => b.onclick = () => showSet(b.dataset.set));
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
$('pv-reset').onclick = () => { explode = 0; $('pv-explode').value = 0; isolate = null; for (const c of cars) c.parts.forEach(p => p.hidden = false); clipOn = false; $('pv-clip').checked = false; applyExplode(); applyVis(); applyClip(); refreshRows(); select(null); setView('q34'); };
$('pv-explode').addEventListener('input', e => { explode = +e.target.value / 100; applyExplode(); if (clipOn) applyClip(); });
$('pv-explode').addEventListener('change', () => setView(document.querySelector('[data-view][aria-pressed=true]')?.dataset.view || 'q34'));
$('pv-clip').addEventListener('change', e => { clipOn = e.target.checked; applyClip(); });
$('pv-clipaxis').addEventListener('change', e => { clipAxis = e.target.value; applyClip(); });
$('pv-clippos').addEventListener('input', e => { clipPos = +e.target.value / 100; applyClip(); });

function resize() { const w = wrap.clientWidth, h = wrap.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(wrap); resize();
renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });

(async () => {
  try {
    M = await (await fetchRetry('models/models.json')).json();
    const want = new URL(location.href).searchParams.get('show');
    await showSet(SETS[want] ? want : 'loco');
    const ex = new URL(location.href).searchParams.get('explode'); if (ex) { $('pv-explode').value = +ex; explode = +ex / 100; applyExplode(); setView('q34'); }
    const qp = new URL(location.href).searchParams;
    const pq = qp.get('part'); if (pq) { const q = pq.toLowerCase(); for (const c of cars) { const p = c.parts.find(p => p.name.toLowerCase().includes(q)); if (p) { select(p); break; } } }
    const vq = qp.get('view'); if (vq && DIRS[vq]) setView(vq);
    window.__pv = { cars, select, setView, applyExplode, ready: true };
  } catch (e) { statusEl.textContent = 'The 3D model could not load: ' + e.message; console.error(e); }
})();
