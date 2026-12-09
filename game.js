import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// --- 1. MULTI-LANGUAGE (Default: English, Coin Symbol 🪙) ---
const LANGUAGES = {
  en: { name: 'English (Default)', code: 'EN', shop: 'SHOP', adFree: 'AD-FREE', diary: 'DIARY', map: 'MAP', tapri: 'TAPRI', upgrade: 'UPGRADE', gUnlock: 'Unlock Next Zone on Floor', gPick: 'Pick up Chai / Samosa from Kitchen!', gServe: 'Serve Customer at Counter!', gDrive: 'Deliver Parcel to Auto-Rickshaw!', gClean: 'Pick up dirty plates from Table!', gDump: 'Throw trash in Trash Bin!', gLoud: 'Calm down loud phone guest (+🪙50)!', gIdle: 'Tapri booming! Collect coins & expand!' },
  hi: { name: 'हिन्दी (Hindi)', code: 'हिं', shop: 'दुकान', adFree: 'नो-एड्स', diary: 'डायरी', map: 'नक्शा', tapri: 'टपरी', upgrade: 'अपग्रेड', gUnlock: 'फर्श पर अगला ज़ोन अनलॉक करें', gPick: 'किचन से गरम चाय / समोसा उठाएं!', gServe: 'काउंटर पर ग्राहक को सर्व करें!', gDrive: 'ऑटो-रिक्शा ड्राइव-थ्रू पर पार्सल दें!', gClean: 'टेबल से खाली बर्तन उठाएं!', gDump: 'कचरा कूड़ेदान में डालें!', gLoud: 'फोन पर चिल्लाने वाले को भगाएं (+🪙50)!', gIdle: 'टपरी शानदार चल रही है! कॉइन्स जमा करें!' },
  es: { name: 'Español', code: 'ES', shop: 'TIENDA', adFree: 'SIN ADS', diary: 'DIARIO', map: 'MAPA', tapri: 'LOCAL', upgrade: 'MEJORA', gUnlock: 'Desbloquea la siguiente zona', gPick: '¡Recoge té o samosa!', gServe: '¡Sirve en el mostrador!', gDrive: '¡Entrega al Auto-Rickshaw!', gClean: '¡Limpia la mesa sucia!', gDump: '¡Tira la basura!', gLoud: '¡Calma al huésped ruidoso (+🪙50)!', gIdle: '¡Negocio creciendo!' },
  fr: { name: 'Français', code: 'FR', shop: 'BOUTIQUE', adFree: 'SANS PUB', diary: 'JOURNAL', map: 'CARTE', tapri: 'CAFÉ', upgrade: 'AMÉLIORER', gUnlock: 'Débloquez la zone suivante', gPick: 'Prenez du thé ou samosa !', gServe: 'Servez au comptoir !', gDrive: 'Livrez au Drive-Thru !', gClean: 'Nettoyez la table !', gDump: 'Jetez à la poubelle !', gLoud: 'Calmez le client bruyant (+🪙50) !', gIdle: 'Super travail !' },
  ar: { name: 'العربية', code: 'AR', shop: 'المتجر', adFree: 'بدون إعلانات', diary: 'المهام', map: 'الخريطة', tapri: 'المقهى', upgrade: 'ترقية', gUnlock: 'افتح المنطقة التالية', gPick: 'خذ الشاي أو السمبوسة!', gServe: 'قدم الطلب للزبون!', gDrive: 'سلم الطلب للسيارة!', gClean: 'نظف الطاولة!', gDump: 'ارمِ القمامة!', gLoud: 'اهدئ الزبون المزعج (+🪙50)!', gIdle: 'المقهى يعمل بنجاح!' },
  pt: { name: 'Português', code: 'PT', shop: 'LOJA', adFree: 'SEM ADS', diary: 'DIÁRIO', map: 'MAPA', tapri: 'CAFÉ', upgrade: 'EVOLUIR', gUnlock: 'Desbloqueie a próxima área', gPick: 'Pegue chá ou samosa!', gServe: 'Sirva no balcão!', gDrive: 'Entregue no Drive-Thru!', gClean: 'Limpe a mesa!', gDump: 'Jogue na lixeira!', gLoud: 'Acalme o cliente (+🪙50)!', gIdle: 'Negócio bombando!' }
};
const t = (k) => (LANGUAGES[state.lang] || LANGUAGES.en)[k] || LANGUAGES.en[k] || k;

// --- 2. SAVE STATE (Speed strictly capped at Max Lv.5) ---
const SAVE_KEY = 'chai_ready_save_v8';
const MAX_LV = 5;
const defaultState = {
  lang: 'en', cash: 60, gems: 0, tokens: 0, level: 1, xp: 0, xpMax: 15,
  stats: { speedLv: 1, stackLv: 1, profitLv: 1, workerSpeedLv: 1, workerCapLv: 1 },
  hired: { raju: false, chotu: false, priya: false },
  quests: { served: 0, cleaned: 0, c1: false, c2: false },
  unlocked: {
    gate: false, table1: false, chai1: false, counter: false, trash: false,
    upgOffice: false, hrOffice: false, table2: false, chai2: false,
    samosa1: false, table3: false, driveThru: false, table4: false, vipPack: false
  }
};

let state = (() => {
  try {
    const p = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!p) return JSON.parse(JSON.stringify(defaultState));
    const st = { ...defaultState.stats, ...(p.stats || {}) };
    st.speedLv = Math.min(MAX_LV, Math.max(1, st.speedLv));
    st.stackLv = Math.min(MAX_LV, Math.max(1, st.stackLv));
    st.profitLv = Math.min(MAX_LV, Math.max(1, st.profitLv));
    st.workerSpeedLv = Math.min(MAX_LV, Math.max(1, st.workerSpeedLv));
    st.workerCapLv = Math.min(MAX_LV, Math.max(1, st.workerCapLv));
    return {
      ...defaultState, ...p, stats: st,
      hired: { ...defaultState.hired, ...(p.hired || {}) },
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

// --- 4. SCENE & SPACIOUS ISOMETRIC CAMERA ---
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.16;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9be2ff);
scene.fog = new THREE.Fog(0x9be2ff, 48, 90);

const camera = new THREE.PerspectiveCamera(31, window.innerWidth / window.innerHeight, 0.1, 150);
const camOffset = new THREE.Vector3(18.5, 26.5, 22.5);
camera.position.copy(camOffset);

scene.add(new THREE.HemisphereLight(0xffffff, 0xffedd5, 1.38));
const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
dirLight.position.set(16, 28, 18);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
const d = 24;
dirLight.shadow.camera.left = -d; dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d; dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

// --- 5. WIDE 22x22 TAPRI FLOOR (No More Congestion!) ---
function createKitchenTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FBF2EE'; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#EAD8D0'; ctx.lineWidth = 4; ctx.strokeRect(0, 0, 256, 256);
  ctx.fillStyle = '#F3B8C8';
  ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(14, 0); ctx.lineTo(0, 14); ctx.lineTo(-14, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(256, 242); ctx.lineTo(270, 256); ctx.lineTo(256, 270); ctx.lineTo(242, 256); ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(14, 6); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lawn = new THREE.Mesh(new THREE.PlaneGeometry(130, 130), new THREE.MeshStandardMaterial({ color: 0x8CE36B, roughness: 0.9 }));
lawn.rotation.x = -Math.PI / 2; lawn.position.y = -0.08; lawn.receiveShadow = true; scene.add(lawn);

const kitchenFloor = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 9.5), new THREE.MeshStandardMaterial({ map: createKitchenTex(), roughness: 0.55 }));
kitchenFloor.position.set(0, -0.1, -6.25); kitchenFloor.receiveShadow = true; scene.add(kitchenFloor);

const diningFloor = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 12.5), new THREE.MeshStandardMaterial({ color: 0xF3D4B6, roughness: 0.65 }));
diningFloor.position.set(0, -0.1, 4.75); diningFloor.receiveShadow = true; scene.add(diningFloor);

const road = new THREE.Mesh(new THREE.BoxGeometry(80, 0.08, 4.6), new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.85 }));
road.position.set(0, -0.04, 15.5); road.receiveShadow = true; scene.add(road);

const driveLane = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 30), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
driveLane.position.set(13.2, -0.04, 2.0); driveLane.receiveShadow = true; scene.add(driveLane);

for (let x = -34; x <= 34; x += 3.4) {
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  dash.position.set(x, -0.03, 15.5); scene.add(dash);
}

const trafficCars = [];
function addCar(bodyCol, topCol, x, z, spd) {
  const car = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.68, 1.1), new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.35 }));
  b.position.y = 0.45; b.castShadow = true;
  const c = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.54, 0.96), new THREE.MeshStandardMaterial({ color: topCol, roughness: 0.35 }));
  c.position.set(-0.1, 0.96, 0); c.castShadow = true;
  car.add(b, c); car.position.set(x, 0, z); scene.add(car);
  trafficCars.push({ mesh: car, speed: spd });
}
addCar(0xFACC15, 0x16A34A, -18, 14.5, 4.2);
addCar(0xF472B6, 0xFFF1F2, 12, 16.5, -3.8);

const wallWhite = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4 });
const frameBlue = new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.35 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0xBAE6FD, roughness: 0.15, transparent: true, opacity: 0.55 });

function buildWindowWall(w, back) {
  const g = new THREE.Group();
  const low = new THREE.Mesh(new THREE.BoxGeometry(w, 0.85, 0.36), wallWhite); low.position.y = 0.425; low.castShadow = true;
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.35, 0.46), frameBlue); top.position.y = 2.35;
  const wf = new THREE.Mesh(new THREE.BoxGeometry(w - 1.6, 1.35, 0.4), frameBlue); wf.position.y = 1.52;
  const gl = new THREE.Mesh(new THREE.BoxGeometry(w - 2.0, 1.05, 0.44), glassMat); gl.position.y = 1.52;
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.2, 0.38), wallWhite); p1.position.set(-w / 2 + 0.42, 1.1, 0);
  const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.2, 0.38), wallWhite); p2.position.set(w / 2 - 0.42, 1.1, 0);
  g.add(low, top, wf, gl, p1, p2);
  if (!back) g.rotation.y = Math.PI / 2;
  return g;
}
const backWall = buildWindowWall(22.3, true); backWall.position.set(0, 0, -11);
const leftWall = buildWindowWall(22.3, false); leftWall.position.set(-11, 0, 0);
scene.add(backWall, leftWall);

function createBillboardTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#EF4444'; ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 14; ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = '#FDE047'; ctx.font = '900 54px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CHAI-SAMOSA', 256, 105);
  ctx.fillStyle = '#FFFFFF'; ctx.font = '900 48px sans-serif';
  ctx.fillText('READY! ☕', 256, 175);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
const billboard = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.1, 0.25), new THREE.MeshStandardMaterial({ map: createBillboardTex() }));
billboard.position.set(-2.5, 3.8, -11);
scene.add(billboard);

const fL = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.1, 0.35), wallWhite); fL.position.set(-6.7, 0.55, 11);
const fR = new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.1, 0.35), wallWhite); fR.position.set(6.7, 0.55, 11);
scene.add(fL, fR);

const gateBarrier = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.36, 0.26), new THREE.MeshStandardMaterial({ color: 0xEF4444 }));
gateBarrier.position.set(0, 0.78, 11);
if (!state.unlocked.gate) scene.add(gateBarrier);

// --- 6. MODELS & MESH-ONLY BOUNDING BOX ---
const loader = new GLTFLoader();
const modelTemplates = {};

function createFallbacks() {
  const boiler = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.44, 0.78, 16), new THREE.MeshStandardMaterial({ color: 0xEAB308, metalness: 0.4, roughness: 0.3 }));
  pot.position.y = 0.55;
  const stove = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.26, 0.9), new THREE.MeshStandardMaterial({ color: 0xEF4444 }));
  stove.position.y = 0.13;
  boiler.add(stove, pot); modelTemplates.chai_machine = boiler;

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0xD97706 }));
  cup.position.y = 0.14;
  const gCup = new THREE.Group(); gCup.add(cup); modelTemplates.kulhad_chai = gCup;

  const sPlate = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.21, 0.05, 16), new THREE.MeshStandardMaterial({ color: 0xFFFFFF }));
  plate.position.y = 0.03;
  const sam = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.22, 3), new THREE.MeshStandardMaterial({ color: 0xF59E0B, roughness: 0.4 }));
  sam.position.y = 0.14;
  sPlate.add(plate, sam); modelTemplates.samosa = sPlate;

  const tbl = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.15, 1.25), new THREE.MeshStandardMaterial({ color: 0xF43F5E }));
  top.position.y = 0.74;
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.72, 12), new THREE.MeshStandardMaterial({ color: 0x1E3A8A }));
  leg.position.y = 0.36;
  tbl.add(top, leg); modelTemplates.table = tbl;

  const chr = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.46), new THREE.MeshStandardMaterial({ color: 0x2563EB }));
  seat.position.y = 0.36;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.1), new THREE.MeshStandardMaterial({ color: 0x2563EB }));
  back.position.set(0, 0.56, -0.18);
  chr.add(seat, back); modelTemplates.chair = chr;

  const bin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.7), new THREE.MeshStandardMaterial({ color: 0x0D9488 }));
  bin.position.y = 0.45;
  const gBin = new THREE.Group(); gBin.add(bin); modelTemplates.trash_bin = gBin;
}

function normalizeModel(gltfScene, targetH, tintHex = null) {
  const wrap = new THREE.Group();
  gltfScene.updateMatrixWorld(true);
  const meshBox = new THREE.Box3();
  let hasMesh = false;

  gltfScene.traverse((c) => {
    if (c.isMesh) {
      hasMesh = true;
      c.castShadow = true;
      c.receiveShadow = true;
      meshBox.expandByObject(c);
      if (c.material) {
        c.material = c.material.clone();
        c.material.side = THREE.DoubleSide;
        if (tintHex) {
          c.material.color.setHex(tintHex);
          c.material.roughness = 0.35;
        }
      }
    }
  });

  if (!hasMesh) meshBox.setFromObject(gltfScene);
  const size = new THREE.Vector3(), center = new THREE.Vector3();
  meshBox.getSize(size);
  meshBox.getCenter(center);

  const s = size.y > 0.001 ? targetH / size.y : 1;
  gltfScene.scale.setScalar(s);
  gltfScene.position.set(-center.x * s, -meshBox.min.y * s, -center.z * s);
  wrap.add(gltfScene);
  return wrap;
}

function loadGLB(name, url, targetH, tintHex = null) {
  return new Promise((resolve) => {
    loader.load(url, (gltf) => { modelTemplates[name] = normalizeModel(gltf.scene, targetH, tintHex); resolve(); }, undefined, () => resolve());
  });
}

function setHolderModel(holder, template) {
  while (holder.children.length > 0) holder.remove(holder.children[0]);
  holder.add(template.clone());
}

// --- 7. FLOATING SPRITES & FLYING GOLD COINS ---
function createBadgeSprite(text, bg = '#FFFFFF', fg = '#1E293B', border = '#3B82F6', scaleW = 1.45) {
  const c = document.createElement('canvas'); c.width = 280; c.height = 114;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(14, 14, 252, 86, 38); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = border; ctx.stroke();
  ctx.fillStyle = fg; ctx.font = '900 40px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 140, 58);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(scaleW, scaleW * 0.41, 1);
  return sp;
}

function updateBadgeSprite(sp, text, bg, fg, border) {
  const c = sp.material.map.image;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(14, 14, 252, 86, 38); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = border; ctx.stroke();
  ctx.fillStyle = fg; ctx.font = '900 40px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 140, 58);
  sp.material.map.needsUpdate = true;
}

const floatingPopups = [];
function spawnFloatingText(x, y, z, text, color = '#16A34A') {
  const sp = createBadgeSprite(text, '#FFFFFF', color, color, 1.6);
  sp.position.set(x, y, z);
  scene.add(sp);
  floatingPopups.push({ sp, life: 1.05 });
}

const flyingCoins = [];
function spawnFlyingCoin(fromPos, toPos) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.4, roughness: 0.25 }));
  m.position.copy(fromPos);
  scene.add(m);
  flyingCoins.push({ mesh: m, start: fromPos.clone(), end: toPos.clone(), t: 0 });
}

// --- 8. CHARACTERS ---
function createCharacter(shirtCol = 0x2563EB, capCol = 0xEF4444, isCust = false) {
  const char = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: isCust ? 0x93C5FD : 0xFFCE9E, roughness: 0.45 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtCol, roughness: 0.4 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: isCust ? 0x64748B : 0x1E293B, roughness: 0.55 });
  const capMat = new THREE.MeshStandardMaterial({ color: capCol, roughness: 0.35 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.35, 8, 16), shirtMat); torso.position.y = 0.68; torso.castShadow = true;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 16), skinMat); head.position.y = 1.24; head.castShadow = true;
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 4, 8), skinMat); leftArm.position.set(-0.34, 0.72, 0);
  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 4, 8), skinMat); rightArm.position.set(0.34, 0.72, 0);
  const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 4, 8), pantsMat); leftLeg.position.set(-0.11, 0.24, 0);
  const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 4, 8), pantsMat); rightLeg.position.set(0.11, 0.24, 0);
  char.add(torso, head, leftArm, rightArm, leftLeg, rightLeg);

  if (!isCust) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat); cap.position.y = 1.27;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.25), capMat); visor.position.set(0, 1.26, 0.23);
    char.add(cap, visor);
  }
  char.userData = { leftLeg, rightLeg, leftArm, rightArm, head, skinMat, shirtMat, walkPhase: 0 };
  return char;
}

const player = createCharacter(0x2563EB, 0xEF4444, false);
player.position.set(-1.5, 0, 2.5);
scene.add(player);

const playerRing = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.58, 32), new THREE.MeshBasicMaterial({ color: 0x22C55E, side: THREE.DoubleSide }));
playerRing.rotation.x = -Math.PI / 2; playerRing.position.y = 0.02; player.add(playerRing);

// --- 9. SOLID COLLISION ENGINE (Spacious Walkways) ---
function resolveObstacles(pos, radius = 0.34) {
  const boxes = [
    { x: -6.7, z: 11.0, hx: 4.3, hz: 0.25 },
    { x: 6.7, z: 11.0, hx: 4.3, hz: 0.25 }
  ];
  if (!state.unlocked.gate) boxes.push({ x: 0, z: 11.0, hx: 2.4, hz: 0.25 });
  if (state.unlocked.chai1) boxes.push({ x: -7.2, z: -7.8, hx: 0.85, hz: 0.7 });
  if (state.unlocked.chai2) boxes.push({ x: -3.4, z: -7.8, hx: 0.85, hz: 0.7 });
  if (state.unlocked.samosa1) boxes.push({ x: 0.6, z: -7.8, hx: 0.85, hz: 0.7 });
  if (state.unlocked.upgOffice) boxes.push({ x: 7.2, z: -7.8, hx: 1.0, hz: 0.65 });
  if (state.unlocked.counter) boxes.push({ x: -0.8, z: -2.2, hx: 1.35, hz: 0.65 });
  if (state.unlocked.trash) boxes.push({ x: -8.6, z: 2.5, hx: 0.5, hz: 0.5 });
  if (state.unlocked.hrOffice) boxes.push({ x: -8.6, z: 7.2, hx: 0.65, hz: 1.0 });
  if (state.unlocked.driveThru) boxes.push({ x: 10.0, z: -0.5, hx: 0.65, hz: 1.15 });

  tables.forEach((tb) => {
    if (state.unlocked[tb.key]) boxes.push({ x: tb.x, z: tb.z, hx: 1.05, hz: 0.72 });
  });

  for (const b of boxes) {
    const dx = pos.x - b.x;
    const dz = pos.z - b.z;
    const ox = b.hx + radius - Math.abs(dx);
    const oz = b.hz + radius - Math.abs(dz);
    if (ox > 0 && oz > 0) {
      if (ox < oz) pos.x += dx >= 0 ? ox : -ox;
      else pos.z += dz >= 0 ? oz : -oz;
    }
  }
  pos.x = THREE.MathUtils.clamp(pos.x, -9.8, 9.8);
  pos.z = THREE.MathUtils.clamp(pos.z, -9.8, 9.8);
}

// --- 10. FLOOR PADS, PULSE RING & 14-ZONE EXPANSION (All with 🪙) ---
function createPadTex(title, price, border = '#22C55E', pill = '#16A34A') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.beginPath(); ctx.roundRect(16, 16, 224, 224, 42); ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = border; ctx.stroke();
  ctx.fillStyle = '#1E293B'; ctx.font = '900 28px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(title, 128, 92);
  ctx.fillStyle = pill; ctx.beginPath(); ctx.roundRect(30, 126, 196, 66, 33); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '900 34px sans-serif'; ctx.fillText(price, 128, 170);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

const targetPulseRing = new THREE.Mesh(
  new THREE.RingGeometry(0.95, 1.18, 36),
  new THREE.MeshBasicMaterial({ color: 0x22C55E, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
);
targetPulseRing.rotation.x = -Math.PI / 2;
targetPulseRing.position.y = 0.03;
targetPulseRing.visible = false;
scene.add(targetPulseRing);

const floorArrows = [];
for (let i = 0; i < 4; i++) {
  const ch = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.36, 3),
    new THREE.MeshBasicMaterial({ color: 0x22C55E, transparent: true, opacity: 0.9 })
  );
  ch.rotation.x = Math.PI / 2; ch.position.y = 0.03; ch.visible = false; scene.add(ch); floorArrows.push(ch);
}

const unlockSequence = [
  { id: 'gate', title: 'OPEN GATE', x: 0, z: 8.6, cost: 0 },
  { id: 'table1', title: 'TABLE 1', x: 3.5, z: 2.2, cost: 25 },
  { id: 'chai1', title: 'CHAI 1', x: -7.2, z: -5.6, cost: 15 },
  { id: 'counter', title: 'COUNTER', x: -0.8, z: -3.9, cost: 10 },
  { id: 'trash', title: 'TRASH BIN', x: -6.8, z: 2.5, cost: 10 },
  { id: 'upgOffice', title: 'UPGRADE', x: 7.2, z: -5.6, cost: 45 },
  { id: 'hrOffice', title: 'HR OFFICE', x: -6.8, z: 7.2, cost: 65 },
  { id: 'table2', title: 'TABLE 2', x: 7.8, z: 2.2, cost: 90 },
  { id: 'chai2', title: 'CHAI 2', x: -3.4, z: -5.6, cost: 130 },
  { id: 'samosa1', title: 'SAMOSA', x: 0.6, z: -5.6, cost: 180 },
  { id: 'table3', title: 'TABLE 3', x: 3.5, z: 6.8, cost: 240 },
  { id: 'driveThru', title: 'DRIVE-THRU', x: 7.8, z: -0.5, cost: 320 },
  { id: 'table4', title: 'TABLE 4', x: 7.8, z: 6.8, cost: 420 },
  { id: 'vipPack', title: 'VIP GOLD', x: 3.2, z: -2.2, cost: 650 }
];

let currentPad = null;
const stationObjects = {}, popAnimations = [], carriedItems = [];
const chai1Items = [], chai2Items = [], samosaItems = [];
let tChai1 = 0, tChai2 = 0, tSam = 0, counterCoinStack = [], customerQueue = [];
let loudGuest = null, loudCooldown = 18, floorBooster = null, boostCd = 14, speedBoostTimer = 0;
let upgOfficeCd = 0, hrOfficeCd = 0, coinFlyCd = 0, freeAdCd = 0;
let driveAuto = null, driveAutoState = 'none', driveAutoCd = 3;

const tables = [
  { id: 1, key: 'table1', x: 3.5, z: 2.2, dirty: false, trashMesh: null, coinStack: [], customer: null },
  { id: 2, key: 'table2', x: 7.8, z: 2.2, dirty: false, trashMesh: null, coinStack: [], customer: null },
  { id: 3, key: 'table3', x: 3.5, z: 6.8, dirty: false, trashMesh: null, coinStack: [], customer: null },
  { id: 4, key: 'table4', x: 7.8, z: 6.8, dirty: false, trashMesh: null, coinStack: [], customer: null }
];

const workerBots = [];
const popIn = (obj) => { obj.visible = true; obj.scale.set(0.05, 0.05, 0.05); popAnimations.push({ obj, t: 0 }); };

function spawnNextPad() {
  if (currentPad) { scene.remove(currentPad.mesh); currentPad = null; }
  const next = unlockSequence.find((s) => !state.unlocked[s.id]);
  if (!next) { updateHUD(); return; }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: createPadTex(next.title, next.cost === 0 ? 'OPEN' : `🪙${next.cost}`), transparent: true }));
  m.rotation.x = -Math.PI / 2; m.position.set(next.x, 0.025, next.z); scene.add(m);
  currentPad = { ...next, paid: 0, mesh: m };
  updateHUD();
}

function makeRing(x, z, col) {
  const r = new THREE.Mesh(new THREE.RingGeometry(0.76, 0.95, 32), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
  r.rotation.x = -Math.PI / 2; r.position.set(x, 0.025, z); scene.add(r); return r;
}
function makeCoinStackMesh() {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 16), new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.35, roughness: 0.25 }));
  b.castShadow = true; return b;
}

function makeTableSet(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  const tableHolder = new THREE.Group();
  setHolderModel(tableHolder, modelTemplates.table);

  const chair1Holder = new THREE.Group();
  chair1Holder.position.set(-0.92, 0, 0);
  chair1Holder.rotation.y = Math.PI / 2;
  setHolderModel(chair1Holder, modelTemplates.chair);

  const chair2Holder = new THREE.Group();
  chair2Holder.position.set(0.92, 0, 0);
  chair2Holder.rotation.y = -Math.PI / 2;
  setHolderModel(chair2Holder, modelTemplates.chair);

  g.add(tableHolder, chair1Holder, chair2Holder);
  g.userData = { tableHolder, chair1Holder, chair2Holder };
  scene.add(g);
  return g;
}

function syncWorkers() {
  const list = [
    { key: 'raju', shirt: 0x10B981, cap: 0xFACC15, x: -7.6, z: 7.2 },
    { key: 'chotu', shirt: 0xF97316, cap: 0xFFFFFF, x: -6.4, z: 8.2 },
    { key: 'gungun', shirt: 0xEC4899, cap: 0xFDE047, x: -5.2, z: 7.2 }
  ];
  list.forEach((w) => {
    if (state.hired[w.key] && !workerBots.find((b) => b.key === w.key)) {
      const bot = createCharacter(w.shirt, w.cap, false);
      bot.position.set(w.x, 0, w.z);
      scene.add(bot);
      workerBots.push({ key: w.key, mesh: bot, carried: [], carryingTrash: false, trashMesh: null });
    }
  });
}

function makeMachineStation(x, z, modelObj, ringCol) {
  const grp = new THREE.Group();
  grp.position.set(x, 0, z);

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.74, 1.35), new THREE.MeshStandardMaterial({ color: 0xF97316 }));
  base.position.y = 0.37; base.castShadow = true;

  const modelHolder = new THREE.Group();
  modelHolder.position.set(-0.22, 0.76, 0);
  setHolderModel(modelHolder, modelObj);

  const maxTag = createBadgeSprite('MAX', '#EF4444', '#FFFFFF', '#FFFFFF', 1.15);
  maxTag.position.set(0.3, 2.1, 0); maxTag.visible = false;

  grp.add(base, modelHolder, maxTag);
  scene.add(grp);
  const ring = makeRing(x, z + 2.2, ringCol);
  return { grp, modelHolder, ring, maxTag };
}

function buildStations() {
  const c1 = makeMachineStation(-7.2, -7.8, modelTemplates.chai_machine, 0xFACC15);
  c1.grp.visible = state.unlocked.chai1; c1.ring.visible = state.unlocked.chai1;
  stationObjects.chai1 = c1;

  const c2 = makeMachineStation(-3.4, -7.8, modelTemplates.chai_machine, 0xFACC15);
  c2.grp.visible = state.unlocked.chai2; c2.ring.visible = state.unlocked.chai2;
  stationObjects.chai2 = c2;

  const s1 = makeMachineStation(0.6, -7.8, modelTemplates.samosa, 0xFB923C);
  s1.grp.visible = state.unlocked.samosa1; s1.ring.visible = state.unlocked.samosa1;
  stationObjects.samosa1 = s1;

  const cg = new THREE.Group(); cg.position.set(-0.8, 0, -2.2);
  const cb = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.86, 1.2), new THREE.MeshStandardMaterial({ color: 0xFB923C })); cb.position.y = 0.43; cb.castShadow = true;
  const ct = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 1.3), new THREE.MeshStandardMaterial({ color: 0xFFFBEB })); ct.position.y = 0.9;
  cg.add(cb, ct); cg.visible = state.unlocked.counter; scene.add(cg);
  stationObjects.counterGroup = cg;
  stationObjects.serveRing = makeRing(-0.8, -3.9, 0x22C55E); stationObjects.serveRing.visible = state.unlocked.counter;

  tables.forEach((tb) => {
    tb.group = makeTableSet(tb.x, tb.z);
    tb.group.visible = state.unlocked[tb.key];
  });

  const tg = new THREE.Group(); tg.position.set(-8.6, 0, 2.5);
  const trashHolder = new THREE.Group();
  setHolderModel(trashHolder, modelTemplates.trash_bin);
  tg.add(trashHolder);
  tg.visible = state.unlocked.trash; scene.add(tg);
  stationObjects.trashGroup = tg; stationObjects.trashHolder = trashHolder;
  stationObjects.trashRing = makeRing(-6.8, 2.5, 0xEF4444); stationObjects.trashRing.visible = state.unlocked.trash;

  const upgDesk = new THREE.Group(); upgDesk.position.set(7.2, 0, -7.8);
  const ud = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.86, 1.2), new THREE.MeshStandardMaterial({ color: 0xF59E0B })); ud.position.y = 0.43;
  const upgPad = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshBasicMaterial({ map: createPadTex('UPGRADE', 'OPEN', '#F59E0B', '#D97706'), transparent: true }));
  upgPad.rotation.x = -Math.PI / 2; upgPad.position.set(7.2, 0.025, -5.6);
  upgDesk.visible = state.unlocked.upgOffice; upgPad.visible = state.unlocked.upgOffice;
  scene.add(upgDesk, upgPad);
  stationObjects.upgDesk = upgDesk; stationObjects.upgPad = upgPad;

  const hrDesk = new THREE.Group(); hrDesk.position.set(-8.6, 0, 7.2);
  const hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.86, 1.9), new THREE.MeshStandardMaterial({ color: 0x2563EB })); hd.position.y = 0.43;
  const hrPad = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshBasicMaterial({ map: createPadTex('HR OFFICE', 'OPEN', '#3B82F6', '#2563EB'), transparent: true }));
  hrPad.rotation.x = -Math.PI / 2; hrPad.position.set(-6.8, 0.025, 7.2);
  hrDesk.visible = state.unlocked.hrOffice; hrPad.visible = state.unlocked.hrOffice;
  scene.add(hrDesk, hrPad);
  stationObjects.hrDesk = hrDesk; stationObjects.hrPad = hrPad;

  const dtGroup = new THREE.Group(); dtGroup.position.set(10.0, 0, -0.5);
  const dtCounter = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.88, 2.2), new THREE.MeshStandardMaterial({ color: 0x10B981 })); dtCounter.position.y = 0.44;
  const dtAwning = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.25, 2.5), new THREE.MeshStandardMaterial({ color: 0xFACC15 })); dtAwning.position.set(0.5, 2.1, 0);
  dtGroup.add(dtCounter, dtAwning); dtGroup.visible = state.unlocked.driveThru;
  scene.add(dtGroup);
  stationObjects.dtGroup = dtGroup;
  stationObjects.dtRing = makeRing(7.8, -0.5, 0x10B981); stationObjects.dtRing.visible = state.unlocked.driveThru;

  syncWorkers();
  spawnNextPad();
}

function unlockStep(id) {
  state.unlocked[id] = true;
  if (id === 'gate') { scene.remove(gateBarrier); addXP(3); }
  else if (id === 'table1') { popIn(tables[0].group); addXP(4); }
  else if (id === 'chai1') { popIn(stationObjects.chai1.grp); stationObjects.chai1.ring.visible = true; addXP(4); }
  else if (id === 'counter') { popIn(stationObjects.counterGroup); stationObjects.serveRing.visible = true; addXP(4); }
  else if (id === 'trash') { popIn(stationObjects.trashGroup); stationObjects.trashRing.visible = true; addXP(5); }
  else if (id === 'upgOffice') { popIn(stationObjects.upgDesk); stationObjects.upgPad.visible = true; addXP(6); }
  else if (id === 'hrOffice') { popIn(stationObjects.hrDesk); stationObjects.hrPad.visible = true; addXP(6); }
  else if (id === 'table2') { popIn(tables[1].group); addXP(6); }
  else if (id === 'chai2') { popIn(stationObjects.chai2.grp); stationObjects.chai2.ring.visible = true; addXP(7); }
  else if (id === 'samosa1') { popIn(stationObjects.samosa1.grp); stationObjects.samosa1.ring.visible = true; addXP(8); }
  else if (id === 'table3') { popIn(tables[2].group); addXP(8); }
  else if (id === 'driveThru') { popIn(stationObjects.dtGroup); stationObjects.dtRing.visible = true; addXP(10); }
  else if (id === 'table4') { popIn(tables[3].group); addXP(10); }
  else if (id === 'vipPack') { state.stats.profitLv = Math.min(MAX_LV, state.stats.profitLv + 2); addXP(15); }
  saveState(); spawnNextPad();
}

// --- 11. MODALS (All currency in 🪙) ---
const modalBackdrop = document.getElementById('modal-backdrop');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const isModalOpen = () => modalBackdrop.style.display === 'flex';

function openModal(title, html) {
  joyActive = false;
  activePointerId = null;
  joyBase.style.display = 'none';
  moveInput.x = 0; moveInput.z = 0;
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modalBackdrop.style.display = 'flex';
}
const closeModal = () => (modalBackdrop.style.display = 'none');
document.getElementById('modal-close').onclick = closeModal;

function renderPips(lv, max = MAX_LV) {
  let h = '<div class="lv-pips">';
  for (let i = 1; i <= max; i++) h += `<div class="pip ${i <= lv ? 'on' : ''}"></div>`;
  return h + '</div>';
}

function openLevelUpModal() {
  playTone(560, 'triangle', 0.35, 0.25);
  openModal(`⭐ LEVEL UP! (Lv.${state.level})`, `
    <div style="text-align:center;padding:6px;">
      <div style="font-size:48px;">🌟</div>
      <p style="font-weight:900;font-size:15px;color:#1E293B;margin:6px 0 12px;">+20 💎 Gems & +1 ☕ Token</p>
      <button class="act-btn btn-blue" style="width:100%;padding:12px;font-size:14px;margin-bottom:8px;" id="lx2">▶ FREE x2 (+40 💎)</button>
      <button class="act-btn btn-green" style="width:100%;padding:10px;" id="lx1">Claim Reward</button>
    </div>`);
  document.getElementById('lx2').onclick = () => { state.gems += 40; state.tokens += 2; saveState(); updateHUD(); closeModal(); };
  document.getElementById('lx1').onclick = () => { state.gems += 20; state.tokens += 1; saveState(); updateHUD(); closeModal(); };
}

function openHRModal() {
  const wsLv = state.stats.workerSpeedLv, wcLv = state.stats.workerCapLv;
  const wsCost = wsLv * 75, wcCost = wcLv * 90;
  openModal('👔 HR Staff Office', `
    <div class="pr-card">
      <div class="pr-avatar">👨‍🍳</div>
      <div class="pr-card-mid"><h4>Raju (Waiter & Cleaner)</h4><p>Serves Chai & Cleans Tables</p></div>
      <div class="pr-card-btns">${state.hired.raju ? '<b style="color:#16A34A;">HIRED ✓</b>' : '<button class="act-btn btn-blue" id="h-raju">▶ FREE</button>'}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">🧑‍🍳</div>
      <div class="pr-card-mid"><h4>Chotu (Kitchen Helper)</h4><p>Auto-delivers food & trash</p></div>
      <div class="pr-card-btns">${state.hired.chotu ? '<b style="color:#16A34A;">HIRED ✓</b>' : '<button class="act-btn btn-green" id="h-chotu">🪙150</button>'}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">👩‍🍳</div>
      <div class="pr-card-mid"><h4>Priya (Manager)</h4><p>3rd Auto-Staff Member</p></div>
      <div class="pr-card-btns">${state.hired.priya ? '<b style="color:#16A34A;">HIRED ✓</b>' : '<button class="act-btn btn-green" id="h-priya">🪙350</button>'}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">⚡</div>
      <div class="pr-card-mid"><h4>Staff Speed (Lv.${wsLv}/${MAX_LV})</h4>${renderPips(wsLv)}</div>
      <div class="pr-card-btns">${wsLv >= MAX_LV ? '<button class="act-btn btn-gray">MAX</button>' : `<button class="act-btn btn-green" id="w-spd">🪙${wsCost}</button>`}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">🙌</div>
      <div class="pr-card-mid"><h4>Staff Capacity (Lv.${wcLv}/${MAX_LV})</h4>${renderPips(wcLv)}</div>
      <div class="pr-card-btns">${wcLv >= MAX_LV ? '<button class="act-btn btn-gray">MAX</button>' : `<button class="act-btn btn-green" id="w-cap">🪙${wcCost}</button>`}</div>
    </div>
  `);
  if (document.getElementById('h-raju')) document.getElementById('h-raju').onclick = () => { state.hired.raju = true; syncWorkers(); saveState(); openHRModal(); };
  if (document.getElementById('h-chotu')) document.getElementById('h-chotu').onclick = () => { if (state.cash >= 150) { state.cash -= 150; state.hired.chotu = true; syncWorkers(); saveState(); updateHUD(); openHRModal(); } };
  if (document.getElementById('h-priya')) document.getElementById('h-priya').onclick = () => { if (state.cash >= 350) { state.cash -= 350; state.hired.priya = true; syncWorkers(); saveState(); updateHUD(); openHRModal(); } };
  if (document.getElementById('w-spd')) document.getElementById('w-spd').onclick = () => { if (state.cash >= wsCost && wsLv < MAX_LV) { state.cash -= wsCost; state.stats.workerSpeedLv++; saveState(); updateHUD(); openHRModal(); } };
  if (document.getElementById('w-cap')) document.getElementById('w-cap').onclick = () => { if (state.cash >= wcCost && wcLv < MAX_LV) { state.cash -= wcCost; state.stats.workerCapLv++; saveState(); updateHUD(); openHRModal(); } };
}

function openUpgradeModal() {
  const sLv = state.stats.speedLv, cLv = state.stats.stackLv, pLv = state.stats.profitLv;
  const sc = sLv * 50, cc = cLv * 60, pc = pLv * 75;
  openModal('⚡ Tapri Upgrades', `
    <div class="pr-card">
      <div class="pr-avatar">👟</div>
      <div class="pr-card-mid"><h4>Player Speed (Lv.${sLv}/${MAX_LV})</h4><p>Controlled speed boost</p>${renderPips(sLv)}</div>
      <div class="pr-card-btns">${sLv >= MAX_LV ? '<button class="act-btn btn-gray">MAX</button>' : `${freeAdCd <= 0 ? '<button class="act-btn btn-blue" id="us-ad">▶ FREE</button>' : ''}<button class="act-btn btn-green" id="us">🪙${sc}</button>`}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">🙌</div>
      <div class="pr-card-mid"><h4>Carry Stack (Lv.${cLv}/${MAX_LV})</h4><p>Max ${3 + cLv} items</p>${renderPips(cLv)}</div>
      <div class="pr-card-btns">${cLv >= MAX_LV ? '<button class="act-btn btn-gray">MAX</button>' : `<button class="act-btn btn-green" id="uc">🪙${cc}</button>`}</div>
    </div>
    <div class="pr-card">
      <div class="pr-avatar">🪙</div>
      <div class="pr-card-mid"><h4>Food Price (Lv.${pLv}/${MAX_LV})</h4><p>🪙${12 + (pLv - 1) * 6} / item</p>${renderPips(pLv)}</div>
      <div class="pr-card-btns">${pLv >= MAX_LV ? '<button class="act-btn btn-gray">MAX</button>' : `<button class="act-btn btn-green" id="up">🪙${pc}</button>`}</div>
    </div>
  `);
  if (document.getElementById('us-ad')) document.getElementById('us-ad').onclick = () => { if (sLv < MAX_LV && freeAdCd <= 0) { state.stats.speedLv++; freeAdCd = 20; saveState(); openUpgradeModal(); } };
  if (document.getElementById('us')) document.getElementById('us').onclick = () => { if (state.cash >= sc && sLv < MAX_LV) { state.cash -= sc; state.stats.speedLv++; saveState(); updateHUD(); openUpgradeModal(); } };
  if (document.getElementById('uc')) document.getElementById('uc').onclick = () => { if (state.cash >= cc && cLv < MAX_LV) { state.cash -= cc; state.stats.stackLv++; saveState(); updateHUD(); openUpgradeModal(); } };
  if (document.getElementById('up')) document.getElementById('up').onclick = () => { if (state.cash >= pc && pLv < MAX_LV) { state.cash -= pc; state.stats.profitLv++; saveState(); updateHUD(); openUpgradeModal(); } };
}

function openDiaryModal() {
  const q1 = state.quests.served >= 8, q2 = state.quests.cleaned >= 4;
  openModal('📋 Tapri Diary', `
    <div class="pr-card"><div class="pr-avatar">☕</div><div class="pr-card-mid"><h4>Serve 8 Orders</h4><p>${Math.min(8, state.quests.served)} / 8</p></div><button class="act-btn ${state.quests.c1 ? 'btn-orange' : (q1 ? 'btn-green' : 'btn-blue')}" id="q1">${state.quests.c1 ? 'DONE' : (q1 ? '+2 ☕' : 'Active')}</button></div>
    <div class="pr-card"><div class="pr-avatar">🧹</div><div class="pr-card-mid"><h4>Clean 4 Tables</h4><p>${Math.min(4, state.quests.cleaned)} / 4</p></div><button class="act-btn ${state.quests.c2 ? 'btn-orange' : (q2 ? 'btn-green' : 'btn-blue')}" id="q2">${state.quests.c2 ? 'DONE' : (q2 ? '+2 ☕' : 'Active')}</button></div>
  `);
  document.getElementById('q1').onclick = () => { if (q1 && !state.quests.c1) { state.quests.c1 = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal(); } };
  document.getElementById('q2').onclick = () => { if (q2 && !state.quests.c2) { state.quests.c2 = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal(); } };
}

function openMapModal() {
  openModal('🗺️ World Franchise Map', `
    <div class="city-card current"><div><b>🇮🇳 1. Banaras Gali Tapri</b><br><small>Kulhad Chai & Samosa</small></div><b style="color:#16A34A;">ACTIVE</b></div>
    <div class="city-card"><div><b>🇮🇳 2. Delhi Chandni Chowk</b><br><small>Chole Bhature & Lassi</small></div><b>🔒 Lv.10</b></div>
    <div class="city-card"><div><b>🇮🇳 3. Mumbai Marine Drive</b><br><small>Vada Pav & Pani Puri</small></div><b>🔒 Lv.18</b></div>
    <div class="city-card"><div><b>🇦🇪 4. Dubai Marina</b><br><small>Karak Chai</small></div><b>🔒 Lv.26</b></div>
  `);
}

function openSettingsModal() {
  let btns = '<div class="lang-grid">';
  for (const [k, v] of Object.entries(LANGUAGES)) btns += `<button class="lang-opt ${state.lang === k ? 'selected' : ''}" data-l="${k}">${v.name}</button>`;
  btns += '</div>';
  openModal('🌐 Language & Settings', `<p style="font-size:12px;font-weight:800;margin-bottom:8px;">Default: English</p>${btns}<button class="act-btn btn-red" style="width:100%;margin-top:12px;padding:10px;" id="rst">🔄 Reset Game Progress</button>`);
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
  if (carryingTrash) {
    currentTargetPos = new THREE.Vector3(-6.8, 0, 2.5);
    guide.textContent = t('gDump');
  } else if (currentPad) {
    currentTargetPos = new THREE.Vector3(currentPad.x, 0, currentPad.z);
    guide.textContent = `${t('gUnlock')}: ${currentPad.title}`;
  } else if (loudGuest) {
    currentTargetPos = loudGuest.mesh.position.clone();
    guide.textContent = t('gLoud');
  } else if (dirtyTbl) {
    currentTargetPos = new THREE.Vector3(dirtyTbl.x, 0, dirtyTbl.z);
    guide.textContent = t('gClean');
  } else if (driveAutoState === 'waiting' && carriedItems.length > 0) {
    currentTargetPos = new THREE.Vector3(7.8, 0, -0.5);
    guide.textContent = t('gDrive');
  } else if ((customerQueue.length > 0 || driveAutoState === 'waiting') && carriedItems.length === 0) {
    const needSam = customerQueue.length > 0 && customerQueue[0].wantSam && samosaItems.length > 0;
    const tx = needSam ? 0.6 : -7.2;
    currentTargetPos = new THREE.Vector3(tx, 0, -5.6);
    guide.textContent = t('gPick');
  } else if (customerQueue.length > 0 && carriedItems.length > 0) {
    currentTargetPos = new THREE.Vector3(-0.8, 0, -3.9);
    guide.textContent = t('gServe');
  } else {
    currentTargetPos = null;
    guide.textContent = t('gIdle');
  }

  if (currentTargetPos) {
    targetPulseRing.visible = true;
    targetPulseRing.position.set(currentTargetPos.x, 0.03, currentTargetPos.z);
  } else {
    targetPulseRing.visible = false;
  }
}

function addXP(amt) {
  state.xp += amt;
  if (state.xp >= state.xpMax) { state.xp -= state.xpMax; state.level++; state.xpMax = Math.floor(state.xpMax * 1.55); openLevelUpModal(); }
  saveState(); updateHUD();
}

// --- 12. ROCK-SOLID POINTER-LOCKED JOYSTICK (Player Never Stops Mid-Drag!) ---
const joyZone = document.getElementById('joystick-zone'), joyBase = document.getElementById('joy-base'), joyKnob = document.getElementById('joy-knob');
let joyActive = false, activePointerId = null, joyStart = { x: 0, y: 0 }, moveInput = { x: 0, z: 0 };

joyZone.addEventListener('pointerdown', (e) => {
  if (isModalOpen() || joyActive) return;
  e.preventDefault();
  joyActive = true;
  activePointerId = e.pointerId;
  try { joyZone.setPointerCapture(e.pointerId); } catch {}
  joyStart = { x: e.clientX, y: e.clientY };
  joyBase.style.left = `${e.clientX}px`;
  joyBase.style.top = `${e.clientY}px`;
  joyBase.style.display = 'block';
  joyKnob.style.transform = 'translate(-50%, -50%)';
});

joyZone.addEventListener('pointermove', (e) => {
  if (!joyActive || e.pointerId !== activePointerId || isModalOpen()) return;
  e.preventDefault();
  const dx = e.clientX - joyStart.x, dy = e.clientY - joyStart.y, dist = Math.hypot(dx, dy), cl = Math.min(dist, 42), ang = Math.atan2(dy, dx);
  const kx = Math.cos(ang) * cl, ky = Math.sin(ang) * cl;
  joyKnob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;
  if (dist > 5) {
    const sx = kx / 42, sy = ky / 42, ca = 0.68;
    moveInput.x = sx * Math.cos(ca) + sy * Math.sin(ca);
    moveInput.z = -sx * Math.sin(ca) + sy * Math.cos(ca);
  } else { moveInput.x = 0; moveInput.z = 0; }
});

function stopJoystick(e) {
  if (!joyActive || (e && e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
  try { if (activePointerId !== null) joyZone.releasePointerCapture(activePointerId); } catch {}
  joyActive = false;
  activePointerId = null;
  joyBase.style.display = 'none';
  moveInput.x = 0;
  moveInput.z = 0;
}
joyZone.addEventListener('pointerup', stopJoystick);
joyZone.addEventListener('pointercancel', stopJoystick);

// --- 13. GAMEPLAY LOOP + CUSTOMER LATE REACTIONS ---
let carryingTrash = false, carriedTrashMesh = null, spawnCd = 0;
const getFreeTable = () => tables.find((tb) => state.unlocked[tb.key] && !tb.dirty && !tb.customer);

function restackCarriedItems() {
  carriedItems.forEach((it, idx) => {
    it.mesh.position.set(0, 0.85 + idx * 0.25, 0.36);
  });
}

function createAutoRickshaw() {
  const auto = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.78, 2.2), new THREE.MeshStandardMaterial({ color: 0xFACC15 })); body.position.y = 0.5; body.castShadow = true;
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.66, 1.55), new THREE.MeshStandardMaterial({ color: 0x16A34A })); hood.position.set(0, 1.15, -0.2);
  const bubble = createBadgeSprite('📦 1', '#FFFFFF', '#059669', '#10B981', 1.35); bubble.position.set(0, 2.25, 0);
  auto.add(body, hood, bubble);
  return auto;
}

function updateDriveThru(dt) {
  if (!state.unlocked.driveThru) return;
  if (!driveAuto) {
    driveAutoCd -= dt;
    if (driveAutoCd <= 0) {
      driveAuto = createAutoRickshaw(); driveAuto.position.set(13.2, 0, -16); scene.add(driveAuto); driveAutoState = 'arriving';
    }
    return;
  }
  if (driveAutoState === 'arriving') {
    driveAuto.position.z += 5.5 * dt;
    if (driveAuto.position.z >= -0.5) { driveAuto.position.z = -0.5; driveAutoState = 'waiting'; updateHUD(); }
  } else if (driveAutoState === 'leaving') {
    driveAuto.position.z += 6.5 * dt;
    if (driveAuto.position.z > 19) { scene.remove(driveAuto); driveAuto = null; driveAutoState = 'none'; driveAutoCd = 4; }
  }
}

function updateCustomers(dt) {
  if (state.unlocked.gate && state.unlocked.table1 && state.unlocked.counter && customerQueue.length < 4) {
    spawnCd -= dt;
    if (spawnCd <= 0) {
      spawnCd = 2.4;
      const cust = createCharacter([0x93C5FD, 0x7DD3FC, 0xA5B4FC][customerQueue.length % 3], 0x38BDF8, true);
      cust.position.set(-0.8, 0, 12.6);
      const wantSam = state.unlocked.samosa1 && Math.random() > 0.45;
      const icon = wantSam ? '🥟 1' : '☕ 1';
      const bubble = createBadgeSprite(icon, '#FFFFFF', '#1E293B', '#3B82F6', 1.45);
      bubble.position.set(0, 2.0, 0); bubble.visible = false;
      cust.add(bubble);
      scene.add(cust);
      customerQueue.push({ mesh: cust, ready: false, bubble, wantSam, icon, waitTime: 0, mood: 'happy' });
    }
  }

  if (state.unlocked.counter && customerQueue.length >= 2 && !loudGuest) {
    loudCooldown -= dt;
    if (loudCooldown <= 0) {
      loudCooldown = 28;
      const g = createCharacter(0xEF4444, 0xEF4444, false); g.position.set(-3.6, 0, 4.5); g.rotation.y = Math.PI / 2;
      const ph = createBadgeSprite('📞!', '#EF4444', '#FFFFFF', '#FFFFFF', 1.2); ph.position.set(0, 2.0, 0); g.add(ph);
      scene.add(g); loudGuest = { mesh: g }; updateHUD();
    }
  }

  for (let i = customerQueue.length - 1; i >= 0; i--) {
    const c = customerQueue[i];
    const dir = new THREE.Vector3(-0.8, 0, -0.4 + i * 1.35).sub(c.mesh.position); dir.y = 0;
    if (dir.length() > 0.08) {
      dir.normalize(); c.mesh.position.addScaledVector(dir, 3.2 * dt); c.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      c.mesh.userData.walkPhase += dt * 12;
      c.mesh.userData.leftLeg.rotation.x = Math.sin(c.mesh.userData.walkPhase) * 0.55;
      c.mesh.userData.rightLeg.rotation.x = -Math.sin(c.mesh.userData.walkPhase) * 0.55;
    } else {
      c.mesh.rotation.y = Math.PI; c.mesh.userData.leftLeg.rotation.x = 0; c.mesh.userData.rightLeg.rotation.x = 0;
      if (i === 0 && !c.ready) { c.ready = true; c.bubble.visible = true; updateHUD(); }

      // Customer Late Order Reaction System!
      if (c.ready) {
        c.waitTime += dt;
        if (c.waitTime > 8 && c.waitTime <= 16) {
          if (c.mood !== 'impatient') {
            c.mood = 'impatient';
            updateBadgeSprite(c.bubble, `⏳ ${c.icon}`, '#FEF3C7', '#B45309', '#F59E0B');
            spawnFloatingText(c.mesh.position.x, 2.4, c.mesh.position.z, 'JALDI!', '#F59E0B');
            playTone(320, 'sine', 0.12, 0.08);
          }
          c.mesh.position.y = Math.abs(Math.sin(c.waitTime * 9)) * 0.1;
        } else if (c.waitTime > 16 && c.waitTime <= 28) {
          if (c.mood !== 'angry') {
            c.mood = 'angry';
            c.mesh.userData.skinMat.color.setHex(0xFCA5A5);
            updateBadgeSprite(c.bubble, `😡 ${c.icon}`, '#FEE2E2', '#B91C1C', '#EF4444');
            spawnFloatingText(c.mesh.position.x, 2.5, c.mesh.position.z, '😡 LATE!', '#EF4444');
            playTone(210, 'sawtooth', 0.18, 0.1);
          }
          c.mesh.position.y = Math.abs(Math.sin(c.waitTime * 14)) * 0.15;
          c.mesh.rotation.z = Math.sin(c.waitTime * 18) * 0.08;
        } else if (c.waitTime > 28) {
          // Leaves angrily if left waiting too long
          spawnFloatingText(c.mesh.position.x, 2.4, c.mesh.position.z, '😠 BYE!', '#EF4444');
          playTone(170, 'sawtooth', 0.25, 0.12);
          scene.remove(c.mesh);
          customerQueue.splice(i, 1);
          updateHUD();
        }
      }
    }
  }

  tables.forEach((tb) => {
    const tc = tb.customer; if (!tc) return;
    if (tc.state === 'toTable') {
      const dir = new THREE.Vector3(tb.x - 0.96, 0, tb.z).sub(tc.mesh.position); dir.y = 0;
      if (dir.length() > 0.1) {
        dir.normalize(); tc.mesh.position.addScaledVector(dir, 3.3 * dt); tc.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      } else { tc.state = 'drinking'; tc.timer = 2.6; tc.mesh.position.set(tb.x - 0.96, 0.16, tb.z); tc.mesh.rotation.y = Math.PI / 2; }
    } else if (tc.state === 'drinking') {
      tc.timer -= dt;
      if (tc.timer <= 0) {
        if (tc.heldItem) { tc.mesh.remove(tc.heldItem); tc.heldItem.position.set(tb.x, 0.8, tb.z); scene.add(tc.heldItem); tb.trashMesh = tc.heldItem; }
        tb.dirty = true;
        for (let i = 0; i < 3; i++) { const b = makeCoinStackMesh(); b.position.set(tb.x + 0.5, 0.82 + i * 0.11, tb.z); scene.add(b); tb.coinStack.push(b); }
        tc.mesh.position.set(tb.x - 0.96, 0, tb.z); tc.state = 'leaving'; updateHUD();
      }
    } else if (tc.state === 'leaving') {
      const dir = new THREE.Vector3(-0.8, 0, 13.0).sub(tc.mesh.position); dir.y = 0;
      if (dir.length() > 0.15) { dir.normalize(); tc.mesh.position.addScaledVector(dir, 3.5 * dt); tc.mesh.rotation.y = Math.atan2(dir.x, dir.z); }
      else { scene.remove(tc.mesh); tb.customer = null; updateHUD(); }
    }
  });
}

function updateWorkers(dt) {
  const spd = 3.1 + state.stats.workerSpeedLv * 0.35;
  workerBots.forEach((w, idx) => {
    const bot = w.mesh;
    let goal = null, action = 'idle';

    if (w.carryingTrash) {
      goal = new THREE.Vector3(-6.8, 0, 2.5); action = 'dump';
    } else if (w.carried.length > 0) {
      if (customerQueue.length > 0 && customerQueue[0].ready && getFreeTable()) {
        goal = new THREE.Vector3(-0.8, 0, -3.9); action = 'serve';
      } else {
        goal = new THREE.Vector3(-2.5 + idx * 1.1, 0, -4.2);
      }
    } else {
      const dirtyTbl = tables.find((tb) => tb.dirty && tb.trashMesh);
      if (dirtyTbl && state.unlocked.trash) {
        goal = new THREE.Vector3(dirtyTbl.x - 1.35, 0, dirtyTbl.z); action = 'clean'; w.targetTbl = dirtyTbl;
      } else if (chai1Items.length > 0 || chai2Items.length > 0) {
        const useC2 = chai2Items.length > chai1Items.length;
        goal = new THREE.Vector3(useC2 ? -3.4 : -7.2, 0, -5.6); action = useC2 ? 'pick2' : 'pick1';
      }
    }

    if (!goal) return;
    const dir = goal.clone().sub(bot.position); dir.y = 0;
    if (dir.length() > 0.35) {
      dir.normalize(); bot.position.addScaledVector(dir, spd * dt); bot.rotation.y = Math.atan2(dir.x, dir.z);
      bot.userData.walkPhase += dt * 13;
      bot.userData.leftLeg.rotation.x = Math.sin(bot.userData.walkPhase) * 0.6;
      bot.userData.rightLeg.rotation.x = -Math.sin(bot.userData.walkPhase) * 0.6;
    } else {
      bot.userData.leftLeg.rotation.x = 0; bot.userData.rightLeg.rotation.x = 0;
      if (action === 'pick1' && chai1Items.length > 0) {
        const it = chai1Items.pop(); scene.remove(it); it.position.set(0, 0.85, 0.35); bot.add(it); w.carried.push(it);
      } else if (action === 'pick2' && chai2Items.length > 0) {
        const it = chai2Items.pop(); scene.remove(it); it.position.set(0, 0.85, 0.35); bot.add(it); w.carried.push(it);
      } else if (action === 'serve' && w.carried.length > 0) {
        const ft = getFreeTable();
        if (ft && customerQueue.length > 0 && customerQueue[0].ready) {
          const co = customerQueue.shift(), it = w.carried.pop();
          co.bubble.visible = false; co.mesh.position.y = 0; co.mesh.rotation.z = 0;
          co.mesh.userData.skinMat.color.setHex(0x93C5FD);
          bot.remove(it); it.position.set(0, 0.85, 0.34); co.mesh.add(it);
          ft.customer = { mesh: co.mesh, heldItem: it, state: 'toTable', timer: 0 };
          state.quests.served++; addXP(2);
        }
      } else if (action === 'clean' && w.targetTbl && w.targetTbl.dirty && w.targetTbl.trashMesh) {
        const tb = w.targetTbl; scene.remove(tb.trashMesh); tb.trashMesh.position.set(-0.36, 0.86, 0.25);
        bot.add(tb.trashMesh); w.trashMesh = tb.trashMesh; tb.trashMesh = null; tb.dirty = false; w.carryingTrash = true;
      } else if (action === 'dump' && w.carryingTrash) {
        bot.remove(w.trashMesh); w.trashMesh = null; w.carryingTrash = false; state.quests.cleaned++; addXP(2);
      }
    }
  });
}

function updateInteractions(dt) {
  if (freeAdCd > 0) freeAdCd -= dt;
  const px = player.position.x, pz = player.position.z;
  const maxCarry = 3 + state.stats.stackLv, itemVal = 12 + (state.stats.profitLv - 1) * 6;

  // 1. Floor Pad Payment (🪙)
  if (currentPad && Math.hypot(px - currentPad.x, pz - currentPad.z) < 1.15) {
    if (currentPad.cost === 0) { playTone(460); unlockStep(currentPad.id); }
    else if (state.cash >= 1 && currentPad.paid < currentPad.cost) {
      const step = Math.min(Math.max(2, Math.ceil(currentPad.cost / 18)), state.cash, currentPad.cost - currentPad.paid);
      state.cash -= step; currentPad.paid += step;
      coinFlyCd -= dt;
      if (coinFlyCd <= 0) {
        coinFlyCd = 0.14;
        spawnFlyingCoin(new THREE.Vector3(px, 1.0, pz), new THREE.Vector3(currentPad.x, 0.2, currentPad.z));
        playTone(560, 'sine', 0.05, 0.06);
      }
      const rem = Math.ceil(currentPad.cost - currentPad.paid);
      currentPad.mesh.material.map.dispose();
      currentPad.mesh.material.map = createPadTex(currentPad.title, `🪙${rem}`);
      currentPad.mesh.material.needsUpdate = true; updateHUD();
      if (currentPad.paid >= currentPad.cost) { playTone(680, 'triangle', 0.22); unlockStep(currentPad.id); }
    }
  }

  if (state.unlocked.upgOffice && upgOfficeCd <= 0 && !isModalOpen() && Math.hypot(px - 7.2, pz - -5.6) < 0.95) { upgOfficeCd = 4; openUpgradeModal(); }
  if (upgOfficeCd > 0) upgOfficeCd -= dt;

  if (state.unlocked.hrOffice && hrOfficeCd <= 0 && !isModalOpen() && Math.hypot(px - -6.8, pz - 7.2) < 0.95) { hrOfficeCd = 4; openHRModal(); }
  if (hrOfficeCd > 0) hrOfficeCd -= dt;

  // 2. Brew Kitchen Items
  if (state.unlocked.chai1) {
    stationObjects.chai1.maxTag.visible = chai1Items.length >= 6;
    if (chai1Items.length < 6) {
      tChai1 += dt;
      if (tChai1 >= 1.1) { tChai1 = 0; const c = modelTemplates.kulhad_chai.clone(), i = chai1Items.length; c.position.set(-6.6 + (i % 2) * 0.36, 0.76 + Math.floor(i / 2) * 0.28, -7.7); scene.add(c); chai1Items.push(c); }
    }
  }
  if (state.unlocked.chai2) {
    stationObjects.chai2.maxTag.visible = chai2Items.length >= 6;
    if (chai2Items.length < 6) {
      tChai2 += dt;
      if (tChai2 >= 1.1) { tChai2 = 0; const c = modelTemplates.kulhad_chai.clone(), i = chai2Items.length; c.position.set(-2.8 + (i % 2) * 0.36, 0.76 + Math.floor(i / 2) * 0.28, -7.7); scene.add(c); chai2Items.push(c); }
    }
  }
  if (state.unlocked.samosa1) {
    stationObjects.samosa1.maxTag.visible = samosaItems.length >= 6;
    if (samosaItems.length < 6) {
      tSam += dt;
      if (tSam >= 1.2) { tSam = 0; const s = modelTemplates.samosa.clone(), i = samosaItems.length; s.position.set(1.2 + (i % 2) * 0.36, 0.76 + Math.floor(i / 2) * 0.24, -7.7); scene.add(s); samosaItems.push(s); }
    }
  }

  // 3. Pickup Fresh Items
  const tryPick = (arr, rx, rz, kind) => {
    if (carriedItems.length < maxCarry && arr.length > 0 && Math.hypot(px - rx, pz - rz) < 1.15) {
      const it = arr.pop(); scene.remove(it);
      player.add(it); carriedItems.push({ mesh: it, kind });
      restackCarriedItems();
      playTone(490); updateHUD();
    }
  };
  if (state.unlocked.chai1) tryPick(chai1Items, -7.2, -5.6, 'chai');
  if (state.unlocked.chai2) tryPick(chai2Items, -3.4, -5.6, 'chai');
  if (state.unlocked.samosa1) tryPick(samosaItems, 0.6, -5.6, 'samosa');

  // 4. Serve Main Counter
  const ft = getFreeTable();
  if (state.unlocked.counter && ft && customerQueue.length > 0 && customerQueue[0].ready && carriedItems.length > 0 && Math.hypot(px - -0.8, pz - -3.9) < 1.2) {
    const cust = customerQueue[0];
    const desiredKind = cust.wantSam ? 'samosa' : 'chai';
    let matchIdx = carriedItems.findIndex((x) => x.kind === desiredKind);
    if (matchIdx === -1) matchIdx = carriedItems.length - 1;

    customerQueue.shift();
    const servedObj = carriedItems.splice(matchIdx, 1)[0];
    restackCarriedItems();

    cust.bubble.visible = false;
    cust.mesh.position.y = 0; cust.mesh.rotation.z = 0;
    cust.mesh.userData.skinMat.color.setHex(0x93C5FD);
    player.remove(servedObj.mesh);
    servedObj.mesh.position.set(0, 0.85, 0.34);
    cust.mesh.add(servedObj.mesh);
    ft.customer = { mesh: cust.mesh, heldItem: servedObj.mesh, state: 'toTable', timer: 0 };

    for (let i = 0; i < 2; i++) { const b = makeCoinStackMesh(); b.position.set(0.55, 0.98 + counterCoinStack.length * 0.11, -2.2); scene.add(b); counterCoinStack.push(b); }
    state.quests.served++; addXP(3); playTone(620, 'triangle', 0.15); updateHUD();
  }

  // 4B. Serve Auto-Rickshaw Drive-Thru
  if (state.unlocked.driveThru && driveAutoState === 'waiting' && carriedItems.length > 0 && Math.hypot(px - 7.8, pz - -0.5) < 1.2) {
    const it = carriedItems.pop().mesh;
    restackCarriedItems();
    player.remove(it); scene.remove(it);
    driveAutoState = 'leaving';
    const reward = itemVal * 3;
    state.cash += reward;
    spawnFloatingText(9.2, 2.3, -0.5, `+🪙${reward}`, '#16A34A');
    addXP(5); playTone(780, 'triangle', 0.22); saveState(); updateHUD();
  }

  // 5. Collect Coins + Pick Up Dirty Trash
  if (counterCoinStack.length > 0 && Math.hypot(px - 0.55, pz - -3.6) < 1.6) {
    const gain = counterCoinStack.length * itemVal;
    counterCoinStack.forEach((b) => { spawnFlyingCoin(b.position, player.position); scene.remove(b); });
    counterCoinStack = []; state.cash += gain;
    spawnFloatingText(px, 2.2, pz, `+🪙${gain}`, '#16A34A');
    playTone(750); saveState(); updateHUD();
  }

  tables.forEach((tb) => {
    if (tb.coinStack.length > 0 && Math.hypot(px - tb.x, pz - tb.z) < 2.0) {
      const gain = tb.coinStack.length * itemVal;
      tb.coinStack.forEach((b) => { spawnFlyingCoin(b.position, player.position); scene.remove(b); });
      tb.coinStack = []; state.cash += gain;
      spawnFloatingText(tb.x, 2.1, tb.z, `+🪙${gain}`, '#16A34A');
      playTone(800); saveState(); updateHUD();
    }
    if (tb.dirty && !carryingTrash && tb.trashMesh && Math.hypot(px - tb.x, pz - tb.z) < 2.0) {
      scene.remove(tb.trashMesh);
      tb.trashMesh.position.set(-0.38, 0.88, 0.26);
      player.add(tb.trashMesh);
      carriedTrashMesh = tb.trashMesh;
      tb.trashMesh = null;
      tb.dirty = false;
      carryingTrash = true;
      playTone(370); updateHUD();
    }
  });

  // 6. Dump Trash
  if (carryingTrash && state.unlocked.trash && carriedTrashMesh && Math.hypot(px - -6.8, pz - 2.5) < 1.25) {
    player.remove(carriedTrashMesh);
    carriedTrashMesh = null;
    carryingTrash = false;
    state.quests.cleaned++;
    spawnFloatingText(-7.8, 1.9, 2.5, 'CLEANED!', '#EF4444');
    addXP(2); playTone(520); updateHUD();
  }

  // 7. Calm Loud Phone Guest
  if (loudGuest && Math.hypot(px - loudGuest.mesh.position.x, pz - loudGuest.mesh.position.z) < 1.3) {
    spawnFloatingText(loudGuest.mesh.position.x, 2.2, loudGuest.mesh.position.z, '+🪙50!', '#F59E0B');
    scene.remove(loudGuest.mesh); loudGuest = null; state.cash += 50; addXP(4); playTone(860, 'triangle', 0.2); updateHUD();
  }

  // 8. Floor Booster
  if (state.unlocked.trash && !floorBooster) {
    boostCd -= dt;
    if (boostCd <= 0) {
      boostCd = 24; const isCash = Math.random() > 0.5;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ map: createPadTex(isCash ? 'COINS' : 'BOOST', isCash ? '🪙300 FREE' : '125% SPEED', '#EC4899', '#DB2777'), transparent: true }));
      m.rotation.x = -Math.PI / 2; m.position.set(-3.2, 0.03, 1.5); scene.add(m);
      floorBooster = { mesh: m, isCash, life: 16 };
    }
  }
  if (floorBooster) {
    floorBooster.life -= dt;
    if (Math.hypot(px - floorBooster.mesh.position.x, pz - floorBooster.mesh.position.z) < 1.15) {
      if (floorBooster.isCash) { state.cash += 300; spawnFloatingText(px, 2.2, pz, '+🪙300!', '#EC4899'); }
      else { speedBoostTimer = 14; spawnFloatingText(px, 2.2, pz, '125% SPEED!', '#EC4899'); }
      playTone(780, 'triangle', 0.22); scene.remove(floorBooster.mesh); floorBooster = null; saveState(); updateHUD();
    } else if (floorBooster.life <= 0) { scene.remove(floorBooster.mesh); floorBooster = null; }
  }
}

// --- 14. RENDER LOOP (Controlled Speed Limit) ---
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05), el = clock.getElapsedTime();

  for (let i = popAnimations.length - 1; i >= 0; i--) {
    const a = popAnimations[i]; a.t += dt * 4.2;
    if (a.t >= 1) { a.obj.scale.set(1, 1, 1); popAnimations.splice(i, 1); }
    else a.obj.scale.setScalar(Math.max(0.05, Math.sin(a.t * Math.PI * 0.7) * 1.15));
  }

  for (let i = floatingPopups.length - 1; i >= 0; i--) {
    const p = floatingPopups[i]; p.life -= dt * 1.05; p.sp.position.y += dt * 1.35;
    if (p.life <= 0) { scene.remove(p.sp); floatingPopups.splice(i, 1); }
  }

  for (let i = flyingCoins.length - 1; i >= 0; i--) {
    const fb = flyingCoins[i]; fb.t += dt * 4.5;
    if (fb.t >= 1) { scene.remove(fb.mesh); flyingCoins.splice(i, 1); }
    else {
      fb.mesh.position.lerpVectors(fb.start, fb.end, fb.t);
      fb.mesh.position.y += Math.sin(fb.t * Math.PI) * 1.2;
    }
  }

  if (speedBoostTimer > 0) speedBoostTimer -= dt;
  // Strictly controlled speed: Base 3.8 -> Max 5.08 at Lv.5
  const spd = (3.8 + (state.stats.speedLv - 1) * 0.32) * (speedBoostTimer > 0 ? 1.25 : 1);
  const carry = carriedItems.length > 0 || carryingTrash;

  if (!isModalOpen() && (Math.abs(moveInput.x) > 0.01 || Math.abs(moveInput.z) > 0.01)) {
    player.position.x += moveInput.x * spd * dt;
    player.position.z += moveInput.z * spd * dt;
    resolveObstacles(player.position, 0.34);
    player.rotation.y = Math.atan2(moveInput.x, moveInput.z);
    player.userData.walkPhase += dt * 14;
    player.userData.leftLeg.rotation.x = Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.rightLeg.rotation.x = -Math.sin(player.userData.walkPhase) * 0.65;
  } else {
    player.userData.leftLeg.rotation.x = 0; player.userData.rightLeg.rotation.x = 0;
  }
  player.userData.leftArm.rotation.x = carry ? -1.1 : 0;
  player.userData.rightArm.rotation.x = carry ? -1.1 : 0;

  const fx = player.position.x * 0.5, fz = player.position.z * 0.5 + 0.8;
  camera.position.lerp(new THREE.Vector3(fx + camOffset.x, camOffset.y, fz + camOffset.z), 0.08);
  camera.lookAt(fx, 0.4, fz);

  if (targetPulseRing.visible) {
    const pulse = 1 + Math.sin(el * 6) * 0.14;
    targetPulseRing.scale.set(pulse, pulse, 1);
  }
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
    if (tc.speed > 0 && tc.mesh.position.x > 36) tc.mesh.position.x = -36;
    if (tc.speed < 0 && tc.mesh.position.x < -36) tc.mesh.position.x = 36;
  });

  if (!isModalOpen()) {
    updateCustomers(dt);
    updateDriveThru(dt);
    updateWorkers(dt);
    updateInteractions(dt);
  }
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

// --- 15. INSTANT BOOT ---
createFallbacks();
buildStations();
applyLanguageUI();
const loaderDiv = document.getElementById('loader');
loaderDiv.style.opacity = '0';
setTimeout(() => (loaderDiv.style.display = 'none'), 250);
animate();

Promise.all([
  loadGLB('chai_machine', './models/chai_machine.glb', 1.2),
  loadGLB('kulhad_chai', './models/kulhad_chai.glb', 0.36),
  loadGLB('table', './models/table.glb', 0.8, 0xF43F5E),
  loadGLB('chair', './models/chair.glb', 0.7, 0x2563EB),
  loadGLB('trash_bin', './models/trash_bin.glb', 0.98)
]).then(() => {
  if (stationObjects.chai1) setHolderModel(stationObjects.chai1.modelHolder, modelTemplates.chai_machine);
  if (stationObjects.chai2) setHolderModel(stationObjects.chai2.modelHolder, modelTemplates.chai_machine);
  if (stationObjects.trashHolder) setHolderModel(stationObjects.trashHolder, modelTemplates.trash_bin);
  tables.forEach((tb) => {
    if (tb.group && tb.group.userData) {
      setHolderModel(tb.group.userData.tableHolder, modelTemplates.table);
      setHolderModel(tb.group.userData.chair1Holder, modelTemplates.chair);
      setHolderModel(tb.group.userData.chair2Holder, modelTemplates.chair);
    }
  });
});
