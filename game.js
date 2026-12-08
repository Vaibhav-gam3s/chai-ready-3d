import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const statusEl = document.getElementById('load-status');
if (statusEl) statusEl.textContent = 'Building Tapri World...';

// --- 1. MULTI-LANGUAGE (Default: English) ---
const LANGUAGES = {
  en: { name: 'English (Default)', code: 'EN', shop: 'SHOP', adFree: 'AD-FREE', diary: 'DIARY', map: 'MAP', tapri: 'TAPRI', upgrade: 'UPGRADE', gGate: 'Walk onto the Green Pad to Open Gate', gTable1: 'Unlock Customer Table (₹25)', gChai: 'Unlock Chai Machine (₹15)', gCounter: 'Unlock Service Counter (₹10)', gTrash: 'Unlock Trash Bin (₹10)', gTable2: 'Unlock Second Table (₹60)', gHR: 'Unlock HR Staff Room (₹80)', gPickChai: 'Pick up hot Kulhad Chai from machine!', gServe: 'Stand at Counter to serve customer!', gClean: 'Pick up empty Kulhad from table!', gDump: 'Throw empty Kulhad in Trash Bin!', gLoud: 'Calm down loud phone guest (+₹50)!', gIdle: 'Tapri is booming! Collect cash & expand!' },
  hi: { name: 'हिन्दी (Hindi)', code: 'हिं', shop: 'दुकान', adFree: 'नो-एड्स', diary: 'डायरी', map: 'नक्शा', tapri: 'टपरी', upgrade: 'अपग्रेड', gGate: 'हरे पैड पर जाकर गेट खोलें', gTable1: 'ग्राहक की टेबल लगाएं (₹25)', gChai: 'चाय मशीन लगाएं (₹15)', gCounter: 'सर्विस काउंटर लगाएं (₹10)', gTrash: 'कूड़ेदान लगाएं (₹10)', gTable2: 'दूसरी टेबल लगाएं (₹60)', gHR: 'स्टाफ रूम (HR) खोलें (₹80)', gPickChai: 'मशीन से गरम कुल्हड़ चाय उठाएं!', gServe: 'काउंटर पर खड़े होकर ग्राहक को चाय दें!', gClean: 'टेबल से खाली कुल्हड़ उठाएं!', gDump: 'खाली कुल्हड़ कूड़ेदान में डालें!', gLoud: 'चिल्लाने वाले ग्राहक को शांत करें (+₹50)!', gIdle: 'टपरी शानदार चल रही है! कैश जमा करें!' },
  es: { name: 'Español', code: 'ES', shop: 'TIENDA', adFree: 'SIN ADS', diary: 'DIARIO', map: 'MAPA', tapri: 'LOCAL', upgrade: 'MEJORA', gGate: 'Ve al cuadro verde para abrir', gTable1: 'Desbloquea Mesa (₹25)', gChai: 'Desbloquea Máquina de Té (₹15)', gCounter: 'Desbloquea Mostrador (₹10)', gTrash: 'Desbloquea Basurero (₹10)', gTable2: 'Desbloquea Mesa 2 (₹60)', gHR: 'Desbloquea Oficina RRHH (₹80)', gPickChai: '¡Recoge el té caliente!', gServe: '¡Sirve al cliente en el mostrador!', gClean: '¡Recoge la taza vacía!', gDump: '¡Tira la taza a la basura!', gLoud: '¡Calma al cliente ruidoso (+₹50)!', gIdle: '¡El negocio crece!' },
  fr: { name: 'Français', code: 'FR', shop: 'BOUTIQUE', adFree: 'SANS PUB', diary: 'JOURNAL', map: 'CARTE', tapri: 'CAFÉ', upgrade: 'AMÉLIORER', gGate: 'Allez sur le carré vert', gTable1: 'Débloquer Table (₹25)', gChai: 'Débloquer Machine (₹15)', gCounter: 'Débloquer Comptoir (₹10)', gTrash: 'Débloquer Poubelle (₹10)', gTable2: 'Débloquer Table 2 (₹60)', gHR: 'Débloquer Bureau RH (₹80)', gPickChai: 'Prenez le thé chaud !', gServe: 'Servez le client au comptoir !', gClean: 'Ramassez la tasse vide !', gDump: 'Jetez la tasse à la poubelle !', gLoud: 'Calmez le client bruyant (+₹50) !', gIdle: 'Super travail !' },
  ar: { name: 'العربية', code: 'AR', shop: 'المتجر', adFree: 'بدون إعلانات', diary: 'المهام', map: 'الخريطة', tapri: 'المقهى', upgrade: 'ترقية', gGate: 'قف على المربع الأخضر لفتح الباب', gTable1: 'افتح الطاولة (₹25)', gChai: 'افتح آلة الشاي (₹15)', gCounter: 'افتح الكاونتر (₹10)', gTrash: 'افتح سلة المهملات (₹10)', gTable2: 'افتح الطاولة 2 (₹60)', gHR: 'افتح مكتب الموظفين (₹80)', gPickChai: 'خذ الشاي الساخن!', gServe: 'قدم الشاي للزبون!', gClean: 'نظف الكوب الفارغ!', gDump: 'ارمِ الكوب في السلة!', gLoud: 'اهدئ الزبون المزعج (+₹50)!', gIdle: 'المقهى يعمل بنجاح!' },
  pt: { name: 'Português', code: 'PT', shop: 'LOJA', adFree: 'SEM ADS', diary: 'DIÁRIO', map: 'MAPA', tapri: 'CAFÉ', upgrade: 'EVOLUIR', gGate: 'Vá ao quadrado verde para abrir', gTable1: 'Desbloquear Mesa (₹25)', gChai: 'Desbloquear Máquina (₹15)', gCounter: 'Desbloquear Balcão (₹10)', gTrash: 'Desbloquear Lixeira (₹10)', gTable2: 'Desbloquear Mesa 2 (₹60)', gHR: 'Desbloquear Sala RH (₹80)', gPickChai: 'Pegue o chá quente!', gServe: 'Sirva o cliente no balcão!', gClean: 'Pegue o copo vazio!', gDump: 'Jogue o copo na lixeira!', gLoud: 'Acalme o cliente (+₹50)!', gIdle: 'Negócio bombando!' }
};
const t = (k) => (LANGUAGES[state.lang] || LANGUAGES.en)[k] || LANGUAGES.en[k] || k;

// --- 2. SAVE STATE ---
const SAVE_KEY = 'chai_ready_save_v4';
const defaultState = {
  lang: 'en', cash: 60, gems: 0, tokens: 0, level: 1, xp: 0, xpMax: 15,
  stats: { speedLv: 1, stackLv: 1, profitLv: 1, workers: 0, workerSpeedLv: 1 },
  quests: { served: 0, cleaned: 0, claimedServe: false, claimedClean: false },
  unlocked: { gate: false, table1: false, chaiMachine: false, counter: false, trash: false, table2: false, hrRoom: false }
};

let state = (() => {
  try {
    const p = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!p) return JSON.parse(JSON.stringify(defaultState));
    return {
      ...defaultState, ...p,
      stats: { ...defaultState.stats, ...(p.stats || {}) },
      quests: { ...defaultState.quests, ...(p.quests || {}) },
      unlocked: { ...defaultState.unlocked, ...(p.unlocked || {}) }
    };
  } catch { return JSON.parse(JSON.stringify(defaultState)); }
})();
const saveState = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch {} };

function applyLanguageUI() {
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.getAttribute('data-i18n'))));
  document.getElementById('lang-quick-btn').textContent = `🌐 ${(LANGUAGES[state.lang] || LANGUAGES.en).code}`;
  updateHUD();
}

// --- 3. SOUND FX ---
let audioCtx = null;
function playTone(freq, type = 'sine', dur = 0.1, vol = 0.12) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 1.35, audioCtx.currentTime + dur);
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch {}
}

// --- 4. THREE.JS SCENE & PIZZA-READY CAMERA ---
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9be2ff);
scene.fog = new THREE.Fog(0x9be2ff, 34, 64);

const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 120);
const camOffset = new THREE.Vector3(14.5, 21.0, 17.5);
camera.position.copy(camOffset);

scene.add(new THREE.HemisphereLight(0xffffff, 0xffedd5, 1.35));
const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
dirLight.position.set(12, 22, 14);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
const d = 17;
dirLight.shadow.camera.left = -d; dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d; dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

// --- 5. TWO-ZONE TAPRI FLOOR, GLASS WINDOWS & TRAFFIC ---
function createKitchenTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FBF2EE'; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#EAD8D0'; ctx.lineWidth = 4; ctx.strokeRect(0, 0, 256, 256);
  ctx.fillStyle = '#F3B8C8';
  ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(14, 0); ctx.lineTo(0, 14); ctx.lineTo(-14, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(256, 242); ctx.lineTo(270, 256); ctx.lineTo(256, 270); ctx.lineTo(242, 256); ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(8, 4); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lawn = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ color: 0x8CE36B, roughness: 0.9 }));
lawn.rotation.x = -Math.PI / 2; lawn.position.y = -0.08; lawn.receiveShadow = true; scene.add(lawn);

const kitchenFloor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 6), new THREE.MeshStandardMaterial({ map: createKitchenTex(), roughness: 0.55 }));
kitchenFloor.position.set(0, -0.1, -3); kitchenFloor.receiveShadow = true; scene.add(kitchenFloor);

const diningFloor = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 6), new THREE.MeshStandardMaterial({ color: 0xF3D4B6, roughness: 0.65 }));
diningFloor.position.set(0, -0.1, 3); diningFloor.receiveShadow = true; scene.add(diningFloor);

const road = new THREE.Mesh(new THREE.BoxGeometry(50, 0.08, 4.4), new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.85 }));
road.position.set(0, -0.04, 10.2); road.receiveShadow = true; scene.add(road);

for (let x = -22; x <= 22; x += 3.2) {
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.09, 0.18), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  dash.position.set(x, -0.03, 10.2); scene.add(dash);
}

const trafficCars = [];
function addCar(bodyCol, topCol, x, z, spd) {
  const car = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.65, 1.05), new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.35 }));
  b.position.y = 0.45; b.castShadow = true;
  const c = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.52, 0.92), new THREE.MeshStandardMaterial({ color: topCol, roughness: 0.35 }));
  c.position.set(-0.1, 0.95, 0); c.castShadow = true;
  car.add(b, c); car.position.set(x, 0, z); scene.add(car);
  trafficCars.push({ mesh: car, speed: spd });
}
addCar(0xFACC15, 0x16A34A, -12, 9.3, 4.2);
addCar(0xF472B6, 0xFFF1F2, 6, 11.1, -3.8);

const wallWhite = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4 });
const frameBlue = new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.35 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0xBAE6FD, roughness: 0.15, transparent: true, opacity: 0.55 });

function buildWindowWall(w, back) {
  const g = new THREE.Group();
  const low = new THREE.Mesh(new THREE.BoxGeometry(w, 0.85, 0.36), wallWhite); low.position.y = 0.425; low.castShadow = true;
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.35, 0.46), frameBlue); top.position.y = 2.35;
  const wf = new THREE.Mesh(new THREE.BoxGeometry(w - 1.4, 1.35, 0.4), frameBlue); wf.position.y = 1.52;
  const gl = new THREE.Mesh(new THREE.BoxGeometry(w - 1.8, 1.05, 0.44), glassMat); gl.position.y = 1.52;
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.38), wallWhite); p1.position.set(-w / 2 + 0.37, 1.1, 0);
  const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.38), wallWhite); p2.position.set(w / 2 - 0.37, 1.1, 0);
  g.add(low, top, wf, gl, p1, p2);
  if (!back) g.rotation.y = Math.PI / 2;
  return g;
}
const backWall = buildWindowWall(12.3, true); backWall.position.set(0, 0, -6);
const leftWall = buildWindowWall(12.3, false); leftWall.position.set(-6, 0, 0);
scene.add(backWall, leftWall);

const fL = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.1, 0.35), wallWhite); fL.position.set(-3.85, 0.55, 6);
const fR = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.1, 0.35), wallWhite); fR.position.set(3.85, 0.55, 6);
scene.add(fL, fR);

const gateBarrier = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.32, 0.24), new THREE.MeshStandardMaterial({ color: 0xEF4444 }));
gateBarrier.position.set(0, 0.78, 6);
if (!state.unlocked.gate) scene.add(gateBarrier);

// --- 6. MODELS & FALLBACKS ---
const loader = new GLTFLoader();
const modelTemplates = {};

function createFallbacks() {
  const boiler = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.75, 16), new THREE.MeshStandardMaterial({ color: 0xEAB308, metalness: 0.4, roughness: 0.3 }));
  pot.position.y = 0.55;
  const stove = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.25, 0.85), new THREE.MeshStandardMaterial({ color: 0xEF4444 }));
  stove.position.y = 0.125;
  boiler.add(stove, pot); modelTemplates.chai_machine = boiler;

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.26, 12), new THREE.MeshStandardMaterial({ color: 0xD97706 }));
  cup.position.y = 0.13;
  const gCup = new THREE.Group(); gCup.add(cup); modelTemplates.kulhad_chai = gCup;

  const tbl = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 1.15), new THREE.MeshStandardMaterial({ color: 0xEF4444 }));
  top.position.y = 0.72;
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.7, 12), new THREE.MeshStandardMaterial({ color: 0x1E3A8A }));
  leg.position.y = 0.35;
  tbl.add(top, leg); modelTemplates.table = tbl;

  const chr = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.45), new THREE.MeshStandardMaterial({ color: 0x2563EB }));
  seat.position.y = 0.35;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.4, 0.1), new THREE.MeshStandardMaterial({ color: 0x2563EB }));
  back.position.set(0, 0.55, -0.18);
  chr.add(seat, back); modelTemplates.chair = chr;

  const bin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 0.65), new THREE.MeshStandardMaterial({ color: 0x0D9488 }));
  bin.position.y = 0.425;
  const gBin = new THREE.Group(); gBin.add(bin); modelTemplates.trash_bin = gBin;
}

function normalizeModel(gltfScene, targetH) {
  const wrap = new THREE.Group();
  gltfScene.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  const box = new THREE.Box3().setFromObject(gltfScene);
  const size = new THREE.Vector3(), center = new THREE.Vector3();
  box.getSize(size); box.getCenter(center);
  const s = size.y > 0 ? targetH / size.y : 1;
  gltfScene.scale.setScalar(s);
  gltfScene.position.set(-center.x * s, -box.min.y * s, -center.z * s);
  wrap.add(gltfScene);
  return wrap;
}

function loadGLB(name, url, targetH) {
  return new Promise((resolve) => {
    loader.load(url, (gltf) => { modelTemplates[name] = normalizeModel(gltf.scene, targetH); resolve(); }, undefined, () => resolve());
  });
}

// --- 7. CHARACTERS ---
function createCharacter(shirtCol = 0x2563EB, capCol = 0xEF4444, isCust = false) {
  const char = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: isCust ? 0x93C5FD : 0xFFCE9E, roughness: 0.45 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtCol, roughness: 0.4 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: isCust ? 0x64748B : 0x1E293B, roughness: 0.55 });
  const capMat = new THREE.MeshStandardMaterial({ color: capCol, roughness: 0.35 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 8, 16), shirtMat); torso.position.y = 0.68; torso.castShadow = true;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), skinMat); head.position.y = 1.22; head.castShadow = true;
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat); leftArm.position.set(-0.32, 0.72, 0);
  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat); rightArm.position.set(0.32, 0.72, 0);
  const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 4, 8), pantsMat); leftLeg.position.set(-0.11, 0.24, 0);
  const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 4, 8), pantsMat); rightLeg.position.set(0.11, 0.24, 0);
  char.add(torso, head, leftArm, rightArm, leftLeg, rightLeg);

  if (!isCust) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
    cap.position.y = 1.25;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.24), capMat);
    visor.position.set(0, 1.24, 0.22);
    char.add(cap, visor);
  }
  char.userData = { leftLeg, rightLeg, leftArm, rightArm, walkPhase: 0 };
  return char;
}

const player = createCharacter(0x2563EB, 0xEF4444, false);
player.position.set(-0.8, 0, 1.2);
scene.add(player);

const playerRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.54, 32), new THREE.MeshBasicMaterial({ color: 0x22C55E, side: THREE.DoubleSide }));
playerRing.rotation.x = -Math.PI / 2; playerRing.position.y = 0.02; player.add(playerRing);

// --- 8. FLOOR PADS, POINTERS & SEQUENTIAL UNLOCKS ---
function createPadTex(title, price, border = '#22C55E', pill = '#16A34A') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.beginPath(); ctx.roundRect(16, 16, 224, 224, 42); ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = border; ctx.stroke();
  ctx.fillStyle = '#334155'; ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(title, 128, 92);
  ctx.fillStyle = pill; ctx.beginPath(); ctx.roundRect(38, 126, 180, 66, 33); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '900 36px sans-serif'; ctx.fillText(price, 128, 170);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

const pointerArrow = new THREE.Group();
const aCone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.52, 16), new THREE.MeshStandardMaterial({ color: 0xFF2E93, emissive: 0xFF2E93, emissiveIntensity: 0.35 }));
aCone.rotation.x = Math.PI;
const aStem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12), new THREE.MeshStandardMaterial({ color: 0xFF2E93, emissive: 0xFF2E93, emissiveIntensity: 0.35 }));
aStem.position.y = 0.38; pointerArrow.add(aCone, aStem); scene.add(pointerArrow);

const floorArrows = [];
for (let i = 0; i < 4; i++) {
  const ch = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 3), new THREE.MeshBasicMaterial({ color: 0x22C55E, transparent: true, opacity: 0.85 }));
  ch.rotation.x = Math.PI / 2; ch.position.y = 0.03; ch.visible = false; scene.add(ch); floorArrows.push(ch);
}

const unlockSequence = [
  { id: 'gate', title: 'GATE', x: 0, z: 4.5, cost: 0 },
  { id: 'table1', title: 'TABLE 1', x: 3.3, z: 2.3, cost: 25 },
  { id: 'chaiMachine', title: 'CHAI', x: -3.5, z: -2.2, cost: 15 },
  { id: 'counter', title: 'COUNTER', x: 0.6, z: -2.2, cost: 10 },
  { id: 'trash', title: 'TRASH', x: -3.4, z: 2.2, cost: 10 },
  { id: 'table2', title: 'TABLE 2', x: 3.3, z: -1.6, cost: 60 },
  { id: 'hrRoom', title: 'HR ROOM', x: -4.2, z: 4.4, cost: 80 }
];

let currentPad = null;
const stationObjects = {}, popAnimations = [], carriedChais = [], machineChais = [];
let machineTimer = 0, counterCashStack = [], customerQueue = [], loudGuest = null, loudCooldown = 18, helperBot = null, floorBooster = null, speedBoostTimer = 0;
const tables = [
  { id: 1, x: 3.3, z: 2.3, dirty: false, trashMesh: null, cashStack: [], customer: null },
  { id: 2, x: 3.3, z: -1.6, dirty: false, trashMesh: null, cashStack: [], customer: null }
];

const popIn = (obj) => { obj.visible = true; obj.scale.set(0.05, 0.05, 0.05); popAnimations.push({ obj, t: 0 }); };

function spawnNextPad() {
  if (currentPad) { scene.remove(currentPad.mesh); currentPad = null; }
  const next = unlockSequence.find((s) => !state.unlocked[s.id]);
  if (!next) { updateHUD(); return; }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), new THREE.MeshBasicMaterial({ map: createPadTex(next.title, next.cost === 0 ? 'OPEN' : `₹${next.cost}`), transparent: true }));
  m.rotation.x = -Math.PI / 2; m.position.set(next.x, 0.025, next.z); scene.add(m);
  currentPad = { ...next, paid: 0, mesh: m };
  updateHUD();
}

function makeRing(x, z, col) {
  const r = new THREE.Mesh(new THREE.RingGeometry(0.68, 0.85, 32), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
  r.rotation.x = -Math.PI / 2; r.position.set(x, 0.025, z); scene.add(r); return r;
}
function makeBill() {
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.1, 0.25), new THREE.MeshStandardMaterial({ color: 0x4CD964 }));
  b.castShadow = true; return b;
}
function makeTableSet(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const c1 = modelTemplates.chair.clone(); c1.position.set(-0.98, 0, 0); c1.lookAt(x, 0, z);
  const c2 = modelTemplates.chair.clone(); c2.position.set(0.98, 0, 0); c2.lookAt(x, 0, z);
  g.add(modelTemplates.table.clone(), c1, c2); scene.add(g); return g;
}
function spawnWorker() {
  if (helperBot) return;
  helperBot = createCharacter(0x10B981, 0xFACC15, false);
  helperBot.position.set(-4.2, 0, 4.4); scene.add(helperBot); helperBot.userData.carried = null;
}

function buildStations() {
  const cs = new THREE.Group(); cs.position.set(-3.5, 0, -3.8);
  const sc = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.72, 1.3), new THREE.MeshStandardMaterial({ color: 0xF97316 }));
  sc.position.y = 0.36; sc.castShadow = true;
  const mm = modelTemplates.chai_machine.clone(); mm.position.set(-0.18, 0.72, 0);
  cs.add(sc, mm); cs.visible = state.unlocked.chaiMachine; scene.add(cs);
  stationObjects.chaiStation = cs;
  stationObjects.chaiRing = makeRing(-3.5, -2.2, 0xFACC15); stationObjects.chaiRing.visible = state.unlocked.chaiMachine;

  const cg = new THREE.Group(); cg.position.set(0.6, 0, -0.8);
  const cb = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.84, 1.15), new THREE.MeshStandardMaterial({ color: 0xFB923C })); cb.position.y = 0.42; cb.castShadow = true;
  const ct = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 1.25), new THREE.MeshStandardMaterial({ color: 0xFFFBEB })); ct.position.y = 0.88;
  cg.add(cb, ct); cg.visible = state.unlocked.counter; scene.add(cg);
  stationObjects.counterGroup = cg;
  stationObjects.serveRing = makeRing(0.6, -2.2, 0x22C55E); stationObjects.serveRing.visible = state.unlocked.counter;

  stationObjects.table1Group = makeTableSet(3.3, 2.3); stationObjects.table1Group.visible = state.unlocked.table1;
  stationObjects.table2Group = makeTableSet(3.3, -1.6); stationObjects.table2Group.visible = state.unlocked.table2;

  const tg = new THREE.Group(); tg.position.set(-4.6, 0, 2.2); tg.add(modelTemplates.trash_bin.clone());
  tg.visible = state.unlocked.trash; scene.add(tg);
  stationObjects.trashGroup = tg;
  stationObjects.trashRing = makeRing(-3.4, 2.2, 0xEF4444); stationObjects.trashRing.visible = state.unlocked.trash;

  const hrPad = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: createPadTex('HR STAFF', 'OPEN', '#3B82F6', '#2563EB'), transparent: true }));
  hrPad.rotation.x = -Math.PI / 2; hrPad.position.set(-4.2, 0.025, 4.4); hrPad.visible = state.unlocked.hrRoom;
  scene.add(hrPad); stationObjects.hrPadMesh = hrPad;

  if (state.stats.workers > 0) spawnWorker();
  spawnNextPad();
}

function unlockStep(id) {
  state.unlocked[id] = true;
  if (id === 'gate') { scene.remove(gateBarrier); addXP(3); }
  else if (id === 'table1') { popIn(stationObjects.table1Group); addXP(4); }
  else if (id === 'chaiMachine') { popIn(stationObjects.chaiStation); stationObjects.chaiRing.visible = true; addXP(4); }
  else if (id === 'counter') { popIn(stationObjects.counterGroup); stationObjects.serveRing.visible = true; addXP(4); }
  else if (id === 'trash') { popIn(stationObjects.trashGroup); stationObjects.trashRing.visible = true; addXP(5); }
  else if (id === 'table2') { popIn(stationObjects.table2Group); addXP(6); }
  else if (id === 'hrRoom') { stationObjects.hrPadMesh.visible = true; addXP(8); openHRModal(); }
  saveState(); spawnNextPad();
}

// --- 9. UI & MODALS ---
const modalBackdrop = document.getElementById('modal-backdrop');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
function openModal(title, html) { modalTitle.textContent = title; modalBody.innerHTML = html; modalBackdrop.style.display = 'flex'; }
const closeModal = () => (modalBackdrop.style.display = 'none');
document.getElementById('modal-close').onclick = closeModal;

function openLevelUpModal() {
  playTone(560, 'triangle', 0.35, 0.25);
  openModal(`⭐ LEVEL UP! (Lv.${state.level})`, `<div style="text-align:center;"><p style="font-weight:900;margin-bottom:10px;">+20 💎 Gems & +1 ☕ Token</p><button class="act-btn btn-blue" style="width:100%;padding:11px;margin-bottom:8px;" id="lx2">▶ FREE x2 (+40 💎)</button><button class="act-btn btn-green" style="width:100%;padding:10px;" id="lx1">Claim Reward</button></div>`);
  document.getElementById('lx2').onclick = () => { state.gems += 40; state.tokens += 2; saveState(); updateHUD(); closeModal(); };
  document.getElementById('lx1').onclick = () => { state.gems += 20; state.tokens += 1; saveState(); updateHUD(); closeModal(); };
}

function openHRModal() {
  const hired = state.stats.workers > 0, cost = state.stats.workerSpeedLv * 60;
  openModal('👔 HR Staff Office', `<div class="upgrade-row"><div class="upgrade-info"><h4>👨‍🍳 Auto-Waiter (Raju)</h4><p>${hired ? 'Active!' : 'Auto-serves Chai'}</p></div>${hired ? '<b style="color:#16A34A;">HIRED ✓</b>' : '<button class="act-btn btn-blue" id="hire-b">▶ FREE</button>'}</div><div class="upgrade-row"><div class="upgrade-info"><h4>⚡ Staff Speed (Lv.${state.stats.workerSpeedLv})</h4><p>Faster delivery</p></div><button class="act-btn btn-green" id="wspd-b">₹${cost}</button></div>`);
  if (document.getElementById('hire-b')) document.getElementById('hire-b').onclick = () => { state.stats.workers = 1; spawnWorker(); saveState(); openHRModal(); };
  document.getElementById('wspd-b').onclick = () => { if (state.cash >= cost) { state.cash -= cost; state.stats.workerSpeedLv++; saveState(); updateHUD(); openHRModal(); } };
}

function openUpgradeModal() {
  const sc = state.stats.speedLv * 45, cc = state.stats.stackLv * 55, pc = state.stats.profitLv * 65;
  openModal('⚡ Tapri Upgrades', `<div class="upgrade-row"><div class="upgrade-info"><h4>👟 Speed (Lv.${state.stats.speedLv})</h4><p>Run faster</p></div><button class="act-btn btn-green" id="us">₹${sc}</button></div><div class="upgrade-row"><div class="upgrade-info"><h4>🙌 Stack (Lv.${state.stats.stackLv})</h4><p>Carry ${3 + state.stats.stackLv} Kulhads</p></div><button class="act-btn btn-green" id="uc">₹${cc}</button></div><div class="upgrade-row"><div class="upgrade-info"><h4>💰 Price (Lv.${state.stats.profitLv})</h4><p>₹${10 + (state.stats.profitLv - 1) * 5} / Kulhad</p></div><button class="act-btn btn-green" id="up">₹${pc}</button></div>`);
  document.getElementById('us').onclick = () => { if (state.cash >= sc) { state.cash -= sc; state.stats.speedLv++; saveState(); updateHUD(); openUpgradeModal(); } };
  document.getElementById('uc').onclick = () => { if (state.cash >= cc) { state.cash -= cc; state.stats.stackLv++; saveState(); updateHUD(); openUpgradeModal(); } };
  document.getElementById('up').onclick = () => { if (state.cash >= pc) { state.cash -= pc; state.stats.profitLv++; saveState(); updateHUD(); openUpgradeModal(); } };
}

function openDiaryModal() {
  const q1 = state.quests.served >= 5, q2 = state.quests.cleaned >= 3;
  openModal('📋 Tapri Diary', `<div class="upgrade-row"><div class="upgrade-info"><h4>☕ Serve 5 Chais</h4><p>${Math.min(5, state.quests.served)} / 5</p></div><button class="act-btn ${state.quests.claimedServe ? 'btn-orange' : (q1 ? 'btn-green' : 'btn-blue')}" id="q1">${state.quests.claimedServe ? 'DONE' : (q1 ? '+2 ☕' : 'Active')}</button></div><div class="upgrade-row"><div class="upgrade-info"><h4>🧹 Clean 3 Tables</h4><p>${Math.min(3, state.quests.cleaned)} / 3</p></div><button class="act-btn ${state.quests.claimedClean ? 'btn-orange' : (q2 ? 'btn-green' : 'btn-blue')}" id="q2">${state.quests.claimedClean ? 'DONE' : (q2 ? '+2 ☕' : 'Active')}</button></div>`);
  document.getElementById('q1').onclick = () => { if (q1 && !state.quests.claimedServe) { state.quests.claimedServe = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal(); } };
  document.getElementById('q2').onclick = () => { if (q2 && !state.quests.claimedClean) { state.quests.claimedClean = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal(); } };
}

function openMapModal() {
  openModal('🗺️ World Franchise Map', `<div class="city-card current"><div><b>🇮🇳 1. Banaras Gali Tapri</b><br><small>Kulhad Chai</small></div><b style="color:#16A34A;">ACTIVE</b></div><div class="city-card"><div><b>🇮🇳 2. Delhi Chandni Chowk</b><br><small>Chole Bhature</small></div><b>🔒 Lv.10</b></div><div class="city-card"><div><b>🇮🇳 3. Mumbai Marine Drive</b><br><small>Vada Pav & Pani Puri</small></div><b>🔒 Lv.18</b></div><div class="city-card"><div><b>🇦🇪 4. Dubai Marina</b><br><small>Karak Chai</small></div><b>🔒 Lv.26</b></div>`);
}

function openSettingsModal() {
  let btns = '<div class="lang-grid">';
  for (const [k, v] of Object.entries(LANGUAGES)) btns += `<button class="lang-opt ${state.lang === k ? 'selected' : ''}" data-l="${k}">${v.name}</button>`;
  btns += '</div>';
  openModal('🌐 Language & Settings', `<p style="font-size:12px;font-weight:800;margin-bottom:8px;">Default: English</p>${btns}<button class="act-btn btn-red" style="width:100%;margin-top:12px;padding:10px;" id="rst">🔄 Reset Progress</button>`);
  document.querySelectorAll('.lang-opt').forEach((b) => (b.onclick = () => { state.lang = b.getAttribute('data-l'); saveState(); applyLanguageUI(); openSettingsModal(); }));
  document.getElementById('rst').onclick = () => { localStorage.removeItem(SAVE_KEY); location.reload(); };
}

document.getElementById('menu-btn').onclick = openSettingsModal;
document.getElementById('lang-quick-btn').onclick = openSettingsModal;
document.getElementById('shop-btn').onclick = openUpgradeModal;
document.getElementById('nav-upg').onclick = openUpgradeModal;
document.getElementById('nav-hr').onclick = openHRModal;
document.getElementById('nav-map').onclick = openMapModal;
document.getElementById('diary-btn').onclick = openDiaryModal;
document.getElementById('adfree-btn').onclick = () => openModal('💎 AD-FREE PACK', '<p style="text-align:center;font-weight:800;">Remove All Ads + 550 Gems (Play Store Build)</p>');

let currentTargetPos = null;
function updateHUD() {
  document.getElementById('cash-val').textContent = Math.floor(state.cash);
  document.getElementById('gem-val').textContent = state.gems;
  document.getElementById('tok-val').textContent = state.tokens;
  document.getElementById('level-num').textContent = state.level;
  document.getElementById('xp-fill').style.width = `${Math.min(100, (state.xp / state.xpMax) * 100)}%`;
  document.getElementById('xp-text').textContent = `${state.xp}/${state.xpMax}`;

  const dirtyTbl = tables.find((tb) => tb.dirty);
  const guide = document.getElementById('guide-toast');
  if (currentPad) {
    currentTargetPos = new THREE.Vector3(currentPad.x, 0, currentPad.z);
    pointerArrow.visible = true; pointerArrow.position.set(currentPad.x, 1.85, currentPad.z);
    const m = { gate: 'gGate', table1: 'gTable1', chaiMachine: 'gChai', counter: 'gCounter', trash: 'gTrash', table2: 'gTable2', hrRoom: 'gHR' };
    guide.textContent = t(m[currentPad.id] || 'gIdle');
  } else if (loudGuest) {
    currentTargetPos = loudGuest.mesh.position.clone();
    pointerArrow.visible = true; pointerArrow.position.set(loudGuest.mesh.position.x, 2.2, loudGuest.mesh.position.z);
    guide.textContent = t('gLoud');
  } else if (dirtyTbl) {
    if (carryingTrash) { currentTargetPos = new THREE.Vector3(-3.4, 0, 2.2); pointerArrow.visible = true; pointerArrow.position.set(-3.4, 1.85, 2.2); guide.textContent = t('gDump'); }
    else { currentTargetPos = new THREE.Vector3(dirtyTbl.x, 0, dirtyTbl.z); pointerArrow.visible = true; pointerArrow.position.set(dirtyTbl.x, 1.85, dirtyTbl.z); guide.textContent = t('gClean'); }
  } else if (customerQueue.length > 0 && carriedChais.length === 0) {
    currentTargetPos = new THREE.Vector3(-3.5, 0, -2.2); pointerArrow.visible = true; pointerArrow.position.set(-3.5, 2.1, -2.2); guide.textContent = t('gPickChai');
  } else if (customerQueue.length > 0 && carriedChais.length > 0) {
    currentTargetPos = new THREE.Vector3(0.6, 0, -2.2); pointerArrow.visible = true; pointerArrow.position.set(0.6, 1.85, -2.2); guide.textContent = t('gServe');
  } else {
    currentTargetPos = null; pointerArrow.visible = false; guide.textContent = t('gIdle');
  }
}

function addXP(amt) {
  state.xp += amt;
  if (state.xp >= state.xpMax) { state.xp -= state.xpMax; state.level++; state.xpMax = Math.floor(state.xpMax * 1.6); openLevelUpModal(); }
  saveState(); updateHUD();
}

// --- 10. JOYSTICK ---
const joyZone = document.getElementById('joystick-zone'), joyBase = document.getElementById('joy-base'), joyKnob = document.getElementById('joy-knob');
let joyActive = false, joyStart = { x: 0, y: 0 }, moveInput = { x: 0, z: 0 };

joyZone.addEventListener('pointerdown', (e) => {
  joyActive = true; joyStart = { x: e.clientX, y: e.clientY };
  joyBase.style.left = `${e.clientX}px`; joyBase.style.top = `${e.clientY}px`; joyBase.style.display = 'block';
  joyKnob.style.transform = 'translate(-50%, -50%)';
});
window.addEventListener('pointermove', (e) => {
  if (!joyActive) return;
  const dx = e.clientX - joyStart.x, dy = e.clientY - joyStart.y, dist = Math.hypot(dx, dy), cl = Math.min(dist, 40), ang = Math.atan2(dy, dx);
  const kx = Math.cos(ang) * cl, ky = Math.sin(ang) * cl;
  joyKnob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;
  if (dist > 6) {
    const sx = kx / 40, sy = ky / 40, ca = 0.68;
    moveInput.x = sx * Math.cos(ca) + sy * Math.sin(ca);
    moveInput.z = -sx * Math.sin(ca) + sy * Math.cos(ca);
  } else { moveInput.x = 0; moveInput.z = 0; }
});
window.addEventListener('pointerup', () => { joyActive = false; joyBase.style.display = 'none'; moveInput.x = 0; moveInput.z = 0; });

// --- 11. GAMEPLAY ---
let carryingTrash = false, carriedTrashMesh = null, spawnCd = 0, boostCd = 14, hrCd = 0;
const getFreeTable = () => tables.find((tb) => (tb.id === 1 ? state.unlocked.table1 : state.unlocked.table2) && !tb.dirty && !tb.customer);

function updateCustomers(dt) {
  if (state.unlocked.gate && state.unlocked.table1 && state.unlocked.counter && customerQueue.length < 4) {
    spawnCd -= dt;
    if (spawnCd <= 0) {
      spawnCd = 2.4;
      const cust = createCharacter([0x93C5FD, 0x7DD3FC, 0xA5B4FC][customerQueue.length % 3], 0x38BDF8, true);
      cust.position.set(0.6, 0, 7.8); scene.add(cust);
      customerQueue.push({ mesh: cust, ready: false });
    }
  }
  if (state.unlocked.counter && customerQueue.length >= 2 && !loudGuest) {
    loudCooldown -= dt;
    if (loudCooldown <= 0) {
      loudCooldown = 28;
      const g = createCharacter(0xEF4444, 0xEF4444, false); g.position.set(-0.9, 0, 2.2); g.rotation.y = Math.PI / 2;
      scene.add(g); loudGuest = { mesh: g }; updateHUD();
    }
  }
  customerQueue.forEach((c, i) => {
    const dir = new THREE.Vector3(0.6, 0, 0.55 + i * 1.1).sub(c.mesh.position); dir.y = 0;
    if (dir.length() > 0.08) {
      dir.normalize(); c.mesh.position.addScaledVector(dir, 3.1 * dt); c.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      c.mesh.userData.walkPhase += dt * 12;
      c.mesh.userData.leftLeg.rotation.x = Math.sin(c.mesh.userData.walkPhase) * 0.55;
      c.mesh.userData.rightLeg.rotation.x = -Math.sin(c.mesh.userData.walkPhase) * 0.55;
    } else {
      c.mesh.rotation.y = Math.PI; c.mesh.userData.leftLeg.rotation.x = 0; c.mesh.userData.rightLeg.rotation.x = 0;
      if (i === 0 && !c.ready) { c.ready = true; updateHUD(); }
    }
  });
  tables.forEach((tb) => {
    const tc = tb.customer; if (!tc) return;
    if (tc.state === 'toTable') {
      const dir = new THREE.Vector3(tb.x - 0.95, 0, tb.z).sub(tc.mesh.position); dir.y = 0;
      if (dir.length() > 0.1) {
        dir.normalize(); tc.mesh.position.addScaledVector(dir, 3.2 * dt); tc.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      } else { tc.state = 'drinking'; tc.timer = 2.8; tc.mesh.position.set(tb.x - 0.95, 0.16, tb.z); tc.mesh.rotation.y = Math.PI / 2; }
    } else if (tc.state === 'drinking') {
      tc.timer -= dt;
      if (tc.timer <= 0) {
        if (tc.heldChai) { tc.mesh.remove(tc.heldChai); tc.heldChai.position.set(tb.x, 0.78, tb.z); scene.add(tc.heldChai); tb.trashMesh = tc.heldChai; }
        tb.dirty = true;
        for (let i = 0; i < 3; i++) { const b = makeBill(); b.position.set(tb.x + 0.55, 0.8 + i * 0.11, tb.z); scene.add(b); tb.cashStack.push(b); }
        tc.mesh.position.set(tb.x - 0.95, 0, tb.z); tc.state = 'leaving'; updateHUD();
      }
    } else if (tc.state === 'leaving') {
      const dir = new THREE.Vector3(-0.6, 0, 8.2).sub(tc.mesh.position); dir.y = 0;
      if (dir.length() > 0.15) { dir.normalize(); tc.mesh.position.addScaledVector(dir, 3.4 * dt); tc.mesh.rotation.y = Math.atan2(dir.x, dir.z); }
      else { scene.remove(tc.mesh); tb.customer = null; updateHUD(); }
    }
  });
}

function updateHelperBot(dt) {
  if (!helperBot) return;
  const spd = 3.2 + state.stats.workerSpeedLv * 0.5;
  const goal = helperBot.userData.carried ? new THREE.Vector3(0.6, 0, -2.2) : new THREE.Vector3(-3.5, 0, -2.2);
  const dir = goal.clone().sub(helperBot.position); dir.y = 0;
  if (dir.length() > 0.25) {
    dir.normalize(); helperBot.position.addScaledVector(dir, spd * dt); helperBot.rotation.y = Math.atan2(dir.x, dir.z);
  } else if (!helperBot.userData.carried && machineChais.length > 0 && customerQueue.length > 0 && getFreeTable()) {
    const cup = machineChais.pop(); scene.remove(cup); cup.position.set(0, 0.85, 0.35); helperBot.add(cup); helperBot.userData.carried = cup;
  } else if (helperBot.userData.carried) {
    const ft = getFreeTable();
    if (ft && customerQueue.length > 0 && customerQueue[0].ready) {
      const co = customerQueue.shift(), cup = helperBot.userData.carried;
      helperBot.remove(cup); helperBot.userData.carried = null; cup.position.set(0, 0.85, 0.34); co.mesh.add(cup);
      ft.customer = { mesh: co.mesh, heldChai: cup, state: 'toTable', timer: 0 }; state.quests.served++; addXP(2);
    }
  }
}

function updateInteractions(dt) {
  const px = player.position.x, pz = player.position.z;
  const maxCarry = 3 + state.stats.stackLv, cupVal = 10 + (state.stats.profitLv - 1) * 5;

  if (currentPad && Math.hypot(px - currentPad.x, pz - currentPad.z) < 1.05) {
    if (currentPad.cost === 0) { playTone(460); unlockStep(currentPad.id); }
    else if (state.cash >= 1 && currentPad.paid < currentPad.cost) {
      const step = Math.min(2, state.cash, currentPad.cost - currentPad.paid);
      state.cash -= step; currentPad.paid += step; playTone(550 + currentPad.paid * 6, 'sine', 0.05, 0.06);
      currentPad.mesh.material.map.dispose();
      currentPad.mesh.material.map = createPadTex(currentPad.title, `₹${Math.ceil(currentPad.cost - currentPad.paid)}`);
      currentPad.mesh.material.needsUpdate = true; updateHUD();
      if (currentPad.paid >= currentPad.cost) { playTone(680, 'triangle', 0.22); unlockStep(currentPad.id); }
    }
  }

  if (state.unlocked.hrRoom && hrCd <= 0 && Math.hypot(px - -4.2, pz - 4.4) < 0.95) { hrCd = 4; openHRModal(); }
  if (hrCd > 0) hrCd -= dt;

  if (state.unlocked.chaiMachine && machineChais.length < 6) {
    machineTimer += dt;
    if (machineTimer >= 1.2) {
      machineTimer = 0; const cup = modelTemplates.kulhad_chai.clone(), idx = machineChais.length;
      cup.position.set(-2.95 + (idx % 2) * 0.34, 0.74 + Math.floor(idx / 2) * 0.28, -3.7);
      scene.add(cup); machineChais.push(cup);
    }
  }

  if (state.unlocked.chaiMachine && !carryingTrash && carriedChais.length < maxCarry && machineChais.length > 0 && Math.hypot(px - -3.5, pz - -2.2) < 1.0) {
    const cup = machineChais.pop(); scene.remove(cup); cup.position.set(0, 0.85 + carriedChais.length * 0.26, 0.36);
    player.add(cup); carriedChais.push(cup); playTone(490); updateHUD();
  }

  const ft = getFreeTable();
  if (state.unlocked.counter && ft && customerQueue.length > 0 && customerQueue[0].ready && carriedChais.length > 0 && Math.hypot(px - 0.6, pz - -2.2) < 1.05) {
    const co = customerQueue.shift(), cup = carriedChais.pop();
    player.remove(cup); cup.position.set(0, 0.85, 0.34); co.mesh.add(cup);
    ft.customer = { mesh: co.mesh, heldChai: cup, state: 'toTable', timer: 0 };
    for (let i = 0; i < 2; i++) { const b = makeBill(); b.position.set(1.35, 0.96 + counterCashStack.length * 0.11, -0.8); scene.add(b); counterCashStack.push(b); }
    state.quests.served++; addXP(3); playTone(620, 'triangle', 0.15); updateHUD();
  }

  if (counterCashStack.length > 0 && Math.hypot(px - 1.35, pz - -1.9) < 1.4) {
    state.cash += counterCashStack.length * cupVal; counterCashStack.forEach((b) => scene.remove(b)); counterCashStack = [];
    playTone(750); saveState(); updateHUD();
  }

  tables.forEach((tb) => {
    if (tb.cashStack.length > 0 && Math.hypot(px - tb.x, pz - tb.z) < 1.7) {
      state.cash += tb.cashStack.length * cupVal; tb.cashStack.forEach((b) => scene.remove(b)); tb.cashStack = [];
      playTone(800); saveState(); updateHUD();
    }
    if (tb.dirty && !carryingTrash && carriedChais.length === 0 && tb.trashMesh && Math.hypot(px - tb.x, pz - tb.z) < 1.7) {
      scene.remove(tb.trashMesh); tb.trashMesh.position.set(0, 0.86, 0.36); player.add(tb.trashMesh);
      carriedTrashMesh = tb.trashMesh; tb.trashMesh = null; tb.dirty = false; carryingTrash = true; playTone(370); updateHUD();
    }
  });

  if (carryingTrash && state.unlocked.trash && carriedTrashMesh && Math.hypot(px - -3.4, pz - 2.2) < 1.1) {
    player.remove(carriedTrashMesh); carriedTrashMesh = null; carryingTrash = false; state.quests.cleaned++; addXP(2); playTone(520); updateHUD();
  }

  if (loudGuest && Math.hypot(px - loudGuest.mesh.position.x, pz - loudGuest.mesh.position.z) < 1.15) {
    scene.remove(loudGuest.mesh); loudGuest = null; state.cash += 50; addXP(4); playTone(860, 'triangle', 0.2); updateHUD();
  }

  if (state.unlocked.trash && !floorBooster) {
    boostCd -= dt;
    if (boostCd <= 0) {
      boostCd = 24; const isCash = Math.random() > 0.5;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: createPadTex(isCash ? 'BONUS' : 'BOOST', isCash ? '₹250 FREE' : '180% SPEED', '#EC4899', '#DB2777'), transparent: true }));
      m.rotation.x = -Math.PI / 2; m.position.set(-1.2, 0.03, 2.6); scene.add(m);
      floorBooster = { mesh: m, isCash, life: 16 };
    }
  }
  if (floorBooster) {
    floorBooster.life -= dt;
    if (Math.hypot(px - floorBooster.mesh.position.x, pz - floorBooster.mesh.position.z) < 1.0) {
      if (floorBooster.isCash) state.cash += 250; else speedBoostTimer = 15;
      playTone(780, 'triangle', 0.22); scene.remove(floorBooster.mesh); floorBooster = null; saveState(); updateHUD();
    } else if (floorBooster.life <= 0) { scene.remove(floorBooster.mesh); floorBooster = null; }
  }
}

// --- 12. RENDER LOOP ---
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05), el = clock.getElapsedTime();

  for (let i = popAnimations.length - 1; i >= 0; i--) {
    const a = popAnimations[i]; a.t += dt * 4.2;
    if (a.t >= 1) { a.obj.scale.set(1, 1, 1); popAnimations.splice(i, 1); }
    else a.obj.scale.setScalar(Math.max(0.05, Math.sin(a.t * Math.PI * 0.7) * 1.15));
  }

  if (speedBoostTimer > 0) speedBoostTimer -= dt;
  const spd = (4.5 + (state.stats.speedLv - 1) * 0.45) * (speedBoostTimer > 0 ? 1.65 : 1);
  const carry = carriedChais.length > 0 || carryingTrash;

  if (Math.abs(moveInput.x) > 0.01 || Math.abs(moveInput.z) > 0.01) {
    player.position.x = THREE.MathUtils.clamp(player.position.x + moveInput.x * spd * dt, -5.2, 5.2);
    player.position.z = THREE.MathUtils.clamp(player.position.z + moveInput.z * spd * dt, -5.1, 5.2);
    player.rotation.y = Math.atan2(moveInput.x, moveInput.z);
    player.userData.walkPhase += dt * 15;
    player.userData.leftLeg.rotation.x = Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.rightLeg.rotation.x = -Math.sin(player.userData.walkPhase) * 0.65;
  } else {
    player.userData.leftLeg.rotation.x = 0; player.userData.rightLeg.rotation.x = 0;
  }
  player.userData.leftArm.rotation.x = carry ? -1.1 : 0;
  player.userData.rightArm.rotation.x = carry ? -1.1 : 0;

  const fx = player.position.x * 0.45, fz = player.position.z * 0.45 + 0.8;
  camera.position.lerp(new THREE.Vector3(fx + camOffset.x, camOffset.y, fz + camOffset.z), 0.08);
  camera.lookAt(fx, 0.4, fz);

  if (pointerArrow.visible) { pointerArrow.position.y = 1.9 + Math.sin(el * 5) * 0.22; pointerArrow.rotation.y += dt * 2.5; }
  if (currentTargetPos) {
    const st = new THREE.Vector3(player.position.x, 0.03, player.position.z), d = st.distanceTo(currentTargetPos);
    floorArrows.forEach((ch, i) => {
      const f = ((i + 1) / 5 + el * 0.45) % 1;
      if (d > 1.4) { ch.visible = true; ch.position.lerpVectors(st, currentTargetPos, f); ch.position.y = 0.03; ch.lookAt(currentTargetPos.x, 0.03, currentTargetPos.z); ch.rotateX(Math.PI / 2); }
      else ch.visible = false;
    });
  } else floorArrows.forEach((c) => (c.visible = false));

  trafficCars.forEach((tc) => {
    tc.mesh.position.x += tc.speed * dt;
    if (tc.speed > 0 && tc.mesh.position.x > 24) tc.mesh.position.x = -24;
    if (tc.speed < 0 && tc.mesh.position.x < -24) tc.mesh.position.x = 24;
  });

  updateCustomers(dt); updateHelperBot(dt); updateInteractions(dt);
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

// --- 13. INSTANT BOOT (Starts immediately, swaps in .glb models as they arrive) ---
createFallbacks();
buildStations();
applyLanguageUI();
const loaderDiv = document.getElementById('loader');
loaderDiv.style.opacity = '0';
setTimeout(() => (loaderDiv.style.display = 'none'), 250);
animate();

// Background-load user's .glb models and hot-swap them seamlessly
Promise.all([
  loadGLB('chai_machine', './models/chai_machine.glb', 1.15),
  loadGLB('kulhad_chai', './models/kulhad_chai.glb', 0.34),
  loadGLB('table', './models/table.glb', 0.78),
  loadGLB('chair', './models/chair.glb', 0.68),
  loadGLB('trash_bin', './models/trash_bin.glb', 0.95)
]).then(() => {
  if (stationObjects.chaiStation) {
    stationObjects.chaiStation.children[1].copy(modelTemplates.chai_machine.clone());
  }
  if (stationObjects.trashGroup) {
    stationObjects.trashGroup.children[0].copy(modelTemplates.trash_bin.clone());
  }
});
