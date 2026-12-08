import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// --- 1. CLEAN WEB AUDIO SOUND FX ---
let audioCtx = null;
function playTone(freq, type = 'sine', duration = 0.11, vol = 0.14) {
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
const SAVE_KEY = 'chai_ready_save_v2';
const defaultState = {
  saveVersion: 2,
  cash: 60,
  gems: 0,
  tokens: 0,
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

// --- 3. THREE.JS SCENE & WIDE ISOMETRIC CAMERA ---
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
scene.fog = new THREE.Fog(0x9be2ff, 34, 62);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// Pulled-back Pizza Ready camera framing so full shop + windows + road are visible
const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 120);
const camOffset = new THREE.Vector3(14.5, 21.0, 17.5);
camera.position.copy(camOffset);

// Bright Daylight Toy Lighting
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

// --- 4. PIZZA READY STYLE TWO-ZONE FLOOR & ARCHITECTURE ---
function createKitchenTileTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FBF2EE';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#EAD8D0';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 256, 256);
  // Subtle pink diamond accent at corners (just like Pizza Ready kitchen!)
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

// Green Lawn Outside
const lawn = new THREE.Mesh(
  new THREE.PlaneGeometry(90, 90),
  new THREE.MeshStandardMaterial({ color: 0x8CE36B, roughness: 0.9 })
);
lawn.rotation.x = -Math.PI / 2;
lawn.position.y = -0.08;
lawn.receiveShadow = true;
scene.add(lawn);

// Kitchen Floor (Back half: z = -6 to 0)
const kitchenFloor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.2, 6),
  new THREE.MeshStandardMaterial({ map: createKitchenTileTexture(), roughness: 0.55 })
);
kitchenFloor.position.set(0, -0.1, -3);
kitchenFloor.receiveShadow = true;
scene.add(kitchenFloor);

// Dining Floor (Front half: z = 0 to 6, warm sandy peach)
const diningFloor = new THREE.Mesh(
  new THREE.BoxGeometry(12, 0.2, 6),
  new THREE.MeshStandardMaterial({ color: 0xF3D4B6, roughness: 0.65 })
);
diningFloor.position.set(0, -0.1, 3);
diningFloor.receiveShadow = true;
scene.add(diningFloor);

// Sidewalk & Busy Road in Front (z = 8.8)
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

// Colorful Pastel Cars / Desi Autos on Road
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
createTrafficVehicle(0xFACC15, 0x16A34A, -12, 9.5, 4.2);  // Desi Auto-Rickshaw colors
createTrafficVehicle(0xF472B6, 0xFFF1F2, 6, 11.3, -3.8);  // Pink Pastel Car
createTrafficVehicle(0x38BDF8, 0xEFF6FF, -24, 9.5, 4.2);  // Sky Blue Car

// Shop Walls with Royal Blue Window Frames (Pizza Ready Architectural Style)
const wallWhite = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4 });
const frameBlue = new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.35 });
const glassMat = new THREE.MeshStandardMaterial({
  color: 0xBAE6FD,
  roughness: 0.15,
  transparent: true,
  opacity: 0.55
});

function buildWindowWall(width, isBackWall) {
  const group = new THREE.Group();
  // Lower solid wall
  const lower = new THREE.Mesh(new THREE.BoxGeometry(width, 0.85, 0.36), wallWhite);
  lower.position.y = 0.425;
  lower.castShadow = true;
  lower.receiveShadow = true;

  // Top roof beam
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.3, 0.35, 0.46), frameBlue);
  topBeam.position.y = 2.35;
  topBeam.castShadow = true;

  // Blue window frame & glass
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(width - 1.4, 1.35, 0.4), frameBlue);
  winFrame.position.y = 1.52;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(width - 1.8, 1.05, 0.44), glassMat);
  glass.position.y = 1.52;

  // Side pillars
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

// Low Front Entrance Wall + Gate Barrier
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

// --- 5. LOAD & NORMALIZE USER'S 3D .GLB MODELS ---
const loader = new GLTFLoader();
const modelTemplates = {};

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
      () => {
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

// --- 6. ARTICULATED CHARACTERS (Head, Visor, Torso, Arms, Legs) ---
function createCharacter(shirtColor = 0x2563EB, capColor = 0xEF4444, isCustomer = false) {
  const char = new THREE.Group();
  const skinColor = isCustomer ? 0x93C5FD : 0xFFCE9E;
  const pantsColor = isCustomer ? 0x64748B : 0x1E293B;

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.45 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.4 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.55 });
  const capMat = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.35 });

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.34, 8, 16), shirtMat);
  torso.position.y = 0.68;
  torso.castShadow = true;

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), skinMat);
  head.position.y = 1.22;
  head.castShadow = true;

  // Arms
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat);
  leftArm.position.set(-0.32, 0.72, 0);
  leftArm.castShadow = true;

  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.28, 4, 8), skinMat);
  rightArm.position.set(0.32, 0.72, 0);
  rightArm.castShadow = true;

  // Legs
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

// --- 7. ROUNDED SQUARE UNLOCK PAD & FLOOR CHEVRON ARROWS ---
function createSquarePadTexture(title, priceText) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  // Rounded square card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath();
  ctx.roundRect(16, 16, 224, 224, 42);
  ctx.fill();

  ctx.lineWidth = 10;
  ctx.strokeStyle = '#22C55E';
  ctx.stroke();

  // Title text
  ctx.fillStyle = '#334155';
  ctx.font = '900 30px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 128, 92);

  // Green price pill
  ctx.fillStyle = '#16A34A';
  ctx.beginPath();
  ctx.roundRect(42, 126, 172, 66, 33);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 38px Segoe UI, sans-serif';
  ctx.fillText(priceText, 128, 171);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Bouncing Pink Pointer Arrow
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

// Glowing Green Guide Arrows on Floor (Player -> Current Target)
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

// --- 8. SEQUENTIAL UNLOCK SYSTEM & STATIONS ---
const unlockSequence = [
  { id: 'gate', title: 'GATE', x: 0, z: 4.5, cost: 0 },
  { id: 'table1', title: 'TABLE', x: 3.3, z: 2.3, cost: 25 },
  { id: 'chaiMachine', title: 'CHAI', x: -3.5, z: -2.2, cost: 15 },
  { id: 'counter', title: 'COUNTER', x: 0.6, z: -2.2, cost: 10 },
  { id: 'trash', title: 'TRASH', x: -3.4, z: 2.2, cost: 10 }
];

let currentPad = null;
const stationObjects = {};
const popAnimations = [];
const carriedChais = [];
const machineChais = [];
let machineTimer = 0;

let tableDirty = false;
let tableTrashMesh = null;
let tableCashStack = [];
let counterCashStack = [];
let customerQueue = [];
let activeTableCustomer = null;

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
    new THREE.MeshBasicMaterial({
      map: createSquarePadTexture(nextStep.title, priceStr),
      transparent: true
    })
  );
  padMesh.rotation.x = -Math.PI / 2;
  padMesh.position.set(nextStep.x, 0.025, nextStep.z);
  scene.add(padMesh);

  currentPad = {
    ...nextStep,
    paid: 0,
    mesh: padMesh
  };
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

function buildStationsFromModels() {
  // 1. Chai Machine Station (-3.5, -3.8)
  const chaiStation = new THREE.Group();
  chaiStation.position.set(-3.5, 0, -3.8);
  const stoveCounter = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.72, 1.3),
    new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.38 })
  );
  stoveCounter.position.y = 0.36;
  stoveCounter.castShadow = true;
  stoveCounter.receiveShadow = true;

  const machineModel = modelTemplates.chai_machine.clone();
  machineModel.position.set(-0.18, 0.72, 0);
  chaiStation.add(stoveCounter, machineModel);
  chaiStation.visible = state.unlocked.chaiMachine;
  scene.add(chaiStation);
  stationObjects.chaiStation = chaiStation;
  stationObjects.chaiRing = createActionRing(-3.5, -2.2, 0xFACC15);
  stationObjects.chaiRing.visible = state.unlocked.chaiMachine;

  // 2. Service Counter (0.6, -0.8) with POS Register
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0.6, 0, -0.8);
  const counterBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.84, 1.15),
    new THREE.MeshStandardMaterial({ color: 0xFB923C, roughness: 0.38 })
  );
  counterBody.position.y = 0.42;
  counterBody.castShadow = true;
  counterBody.receiveShadow = true;

  const counterTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.12, 1.25),
    new THREE.MeshStandardMaterial({ color: 0xFFFBEB, roughness: 0.3 })
  );
  counterTop.position.y = 0.88;

  // Cute POS Billing Machine on Counter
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

  // 3. Dining Table + 2 Chairs (3.3, 2.3)
  const tableGroup = new THREE.Group();
  tableGroup.position.set(3.3, 0, 2.3);
  const tableMesh = modelTemplates.table.clone();
  const chair1 = modelTemplates.chair.clone();
  chair1.position.set(-0.98, 0, 0);
  chair1.lookAt(3.3, 0, 2.3);
  const chair2 = modelTemplates.chair.clone();
  chair2.position.set(0.98, 0, 0);
  chair2.lookAt(3.3, 0, 2.3);

  tableGroup.add(tableMesh, chair1, chair2);
  tableGroup.visible = state.unlocked.table1;
  scene.add(tableGroup);
  stationObjects.tableGroup = tableGroup;

  // 4. Trash Bin (-4.6, 2.2)
  const trashGroup = new THREE.Group();
  trashGroup.position.set(-4.6, 0, 2.2);
  const trashMesh = modelTemplates.trash_bin.clone();
  trashGroup.add(trashMesh);
  trashGroup.visible = state.unlocked.trash;
  scene.add(trashGroup);
  stationObjects.trashGroup = trashGroup;
  stationObjects.trashRing = createActionRing(-3.4, 2.2, 0xEF4444);
  stationObjects.trashRing.visible = state.unlocked.trash;

  spawnNextUnlockPad();
}

function handleStepUnlocked(id) {
  state.unlocked[id] = true;
  if (id === 'gate') {
    scene.remove(gateBarrier);
    addXP(3);
  } else if (id === 'table1') {
    popInObject(stationObjects.tableGroup);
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
  }
  saveState();
  spawnNextUnlockPad();
}

// --- 9. UI & GUIDE UPDATES ---
const cashEl = document.getElementById('cash-val');
const gemEl = document.getElementById('gem-val');
const tokEl = document.getElementById('tok-val');
const levelEl = document.getElementById('level-num');
const xpFillEl = document.getElementById('xp-fill');
const xpTextEl = document.getElementById('xp-text');
const guideToast = document.getElementById('guide-toast');
const levelUpBanner = document.getElementById('levelup-banner');

let currentTargetPos = null;

function updateHUD() {
  cashEl.textContent = Math.floor(state.cash);
  gemEl.textContent = state.gems;
  tokEl.textContent = state.tokens;
  levelEl.textContent = state.level;
  const pct = Math.min(100, (state.xp / state.xpMax) * 100);
  xpFillEl.style.width = `${pct}%`;
  xpTextEl.textContent = `${state.xp}/${state.xpMax}`;

  if (currentPad) {
    currentTargetPos = new THREE.Vector3(currentPad.x, 0, currentPad.z);
    pointerArrow.visible = true;
    pointerArrow.position.set(currentPad.x, 1.85, currentPad.z);
    const hints = {
      gate: 'Green Pad Par Ja Kar Gate Kholo',
      table1: 'Table Lagane Ke Liye Green Pad Par Khade Ho (₹25)',
      chaiMachine: 'Chai Machine Lagao (₹15)',
      counter: 'Service Counter Lagao (₹10)',
      trash: 'Trash Bin Lagao (₹10)'
    };
    guideToast.textContent = hints[currentPad.id];
  } else if (tableDirty) {
    if (carryingTrash) {
      currentTargetPos = new THREE.Vector3(-3.4, 0, 2.2);
      pointerArrow.visible = true;
      pointerArrow.position.set(-3.4, 1.85, 2.2);
      guideToast.textContent = 'Khali Kulhad Trash Bin Mein Dalo';
    } else {
      currentTargetPos = new THREE.Vector3(3.3, 0, 2.3);
      pointerArrow.visible = true;
      pointerArrow.position.set(3.3, 1.85, 2.3);
      guideToast.textContent = 'Table Se Khali Kulhad Uthao';
    }
  } else if (customerQueue.length > 0 && carriedChais.length === 0) {
    currentTargetPos = new THREE.Vector3(-3.5, 0, -2.2);
    pointerArrow.visible = true;
    pointerArrow.position.set(-3.5, 2.1, -2.2);
    guideToast.textContent = 'Machine Se Garam Chai Uthao';
  } else if (customerQueue.length > 0 && carriedChais.length > 0) {
    currentTargetPos = new THREE.Vector3(0.6, 0, -2.2);
    pointerArrow.visible = true;
    pointerArrow.position.set(0.6, 1.85, -2.2);
    guideToast.textContent = 'Counter Par Khade Ho Kar Chai Serve Karo';
  } else {
    currentTargetPos = null;
    pointerArrow.visible = false;
    guideToast.textContent = 'Tapri Chal Padi! Cash Jama Karo';
  }
}

function addXP(amount) {
  state.xp += amount;
  if (state.xp >= state.xpMax) {
    state.xp -= state.xpMax;
    state.level += 1;
    state.xpMax = Math.floor(state.xpMax * 1.6);
    state.gems += 10;
    playTone(540, 'triangle', 0.35, 0.25);
    levelUpBanner.classList.add('show');
    setTimeout(() => levelUpBanner.classList.remove('show'), 2200);
  }
  saveState();
  updateHUD();
}

// --- 10. VIRTUAL JOYSTICK & MODAL ---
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

const modal = document.getElementById('modal-overlay');
document.getElementById('menu-btn').addEventListener('click', () => (modal.style.display = 'flex'));
document.getElementById('close-modal-btn').addEventListener('click', () => (modal.style.display = 'none'));
document.getElementById('reset-progress-btn').addEventListener('click', () => {
  localStorage.removeItem(SAVE_KEY);
  location.reload();
});

// --- 11. CUSTOMER QUEUE & GAMEPLAY LOOP ---
let carryingTrash = false;
let carriedTrashMesh = null;
let spawnCooldown = 0;

function trySpawnQueueCustomer(dt) {
  if (!state.unlocked.gate || !state.unlocked.table1 || !state.unlocked.counter) return;
  if (customerQueue.length >= 3) return;
  spawnCooldown -= dt;
  if (spawnCooldown > 0) return;
  spawnCooldown = 2.6;

  const shades = [0x93C5FD, 0x7DD3FC, 0xA5B4FC];
  const cust = createCharacter(shades[customerQueue.length % shades.length], 0x38BDF8, true);
  cust.position.set(0.6, 0, 7.8);
  scene.add(cust);
  customerQueue.push({ mesh: cust, readyToOrder: false });
}

function updateCustomers(dt) {
  trySpawnQueueCustomer(dt);

  // Move queue forward
  customerQueue.forEach((c, idx) => {
    const targetZ = 0.55 + idx * 1.15;
    const targetPos = new THREE.Vector3(0.6, 0, targetZ);
    const dir = new THREE.Vector3().subVectors(targetPos, c.mesh.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist > 0.08) {
      dir.normalize();
      c.mesh.position.addScaledVector(dir, 3.0 * dt);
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

  // Update active table customer
  if (!activeTableCustomer) return;
  const tc = activeTableCustomer;

  if (tc.state === 'toTable') {
    const seatPos = new THREE.Vector3(2.35, 0, 2.3);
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
      tc.timer = 3.0;
      tc.mesh.position.set(2.35, 0.16, 2.3);
      tc.mesh.rotation.y = Math.PI / 2;
      tc.mesh.userData.leftLeg.rotation.x = 0;
      tc.mesh.userData.rightLeg.rotation.x = 0;
    }
  } else if (tc.state === 'drinking') {
    tc.timer -= dt;
    if (tc.timer <= 0) {
      if (tc.heldChai) {
        tc.mesh.remove(tc.heldChai);
        tc.heldChai.position.set(3.3, 0.78, 2.3);
        scene.add(tc.heldChai);
        tableTrashMesh = tc.heldChai;
      }
      tableDirty = true;

      for (let i = 0; i < 3; i++) {
        const bill = createCashBill();
        bill.position.set(3.85, 0.8 + i * 0.11, 2.3);
        scene.add(bill);
        tableCashStack.push(bill);
      }
      tc.mesh.position.set(2.35, 0, 2.3);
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
      activeTableCustomer = null;
      updateHUD();
    }
  }
}

function updateInteractions(dt) {
  const px = player.position.x;
  const pz = player.position.z;

  // 1. Current Active Unlock Pad
  if (currentPad && Math.hypot(px - currentPad.x, pz - currentPad.z) < 1.05) {
    if (currentPad.cost === 0) {
      const doneId = currentPad.id;
      playTone(460, 'sine', 0.2);
      handleStepUnlocked(doneId);
    } else if (state.cash >= 1 && currentPad.paid < currentPad.cost) {
      const step = Math.min(1, state.cash, currentPad.cost - currentPad.paid);
      state.cash -= step;
      currentPad.paid += step;
      playTone(540 + currentPad.paid * 9, 'sine', 0.06, 0.08);

      const rem = Math.ceil(currentPad.cost - currentPad.paid);
      currentPad.mesh.material.map.dispose();
      currentPad.mesh.material.map = createSquarePadTexture(currentPad.title, `₹${rem}`);
      currentPad.mesh.material.needsUpdate = true;
      updateHUD();

      if (currentPad.paid >= currentPad.cost) {
        const doneId = currentPad.id;
        playTone(680, 'triangle', 0.25, 0.2);
        handleStepUnlocked(doneId);
      }
    }
  }

  // 2. Brew Kulhad Chai at Machine
  if (state.unlocked.chaiMachine && machineChais.length < 4) {
    machineTimer += dt;
    if (machineTimer >= 1.35) {
      machineTimer = 0;
      const cup = modelTemplates.kulhad_chai.clone();
      const idx = machineChais.length;
      cup.position.set(-2.9 + (idx % 2) * 0.34, 0.74 + Math.floor(idx / 2) * 0.3, -3.7);
      scene.add(cup);
      machineChais.push(cup);
    }
  }

  // 3. Pickup Chai at Machine Ring (-3.5, -2.2)
  if (state.unlocked.chaiMachine && !carryingTrash && carriedChais.length < 4 && machineChais.length > 0) {
    if (Math.hypot(px - -3.5, pz - -2.2) < 0.98) {
      const cup = machineChais.pop();
      scene.remove(cup);
      const idx = carriedChais.length;
      cup.position.set(0, 0.85 + idx * 0.28, 0.36);
      player.add(cup);
      carriedChais.push(cup);
      playTone(490, 'sine', 0.1);
      updateHUD();
    }
  }

  // 4. Serve First Customer in Queue at Counter Ring (0.6, -2.2)
  if (
    state.unlocked.counter &&
    !tableDirty &&
    !activeTableCustomer &&
    customerQueue.length > 0 &&
    customerQueue[0].readyToOrder &&
    carriedChais.length > 0
  ) {
    if (Math.hypot(px - 0.6, pz - -2.2) < 1.05) {
      const custObj = customerQueue.shift();
      const cup = carriedChais.pop();
      player.remove(cup);
      cup.position.set(0, 0.85, 0.34);
      custObj.mesh.add(cup);

      activeTableCustomer = {
        mesh: custObj.mesh,
        heldChai: cup,
        state: 'toTable',
        timer: 0
      };

      for (let i = 0; i < 2; i++) {
        const bill = createCashBill();
        bill.position.set(1.35, 0.96 + counterCashStack.length * 0.11, -0.8);
        scene.add(bill);
        counterCashStack.push(bill);
      }

      addXP(3);
      playTone(620, 'triangle', 0.18);
      updateHUD();
    }
  }

  // 5. Collect Cash Stacks
  if (counterCashStack.length > 0 && Math.hypot(px - 1.35, pz - -1.9) < 1.35) {
    const count = counterCashStack.length;
    counterCashStack.forEach((b) => scene.remove(b));
    counterCashStack = [];
    state.cash += count * 10;
    playTone(750, 'sine', 0.14, 0.2);
    saveState();
    updateHUD();
  }

  if (tableCashStack.length > 0 && Math.hypot(px - 3.3, pz - 2.3) < 1.7) {
    const count = tableCashStack.length;
    tableCashStack.forEach((b) => scene.remove(b));
    tableCashStack = [];
    state.cash += count * 10;
    playTone(800, 'sine', 0.14, 0.2);
    saveState();
    updateHUD();
  }

  // 6. Clean Dirty Table -> Trash Bin
  if (tableDirty && !carryingTrash && carriedChais.length === 0 && tableTrashMesh) {
    if (Math.hypot(px - 3.3, pz - 2.3) < 1.7) {
      scene.remove(tableTrashMesh);
      tableTrashMesh.position.set(0, 0.86, 0.36);
      player.add(tableTrashMesh);
      carriedTrashMesh = tableTrashMesh;
      tableTrashMesh = null;
      carryingTrash = true;
      playTone(370, 'sine', 0.12);
      updateHUD();
    }
  }

  if (carryingTrash && state.unlocked.trash && carriedTrashMesh) {
    if (Math.hypot(px - -3.4, pz - 2.2) < 1.1) {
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

  // Pop-in bounce animations for newly unlocked 3D models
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

  // Player Movement & Arm/Leg Swing
  const speed = 4.8;
  const isCarrying = carriedChais.length > 0 || carryingTrash;
  if (Math.abs(moveInput.x) > 0.01 || Math.abs(moveInput.z) > 0.01) {
    player.position.x = THREE.MathUtils.clamp(player.position.x + moveInput.x * speed * dt, -5.2, 5.2);
    player.position.z = THREE.MathUtils.clamp(player.position.z + moveInput.z * speed * dt, -5.1, 5.2);
    player.rotation.y = Math.atan2(moveInput.x, moveInput.z);

    player.userData.walkPhase += dt * 15;
    player.userData.leftLeg.rotation.x = Math.sin(player.userData.walkPhase) * 0.65;
    player.userData.rightLeg.rotation.x = -Math.sin(player.userData.walkPhase) * 0.65;

    if (isCarrying) {
      player.userData.leftArm.rotation.x = -1.1;
      player.userData.rightArm.rotation.x = -1.1;
    } else {
      player.userData.leftArm.rotation.x = -Math.sin(player.userData.walkPhase) * 0.55;
      player.userData.rightArm.rotation.x = Math.sin(player.userData.walkPhase) * 0.55;
    }
  } else {
    player.userData.leftLeg.rotation.x = 0;
    player.userData.rightLeg.rotation.x = 0;
    player.userData.leftArm.rotation.x = isCarrying ? -1.1 : 0;
    player.userData.rightArm.rotation.x = isCarrying ? -1.1 : 0;
  }

  // Smooth Camera Follow
  const focusX = player.position.x * 0.45;
  const focusZ = player.position.z * 0.45 + 0.8;
  camera.position.lerp(new THREE.Vector3(focusX + camOffset.x, camOffset.y, focusZ + camOffset.z), 0.08);
  camera.lookAt(focusX, 0.4, focusZ);

  // Pink Arrow Bounce
  if (pointerArrow.visible) {
    pointerArrow.position.y = 1.9 + Math.sin(elapsed * 5) * 0.22;
    pointerArrow.rotation.y += dt * 2.5;
  }

  // Glowing Floor Guide Chevrons (Player -> Target)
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

  // Traffic Animation
  trafficCars.forEach((tc) => {
    tc.mesh.position.x += tc.speed * dt;
    if (tc.speed > 0 && tc.mesh.position.x > 24) tc.mesh.position.x = -24;
    if (tc.speed < 0 && tc.mesh.position.x < -24) tc.mesh.position.x = 24;
  });

  updateCustomers(dt);
  updateInteractions(dt);

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

async function init() {
  const status = document.getElementById('load-status');
  status.textContent = '3D Models Load Ho Rahe Hain...';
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
  setTimeout(() => (loaderDiv.style.display = 'none'), 350);

  animate();
}

init();
