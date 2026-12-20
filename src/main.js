import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const moods = {
  obsidian: {
    name: 'No. 07 Obsidian',
    eyebrow: 'AURELIA PARIS · 3D FILM',
    tagline: 'Smoked Oud · Warm Amber · Bergamot',
    modalDesc: 'Hand-finished smoked crystal flacon with brushed brass atomizer. Rich notes of smoked oud, warm amber, and Calabrian bergamot.',
    price: '$240 · Complimentary Shipping',
    labelLine1: 'NO. 07 OBSIDIAN',
    labelLine2: 'EAU DE PARFUM · 100 ML',
    bg: '#0c0c12',
    metal: '#e0b861',
    liquid: '#d48224',
    rim: '#ffae42',
    dust: '#f5d482',
  },
  midnight: {
    name: 'No. 12 Midnight',
    eyebrow: 'AURELIA PARIS · NIGHT EDITION',
    tagline: 'Blue Iris · Sea Salt · Cedarwood',
    modalDesc: 'Cool sapphire-tinted crystal bottle with brushed platinum collar. Crisp notes of blue iris, sea salt, and Atlas cedarwood.',
    price: '$265 · Complimentary Shipping',
    labelLine1: 'NO. 12 MIDNIGHT',
    labelLine2: 'EXTRAIT DE PARFUM · 100 ML',
    bg: '#070e1c',
    metal: '#d8e3f0',
    liquid: '#2d82e0',
    rim: '#6bb8ff',
    dust: '#a6d4ff',
  },
  rose: {
    name: 'No. 04 Rose Amber',
    eyebrow: 'AURELIA PARIS · RESERVE',
    tagline: 'Damask Rose · Saffron · White Musk',
    modalDesc: 'Warm rose-gold edition featuring Damask rose petals, spiced saffron, and velvety white musk inside a luminous glass flacon.',
    price: '$250 · Complimentary Shipping',
    labelLine1: 'NO. 04 ROSE AMBER',
    labelLine2: 'EAU DE PARFUM · 100 ML',
    bg: '#14080d',
    metal: '#e8a898',
    liquid: '#c94c5b',
    rim: '#ff8a96',
    dust: '#f7bec4',
  },
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(moods.obsidian.bg);
scene.fog = new THREE.FogExp2(moods.obsidian.bg, 0.065);

const camera = new THREE.PerspectiveCamera(
  40,
  window.innerWidth / window.innerHeight,
  0.1,
  60
);
camera.position.set(2.9, 1.95, 5.1);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Studio reflections so glass & metal never look black
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enableZoom = true;
controls.zoomSpeed = 1.6;
controls.minDistance = 2.2;
controls.maxDistance = 10.5;
controls.maxPolarAngle = Math.PI * 0.49;
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN,
};
controls.target.set(0, 1.05, 0);
controls.update();

// Studio Lighting
scene.add(new THREE.HemisphereLight('#ffffff', '#222230', 0.9));

const keyLight = new THREE.SpotLight('#fff5e4', 55, 24, Math.PI * 0.28, 0.6, 1.1);
keyLight.position.set(4.5, 6.5, 5.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const frontFill = new THREE.DirectionalLight('#ffffff', 1.4);
frontFill.position.set(0, 2.5, 6);
scene.add(frontFill);

const sideFill = new THREE.DirectionalLight('#c8dcff', 1.3);
sideFill.position.set(-5, 3, 2);
scene.add(sideFill);

// Sweeping Rim Light
const sweepLight = new THREE.PointLight(moods.obsidian.rim, 32, 14, 1.4);
sweepLight.position.set(-3.5, 2.2, -2.5);
scene.add(sweepLight);

// Turntable Stage
const stageGroup = new THREE.Group();
scene.add(stageGroup);

const floor = new THREE.Mesh(
  new THREE.CylinderGeometry(18, 18, 0.1, 64),
  new THREE.MeshStandardMaterial({ color: '#111118', roughness: 0.35, metalness: 0.35 })
);
floor.position.y = -0.25;
floor.receiveShadow = true;
scene.add(floor);

const plinthMat = new THREE.MeshStandardMaterial({
  color: '#1b1b24',
  roughness: 0.22,
  metalness: 0.72,
});
const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.68, 0.35, 64), plinthMat);
plinth.position.y = -0.02;
plinth.receiveShadow = true;
plinth.castShadow = true;
stageGroup.add(plinth);

const metalMat = new THREE.MeshStandardMaterial({
  color: moods.obsidian.metal,
  roughness: 0.18,
  metalness: 0.94,
});

const plinthTrim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.02, 16, 80), metalMat);
plinthTrim.rotation.x = Math.PI / 2;
plinthTrim.position.y = 0.15;
stageGroup.add(plinthTrim);

// --- PROCEDURAL PERFUME BOTTLE ---
const bottleGroup = new THREE.Group();
bottleGroup.position.y = 0.16;
stageGroup.add(bottleGroup);

// 1) Visible Inner Fragrance Liquid (wrapped in a pivot group for subtle slosh)
const liquidPivot = new THREE.Group();
liquidPivot.position.y = 0.64;
bottleGroup.add(liquidPivot);

const liquidMat = new THREE.MeshPhysicalMaterial({
  color: moods.obsidian.liquid,
  emissive: moods.obsidian.liquid,
  emissiveIntensity: 0.35,
  roughness: 0.12,
  metalness: 0.05,
  transparent: true,
  opacity: 0.88,
});
const liquid = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.04, 0.46), liquidMat);
liquid.renderOrder = 1;
liquidPivot.add(liquid);

// Subtle glowing meniscus surface on top of the liquid
const meniscus = new THREE.Mesh(
  new THREE.PlaneGeometry(0.94, 0.44),
  new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
);
meniscus.rotation.x = -Math.PI / 2;
meniscus.position.y = 0.525;
meniscus.renderOrder = 2;
liquidPivot.add(meniscus);

// Subtle atomizer dip-tube straw inside the liquid
const straw = new THREE.Mesh(
  new THREE.CylinderGeometry(0.016, 0.016, 1.38, 12),
  new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45 })
);
straw.position.y = 0.82;
straw.renderOrder = 2;
bottleGroup.add(straw);

// 2) Clear Outer Crystal Glass Shell
const glassMat = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  transparent: true,
  opacity: 0.28,
  roughness: 0.06,
  metalness: 0.1,
  clearcoat: 1.0,
  clearcoatRoughness: 0.04,
  depthWrite: false,
  side: THREE.FrontSide,
});
const bottleBody = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.7), glassMat);
bottleBody.position.y = 0.75;
bottleBody.castShadow = true;
bottleBody.renderOrder = 3;
bottleGroup.add(bottleBody);

const edgeLines = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.202, 1.502, 0.702)),
  new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 })
);
edgeLines.position.y = 0.75;
edgeLines.renderOrder = 4;
bottleGroup.add(edgeLines);

// 3) Dynamic Canvas Label
const labelCanvas = document.createElement('canvas');
labelCanvas.width = 512;
labelCanvas.height = 512;
const lctx = labelCanvas.getContext('2d');
const labelTex = new THREE.CanvasTexture(labelCanvas);

function drawLabel(m) {
  lctx.fillStyle = '#0e0e13';
  lctx.fillRect(0, 0, 512, 512);
  lctx.strokeStyle = m.metal;
  lctx.lineWidth = 10;
  lctx.strokeRect(24, 24, 464, 464);

  lctx.fillStyle = '#f8f5ef';
  lctx.font = '600 46px Georgia, serif';
  lctx.textAlign = 'center';
  lctx.fillText('AURELIA', 256, 195);

  lctx.fillStyle = m.metal;
  lctx.font = '600 28px Segoe UI, sans-serif';
  lctx.fillText(m.labelLine1, 256, 265);

  lctx.fillStyle = '#bfb9ae';
  lctx.font = '400 20px Segoe UI, sans-serif';
  lctx.fillText(m.labelLine2, 256, 330);

  labelTex.needsUpdate = true;
}
drawLabel(moods.obsidian);

const labelMat = new THREE.MeshStandardMaterial({
  map: labelTex,
  roughness: 0.45,
  metalness: 0.15,
});
const labelMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.74), labelMat);
labelMesh.position.set(0, 0.76, 0.356);
labelMesh.renderOrder = 5;
bottleGroup.add(labelMesh);

// 4) Metallic Collar, Atomizer Nozzle & Lifting Cap
const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.18, 48), metalMat);
neck.position.y = 1.59;
bottleGroup.add(neck);

// Exposed atomizer nozzle revealed when cap lifts
const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 32), metalMat);
nozzle.position.y = 1.74;
bottleGroup.add(nozzle);

const nozzleTip = new THREE.Mesh(
  new THREE.CylinderGeometry(0.025, 0.025, 0.05, 16),
  new THREE.MeshBasicMaterial({ color: '#111116' })
);
nozzleTip.rotation.x = Math.PI / 2;
nozzleTip.position.set(0, 1.76, 0.11);
bottleGroup.add(nozzleTip);

const capGroup = new THREE.Group();
capGroup.position.y = 1.92;
bottleGroup.add(capGroup);

const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.5, 48), metalMat);
cap.castShadow = true;
capGroup.add(cap);

const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.016, 12, 48), plinthMat);
capRing.rotation.x = Math.PI / 2;
capRing.position.y = -0.17;
capGroup.add(capRing);

// --- SOFT BOKEH GLOW TEXTURE (shared by dust & mist) ---
const dotCanvas = document.createElement('canvas');
dotCanvas.width = 64;
dotCanvas.height = 64;
const dctx = dotCanvas.getContext('2d');
const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
grad.addColorStop(0, 'rgba(255,255,255,1)');
grad.addColorStop(0.4, 'rgba(255,255,255,0.45)');
grad.addColorStop(1, 'rgba(255,255,255,0)');
dctx.fillStyle = grad;
dctx.fillRect(0, 0, 64, 64);
const dotTex = new THREE.CanvasTexture(dotCanvas);

// Floating Dust Particles
const dustCount = 140;
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 9;
  dustPos[i * 3 + 1] = Math.random() * 4.5 + 0.1;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({
  color: moods.obsidian.dust,
  map: dotTex,
  size: 0.14,
  transparent: true,
  opacity: 0.72,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);

// --- INTERACTIVE FRAGRANCE SPRAY / MIST BURST (Big + Tiny Wide-Spread Droplets) ---
const dropCanvas = document.createElement('canvas');
dropCanvas.width = 64;
dropCanvas.height = 64;
const dCtx = dropCanvas.getContext('2d');
dCtx.clearRect(0, 0, 64, 64);
// Crisp solid droplet disc
dCtx.beginPath();
dCtx.arc(32, 32, 26, 0, Math.PI * 2);
dCtx.fillStyle = '#ffffff';
dCtx.fill();
// Tiny specular glint so each dot reads like liquid, not dust/smoke
dCtx.beginPath();
dCtx.arc(23, 22, 6, 0, Math.PI * 2);
dCtx.fillStyle = 'rgba(255, 255, 255, 1)';
dCtx.fill();
const dropTex = new THREE.CanvasTexture(dropCanvas);

function createDropletLayer(count, size, opacity) {
  const pos = new Float32Array(count * 3);
  const vel = [];
  const life = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    vel.push(new THREE.Vector3());
    life[i] = 0;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: moods.obsidian.dust,
    map: dropTex,
    size,
    transparent: true,
    opacity: 0,
    alphaTest: 0.45,
    blending: THREE.NormalBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  points.renderOrder = 6;
  bottleGroup.add(points);
  return { count, geo, mat, vel, life, maxOpacity: opacity };
}

// Mix of sparse BIG hero droplets + wide-spread TINY droplets
const bigDrops = createDropletLayer(75, 0.085, 0.95);
const tinyDrops = createDropletLayer(180, 0.032, 0.85);
const mistMat = {
  color: {
    set(c) {
      bigDrops.mat.color.set(c);
      tinyDrops.mat.color.set(c);
    },
  },
};

let sprayTimer = 0;
let sprayDelay = 0;
let hasFiredBurst = false;
let capOpenTimer = 0;

function fireLayer(layer, spreadX, spreadY, minZ, maxZ, minLife, maxLife) {
  const posAttr = layer.geo.attributes.position;
  for (let i = 0; i < layer.count; i++) {
    posAttr.setXYZ(
      i,
      (Math.random() - 0.5) * 0.06,
      1.76 + (Math.random() - 0.5) * 0.06,
      0.16
    );
    layer.vel[i].set(
      (Math.random() - 0.5) * spreadX,
      (Math.random() - 0.35) * spreadY + 0.38,
      minZ + Math.random() * (maxZ - minZ)
    );
    layer.life[i] = minLife + Math.random() * (maxLife - minLife);
  }
  posAttr.needsUpdate = true;
}

function triggerSpray() {
  // Phase 1: open cap first, wait 0.45s before firing
  capOpenTimer = 3.9;
  sprayDelay = 0.45;
  sprayTimer = 0;
  hasFiredBurst = false;
}

function updateLayer(layer, delta, active) {
  if (!active) {
    layer.mat.opacity = 0;
    return;
  }
  const posAttr = layer.geo.attributes.position;
  for (let i = 0; i < layer.count; i++) {
    if (layer.life[i] > 0) {
      layer.life[i] -= delta * 0.42;
      const x = posAttr.getX(i) + layer.vel[i].x * delta;
      const y = posAttr.getY(i) + layer.vel[i].y * delta;
      const z = posAttr.getZ(i) + layer.vel[i].z * delta;
      // Gentle gravity + air drag so droplets arc slightly and space out
      layer.vel[i].y -= delta * 0.48;
      layer.vel[i].multiplyScalar(0.962);
      posAttr.setXYZ(i, x, y, z);
    }
  }
  posAttr.needsUpdate = true;
  layer.mat.opacity = Math.min(layer.maxOpacity, sprayTimer * 0.8);
}

document.getElementById('spray-btn').addEventListener('click', triggerSpray);

// Also allow clicking directly on the bottle cap to trigger Spray Mist
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
window.addEventListener('pointerdown', (event) => {
  if (event.target !== renderer.domElement) return;
  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(cap);
  if (hits.length > 0) {
    triggerSpray();
  }
});

// Smooth Camera Presets
const camPresets = {
  hero: { pos: new THREE.Vector3(2.9, 1.95, 5.1), target: new THREE.Vector3(0, 1.05, 0) },
  macro: { pos: new THREE.Vector3(1.0, 1.2, 2.3), target: new THREE.Vector3(0, 1.0, 0) },
  top: { pos: new THREE.Vector3(0.1, 4.8, 2.4), target: new THREE.Vector3(0, 0.9, 0) },
  back: { pos: new THREE.Vector3(-2.6, 1.5, -4.4), target: new THREE.Vector3(0, 1.1, 0) },
};
let desiredPos = null;
let desiredTarget = null;

function goToPreset(name) {
  const p = camPresets[name];
  if (!p) return;
  desiredPos = p.pos.clone();
  desiredTarget = p.target.clone();
  document.querySelectorAll('.cam-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === name);
  });
}

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => goToPreset(btn.dataset.cam));
});
document.getElementById('reset-btn').addEventListener('click', () => goToPreset('hero'));

controls.addEventListener('start', () => {
  desiredPos = null;
  desiredTarget = null;
});

// --- MOOD SWITCHER (updates 3D bottle, label, mist, HUD, and modal) ---
const brandEyebrow = document.querySelector('.brand .eyebrow');
const brandTitle = document.querySelector('.brand h1');
const brandTagline = document.querySelector('.brand .tagline');
const modalTitle = document.querySelector('.modal-card h2');
const modalDesc = document.querySelector('.modal-card p');
const modalPrice = document.querySelector('.modal-price');

document.querySelectorAll('.mood-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('.mood-dot').forEach((d) => d.classList.remove('active'));
    dot.classList.add('active');
    const m = moods[dot.dataset.mood];

    scene.background.set(m.bg);
    scene.fog.color.set(m.bg);
    metalMat.color.set(m.metal);
    liquidMat.color.set(m.liquid);
    liquidMat.emissive.set(m.liquid);
    sweepLight.color.set(m.rim);
    dustMat.color.set(m.dust);
    mistMat.color.set(m.dust);
    drawLabel(m);

    if (brandEyebrow) brandEyebrow.textContent = m.eyebrow;
    if (brandTitle) brandTitle.textContent = m.name;
    if (brandTagline) brandTagline.textContent = m.tagline;
    if (modalTitle) modalTitle.textContent = `Aurelia ${m.name}`;
    if (modalDesc) modalDesc.textContent = m.modalDesc;
    if (modalPrice) modalPrice.textContent = m.price;
  });
});

// Modal Controls
const modal = document.getElementById('modal');
document.getElementById('cta-btn').addEventListener('click', () => {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
});
document.getElementById('modal-close').addEventListener('click', () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
});
document.getElementById('modal-confirm').addEventListener('click', () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let t = 0;

renderer.setAnimationLoop(() => {
  const delta = Math.min(clock.getDelta(), 0.05);
  t += delta;

  stageGroup.rotation.y += delta * 0.18;

  // Subtle out-of-phase liquid slosh + gentle meniscus ripple
  liquidPivot.rotation.z = Math.sin(t * 1.15) * 0.042;
  liquidPivot.rotation.x = Math.cos(t * 0.85) * 0.025;
  meniscus.position.y = 0.52 + Math.sin(t * 2.1) * 0.008;

  // Cap lift -> pause -> lengthy droplet spray -> cap close
  if (capOpenTimer > 0) {
    capOpenTimer = Math.max(0, capOpenTimer - delta);
  }
  const targetCapY = capOpenTimer > 0.35 ? 2.48 : 1.92;
  capGroup.position.y += (targetCapY - capGroup.position.y) * (1 - Math.exp(-delta * 6.5));

  if (sprayDelay > 0) {
    sprayDelay -= delta;
    if (sprayDelay <= 0 && !hasFiredBurst) {
      hasFiredBurst = true;
      sprayTimer = 3.1;
      fireLayer(bigDrops, 2.1, 1.4, 1.8, 4.8, 1.6, 2.6);
      fireLayer(tinyDrops, 3.2, 2.1, 1.4, 5.4, 1.8, 2.9);
    }
  }

  if (sprayTimer > 0) {
    sprayTimer = Math.max(0, sprayTimer - delta);
    updateLayer(bigDrops, delta, true);
    updateLayer(tinyDrops, delta, true);
  } else {
    updateLayer(bigDrops, delta, false);
    updateLayer(tinyDrops, delta, false);
  }

  sweepLight.position.x = Math.sin(t * 0.65) * 4.2;
  sweepLight.position.z = Math.cos(t * 0.65) * 3.6 - 0.8;

  dust.rotation.y += delta * 0.03;

  if (desiredPos && desiredTarget) {
    camera.position.lerp(desiredPos, 1 - Math.exp(-delta * 4.2));
    controls.target.lerp(desiredTarget, 1 - Math.exp(-delta * 4.2));
    if (camera.position.distanceTo(desiredPos) < 0.02) {
      desiredPos = null;
      desiredTarget = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
});
