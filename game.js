import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// --- 1. AUDIO SYNTH (Zero external files needed) ---
let audioCtx = null;
function playTone(freq, type = 'sine', duration = 0.12, vol = 0.15) {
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

// --- 2. SAVE STATE ---
const SAVE_KEY = 'chai_ready_save_v1';
const defaultState = {
  saveVersion: 1,
  cash: 60,
  gems: 0,
  level: 1,
  xp: 0,
  xpMax: 15,
  unlocked: {
    gate: false,
    table1: false,
    chaiMachine: false,
    counter: false,
    trash: false
  }
};

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      unlocked: { ...defaultState.unlocked, ...(parsed.unlocked || {}) }
    };
  } catch {
    return structuredClone(defaultState);
  }
}
function saveState() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

// --- 3. THREE.JS SCENE SETUP (Bright Pastel Toy Diorama) ---
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9be2ff);
scene.fog = new THREE.Fog(0x9be2ff, 26, 48);

// Studio environment so metallic brass & glossy models shine brightly
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
const camOffset = new THREE.Vector3(8.5, 12.5, 10.5);
camera.position.copy(camOffset);

// Lighting
const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffe4c4, 1.15);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff8e7, 1.5);
dirLight.position.set(10, 18, 12);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 2;
dirLight.shadow.camera.far = 42;
const d = 14;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
dirLight.shadow.bias = -0.0005;
scene.add(dirLight);

// --- 4. SHOP ENVIRONMENT & STREET ---
function createTileTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FFF5E6';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#F7E3C6';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillRect(128, 128, 128, 128);
  ctx.strokeStyle = '#EAD2B5';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Grass outside
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(70, 70),
  new THREE.MeshStandardMaterial({ color: 0x8be26b, roughness: 0.9 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.06;
ground.receiveShadow = true;
scene.add(ground);

// Road in front of Tapri
const road = new THREE.Mesh(
  new THREE.BoxGeometry(40, 0.08, 4.2),
  new THREE.MeshStandardMaterial({ color: 0x3a4354, roughness: 0.85 })
);
road.position.set(0, -0.02, 8.8);
road.receiveShadow = true;
scene.add(road);

for (let x = -16; x <= 16; x += 3.2) {
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.09, 0.18),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  stripe.position.set(x, -0.01, 8.8);
  scene.add(stripe);
}

// Cute passing Auto / Pastel Car on road
const streetCar = new THREE.Group();
const carBody = new THREE.Mesh(
  new THREE.BoxGeometry(1.7, 0.65, 1.0),
  new THREE.MeshStandardMaterial({ color: 0xffc800, roughness: 0.35 })
);
carBody.position.y = 0.45;
carBody.castShadow = true;
const carTop = new THREE.Mesh(
  new THREE.BoxGeometry(1.05, 0.5, 0.9),
  new THREE.MeshStandardMaterial({ color: 0x1e8e3e, roughness: 0.4 })
);
carTop.position.set(-0.1, 0.95, 0);
carTop.castShadow = true;
streetCar.add(carBody, carTop);
streetCar.position.set(-18, 0, 8.8);
scene.add(streetCar);

// Tapri Floor (12 x 12)
const shopFloor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.2, 12),
  new THREE.MeshStandardMaterial({ map: createTileTexture(), roughness: 0.6 })
);
shopFloor.position.set(0, -0.1, 0);
shopFloor.receiveShadow = true;
scene.add(shopFloor);

// Pastel Walls (Back & Left & Right)
const wallMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
const trimMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35 });

const backWall = new THREE.Mesh(new THREE.BoxGeometry(12.4, 2.2, 0.35), wallMat);
backWall.position.set(0, 1.1, -6);
backWall.castShadow = true;
backWall.receiveShadow = true;
const backTrim = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.3, 0.42), trimMat);
backTrim.position.set(0, 2.2, -6);

const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.2, 12.2), wallMat);
leftWall.position.set(-6, 1.1, 0);
leftWall.castShadow = true;
const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 12.3), trimMat);
leftTrim.position.set(-6, 2.2, 0);

const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.2, 12.2), wallMat);
rightWall.position.set(6, 0.6, 0);
rightWall.castShadow = true;

scene.add(backWall, backTrim, leftWall, leftTrim, rightWall);

// Front Entrance Gate (Closed Barrier until unlocked)
const frontLeftWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.3, 0.35), wallMat);
frontLeftWall.position.set(-3.8, 0.65, 6);
const frontRightWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.3, 0.35), wallMat);
frontRightWall.position.set(3.8, 0.65, 6);
scene.add(frontLeftWall, frontRightWall);

const gateBarrier = new THREE.Group();
const barrierBar = new THREE.Mesh(
  new THREE.BoxGeometry(3.2, 0.35, 0.25),
  new THREE.MeshStandardMaterial({ color: 0xff4757, roughness: 0.35 })
);
barrierBar.position.set(0, 0.85, 6);
gateBarrier.add(barrierBar);
if (!state.unlocked.gate) scene.add(gateBarrier);

// --- 5. LOAD & NORMALIZE 3D .GLB MODELS ---
const loader = new GLTFLoader();
const modelTemplates = {};

function normalizeModel(gltfScene, targetHeight) {
  const wrapper = new THREE.Group();
  const root = gltfScene;
  root.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        child.material.needsUpdate = true;
      }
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
      () => {
        // Fallback cute mesh if a file fails to load
        const fallback = new THREE.Mesh(
          new THREE.BoxGeometry(0.8, targetHeight, 0.8),
          new THREE.MeshStandardMaterial({ color: 0xff9f43 })
        );
        fallback.position.y = targetHeight / 2;
        const g = new THREE.Group();
        g.add(fallback);
        modelTemplates[name] = g;
        resolve();
      }
    );
  });
}

// --- 6. PLAYER CHARACTER (Cute Barista) ---
function createCharacter(shirtColor = 0x2563eb, capColor = 0xef4444) {
  const char = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.28, 0.42, 8, 16),
    new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.4 })
  );
  body.position.y = 0.65;
  body.castShadow = true;

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffd1a9, roughness: 0.45 })
  );
  head.position.y = 1.22;
  head.castShadow = true;

  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.35 })
  );
  cap.position.y = 1.25;
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.06, 0.24),
    new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.35 })
  );
  visor.position.set(0, 1.24, 0.24);

  const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
  const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.22, 4, 8), legMat);
  leftLeg.position.set(-0.13, 0.22, 0);
  const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.22, 4, 8), legMat);
  rightLeg.position.set(0.13, 0.22, 0);

  char.add(body, head, cap, visor, leftLeg, rightLeg);
  char.userData = { leftLeg, rightLeg, walkPhase: 0 };
  return char;
}

const player = createCharacter(0x2563eb, 0xef4444);
player.position.set(0, 0, 1.5);
scene.add(player);

// Ring under player
const playerRing = new THREE.Mesh(
  new THREE.RingGeometry(0.45, 0.56, 32),
  new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
);
playerRing.rotation.x = -Math.PI / 2;
playerRing.position.y = 0.02;
player.add(playerRing);

// --- 7. TEXT SPRITE HELPER (Price Tags & Labels) ---
function createLabelSprite(text, bgColor = '#16a34a') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(12, 12, 232, 72, 36);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 36px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 50);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.7, 0.64, 1);
  return sprite;
}

// Bouncing Pink Pointer Arrow
const pointerArrow = new THREE.Group();
const arrowCone = new THREE.Mesh(
  new THREE.ConeGeometry(0.28, 0.5, 16),
  new THREE.MeshStandardMaterial({ color: 0xff2e93, emissive: 0xff2e93, emissiveIntensity: 0.35 })
);
arrowCone.rotation.x = Math.PI;
const arrowStem = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.11, 0.35, 12),
  new THREE.MeshStandardMaterial({ color: 0xff2e93, emissive: 0xff2e93, emissiveIntensity: 0.35 })
);
arrowStem.position.y = 0.38;
pointerArrow.add(arrowCone, arrowStem);
scene.add(pointerArrow);

// --- 8. STATIONS, UNLOCK PADS & GAMEPLAY OBJECTS ---
const unlockPads = [];
const stationObjects = {};
const carriedChais = [];
const machineChais = [];
let machineTimer = 0;

// Counter & Table states
let tableDirty = false;
let tableTrashMesh = null;
let tableCashStack = [];
let counterCashStack = [];
let activeCustomer = null;
let customerState = 'none'; // 'walkingToCounter', 'waitingOrder', 'walkingToTable', 'drinking', 'leaving'
let drinkTimer = 0;

function createFloorPad(id, x, z, cost, labelText, onUnlock) {
  const group = new THREE.Group();
  group.position.set(x, 0.02, z);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 0.92, 32),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 32),
    new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.35 })
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.y = -0.005;

  const label = createLabelSprite(cost === 0 ? 'OPEN FREE' : `₹${cost}`, '#16a34a');
  label.position.set(0, 0.55, 0);

  group.add(ring, fill, label);
  scene.add(group);

  const pad = { id, x, z, cost, paid: 0, group, ring, fill, label, onUnlock, active: true };
  unlockPads.push(pad);
  return pad;
}

// Action Zone Ring (for Pickup, Serve, Trash)
function createActionRing(x, z, color = 0x38bdf8) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.84, 32),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.02, z);
  scene.add(ring);
  return ring;
}

// Spawn Cash Bundle Visual
function createCashBill() {
  const bill = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.1, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x4cd964, roughness: 0.35 })
  );
  bill.castShadow = true;
  return bill;
}

function buildStationsFromModels() {
  // 1. Chai Machine Station (-3.6, -3.6)
  const chaiStation = new THREE.Group();
  chaiStation.position.set(-3.6, 0, -3.6);
  const baseBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.75, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 })
  );
  baseBox.position.y = 0.375;
  baseBox.castShadow = true;
  baseBox.receiveShadow = true;

  const machineModel = modelTemplates.chai_machine.clone();
  machineModel.position.set(-0.15, 0.75, 0);
  chaiStation.add(baseBox, machineModel);
  chaiStation.visible = state.unlocked.chaiMachine;
  scene.add(chaiStation);
  stationObjects.chaiStation = chaiStation;
  stationObjects.chaiRing = createActionRing(-3.6, -2.1, 0xfacc15);
  stationObjects.chaiRing.visible = state.unlocked.chaiMachine;

  // 2. Service Counter (0.8, -1.2)
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0.8, 0, -1.2);
  const counterBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.85, 1.1),
    new THREE.MeshStandardMaterial({ color: 0xfb923c, roughness: 0.4 })
  );
  counterBody.position.y = 0.425;
  counterBody.castShadow = true;
  counterBody.receiveShadow = true;

  const counterTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.12, 1.2),
    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.3 })
  );
  counterTop.position.y = 0.88;
  counterGroup.add(counterBody, counterTop);
  counterGroup.visible = state.unlocked.counter;
  scene.add(counterGroup);
  stationObjects.counterGroup = counterGroup;
  stationObjects.serveRing = createActionRing(0.8, -2.5, 0x22c55e);
  stationObjects.serveRing.visible = state.unlocked.counter;

  // 3. Dining Table + 2 Chairs (3.4, 2.0)
  const tableGroup = new THREE.Group();
  tableGroup.position.set(3.4, 0, 2.0);
  const tableMesh = modelTemplates.table.clone();
  const chair1 = modelTemplates.chair.clone();
  chair1.position.set(-0.95, 0, 0);
  chair1.lookAt(3.4, 0, 2.0);
  const chair2 = modelTemplates.chair.clone();
  chair2.position.set(0.95, 0, 0);
  chair2.lookAt(3.4, 0, 2.0);

  tableGroup.add(tableMesh, chair1, chair2);
  tableGroup.visible = state.unlocked.table1;
  scene.add(tableGroup);
  stationObjects.tableGroup = tableGroup;

  // 4. Trash Bin (-4.5, 2.2)
  const trashGroup = new THREE.Group();
  trashGroup.position.set(-4.5, 0, 2.2);
  const trashMesh = modelTemplates.trash_bin.clone();
  trashGroup.add(trashMesh);
  trashGroup.visible = state.unlocked.trash;
  scene.add(trashGroup);
  stationObjects.trashGroup = trashGroup;
  stationObjects.trashRing = createActionRing(-3.3, 2.2, 0xef4444);
  stationObjects.trashRing.visible = state.unlocked.trash;

  // Setup Unlock Pads (Only show unpurchased ones)
  if (!state.unlocked.gate) {
    createFloorPad('gate', 0, 4.5, 0, 'OPEN', () => {
      state.unlocked.gate = true;
      scene.remove(gateBarrier);
      addXP(3);
    });
  }
  if (!state.unlocked.table1) {
    createFloorPad('table1', 3.4, 2.0, 25, 'TABLE', () => {
      state.unlocked.table1 = true;
      stationObjects.tableGroup.visible = true;
      addXP(4);
    });
  }
  if (!state.unlocked.chaiMachine) {
    createFloorPad('chaiMachine', -3.6, -2.1, 15, 'CHAI', () => {
      state.unlocked.chaiMachine = true;
      stationObjects.chaiStation.visible = true;
      stationObjects.chaiRing.visible = true;
      addXP(4);
    });
  }
  if (!state.unlocked.counter) {
    createFloorPad('counter', 0.8, -2.5, 10, 'COUNTER', () => {
      state.unlocked.counter = true;
      stationObjects.counterGroup.visible = true;
      stationObjects.serveRing.visible = true;
      addXP(4);
    });
  }
  if (!state.unlocked.trash) {
    createFloorPad('trash', -3.3, 2.2, 10, 'TRASH', () => {
      state.unlocked.trash = true;
      stationObjects.trashGroup.visible = true;
      stationObjects.trashRing.visible = true;
      addXP(5);
    });
  }
}

// --- 9. UI & PROGRESSION HELPERS ---
const cashEl = document.getElementById('cash-val');
const gemEl = document.getElementById('gem-val');
const levelEl = document.getElementById('level-num');
const xpFillEl = document.getElementById('xp-fill');
const xpTextEl = document.getElementById('xp-text');
const missionTextEl = document.getElementById('mission-text');
const levelUpBanner = document.getElementById('levelup-banner');

function updateHUD() {
  cashEl.textContent = Math.floor(state.cash);
  gemEl.textContent = state.gems;
  levelEl.textContent = state.level;
  const pct = Math.min(100, (state.xp / state.xpMax) * 100);
  xpFillEl.style.width = `${pct}%`;
  xpTextEl.textContent = `${state.xp}/${state.xpMax}`;

  // Update Mission Pill & Bouncing Arrow
  const nextPad = unlockPads.find((p) => p.active);
  if (nextPad) {
    pointerArrow.visible = true;
    pointerArrow.position.set(nextPad.x, 1.9, nextPad.z);
    const names = {
      gate: '1. Tapri Ka Gate Kholo (FREE)',
      table1: '2. Customer Table Lagao (₹25)',
      chaiMachine: '3. Chai Machine Lagao (₹15)',
      counter: '4. Service Counter Lagao (₹10)',
      trash: '5. Kachra Dabba Lagao (₹10)'
    };
    missionTextEl.textContent = names[nextPad.id] || 'Naya Zone Unlock Karo';
  } else if (tableDirty) {
    pointerArrow.visible = true;
    if (carryingTrash) {
      pointerArrow.position.set(-3.3, 1.8, 2.2);
      missionTextEl.textContent = 'Kulhad Kachre Ke Dabbe Mein Dalo!';
    } else {
      pointerArrow.position.set(3.4, 1.8, 2.0);
      missionTextEl.textContent = 'Table Se Khali Kulhad Uthao!';
    }
  } else if (customerState === 'waitingOrder' && carriedChais.length === 0) {
    pointerArrow.visible = true;
    pointerArrow.position.set(-3.6, 2.2, -2.1);
    missionTextEl.textContent = 'Machine Se Garam Chai Uthao!';
  } else if (customerState === 'waitingOrder' && carriedChais.length > 0) {
    pointerArrow.visible = true;
    pointerArrow.position.set(0.8, 1.8, -2.5);
    missionTextEl.textContent = 'Counter Par Khade Ho Kar Chai Do!';
  } else {
    pointerArrow.visible = false;
    missionTextEl.textContent = 'Tapri Chal Padi! Cash Jama Karo';
  }
}

function addXP(amount) {
  state.xp += amount;
  if (state.xp >= state.xpMax) {
    state.xp -= state.xpMax;
    state.level += 1;
    state.xpMax = Math.floor(state.xpMax * 1.6);
    state.gems += 10;
    playTone(520, 'triangle', 0.35, 0.25);
    levelUpBanner.classList.add('show');
    setTimeout(() => levelUpBanner.classList.remove('show'), 2200);
  }
  saveState();
  updateHUD();
}

// --- 10. VIRTUAL JOYSTICK CONTROLS ---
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
  const maxR = 42;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(dist, maxR);
  const angle = Math.atan2(dy, dx);

  const kx = Math.cos(angle) * clamped;
  const ky = Math.sin(angle) * clamped;
  joyKnob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;

  if (dist > 6) {
    // Rotate input by 38 deg to match isometric camera angle
    const screenX = kx / maxR;
    const screenY = ky / maxR;
    const camAngle = 0.65;
    moveInput.x = screenX * Math.cos(camAngle) + screenY * Math.sin(camAngle);
    moveInput.z = -screenX * Math.sin(camAngle) + screenY * Math.cos(camAngle);
  } else {
    moveInput.x = 0;
    moveInput.z = 0;
  }
});

window.addEventListener('pointerup', () => {
  joyActive = false;
  joyBase.style.display = 'none';
  moveInput.x = 0;
  moveInput.z = 0;
});

document.getElementById('reset-btn').addEventListener('click', () => {
  localStorage.removeItem(SAVE_KEY);
  location.reload();
});

// --- 11. GAMEPLAY LOOP (Customer, Chai Stacking, Serving & Cleaning) ---
let carryingTrash = false;
let carriedTrashMesh = null;

function spawnCustomer() {
  if (activeCustomer || !state.unlocked.gate) return;
  const colors = [0x60a5fa, 0xf472b6, 0x34d399, 0xa78bfa];
  const shirt = colors[Math.floor(Math.random() * colors.length)];
  activeCustomer = createCharacter(shirt, 0xfacc15);
  activeCustomer.position.set(0, 0, 7.5);
  scene.add(activeCustomer);
  customerState = 'walkingToCounter';
}

function updateCustomer(dt) {
  if (!activeCustomer) {
    if (state.unlocked.gate && state.unlocked.table1 && state.unlocked.counter && !tableDirty) {
      spawnCustomer();
    }
    return;
  }

  let target = null;
  if (customerState === 'walkingToCounter') target = new THREE.Vector3(0.8, 0, 0.1);
  else if (customerState === 'walkingToTable') target = new THREE.Vector3(2.45, 0, 2.0);
  else if (customerState === 'leaving') target = new THREE.Vector3(0, 0, 8.2);

  if (target) {
    const dir = new THREE.Vector3().subVectors(target, activeCustomer.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist > 0.12) {
      dir.normalize();
      activeCustomer.position.addScaledVector(dir, 3.2 * dt);
      activeCustomer.rotation.y = Math.atan2(dir.x, dir.z);
      activeCustomer.userData.walkPhase += dt * 12;
      activeCustomer.userData.leftLeg.rotation.x = Math.sin(activeCustomer.userData.walkPhase) * 0.6;
      activeCustomer.userData.rightLeg.rotation.x = -Math.sin(activeCustomer.userData.walkPhase) * 0.6;
    } else {
      activeCustomer.userData.leftLeg.rotation.x = 0;
      activeCustomer.userData.rightLeg.rotation.x = 0;
      if (customerState === 'walkingToCounter') {
        customerState = 'waitingOrder';
        activeCustomer.rotation.y = Math.PI;
        updateHUD();
      } else if (customerState === 'walkingToTable') {
        customerState = 'drinking';
        activeCustomer.position.set(2.45, 0.18, 2.0);
        activeCustomer.rotation.y = Math.PI / 2;
        drinkTimer = 3.2;
      } else if (customerState === 'leaving') {
        scene.remove(activeCustomer);
        activeCustomer = null;
        customerState = 'none';
      }
    }
  } else if (customerState === 'drinking') {
    drinkTimer -= dt;
    if (drinkTimer <= 0) {
      // Finish chai: leave dirty kulhad + cash on table!
      if (activeCustomer.userData.heldChai) {
        const cup = activeCustomer.userData.heldChai;
        activeCustomer.remove(cup);
        cup.position.set(3.4, 0.78, 2.0);
        scene.add(cup);
        tableTrashMesh = cup;
      }
      tableDirty = true;

      for (let i = 0; i < 3; i++) {
        const bill = createCashBill();
        bill.position.set(3.9, 0.8 + i * 0.11, 2.0);
        scene.add(bill);
        tableCashStack.push(bill);
      }

      activeCustomer.position.set(2.45, 0, 2.0);
      customerState = 'leaving';
      updateHUD();
    }
  }
}

function updateInteractions(dt) {
  const px = player.position.x;
  const pz = player.position.z;

  // 1. Check Unlock Pads
  for (const pad of unlockPads) {
    if (!pad.active) continue;
    const dist = Math.hypot(px - pad.x, pz - pad.z);
    if (dist < 0.95) {
      if (pad.cost === 0) {
        pad.active = false;
        scene.remove(pad.group);
        playTone(440, 'sine', 0.2);
        pad.onUnlock();
      } else if (state.cash >= 1 && pad.paid < pad.cost) {
        const step = Math.min(1, state.cash, pad.cost - pad.paid);
        state.cash -= step;
        pad.paid += step;
        playTone(550 + pad.paid * 8, 'sine', 0.06, 0.08);
        pad.group.remove(pad.label);
        pad.label = createLabelSprite(`₹${Math.ceil(pad.cost - pad.paid)}`, '#16a34a');
        pad.label.position.set(0, 0.55, 0);
        pad.group.add(pad.label);
        updateHUD();

        if (pad.paid >= pad.cost) {
          pad.active = false;
          scene.remove(pad.group);
          playTone(660, 'triangle', 0.25, 0.2);
          pad.onUnlock();
        }
      }
    }
  }

  // 2. Brew Chai at Machine (Max 4 cups)
  if (state.unlocked.chaiMachine && machineChais.length < 4) {
    machineTimer += dt;
    if (machineTimer >= 1.4) {
      machineTimer = 0;
      const cup = modelTemplates.kulhad_chai.clone();
      const idx = machineChais.length;
      cup.position.set(-3.0 + (idx % 2) * 0.35, 0.76 + Math.floor(idx / 2) * 0.3, -3.5);
      scene.add(cup);
      machineChais.push(cup);
    }
  }

  // 3. Pickup Chai from Machine Ring (-3.6, -2.1)
  if (state.unlocked.chaiMachine && !carryingTrash && carriedChais.length < 4 && machineChais.length > 0) {
    if (Math.hypot(px - -3.6, pz - -2.1) < 0.95) {
      const cup = machineChais.pop();
      scene.remove(cup);
      const idx = carriedChais.length;
      cup.position.set(0, 0.85 + idx * 0.28, 0.36);
      player.add(cup);
      carriedChais.push(cup);
      playTone(480, 'sine', 0.1);
      updateHUD();
    }
  }

  // 4. Serve Customer at Counter Ring (0.8, -2.5)
  if (state.unlocked.counter && customerState === 'waitingOrder' && carriedChais.length > 0) {
    if (Math.hypot(px - 0.8, pz - -2.5) < 1.05) {
      const cup = carriedChais.pop();
      player.remove(cup);
      cup.position.set(0, 0.85, 0.34);
      activeCustomer.add(cup);
      activeCustomer.userData.heldChai = cup;

      // Spawn cash at counter
      for (let i = 0; i < 2; i++) {
        const bill = createCashBill();
        bill.position.set(1.4, 0.96 + counterCashStack.length * 0.11, -1.2);
        scene.add(bill);
        counterCashStack.push(bill);
      }

      customerState = 'walkingToTable';
      addXP(3);
      playTone(620, 'triangle', 0.18);
      updateHUD();
    }
  }

  // 5. Collect Cash Stacks (Counter & Table)
  if (counterCashStack.length > 0 && Math.hypot(px - 1.4, pz - -2.2) < 1.3) {
    const count = counterCashStack.length;
    counterCashStack.forEach((b) => scene.remove(b));
    counterCashStack = [];
    state.cash += count * 10;
    playTone(740, 'sine', 0.15, 0.2);
    saveState();
    updateHUD();
  }

  if (tableCashStack.length > 0 && Math.hypot(px - 3.4, pz - 2.0) < 1.65) {
    const count = tableCashStack.length;
    tableCashStack.forEach((b) => scene.remove(b));
    tableCashStack = [];
    state.cash += count * 10;
    playTone(780, 'sine', 0.15, 0.2);
    saveState();
    updateHUD();
  }

  // 6. Pick Up Dirty Kulhad from Table -> Dump in Trash Bin
  if (tableDirty && !carryingTrash && carriedChais.length === 0 && tableTrashMesh) {
    if (Math.hypot(px - 3.4, pz - 2.0) < 1.65) {
      scene.remove(tableTrashMesh);
      tableTrashMesh.position.set(0, 0.88, 0.36);
      player.add(tableTrashMesh);
      carriedTrashMesh = tableTrashMesh;
      tableTrashMesh = null;
      carryingTrash = true;
      playTone(360, 'sine', 0.12);
      updateHUD();
    }
  }

  if (carryingTrash && state.unlocked.trash && carriedTrashMesh) {
    if (Math.hypot(px - -3.3, pz - 2.2) < 1.1) {
      player.remove(carriedTrashMesh);
      carriedTrashMesh = null;
      carryingTrash = false;
      tableDirty = false;
      addXP(2);
      playTone(520, 'triangle', 0.16);
      updateHUD();
    }
  }
}

// --- 12. MAIN ANIMATION LOOP ---
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  // Player movement
  const speed = 4.6;
  if (Math.abs(moveInput.x) > 0.01 || Math.abs(moveInput.z) > 0.01) {
    const nextX = THREE.MathUtils.clamp(player.position.x + moveInput.x * speed * dt, -5.2, 5.2);
    const nextZ = THREE.MathUtils.clamp(player.position.z + moveInput.z * speed * dt, -5.1, 5.2);
    player.position.x = nextX;
    player.position.z = nextZ;
    player.rotation.y = Math.atan2(moveInput.x, moveInput.z);

    player.userData.walkPhase += dt * 14;
    player.userData.leftLeg.rotation.x = Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.rightLeg.rotation.x = -Math.sin(player.userData.walkPhase) * 0.65;
  } else {
    player.userData.leftLeg.rotation.x = 0;
    player.userData.rightLeg.rotation.x = 0;
  }

  // Smooth Camera Follow
  const desiredCam = new THREE.Vector3(
    player.position.x * 0.55 + camOffset.x,
    camOffset.y,
    player.position.z * 0.55 + camOffset.z
  );
  camera.position.lerp(desiredCam, 0.08);
  camera.lookAt(player.position.x * 0.55, 0.5, player.position.z * 0.55);

  // Bounce Pink Pointer Arrow
  if (pointerArrow.visible) {
    pointerArrow.position.y = 1.95 + Math.sin(elapsed * 5) * 0.22;
    pointerArrow.rotation.y += dt * 2.5;
  }

  // Street Auto Animation
  streetCar.position.x += dt * 4.5;
  if (streetCar.position.x > 20) streetCar.position.x = -20;

  updateCustomer(dt);
  updateInteractions(dt);

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Boot Sequence
async function init() {
  const status = document.getElementById('load-status');
  status.textContent = 'Chai Machine & Kulhad Load Ho Rahe Hain...';
  await Promise.all([
    loadGLB('chai_machine', './models/chai_machine.glb', 1.15),
    loadGLB('kulhad_chai', './models/kulhad_chai.glb', 0.34),
    loadGLB('table', './models/table.glb', 0.78),
    loadGLB('chair', './models/chair.glb', 0.68),
    loadGLB('trash_bin', './models/trash_bin.glb', 0.95)
  ]);

  buildStationsFromModels();
  updateHUD();

  const loaderDiv = document.getElementById('loader');
  loaderDiv.style.opacity = '0';
  setTimeout(() => (loaderDiv.style.display = 'none'), 400);

  animate();
}

init();
