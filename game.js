import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// --- 1. MULTI-LANGUAGE SYSTEM (Default: English) ---
const LANGUAGES = {
  en: {
    name: 'English (Default)',
    code: 'EN',
    shop: 'SHOP',
    adFree: 'AD-FREE',
    diary: 'DIARY',
    map: 'MAP',
    tapri: 'TAPRI',
    upgrade: 'UPGRADE',
    gGate: 'Walk onto the Green Pad to Open Gate',
    gTable1: 'Unlock Customer Table (₹25)',
    gChai: 'Unlock Chai Machine (₹15)',
    gCounter: 'Unlock Service Counter (₹10)',
    gTrash: 'Unlock Trash Bin (₹10)',
    gTable2: 'Unlock Second Table (₹60)',
    gHR: 'Unlock HR Staff Room (₹80)',
    gPickChai: 'Pick up hot Kulhad Chai from machine!',
    gServe: 'Stand at Counter to serve customer!',
    gClean: 'Pick up empty Kulhad from table!',
    gDump: 'Throw empty Kulhad in Trash Bin!',
    gLoud: 'Calm down the loud phone guest (+₹50)!',
    gIdle: 'Tapri is booming! Collect cash & expand!',
    lvlUp: 'LEVEL UP!',
    claim2x: '▶ FREE x2 Reward',
    claim1x: 'Claim Reward',
    hrTitle: 'HR Staff Office',
    upgTitle: 'Tapri Upgrades',
    diaryTitle: 'Tapri Diary (Quests)',
    mapTitle: 'World Franchise Map',
    settingsTitle: 'Settings & Language'
  },
  hi: {
    name: 'हिन्दी (Hindi)',
    code: 'हिं',
    shop: 'दुकान',
    adFree: 'नो-एड्स',
    diary: 'डायरी',
    map: 'नक्शा',
    tapri: 'टपरी',
    upgrade: 'अपग्रेड',
    gGate: 'हरे पैड पर जाकर दुकान का गेट खोलें',
    gTable1: 'ग्राहक की टेबल लगाएं (₹25)',
    gChai: 'चाय मशीन लगाएं (₹15)',
    gCounter: 'सर्विस काउंटर लगाएं (₹10)',
    gTrash: 'कूड़ेदान लगाएं (₹10)',
    gTable2: 'दूसरी टेबल लगाएं (₹60)',
    gHR: 'स्टाफ रूम (HR) खोलें (₹80)',
    gPickChai: 'मशीन से गरम कुल्हड़ चाय उठाएं!',
    gServe: 'काउंटर पर खड़े होकर ग्राहक को चाय दें!',
    gClean: 'टेबल से खाली कुल्हड़ उठाएं!',
    gDump: 'खाली कुल्हड़ कूड़ेदान में डालें!',
    gLoud: 'फोन पर चिल्लाने वाले ग्राहक को शांत करें (+₹50)!',
    gIdle: 'टपरी शानदार चल रही है! कैश जमा करें!',
    lvlUp: 'लेवल अप!',
    claim2x: '▶ फ्री x2 इनाम',
    claim1x: 'इनाम लें',
    hrTitle: 'HR स्टाफ ऑफिस',
    upgTitle: 'टपरी अपग्रेड',
    diaryTitle: 'टपरी डायरी (टास्क)',
    mapTitle: 'वर्ल्ड फ्रेंचाइजी मैप',
    settingsTitle: 'सेटिंग्स और भाषा'
  },
  es: {
    name: 'Español (Spanish)',
    code: 'ES',
    shop: 'TIENDA',
    adFree: 'SIN ADS',
    diary: 'DIARIO',
    map: 'MAPA',
    tapri: 'LOCAL',
    upgrade: 'MEJORA',
    gGate: 'Ve al cuadro verde para abrir la puerta',
    gTable1: 'Desbloquea Mesa (₹25)',
    gChai: 'Desbloquea Máquina de Té (₹15)',
    gCounter: 'Desbloquea Mostrador (₹10)',
    gTrash: 'Desbloquea Basurero (₹10)',
    gTable2: 'Desbloquea Segunda Mesa (₹60)',
    gHR: 'Desbloquea Oficina RRHH (₹80)',
    gPickChai: '¡Recoge el té caliente de la máquina!',
    gServe: '¡Ve al mostrador para servir al cliente!',
    gClean: '¡Recoge la taza vacía de la mesa!',
    gDump: '¡Tira la taza vacía a la basura!',
    gLoud: '¡Calma al cliente ruidoso (+₹50)!',
    gIdle: '¡El negocio crece! ¡Recoge el dinero!',
    lvlUp: '¡SUBISTE DE NIVEL!',
    claim2x: '▶ GRATIS x2',
    claim1x: 'Reclamar',
    hrTitle: 'Oficina de Personal',
    upgTitle: 'Mejoras del Local',
    diaryTitle: 'Diario de Misiones',
    mapTitle: 'Mapa Mundial',
    settingsTitle: 'Ajustes e Idioma'
  },
  fr: {
    name: 'Français (French)',
    code: 'FR',
    shop: 'BOUTIQUE',
    adFree: 'SANS PUB',
    diary: 'JOURNAL',
    map: 'CARTE',
    tapri: 'CAFÉ',
    upgrade: 'AMÉLIORER',
    gGate: 'Allez sur le carré vert pour ouvrir',
    gTable1: 'Débloquer Table (₹25)',
    gChai: 'Débloquer Machine à Thé (₹15)',
    gCounter: 'Débloquer Comptoir (₹10)',
    gTrash: 'Débloquer Poubelle (₹10)',
    gTable2: 'Débloquer Table 2 (₹60)',
    gHR: 'Débloquer Bureau RH (₹80)',
    gPickChai: 'Prenez le thé chaud à la machine !',
    gServe: 'Servez le client au comptoir !',
    gClean: 'Ramassez la tasse vide sur la table !',
    gDump: 'Jetez la tasse dans la poubelle !',
    gLoud: 'Calmez le client bruyant (+₹50) !',
    gIdle: 'Super travail ! Ramassez les billets !',
    lvlUp: 'NIVEAU SUPÉRIEUR !',
    claim2x: '▶ GRATUIT x2',
    claim1x: 'Récupérer',
    hrTitle: 'Ressources Humaines',
    upgTitle: 'Améliorations',
    diaryTitle: 'Journal des Quêtes',
    mapTitle: 'Carte du Monde',
    settingsTitle: 'Paramètres & Langue'
  },
  ar: {
    name: 'العربية (Arabic)',
    code: 'AR',
    shop: 'المتجر',
    adFree: 'بدون إعلانات',
    diary: 'المهام',
    map: 'الخريطة',
    tapri: 'المقهى',
    upgrade: 'ترقية',
    gGate: 'قف على المربع الأخضر لفتح الباب',
    gTable1: 'افتح الطاولة الأولى (₹25)',
    gChai: 'افتح آلة الشاي (₹15)',
    gCounter: 'افتح طاولة التقديم (₹10)',
    gTrash: 'افتح سلة المهملات (₹10)',
    gTable2: 'افتح الطاولة الثانية (₹60)',
    gHR: 'افتح مكتب الموظفين (₹80)',
    gPickChai: 'خذ الشاي الساخن من الآلة!',
    gServe: 'قدم الشاي للزبون عند الكاونتر!',
    gClean: 'نظف الكوب الفارغ من الطاولة!',
    gDump: 'ارمِ الكوب في سلة المهملات!',
    gLoud: 'اهدئ الزبون المزعج (+₹50)!',
    gIdle: 'المقهى يعمل بنجاح! اجمع النقود!',
    lvlUp: 'مستوى جديد!',
    claim2x: '▶ مضاعفة مجانية x2',
    claim1x: 'استلام',
    hrTitle: 'مكتب التوظيف',
    upgTitle: 'ترقيات المقهى',
    diaryTitle: 'المهام اليومية',
    mapTitle: 'خريطة العالم',
    settingsTitle: 'الإعدادات واللغة'
  },
  pt: {
    name: 'Português (Portuguese)',
    code: 'PT',
    shop: 'LOJA',
    adFree: 'SEM ADS',
    diary: 'DIÁRIO',
    map: 'MAPA',
    tapri: 'CAFÉ',
    upgrade: 'EVOLUIR',
    gGate: 'Vá ao quadrado verde para abrir',
    gTable1: 'Desbloquear Mesa (₹25)',
    gChai: 'Desbloquear Máquina de Chá (₹15)',
    gCounter: 'Desbloquear Balcão (₹10)',
    gTrash: 'Desbloquear Lixeira (₹10)',
    gTable2: 'Desbloquear Mesa 2 (₹60)',
    gHR: 'Desbloquear Sala RH (₹80)',
    gPickChai: 'Pegue o chá quente na máquina!',
    gServe: 'Sirva o cliente no balcão!',
    gClean: 'Pegue o copo vazio da mesa!',
    gDump: 'Jogue o copo na lixeira!',
    gLoud: 'Acalme o cliente barulhento (+₹50)!',
    gIdle: 'Negócio bombando! Colete o dinheiro!',
    lvlUp: 'SUBIU DE NÍVEL!',
    claim2x: '▶ GRÁTIS x2',
    claim1x: 'Coletar',
    hrTitle: 'Escritório de RH',
    upgTitle: 'Melhorias',
    diaryTitle: 'Diário de Missões',
    mapTitle: 'Mapa Mundial',
    settingsTitle: 'Idioma e Ajustes'
  },
  ru: {
    name: 'Русский (Russian)',
    code: 'RU',
    shop: 'МАГАЗИН',
    adFree: 'БЕЗ РЕКЛ.',
    diary: 'ЗАДАНИЯ',
    map: 'КАРТА',
    tapri: 'КАФЕ',
    upgrade: 'УЛУЧШИТЬ',
    gGate: 'Встаньте на зеленый квадрат, чтобы открыть',
    gTable1: 'Открыть стол (₹25)',
    gChai: 'Открыть чайную машину (₹15)',
    gCounter: 'Открыть стойку (₹10)',
    gTrash: 'Открыть урну (₹10)',
    gTable2: 'Открыть второй стол (₹60)',
    gHR: 'Открыть отдел кадров (₹80)',
    gPickChai: 'Возьмите горячий чай из машины!',
    gServe: 'Подайте чай клиенту у стойки!',
    gClean: 'Уберите пустой стакан со стола!',
    gDump: 'Выбросите стакан в урну!',
    gLoud: 'Успокойте шумного гостя (+₹50)!',
    gIdle: 'Кафе процветает! Собирайте деньги!',
    lvlUp: 'НОВЫЙ УРОВЕНЬ!',
    claim2x: '▶ БЕСПЛАТНО x2',
    claim1x: 'Забрать',
    hrTitle: 'Отдел кадров (HR)',
    upgTitle: 'Улучшения кафе',
    diaryTitle: 'Ежедневные задания',
    mapTitle: 'Карта мира',
    settingsTitle: 'Настройки и язык'
  },
  id: {
    name: 'Bahasa Indonesia',
    code: 'ID',
    shop: 'TOKO',
    adFree: 'BEBAS IKLAN',
    diary: 'MISI',
    map: 'PETA',
    tapri: 'WARUNG',
    upgrade: 'UPGRADE',
    gGate: 'Injak kotak hijau untuk membuka pintu',
    gTable1: 'Buka Meja Pelanggan (₹25)',
    gChai: 'Buka Mesin Teh (₹15)',
    gCounter: 'Buka Meja Kasir (₹10)',
    gTrash: 'Buka Tempat Sampah (₹10)',
    gTable2: 'Buka Meja Kedua (₹60)',
    gHR: 'Buka Ruang Staf HR (₹80)',
    gPickChai: 'Ambil teh hangat dari mesin!',
    gServe: 'Layani pelanggan di kasir!',
    gClean: 'Ambil gelas kosong dari meja!',
    gDump: 'Buang gelas ke tempat sampah!',
    gLoud: 'Tenangkan tamu berisik (+₹50)!',
    gIdle: 'Warung ramai! Kumpulkan uangnya!',
    lvlUp: 'NAIK LEVEL!',
    claim2x: '▶ GRATIS x2',
    claim1x: 'Ambil Hadiah',
    hrTitle: 'Kantor Staf HR',
    upgTitle: 'Upgrade Warung',
    diaryTitle: 'Buku Misi Harian',
    mapTitle: 'Peta Dunia',
    settingsTitle: 'Pengaturan & Bahasa'
  }
};

function t(key) {
  const lang = LANGUAGES[state.lang] || LANGUAGES.en;
  return lang[key] || LANGUAGES.en[key] || key;
}

function applyLanguageUI() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    el.textContent = t(k);
  });
  const langBtn = document.getElementById('lang-quick-btn');
  if (langBtn) langBtn.textContent = `🌐 ${(LANGUAGES[state.lang] || LANGUAGES.en).code}`;
  updateHUD();
}

// --- 2. SOUND FX ---
let audioCtx = null;
function playTone(freq, type = 'sine', duration = 0.1, vol = 0.13) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

// --- 3. SAVE STATE ---
const SAVE_KEY = 'chai_ready_save_v3';
const defaultState = {
  saveVersion: 3,
  lang: 'en', // Default English
  cash: 60,
  gems: 0,
  tokens: 0,
  level: 1,
  xp: 0,
  xpMax: 15,
  stats: {
    speedLv: 1,
    stackLv: 1,
    profitLv: 1,
    workers: 0,
    workerSpeedLv: 1
  },
  quests: {
    served: 0,
    cleaned: 0,
    claimedServe: false,
    claimedClean: false
  },
  unlocked: {
    gate: false,
    table1: false,
    chaiMachine: false,
    counter: false,
    trash: false,
    table2: false,
    hrRoom: false
  }
};

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(defaultState);
    const p = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...p,
      stats: { ...defaultState.stats, ...(p.stats || {}) },
      quests: { ...defaultState.quests, ...(p.quests || {}) },
      unlocked: { ...defaultState.unlocked, ...(p.unlocked || {}) }
    };
  } catch {
    return structuredClone(defaultState);
  }
}
function saveState() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

// --- 4. THREE.JS SCENE & PIZZA-READY CAMERA ---
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9be2ff);
scene.fog = new THREE.Fog(0x9be2ff, 34, 64);

try {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
} catch (e) {}

const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 120);
const camOffset = new THREE.Vector3(14.5, 21.0, 17.5);
camera.position.copy(camOffset);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffedd5, 1.2);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
dirLight.position.set(12, 22, 14);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 4;
dirLight.shadow.camera.far = 52;
const d = 17;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
dirLight.shadow.bias = -0.0005;
scene.add(dirLight);

// --- 5. TWO-ZONE SHOP FLOOR, WINDOWS & TRAFFIC ---
function createKitchenTileTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FBF2EE';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#EAD8D0';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.fillStyle = '#F3B8C8';
  ctx.beginPath();
  ctx.moveTo(0, -14); ctx.lineTo(14, 0); ctx.lineTo(0, 14); ctx.lineTo(-14, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(256, 242); ctx.lineTo(270, 256); ctx.lineTo(256, 270); ctx.lineTo(242, 256);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lawn = new THREE.Mesh(
  new THREE.PlaneGeometry(90, 90),
  new THREE.MeshStandardMaterial({ color: 0x8CE36B, roughness: 0.9 })
);
lawn.rotation.x = -Math.PI / 2;
lawn.position.y = -0.08;
lawn.receiveShadow = true;
scene.add(lawn);

const kitchenFloor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.2, 6),
  new THREE.MeshStandardMaterial({ map: createKitchenTileTexture(), roughness: 0.55 })
);
kitchenFloor.position.set(0, -0.1, -3);
kitchenFloor.receiveShadow = true;
scene.add(kitchenFloor);

const diningFloor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.2, 6),
  new THREE.MeshStandardMaterial({ color: 0xF3D4B6, roughness: 0.65 })
);
diningFloor.position.set(0, -0.1, 3);
diningFloor.receiveShadow = true;
scene.add(diningFloor);

const sidewalk = new THREE.Mesh(
  new THREE.BoxGeometry(28, 0.14, 2.2),
  new THREE.MeshStandardMaterial({ color: 0xE2E8F0, roughness: 0.7 })
);
sidewalk.position.set(0, -0.06, 7.1);
sidewalk.receiveShadow = true;
scene.add(sidewalk);

const road = new THREE.Mesh(
  new THREE.BoxGeometry(50, 0.08, 4.4),
  new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.85 })
);
road.position.set(0, -0.04, 10.4);
road.receiveShadow = true;
scene.add(road);

for (let x = -22; x <= 22; x += 3.2) {
  const dash = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.09, 0.18),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  dash.position.set(x, -0.03, 10.4);
  scene.add(dash);
}

const trafficCars = [];
function createTrafficVehicle(bodyColor, topColor, startX, laneZ, speed) {
  const car = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.65, 1.05),
    new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.35 })
  );
  base.position.y = 0.45;
  base.castShadow = true;
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.52, 0.92),
    new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.35 })
  );
  cabin.position.set(-0.1, 0.95, 0);
  cabin.castShadow = true;
  car.add(base, cabin);
  car.position.set(startX, 0, laneZ);
  scene.add(car);
  trafficCars.push({ mesh: car, speed });
}
createTrafficVehicle(0xFACC15, 0x16A34A, -12, 9.5, 4.2);
createTrafficVehicle(0xF472B6, 0xFFF1F2, 6, 11.3, -3.8);
createTrafficVehicle(0x38BDF8, 0xEFF6FF, -24, 9.5, 4.2);

// Blue-Framed Glass Walls
const wallWhite = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4 });
const frameBlue = new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.35 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0xBAE6FD, roughness: 0.15, transparent: true, opacity: 0.55 });

function buildWindowWall(width, isBackWall) {
  const group = new THREE.Group();
  const lower = new THREE.Mesh(new THREE.BoxGeometry(width, 0.85, 0.36), wallWhite);
  lower.position.y = 0.425;
  lower.castShadow = true;
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.3, 0.35, 0.46), frameBlue);
  topBeam.position.y = 2.35;
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(width - 1.4, 1.35, 0.4), frameBlue);
  winFrame.position.y = 1.52;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(width - 1.8, 1.05, 0.44), glassMat);
  glass.position.y = 1.52;
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.38), wallWhite);
  leftPillar.position.set(-width / 2 + 0.37, 1.1, 0);
  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.38), wallWhite);
  rightPillar.position.set(width / 2 - 0.37, 1.1, 0);
  group.add(lower, topBeam, winFrame, glass, leftPillar, rightPillar);
  if (!isBackWall) group.rotation.y = Math.PI / 2;
  return group;
}

const backWall = buildWindowWall(12.3, true);
backWall.position.set(0, 0, -6);
const leftWall = buildWindowWall(12.3, false);
leftWall.position.set(-6, 0, 0);
scene.add(backWall, leftWall);

const frontWallLeft = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.1, 0.35), wallWhite);
frontWallLeft.position.set(-3.85, 0.55, 6);
const frontCapLeft = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.18, 0.42), frameBlue);
frontCapLeft.position.set(-3.85, 1.12, 6);

const frontWallRight = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.1, 0.35), wallWhite);
frontWallRight.position.set(3.85, 0.55, 6);
const frontCapRight = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.18, 0.42), frameBlue);
frontCapRight.position.set(3.85, 1.12, 6);
scene.add(frontWallLeft, frontCapLeft, frontWallRight, frontCapRight);

const gateBarrier = new THREE.Group();
const gateBar = new THREE.Mesh(
  new THREE.BoxGeometry(3.3, 0.32, 0.24),
  new THREE.MeshStandardMaterial({ color: 0xEF4444, roughness: 0.35 })
);
gateBar.position.set(0, 0.78, 6);
gateBarrier.add(gateBar);
if (!state.unlocked.gate) scene.add(gateBarrier);

// --- 6. LOAD 3D .GLB MODELS WITH INSTANT FALLBACKS ---
const loader = new GLTFLoader();
const modelTemplates = {};

function createFallbackModels() {
  // Chai Boiler fallback
  const boiler = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.42, 0.75, 16),
    new THREE.MeshStandardMaterial({ color: 0xEAB308, metalness: 0.5, roughness: 0.25 })
  );
  pot.position.y = 0.55;
  const stove = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.25, 0.85),
    new THREE.MeshStandardMaterial({ color: 0xEF4444, roughness: 0.35 })
  );
  stove.position.y = 0.125;
  boiler.add(stove, pot);
  modelTemplates.chai_machine = boiler;

  // Kulhad fallback
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.1, 0.26, 12),
    new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.6 })
  );
  cup.position.y = 0.13;
  const gCup = new THREE.Group();
  gCup.add(cup);
  modelTemplates.kulhad_chai = gCup;

  // Table fallback
  const tbl = new THREE.Group();
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.14, 1.15),
    new THREE.MeshStandardMaterial({ color: 0xEF4444, roughness: 0.35 })
  );
  top.position.y = 0.72;
  const leg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.16, 0.7, 12),
    new THREE.MeshStandardMaterial({ color: 0x1E3A8A, roughness: 0.4 })
  );
  leg.position.y = 0.35;
  tbl.add(top, leg);
  modelTemplates.table = tbl;

  // Chair fallback
  const chr = new THREE.Group();
  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.1, 0.45),
    new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.4 })
  );
  seat.position.y = 0.35;
  const back = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.4, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.4 })
  );
  back.position.set(0, 0.55, -0.18);
  chr.add(seat, back);
  modelTemplates.chair = chr;

  // Trash bin fallback
  const bin = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.85, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x0D9488, roughness: 0.4 })
  );
  bin.position.y = 0.425;
  const gBin = new THREE.Group();
  gBin.add(bin);
  modelTemplates.trash_bin = gBin;
}

function normalizeModel(gltfScene, targetHeight) {
  const wrapper = new THREE.Group();
  const root = gltfScene;
  root.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const scale = size.y > 0 ? targetHeight / size.y : 1;
  root.scale.setScalar(scale);
  root.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  wrapper.add(root);
  return wrapper;
}

function loadGLB(name, url, targetHeight) {
  return new Promise((resolve) => {
    loader.load(
      url,
      (gltf) => {
        modelTemplates[name] = normalizeModel(gltf.scene, targetHeight);
        resolve();
      },
      undefined,
      () => resolve()
    );
  });
}

// --- 7. CHARACTERS ---
function createCharacter(shirtColor = 0x2563EB, capColor = 0xEF4444, isCustomer = false) {
  const char = new THREE.Group();
  const skinColor = isCustomer ? 0x93C5FD : 0xFFCE9E;
  const pantsColor = isCustomer ? 0x64748B : 0x1E293B;

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.45 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.4 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.55 });
  const capMat = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.35 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 8, 16), shirtMat);
  torso.position.y = 0.68;
  torso.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), skinMat);
  head.position.y = 1.22;
  head.castShadow = true;

  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat);
  leftArm.position.set(-0.32, 0.72, 0);
  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat);
  rightArm.position.set(0.32, 0.72, 0);

  const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 4, 8), pantsMat);
  leftLeg.position.set(-0.11, 0.24, 0);
  const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 4, 8), pantsMat);
  rightLeg.position.set(0.11, 0.24, 0);

  char.add(torso, head, leftArm, rightArm, leftLeg, rightLeg);

  if (!isCustomer) {
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      capMat
    );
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

const playerRing = new THREE.Mesh(
  new THREE.RingGeometry(0.42, 0.54, 32),
  new THREE.MeshBasicMaterial({ color: 0x22C55E, side: THREE.DoubleSide })
);
playerRing.rotation.x = -Math.PI / 2;
playerRing.position.y = 0.02;
player.add(playerRing);

// --- 8. FLOOR PADS, POINTERS & BOOSTERS ---
function createSquarePadTexture(title, priceText, borderColor = '#22C55E', pillColor = '#16A34A') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.roundRect(16, 16, 224, 224, 42);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = '900 30px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 128, 92);

  ctx.fillStyle = pillColor;
  ctx.beginPath();
  ctx.roundRect(38, 126, 180, 66, 33);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 36px Segoe UI, sans-serif';
  ctx.fillText(priceText, 128, 170);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const pointerArrow = new THREE.Group();
const arrowCone = new THREE.Mesh(
  new THREE.ConeGeometry(0.28, 0.52, 16),
  new THREE.MeshStandardMaterial({ color: 0xFF2E93, emissive: 0xFF2E93, emissiveIntensity: 0.35 })
);
arrowCone.rotation.x = Math.PI;
const arrowStem = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12),
  new THREE.MeshStandardMaterial({ color: 0xFF2E93, emissive: 0xFF2E93, emissiveIntensity: 0.35 })
);
arrowStem.position.y = 0.38;
pointerArrow.add(arrowCone, arrowStem);
scene.add(pointerArrow);

const floorArrows = [];
for (let i = 0; i < 4; i++) {
  const chev = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.36, 3),
    new THREE.MeshBasicMaterial({ color: 0x22C55E, transparent: true, opacity: 0.85 })
  );
  chev.rotation.x = Math.PI / 2;
  chev.position.y = 0.03;
  chev.visible = false;
  scene.add(chev);
  floorArrows.push(chev);
}

// --- 9. SEQUENTIAL UNLOCK SYSTEM ---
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
const stationObjects = {};
const popAnimations = [];
const carriedChais = [];
const machineChais = [];
let machineTimer = 0;

// Two tables state
const tables = [
  { id: 1, x: 3.3, z: 2.3, dirty: false, trashMesh: null, cashStack: [], customer: null },
  { id: 2, x: 3.3, z: -1.6, dirty: false, trashMesh: null, cashStack: [], customer: null }
];

let counterCashStack = [];
let customerQueue = [];
let loudGuest = null; // Disruptive guest shouting on phone
let loudGuestCooldown = 18;
let helperBot = null; // AI Staff Worker hired from HR

// Floor Booster (180% Speed / ₹400 Briefcase)
let floorBooster = null;
let speedBoostTimer = 0;

function popInObject(obj) {
  obj.visible = true;
  obj.scale.set(0.05, 0.05, 0.05);
  popAnimations.push({ obj, t: 0 });
}

function spawnNextUnlockPad() {
  if (currentPad) {
    scene.remove(currentPad.mesh);
    currentPad = null;
  }
  const nextStep = unlockSequence.find((step) => !state.unlocked[step.id]);
  if (!nextStep) {
    updateHUD();
    return;
  }
  const priceStr = nextStep.cost === 0 ? 'OPEN' : `₹${nextStep.cost}`;
  const padMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.75),
    new THREE.MeshBasicMaterial({ map: createSquarePadTexture(nextStep.title, priceStr), transparent: true })
  );
  padMesh.rotation.x = -Math.PI / 2;
  padMesh.position.set(nextStep.x, 0.025, nextStep.z);
  scene.add(padMesh);
  currentPad = { ...nextStep, paid: 0, mesh: padMesh };
  updateHUD();
}

function createActionRing(x, z, color = 0x22C55E) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.85, 32),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.025, z);
  scene.add(ring);
  return ring;
}

function createCashBill() {
  const bill = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.1, 0.25),
    new THREE.MeshStandardMaterial({ color: 0x4CD964, roughness: 0.35 })
  );
  bill.castShadow = true;
  return bill;
}

function buildTableSet(x, z) {
  const grp = new THREE.Group();
  grp.position.set(x, 0, z);
  const tMesh = modelTemplates.table.clone();
  const c1 = modelTemplates.chair.clone();
  c1.position.set(-0.98, 0, 0);
  c1.lookAt(x, 0, z);
  const c2 = modelTemplates.chair.clone();
  c2.position.set(0.98, 0, 0);
  c2.lookAt(x, 0, z);
  grp.add(tMesh, c1, c2);
  scene.add(grp);
  return grp;
}

function spawnHelperWorker() {
  if (helperBot) return;
  helperBot = createCharacter(0x10B981, 0xFACC15, false);
  helperBot.position.set(-4.2, 0, 4.4);
  scene.add(helperBot);
  helperBot.userData.carried = null;
}

function buildStationsFromModels() {
  // 1. Chai Machine
  const chaiStation = new THREE.Group();
  chaiStation.position.set(-3.5, 0, -3.8);
  const stoveCounter = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.72, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.38 })
  );
  stoveCounter.position.y = 0.36;
  stoveCounter.castShadow = true;
  const machineModel = modelTemplates.chai_machine.clone();
  machineModel.position.set(-0.18, 0.72, 0);
  chaiStation.add(stoveCounter, machineModel);
  chaiStation.visible = state.unlocked.chaiMachine;
  scene.add(chaiStation);
  stationObjects.chaiStation = chaiStation;
  stationObjects.chaiRing = createActionRing(-3.5, -2.2, 0xFACC15);
  stationObjects.chaiRing.visible = state.unlocked.chaiMachine;

  // 2. Service Counter
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0.6, 0, -0.8);
  const counterBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.84, 1.15),
    new THREE.MeshStandardMaterial({ color: 0xFB923C, roughness: 0.38 })
  );
  counterBody.position.y = 0.42;
  counterBody.castShadow = true;
  const counterTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.12, 1.25),
    new THREE.MeshStandardMaterial({ color: 0xFFFBEB, roughness: 0.3 })
  );
  counterTop.position.y = 0.88;
  const posBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.25, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4 })
  );
  posBase.position.set(-0.6, 1.05, 0);
  counterGroup.add(counterBody, counterTop, posBase);
  counterGroup.visible = state.unlocked.counter;
  scene.add(counterGroup);
  stationObjects.counterGroup = counterGroup;
  stationObjects.serveRing = createActionRing(0.6, -2.2, 0x22C55E);
  stationObjects.serveRing.visible = state.unlocked.counter;

  // 3. Table 1 & Table 2
  stationObjects.table1Group = buildTableSet(3.3, 2.3);
  stationObjects.table1Group.visible = state.unlocked.table1;

  stationObjects.table2Group = buildTableSet(3.3, -1.6);
  stationObjects.table2Group.visible = state.unlocked.table2;

  // 4. Trash Bin
  const trashGroup = new THREE.Group();
  trashGroup.position.set(-4.6, 0, 2.2);
  trashGroup.add(modelTemplates.trash_bin.clone());
  trashGroup.visible = state.unlocked.trash;
  scene.add(trashGroup);
  stationObjects.trashGroup = trashGroup;
  stationObjects.trashRing = createActionRing(-3.4, 2.2, 0xEF4444);
  stationObjects.trashRing.visible = state.unlocked.trash;

  // 5. Permanent HR Pad (Once HR Room unlocked)
  const hrPadMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 1.6),
    new THREE.MeshBasicMaterial({ map: createSquarePadTexture('HR STAFF', 'OPEN', '#3B82F6', '#2563EB'), transparent: true })
  );
  hrPadMesh.rotation.x = -Math.PI / 2;
  hrPadMesh.position.set(-4.2, 0.025, 4.4);
  hrPadMesh.visible = state.unlocked.hrRoom;
  scene.add(hrPadMesh);
  stationObjects.hrPadMesh = hrPadMesh;

  if (state.stats.workers > 0) spawnHelperWorker();
  spawnNextUnlockPad();
}

function handleStepUnlocked(id) {
  state.unlocked[id] = true;
  if (id === 'gate') {
    scene.remove(gateBarrier);
    addXP(3);
  } else if (id === 'table1') {
    popInObject(stationObjects.table1Group);
    addXP(4);
  } else if (id === 'chaiMachine') {
    popInObject(stationObjects.chaiStation);
    stationObjects.chaiRing.visible = true;
    addXP(4);
  } else if (id === 'counter') {
    popInObject(stationObjects.counterGroup);
    stationObjects.serveRing.visible = true;
    addXP(4);
  } else if (id === 'trash') {
    popInObject(stationObjects.trashGroup);
    stationObjects.trashRing.visible = true;
    addXP(5);
  } else if (id === 'table2') {
    popInObject(stationObjects.table2Group);
    addXP(6);
  } else if (id === 'hrRoom') {
    stationObjects.hrPadMesh.visible = true;
    addXP(8);
    openHRModal();
  }
  saveState();
  spawnNextUnlockPad();
}

// --- 10. UI, MODALS (LEVEL UP, HR, UPGRADE, DIARY, MAP, LANGUAGE) ---
const cashEl = document.getElementById('cash-val');
const gemEl = document.getElementById('gem-val');
const tokEl = document.getElementById('tok-val');
const levelEl = document.getElementById('level-num');
const xpFillEl = document.getElementById('xp-fill');
const xpTextEl = document.getElementById('xp-text');
const guideToast = document.getElementById('guide-toast');

const modalBackdrop = document.getElementById('modal-backdrop');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

function openModal(title, htmlContent) {
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  modalBackdrop.style.display = 'flex';
}
function closeModal() {
  modalBackdrop.style.display = 'none';
}
document.getElementById('modal-close').addEventListener('click', closeModal);

function openLevelUpModal() {
  playTone(560, 'triangle', 0.35, 0.25);
  openModal(`⭐ ${t('lvlUp')} (Lv.${state.level})`, `
    <div style="text-align:center;padding:8px 0;">
      <div style="font-size:44px;margin-bottom:6px;">🌟</div>
      <p style="font-weight:900;color:#1E293B;font-size:15px;margin-bottom:10px;">Reward: +20 💎 Gems & +1 ☕ Token</p>
      <button class="act-btn btn-blue" style="width:100%;padding:12px;font-size:14px;margin-bottom:8px;" id="lvl-x2-btn">${t('claim2x')} (+40 💎)</button>
      <button class="act-btn btn-green" style="width:100%;padding:10px;" id="lvl-x1-btn">${t('claim1x')}</button>
    </div>
  `);
  document.getElementById('lvl-x2-btn').onclick = () => {
    state.gems += 40;
    state.tokens += 2;
    saveState(); updateHUD(); closeModal();
  };
  document.getElementById('lvl-x1-btn').onclick = () => {
    state.gems += 20;
    state.tokens += 1;
    saveState(); updateHUD(); closeModal();
  };
}

function openHRModal() {
  const hasWorker = state.stats.workers > 0;
  const spdCost = state.stats.workerSpeedLv * 60;
  openModal(`👔 ${t('hrTitle')}`, `
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>👨‍🍳 Auto-Waiter (Raju)</h4>
        <p>${hasWorker ? 'Active! Serves & Cleans' : 'Auto-serves Chai & Cleans Tables'}</p>
      </div>
      ${hasWorker
        ? '<span style="color:#16A34A;font-weight:900;font-size:12px;">HIRED ✓</span>'
        : `<button class="act-btn btn-blue" id="hire-ad-btn">▶ FREE</button>`}
    </div>
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>⚡ Staff Speed (Lv.${state.stats.workerSpeedLv})</h4>
        <p>Faster delivery & table cleaning</p>
      </div>
      <button class="act-btn btn-green" id="upg-wspd-btn">₹${spdCost}</button>
    </div>
  `);
  const hireBtn = document.getElementById('hire-ad-btn');
  if (hireBtn) {
    hireBtn.onclick = () => {
      state.stats.workers = 1;
      spawnHelperWorker();
      saveState(); openHRModal();
    };
  }
  document.getElementById('upg-wspd-btn').onclick = () => {
    if (state.cash >= spdCost) {
      state.cash -= spdCost;
      state.stats.workerSpeedLv += 1;
      saveState(); updateHUD(); openHRModal();
    }
  };
}

function openUpgradeModal() {
  const sCost = state.stats.speedLv * 45;
  const cCost = state.stats.stackLv * 55;
  const pCost = state.stats.profitLv * 65;
  openModal(`⚡ ${t('upgTitle')}`, `
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>👟 Move Speed (Lv.${state.stats.speedLv})</h4>
        <p>Run faster across your Tapri</p>
      </div>
      <button class="act-btn btn-green" id="u-spd">₹${sCost}</button>
    </div>
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>🙌 Stack Capacity (Lv.${state.stats.stackLv})</h4>
        <p>Carry up to ${3 + state.stats.stackLv} Kulhads at once</p>
      </div>
      <button class="act-btn btn-green" id="u-stk">₹${cCost}</button>
    </div>
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>💰 Chai Price (Lv.${state.stats.profitLv})</h4>
        <p>Earn ₹${10 + (state.stats.profitLv - 1) * 5} per Kulhad</p>
      </div>
      <button class="act-btn btn-green" id="u-prf">₹${pCost}</button>
    </div>
  `);
  document.getElementById('u-spd').onclick = () => {
    if (state.cash >= sCost) { state.cash -= sCost; state.stats.speedLv++; saveState(); updateHUD(); openUpgradeModal(); }
  };
  document.getElementById('u-stk').onclick = () => {
    if (state.cash >= cCost) { state.cash -= cCost; state.stats.stackLv++; saveState(); updateHUD(); openUpgradeModal(); }
  };
  document.getElementById('u-prf').onclick = () => {
    if (state.cash >= pCost) { state.cash -= pCost; state.stats.profitLv++; saveState(); updateHUD(); openUpgradeModal(); }
  };
}

function openDiaryModal() {
  const q1Done = state.quests.served >= 5;
  const q2Done = state.quests.cleaned >= 3;
  openModal(`📋 ${t('diaryTitle')}`, `
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>☕ Serve 5 Kulhad Chais</h4>
        <p>Progress: ${Math.min(5, state.quests.served)} / 5</p>
      </div>
      <button class="act-btn ${state.quests.claimedServe ? 'btn-orange' : (q1Done ? 'btn-green' : 'btn-blue')}" id="q1-btn">
        ${state.quests.claimedServe ? 'DONE ✓' : (q1Done ? '+2 ☕' : 'In Progress')}
      </button>
    </div>
    <div class="upgrade-row">
      <div class="upgrade-info">
        <h4>🧹 Clean 3 Tables</h4>
        <p>Progress: ${Math.min(3, state.quests.cleaned)} / 3</p>
      </div>
      <button class="act-btn ${state.quests.claimedClean ? 'btn-orange' : (q2Done ? 'btn-green' : 'btn-blue')}" id="q2-btn">
        ${state.quests.claimedClean ? 'DONE ✓' : (q2Done ? '+2 ☕' : 'In Progress')}
      </button>
    </div>
  `);
  document.getElementById('q1-btn').onclick = () => {
    if (q1Done && !state.quests.claimedServe) {
      state.quests.claimedServe = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal();
    }
  };
  document.getElementById('q2-btn').onclick = () => {
    if (q2Done && !state.quests.claimedClean) {
      state.quests.claimedClean = true; state.tokens += 2; saveState(); updateHUD(); openDiaryModal();
    }
  };
}

function openMapModal() {
  openModal(`🗺️ ${t('mapTitle')}`, `
    <div class="city-card current">
      <div><b>🇮🇳 1. Banaras Gali Tapri</b><br><small>Kulhad Chai • Active Store</small></div>
      <span style="font-weight:900;color:#16A34A;">YOU'RE HERE</span>
    </div>
    <div class="city-card">
      <div><b>🇮🇳 2. Delhi Chandni Chowk</b><br><small>Chole Bhature & Lassi</small></div>
      <span style="font-weight:900;color:#64748B;">🔒 Lv.10</span>
    </div>
    <div class="city-card">
      <div><b>🇮🇳 3. Mumbai Marine Drive</b><br><small>Vada Pav & Pani Puri</small></div>
      <span style="font-weight:900;color:#64748B;">🔒 Lv.18</span>
    </div>
    <div class="city-card">
      <div><b>🇦🇪 4. Dubai Marina Cafe</b><br><small>Karak Chai Franchise</small></div>
      <span style="font-weight:900;color:#64748B;">🔒 Lv.26</span>
    </div>
  `);
}

function openLanguageAndSettingsModal() {
  let langButtons = '<div class="lang-grid">';
  for (const [code, info] of Object.entries(LANGUAGES)) {
    const sel = state.lang === code ? 'selected' : '';
    langButtons += `<button class="lang-opt ${sel}" data-lang="${code}">${info.name}</button>`;
  }
  langButtons += '</div>';

  openModal(`🌐 ${t('settingsTitle')}`, `
    <p style="font-size:12px;font-weight:800;color:#475569;margin-bottom:8px;">Select Game Language (Default: English):</p>
    ${langButtons}
    <button class="act-btn btn-red" style="width:100%;margin-top:14px;padding:10px;" id="full-reset-btn">🔄 Reset Game Progress</button>
  `);

  document.querySelectorAll('.lang-opt').forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.getAttribute('data-lang');
      saveState();
      applyLanguageUI();
      openLanguageAndSettingsModal();
    };
  });
  document.getElementById('full-reset-btn').onclick = () => {
    localStorage.removeItem(SAVE_KEY);
    location.reload();
  };
}

// Button bindings
document.getElementById('menu-btn').onclick = openLanguageAndSettingsModal;
document.getElementById('lang-quick-btn').onclick = openLanguageAndSettingsModal;
document.getElementById('shop-btn').onclick = openUpgradeModal;
document.getElementById('nav-upg').onclick = openUpgradeModal;
document.getElementById('nav-hr').onclick = openHRModal;
document.getElementById('nav-map').onclick = openMapModal;
document.getElementById('diary-btn').onclick = openDiaryModal;
document.getElementById('adfree-btn').onclick = () => {
  openModal('💎 AD-FREE PACK', `
    <div style="text-align:center;">
      <p style="font-weight:900;font-size:14px;color:#1E293B;margin-bottom:8px;">Remove All Interstitial & Banner Ads + 550 Gems!</p>
      <button class="act-btn btn-green" style="width:100%;padding:12px;font-size:15px;" id="close-af">₹99 / ₹990 Pack (Coming in Play Build)</button>
    </div>
  `);
  document.getElementById('close-af').onclick = closeModal;
};

let currentTargetPos = null;
function updateHUD() {
  cashEl.textContent = Math.floor(state.cash);
  gemEl.textContent = state.gems;
  tokEl.textContent = state.tokens;
  levelEl.textContent = state.level;
  xpFillEl.style.width = `${Math.min(100, (state.xp / state.xpMax) * 100)}%`;
  xpTextEl.textContent = `${state.xp}/${state.xpMax}`;

  const dirtyTable = tables.find((tb) => tb.dirty);

  if (currentPad) {
    currentTargetPos = new THREE.Vector3(currentPad.x, 0, currentPad.z);
    pointerArrow.visible = true;
    pointerArrow.position.set(currentPad.x, 1.85, currentPad.z);
    const mapHints = {
      gate: 'gGate', table1: 'gTable1', chaiMachine: 'gChai',
      counter: 'gCounter', trash: 'gTrash', table2: 'gTable2', hrRoom: 'gHR'
    };
    guideToast.textContent = t(mapHints[currentPad.id] || 'gIdle');
  } else if (loudGuest) {
    currentTargetPos = loudGuest.mesh.position.clone();
    pointerArrow.visible = true;
    pointerArrow.position.set(loudGuest.mesh.position.x, 2.2, loudGuest.mesh.position.z);
    guideToast.textContent = t('gLoud');
  } else if (dirtyTable) {
    if (carryingTrash) {
      currentTargetPos = new THREE.Vector3(-3.4, 0, 2.2);
      pointerArrow.visible = true;
      pointerArrow.position.set(-3.4, 1.85, 2.2);
      guideToast.textContent = t('gDump');
    } else {
      currentTargetPos = new THREE.Vector3(dirtyTable.x, 0, dirtyTable.z);
      pointerArrow.visible = true;
      pointerArrow.position.set(dirtyTable.x, 1.85, dirtyTable.z);
      guideToast.textContent = t('gClean');
    }
  } else if (customerQueue.length > 0 && carriedChais.length === 0) {
    currentTargetPos = new THREE.Vector3(-3.5, 0, -2.2);
    pointerArrow.visible = true;
    pointerArrow.position.set(-3.5, 2.1, -2.2);
    guideToast.textContent = t('gPickChai');
  } else if (customerQueue.length > 0 && carriedChais.length > 0) {
    currentTargetPos = new THREE.Vector3(0.6, 0, -2.2);
    pointerArrow.visible = true;
    pointerArrow.position.set(0.6, 1.85, -2.2);
    guideToast.textContent = t('gServe');
  } else {
    currentTargetPos = null;
    pointerArrow.visible = false;
    guideToast.textContent = t('gIdle');
  }
}

function addXP(amount) {
  state.xp += amount;
  if (state.xp >= state.xpMax) {
    state.xp -= state.xpMax;
    state.level += 1;
    state.xpMax = Math.floor(state.xpMax * 1.6);
    openLevelUpModal();
  }
  saveState();
  updateHUD();
}

// --- 11. VIRTUAL JOYSTICK ---
const joyZone = document.getElementById('joystick-zone');
const joyBase = document.getElementById('joy-base');
const joyKnob = document.getElementById('joy-knob');

let joyActive = false;
let joyStart = { x: 0, y: 0 };
let moveInput = { x: 0, z: 0 };

joyZone.addEventListener('pointerdown', (e) => {
  joyActive = true;
  joyStart = { x: e.clientX, y: e.clientY };
  joyBase.style.left = `${e.clientX}px`;
  joyBase.style.top = `${e.clientY}px`;
  joyBase.style.display = 'block';
  joyKnob.style.transform = 'translate(-50%, -50%)';
});

window.addEventListener('pointermove', (e) => {
  if (!joyActive) return;
  const dx = e.clientX - joyStart.x;
  const dy = e.clientY - joyStart.y;
  const maxR = 40;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(dist, maxR);
  const angle = Math.atan2(dy, dx);
  const kx = Math.cos(angle) * clamped;
  const ky = Math.sin(angle) * clamped;
  joyKnob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;

  if (dist > 6) {
    const screenX = kx / maxR;
    const screenY = ky / maxR;
    const camAngle = 0.68;
    moveInput.x = screenX * Math.cos(camAngle) + screenY * Math.sin(camAngle);
    moveInput.z = -screenX * Math.sin(camAngle) + screenY * Math.cos(camAngle);
  } else {
    moveInput.x = 0; moveInput.z = 0;
  }
});

window.addEventListener('pointerup', () => {
  joyActive = false;
  joyBase.style.display = 'none';
  moveInput.x = 0; moveInput.z = 0;
});

// --- 12. GAMEPLAY LOOP (CUSTOMERS, DISRUPTIVE GUEST, BOOSTERS & AI WORKER) ---
let carryingTrash = false;
let carriedTrashMesh = null;
let spawnCooldown = 0;
let boosterTimer = 14;
let hrOpenCooldown = 0;

function spawnFloorBooster() {
  if (floorBooster) return;
  const isCash = Math.random() > 0.5;
  const label = isCash ? '₹250 FREE' : '180% SPEED';
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
      map: createSquarePadTexture(isCash ? 'BONUS' : 'BOOST', label, '#EC4899', '#DB2777'),
      transparent: true
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(-1.2, 0.03, 2.6);
  scene.add(mesh);
  floorBooster = { mesh, isCash, life: 16 };
}

function getAvailableTable() {
  return tables.find((tb) => {
    const unlocked = tb.id === 1 ? state.unlocked.table1 : state.unlocked.table2;
    return unlocked && !tb.dirty && !tb.customer;
  });
}

function updateCustomers(dt) {
  if (state.unlocked.gate && state.unlocked.table1 && state.unlocked.counter && customerQueue.length < 4) {
    spawnCooldown -= dt;
    if (spawnCooldown <= 0) {
      spawnCooldown = 2.4;
      const shades = [0x93C5FD, 0x7DD3FC, 0xA5B4FC, 0x67E8F9];
      const cust = createCharacter(shades[customerQueue.length % shades.length], 0x38BDF8, true);
      cust.position.set(0.6, 0, 7.8);
      scene.add(cust);
      customerQueue.push({ mesh: cust, readyToOrder: false });
    }
  }

  // Disruptive Loud Phone Guest
  if (state.unlocked.counter && customerQueue.length >= 2 && !loudGuest) {
    loudGuestCooldown -= dt;
    if (loudGuestCooldown <= 0) {
      loudGuestCooldown = 28;
      const gMesh = createCharacter(0xEF4444, 0xEF4444, false);
      gMesh.position.set(-0.9, 0, 2.2);
      gMesh.rotation.y = Math.PI / 2;
      scene.add(gMesh);
      loudGuest = { mesh: gMesh };
      updateHUD();
    }
  }

  customerQueue.forEach((c, idx) => {
    const targetZ = 0.55 + idx * 1.1;
    const targetPos = new THREE.Vector3(0.6, 0, targetZ);
    const dir = new THREE.Vector3().subVectors(targetPos, c.mesh.position);
    dir.y = 0;
    if (dir.length() > 0.08) {
      dir.normalize();
      c.mesh.position.addScaledVector(dir, 3.1 * dt);
      c.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      c.mesh.userData.walkPhase += dt * 12;
      c.mesh.userData.leftLeg.rotation.x = Math.sin(c.mesh.userData.walkPhase) * 0.55;
      c.mesh.userData.rightLeg.rotation.x = -Math.sin(c.mesh.userData.walkPhase) * 0.55;
    } else {
      c.mesh.rotation.y = Math.PI;
      c.mesh.userData.leftLeg.rotation.x = 0;
      c.mesh.userData.rightLeg.rotation.x = 0;
      if (idx === 0 && !c.readyToOrder) {
        c.readyToOrder = true;
        updateHUD();
      }
    }
  });

  // Update Seated Customers at Tables
  tables.forEach((tb) => {
    const tc = tb.customer;
    if (!tc) return;
    if (tc.state === 'toTable') {
      const seatPos = new THREE.Vector3(tb.x - 0.95, 0, tb.z);
      const dir = new THREE.Vector3().subVectors(seatPos, tc.mesh.position);
      dir.y = 0;
      if (dir.length() > 0.1) {
        dir.normalize();
        tc.mesh.position.addScaledVector(dir, 3.2 * dt);
        tc.mesh.rotation.y = Math.atan2(dir.x, dir.z);
        tc.mesh.userData.walkPhase += dt * 12;
        tc.mesh.userData.leftLeg.rotation.x = Math.sin(tc.mesh.userData.walkPhase) * 0.55;
        tc.mesh.userData.rightLeg.rotation.x = -Math.sin(tc.mesh.userData.walkPhase) * 0.55;
      } else {
        tc.state = 'drinking';
        tc.timer = 2.8;
        tc.mesh.position.set(tb.x - 0.95, 0.16, tb.z);
        tc.mesh.rotation.y = Math.PI / 2;
        tc.mesh.userData.leftLeg.rotation.x = 0;
        tc.mesh.userData.rightLeg.rotation.x = 0;
      }
    } else if (tc.state === 'drinking') {
      tc.timer -= dt;
      if (tc.timer <= 0) {
        if (tc.heldChai) {
          tc.mesh.remove(tc.heldChai);
          tc.heldChai.position.set(tb.x, 0.78, tb.z);
          scene.add(tc.heldChai);
          tb.trashMesh = tc.heldChai;
        }
        tb.dirty = true;
        for (let i = 0; i < 3; i++) {
          const bill = createCashBill();
          bill.position.set(tb.x + 0.55, 0.8 + i * 0.11, tb.z);
          scene.add(bill);
          tb.cashStack.push(bill);
        }
        tc.mesh.position.set(tb.x - 0.95, 0, tb.z);
        tc.state = 'leaving';
        updateHUD();
      }
    } else if (tc.state === 'leaving') {
      const exitPos = new THREE.Vector3(-0.6, 0, 8.2);
      const dir = new THREE.Vector3().subVectors(exitPos, tc.mesh.position);
      dir.y = 0;
      if (dir.length() > 0.15) {
        dir.normalize();
        tc.mesh.position.addScaledVector(dir, 3.4 * dt);
        tc.mesh.rotation.y = Math.atan2(dir.x, dir.z);
        tc.mesh.userData.walkPhase += dt * 13;
        tc.mesh.userData.leftLeg.rotation.x = Math.sin(tc.mesh.userData.walkPhase) * 0.6;
        tc.mesh.userData.rightLeg.rotation.x = -Math.sin(tc.mesh.userData.walkPhase) * 0.6;
      } else {
        scene.remove(tc.mesh);
        tb.customer = null;
        updateHUD();
      }
    }
  });
}

function updateHelperBot(dt) {
  if (!helperBot) return;
  const wSpeed = 3.2 + state.stats.workerSpeedLv * 0.5;
  let goal = new THREE.Vector3(-3.5, 0, -2.2);

  if (!helperBot.userData.carried && machineChais.length > 0 && customerQueue.length > 0 && getAvailableTable()) {
    goal.set(-3.5, 0, -2.2);
  } else if (helperBot.userData.carried) {
    goal.set(0.6, 0, -2.2);
  }

  const dir = new THREE.Vector3().subVectors(goal, helperBot.position);
  dir.y = 0;
  if (dir.length() > 0.25) {
    dir.normalize();
    helperBot.position.addScaledVector(dir, wSpeed * dt);
    helperBot.rotation.y = Math.atan2(dir.x, dir.z);
    helperBot.userData.walkPhase += dt * 14;
    helperBot.userData.leftLeg.rotation.x = Math.sin(helperBot.userData.walkPhase) * 0.6;
    helperBot.userData.rightLeg.rotation.x = -Math.sin(helperBot.userData.walkPhase) * 0.6;
  } else {
    helperBot.userData.leftLeg.rotation.x = 0;
    helperBot.userData.rightLeg.rotation.x = 0;
    if (!helperBot.userData.carried && machineChais.length > 0 && Math.hypot(helperBot.position.x - -3.5, helperBot.position.z - -2.2) < 0.6) {
      const cup = machineChais.pop();
      scene.remove(cup);
      cup.position.set(0, 0.85, 0.35);
      helperBot.add(cup);
      helperBot.userData.carried = cup;
    } else if (helperBot.userData.carried && Math.hypot(helperBot.position.x - 0.6, helperBot.position.z - -2.2) < 0.6) {
      const freeTbl = getAvailableTable();
      if (freeTbl && customerQueue.length > 0 && customerQueue[0].readyToOrder) {
        const custObj = customerQueue.shift();
        const cup = helperBot.userData.carried;
        helperBot.remove(cup);
        helperBot.userData.carried = null;
        cup.position.set(0, 0.85, 0.34);
        custObj.mesh.add(cup);
        freeTbl.customer = { mesh: custObj.mesh, heldChai: cup, state: 'toTable', timer: 0 };
        state.quests.served++;
        addXP(2);
        playTone(600, 'sine', 0.12);
      }
    }
  }
}

function updateInteractions(dt) {
  const px = player.position.x;
  const pz = player.position.z;
  const maxCarry = 3 + state.stats.stackLv;
  const cupValue = 10 + (state.stats.profitLv - 1) * 5;

  // 1. Unlock Pad
  if (currentPad && Math.hypot(px - currentPad.x, pz - currentPad.z) < 1.05) {
    if (currentPad.cost === 0) {
      playTone(460, 'sine', 0.2);
      handleStepUnlocked(currentPad.id);
    } else if (state.cash >= 1 && currentPad.paid < currentPad.cost) {
      const step = Math.min(2, state.cash, currentPad.cost - currentPad.paid);
      state.cash -= step;
      currentPad.paid += step;
      playTone(540 + currentPad.paid * 6, 'sine', 0.05, 0.07);
      const rem = Math.ceil(currentPad.cost - currentPad.paid);
      currentPad.mesh.material.map.dispose();
      currentPad.mesh.material.map = createSquarePadTexture(currentPad.title, `₹${rem}`);
      currentPad.mesh.material.needsUpdate = true;
      updateHUD();
      if (currentPad.paid >= currentPad.cost) {
        playTone(680, 'triangle', 0.25, 0.2);
        handleStepUnlocked(currentPad.id);
      }
    }
  }

  // 1B. Permanent HR Room Pad
  if (state.unlocked.hrRoom && hrOpenCooldown <= 0 && Math.hypot(px - -4.2, pz - 4.4) < 0.95) {
    hrOpenCooldown = 4;
    openHRModal();
  }
  if (hrOpenCooldown > 0) hrOpenCooldown -= dt;

  // 2. Brew Chai
  if (state.unlocked.chaiMachine && machineChais.length < 6) {
    machineTimer += dt;
    if (machineTimer >= 1.2) {
      machineTimer = 0;
      const cup = modelTemplates.kulhad_chai.clone();
      const idx = machineChais.length;
      cup.position.set(-2.95 + (idx % 2) * 0.34, 0.74 + Math.floor(idx / 2) * 0.28, -3.7);
      scene.add(cup);
      machineChais.push(cup);
    }
  }

  // 3. Pickup Chai
  if (state.unlocked.chaiMachine && !carryingTrash && carriedChais.length < maxCarry && machineChais.length > 0) {
    if (Math.hypot(px - -3.5, pz - -2.2) < 1.0) {
      const cup = machineChais.pop();
      scene.remove(cup);
      const idx = carriedChais.length;
      cup.position.set(0, 0.85 + idx * 0.26, 0.36);
      player.add(cup);
      carriedChais.push(cup);
      playTone(490, 'sine', 0.09);
      updateHUD();
    }
  }

  // 4. Serve Customer at Counter
  const freeTable = getAvailableTable();
  if (state.unlocked.counter && freeTable && customerQueue.length > 0 && customerQueue[0].readyToOrder && carriedChais.length > 0) {
    if (Math.hypot(px - 0.6, pz - -2.2) < 1.05) {
      const custObj = customerQueue.shift();
      const cup = carriedChais.pop();
      player.remove(cup);
      cup.position.set(0, 0.85, 0.34);
      custObj.mesh.add(cup);
      freeTable.customer = { mesh: custObj.mesh, heldChai: cup, state: 'toTable', timer: 0 };

      for (let i = 0; i < 2; i++) {
        const bill = createCashBill();
        bill.position.set(1.35, 0.96 + counterCashStack.length * 0.11, -0.8);
        scene.add(bill);
        counterCashStack.push(bill);
      }

      state.quests.served++;
      addXP(3);
      playTone(620, 'triangle', 0.16);
      updateHUD();
    }
  }

  // 5. Collect Counter & Table Cash
  if (counterCashStack.length > 0 && Math.hypot(px - 1.35, pz - -1.9) < 1.4) {
    const count = counterCashStack.length;
    counterCashStack.forEach((b) => scene.remove(b));
    counterCashStack = [];
    state.cash += count * cupValue;
    playTone(750, 'sine', 0.14, 0.2);
    saveState(); updateHUD();
  }

  tables.forEach((tb) => {
    if (tb.cashStack.length > 0 && Math.hypot(px - tb.x, pz - tb.z) < 1.7) {
      const count = tb.cashStack.length;
      tb.cashStack.forEach((b) => scene.remove(b));
      tb.cashStack = [];
      state.cash += count * cupValue;
      playTone(800, 'sine', 0.14, 0.2);
      saveState(); updateHUD();
    }

    // 6. Pick Up Dirty Kulhad
    if (tb.dirty && !carryingTrash && carriedChais.length === 0 && tb.trashMesh) {
      if (Math.hypot(px - tb.x, pz - tb.z) < 1.7) {
        scene.remove(tb.trashMesh);
        tb.trashMesh.position.set(0, 0.86, 0.36);
        player.add(tb.trashMesh);
        carriedTrashMesh = tb.trashMesh;
        tb.trashMesh = null;
        tb.dirty = false;
        carryingTrash = true;
        playTone(370, 'sine', 0.12);
        updateHUD();
      }
    }
  });

  // 7. Dump in Trash Bin
  if (carryingTrash && state.unlocked.trash && carriedTrashMesh) {
    if (Math.hypot(px - -3.4, pz - 2.2) < 1.1) {
      player.remove(carriedTrashMesh);
      carriedTrashMesh = null;
      carryingTrash = false;
      state.quests.cleaned++;
      addXP(2);
      playTone(520, 'triangle', 0.16);
      updateHUD();
    }
  }

  // 8. Shoo Away Loud Phone Guest (+₹50)
  if (loudGuest && Math.hypot(px - loudGuest.mesh.position.x, pz - loudGuest.mesh.position.z) < 1.15) {
    scene.remove(loudGuest.mesh);
    loudGuest = null;
    state.cash += 50;
    addXP(4);
    playTone(860, 'triangle', 0.22, 0.24);
    updateHUD();
  }

  // 9. Floor Booster Pickup
  if (state.unlocked.trash && !floorBooster) {
    boosterTimer -= dt;
    if (boosterTimer <= 0) { boosterTimer = 24; spawnFloorBooster(); }
  }
  if (floorBooster) {
    floorBooster.life -= dt;
    if (Math.hypot(px - floorBooster.mesh.position.x, pz - floorBooster.mesh.position.z) < 1.0) {
      if (floorBooster.isCash) state.cash += 250;
      else speedBoostTimer = 15;
      playTone(780, 'triangle', 0.25, 0.25);
      scene.remove(floorBooster.mesh);
      floorBooster = null;
      saveState(); updateHUD();
    } else if (floorBooster.life <= 0) {
      scene.remove(floorBooster.mesh);
      floorBooster = null;
    }
  }
}

// --- 13. MAIN RENDER LOOP ---
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  for (let i = popAnimations.length - 1; i >= 0; i--) {
    const anim = popAnimations[i];
    anim.t += dt * 4.2;
    if (anim.t >= 1) {
      anim.obj.scale.set(1, 1, 1);
      popAnimations.splice(i, 1);
    } else {
      const s = Math.sin(anim.t * Math.PI * 0.7) * 1.15;
      anim.obj.scale.setScalar(Math.max(0.05, s));
    }
  }

  if (speedBoostTimer > 0) speedBoostTimer -= dt;
  const boostMult = speedBoostTimer > 0 ? 1.65 : 1.0;
  const speed = (4.5 + (state.stats.speedLv - 1) * 0.45) * boostMult;
  const isCarrying = carriedChais.length > 0 || carryingTrash;

  if (Math.abs(moveInput.x) > 0.01 || Math.abs(moveInput.z) > 0.01) {
    player.position.x = THREE.MathUtils.clamp(player.position.x + moveInput.x * speed * dt, -5.2, 5.2);
    player.position.z = THREE.MathUtils.clamp(player.position.z + moveInput.z * speed * dt, -5.1, 5.2);
    player.rotation.y = Math.atan2(moveInput.x, moveInput.z);
    player.userData.walkPhase += dt * 15;
    player.userData.leftLeg.rotation.x = Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.rightLeg.rotation.x = -Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.leftArm.rotation.x = isCarrying ? -1.1 : -Math.sin(player.userData.walkPhase) * 0.55;
    player.userData.rightArm.rotation.x = isCarrying ? -1.1 : Math.sin(player.userData.walkPhase) * 0.55;
  } else {
    player.userData.leftLeg.rotation.x = 0;
    player.userData.rightLeg.rotation.x = 0;
    player.userData.leftArm.rotation.x = isCarrying ? -1.1 : 0;
    player.userData.rightArm.rotation.x = isCarrying ? -1.1 : 0;
  }

  const focusX = player.position.x * 0.45;
  const focusZ = player.position.z * 0.45 + 0.8;
  camera.position.lerp(new THREE.Vector3(focusX + camOffset.x, camOffset.y, focusZ + camOffset.z), 0.08);
  camera.lookAt(focusX, 0.4, focusZ);

  if (pointerArrow.visible) {
    pointerArrow.position.y = 1.9 + Math.sin(elapsed * 5) * 0.22;
    pointerArrow.rotation.y += dt * 2.5;
  }

  if (currentTargetPos) {
    const start = new THREE.Vector3(player.position.x, 0.03, player.position.z);
    const totalDist = start.distanceTo(currentTargetPos);
    floorArrows.forEach((chev, idx) => {
      const frac = ((idx + 1) / (floorArrows.length + 1) + elapsed * 0.45) % 1;
      if (totalDist > 1.4) {
        chev.visible = true;
        chev.position.lerpVectors(start, currentTargetPos, frac);
        chev.position.y = 0.03;
        chev.lookAt(currentTargetPos.x, 0.03, currentTargetPos.z);
        chev.rotateX(Math.PI / 2);
      } else {
        chev.visible = false;
      }
    });
  } else {
    floorArrows.forEach((c) => (c.visible = false));
  }

  trafficCars.forEach((tc) => {
    tc.mesh.position.x += tc.speed * dt;
    if (tc.speed > 0 && tc.mesh.position.x > 24) tc.mesh.position.x = -24;
    if (tc.speed < 0 && tc.mesh.position.x < -24) tc.mesh.position.x = 24;
  });

  updateCustomers(dt);
  updateHelperBot(dt);
  updateInteractions(dt);
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- 14. FAIL-SAFE BOOT (Never hangs on loading screen!) ---
let gameStarted = false;
function startGameNow() {
  if (gameStarted) return;
  gameStarted = true;
  buildStationsFromModels();
  applyLanguageUI();
  const loaderDiv = document.getElementById('loader');
  if (loaderDiv) {
    loaderDiv.style.opacity = '0';
    setTimeout(() => (loaderDiv.style.display = 'none'), 300);
  }
  animate();
}

async function init() {
  createFallbackModels();
  // Hard 3.5-second safety timer so slow mobile networks never block the game
  setTimeout(startGameNow, 3500);

  await Promise.all([
    loadGLB('chai_machine', './models/chai_machine.glb', 1.15),
    loadGLB('kulhad_chai', './models/kulhad_chai.glb', 0.34),
    loadGLB('table', './models/table.glb', 0.78),
    loadGLB('chair', './models/chair.glb', 0.68),
    loadGLB('trash_bin', './models/trash_bin.glb', 0.95)
  ]);
  startGameNow();
}

init();
