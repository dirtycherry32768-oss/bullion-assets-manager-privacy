// 3D coin preview for the landing page. Front = coin photo (US Mint, public domain);
// back = placeholder that stands for the user's own reverse photo in the app.
import * as THREE from './vendor/three.module.min.js';

const box = document.getElementById('coins');
const canvas = document.getElementById('coin3d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const METALS = {
  au: { img: 'coin-gold-720.webp', edge: ['#f3d36b', '#8a6a12'], tint: '#d9b443', w: '33.93 g', f: '.9167', net: '31.10 g', spot: 2600, wg: 33.931, fi: 0.9167 },
  ag: { img: 'coin-silver-720.webp', edge: ['#f2f4f6', '#7c8691'], tint: '#c9cfd6', w: '31.10 g', f: '.999', net: '31.07 g', spot: 30, wg: 31.103, fi: 0.999 },
  pt: { img: 'coin-platinum-720.webp', edge: ['#e9ecef', '#6f7780'], tint: '#bfc5cc', w: '31.12 g', f: '.9995', net: '31.10 g', spot: 950, wg: 31.120, fi: 0.9995 },
};

function ok() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

function lang() { return document.documentElement.lang === 'ja' ? 'ja' : 'en'; }

// Edge styles: reeded, plain, lettered (edge inscription), decorated. In the app, an edge photo can be used instead.
function edgeTexture(kind, c0, c1, label) {
  const W = 2048, H = 64, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const base = g.createLinearGradient(0, 0, 0, H); base.addColorStop(0, c1); base.addColorStop(.5, c0); base.addColorStop(1, c1);
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  if (kind === 'reeded') {
    for (let x = 0; x < W; x += 5) {
      const grd = g.createLinearGradient(x, 0, x + 5, 0);
      grd.addColorStop(0, c1); grd.addColorStop(.5, c0); grd.addColorStop(1, c1);
      g.fillStyle = grd; g.fillRect(x, 0, 5, H);
    }
  } else if (kind === 'lettered') {
    g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, W, H);
    g.font = '700 34px Archivo, sans-serif'; g.textBaseline = 'middle';
    const t = label + '   \u2605   ', w = g.measureText(t).width;
    for (let x = 10; x < W; x += w) {
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(t, x + 1, H / 2 + 1);
      g.fillStyle = c1; g.fillText(t, x, H / 2);
    }
  } else if (kind === 'decorated') {
    for (let x = 0; x < W; x += 32) {
      g.fillStyle = c1; g.beginPath(); g.moveTo(x + 16, 10); g.lineTo(x + 28, H / 2); g.lineTo(x + 16, H - 10); g.lineTo(x + 4, H / 2); g.closePath(); g.fill();
      g.fillStyle = c0; g.beginPath(); g.arc(x + 16, H / 2, 4, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = c1; g.fillRect(0, 3, W, 3); g.fillRect(0, H - 6, W, 3);
  } // plain: base gradient only
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8;
  t.repeat.x = kind === 'reeded' ? 2 : 1;
  return t;
}
const LABELS = { au: '1 OZ FINE GOLD', ag: '1 OZ FINE SILVER', pt: '1 OZ FINE PLATINUM' };
let edgeKind = 'reeded';

function backTexture(tint) {
  const s = 1024, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(s * .38, s * .32, s * .05, s / 2, s / 2, s * .52);
  grd.addColorStop(0, '#ffffff'); grd.addColorStop(.55, tint); grd.addColorStop(1, '#4b535c');
  g.fillStyle = grd; g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(40,46,54,.45)'; g.lineWidth = 10; g.beginPath(); g.arc(s / 2, s / 2, s * .44, 0, Math.PI * 2); g.stroke();
  g.setLineDash([18, 16]); g.lineWidth = 6; g.beginPath(); g.arc(s / 2, s / 2, s * .3, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  // camera mark
  g.fillStyle = 'rgba(40,46,54,.55)';
  g.fillRect(s * .42, s * .36, s * .16, s * .1); g.beginPath(); g.arc(s / 2, s * .41, s * .035, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill();
  g.fillStyle = 'rgba(30,36,44,.8)'; g.textAlign = 'center';
  if (lang() === 'ja') {
    g.font = '700 64px "Noto Sans JP", sans-serif'; g.fillText('あなたの裏の写真', s / 2, s * .58);
    g.font = '500 40px "Noto Sans JP", sans-serif'; g.fillText('アプリではここに入ります', s / 2, s * .65);
  } else {
    g.font = '800 62px Archivo, sans-serif'; g.fillText('YOUR REVERSE PHOTO', s / 2, s * .58);
    g.font = '600 40px Archivo, sans-serif'; g.fillText('goes here in the app', s / 2, s * .65);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function envTexture() {
  const w = 512, h = 256, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#3a4a5e'); sky.addColorStop(.5, '#1c2836'); sky.addColorStop(1, '#0d131a');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(w * .12, h * .18, w * .14, h * .22); // softbox key
  g.fillStyle = 'rgba(255,244,220,.7)'; g.fillRect(w * .62, h * .25, w * .08, h * .3);   // warm fill
  g.fillStyle = 'rgba(200,220,255,.5)'; g.fillRect(w * .86, h * .1, w * .1, h * .12);   // rim
  const t = new THREE.CanvasTexture(cv); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(envTexture()).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-3, 4, 5); scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  const geo = new THREE.CylinderGeometry(1, 1, 0.15, 160, 1, false);
  const loader = new THREE.TextureLoader();
  const coin = new THREE.Group(); scene.add(coin);
  let mesh = null, current = 'au';

  // soft contact shadow
  const sh = document.createElement('canvas'); sh.width = sh.height = 256;
  const sg = sh.getContext('2d'); const sgr = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  sgr.addColorStop(0, 'rgba(0,0,0,.55)'); sgr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = sgr; sg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.position.set(0.05, -1.32, -0.4); scene.add(shadow);

  function build(id) {
    const m = METALS[id]; current = id;
    const front = loader.load(m.img, () => box.classList.add('is3d'));
    front.colorSpace = THREE.SRGBColorSpace; front.anisotropy = 8;
    front.center.set(0.5, 0.5); front.rotation = Math.PI / 2;
    const back = backTexture(m.tint); back.flipY = false; back.center.set(0.5, 0.5); back.repeat.set(-1, 1); back.rotation = -Math.PI / 2;
    const face = (map) => new THREE.MeshPhysicalMaterial({ map, metalness: 0.35, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 0.9 });
    const etex = edgeTexture(edgeKind, m.edge[0], m.edge[1], LABELS[id]);
    const edge = new THREE.MeshStandardMaterial({ map: etex, bumpMap: etex, bumpScale: 2, metalness: edgeKind === 'plain' ? 0.9 : 1, roughness: edgeKind === 'plain' ? 0.18 : 0.32, color: new THREE.Color(m.tint) });
    if (mesh) { coin.remove(mesh); mesh.material.forEach((x) => { x.map && x.map.dispose(); x.dispose(); }); }
    mesh = new THREE.Mesh(geo, [edge, face(front), face(back)]);
    mesh.rotation.x = Math.PI / 2;
    coin.add(mesh);
    const spec = document.querySelector('.spec');
    if (spec) {
      spec.querySelector('[data-k=w]').textContent = m.w;
      spec.querySelector('[data-k=f]').textContent = m.f;
      spec.querySelector('[data-k=net]').textContent = m.net;
      spec.querySelectorAll('[data-k=metal]').forEach((el) => { el.hidden = el.dataset.m !== id; });
      const melt = m.wg * m.fi / 31.1034768 * m.spot;
      const loc = lang() === 'ja' ? 'ja-JP' : 'en-US';
      spec.querySelectorAll('[data-k=spot]').forEach((el) => { el.textContent = m.spot.toLocaleString(loc); });
      spec.querySelector('[data-k=melt]').textContent = melt.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  }
  build('au');

  document.querySelectorAll('.pick button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.pick button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    build(b.dataset.m); target.y = Math.round(target.y / (Math.PI * 2)) * Math.PI * 2;
  }));
  document.addEventListener('bam-lang', () => build(current));
  document.querySelectorAll('.edges button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.edges button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    edgeKind = b.dataset.e; build(current);
    target.y = Math.round(target.y / Math.PI) * Math.PI + Math.PI / 2 - 0.25; target.x = -0.25; idle = 0; // show the edge
  }));

  // rotation state: drag to turn, flip button, gentle sway when idle
  const rot = { x: -0.12, y: -0.35 }, target = { x: -0.12, y: -0.35 };
  let dragging = false, lastX = 0, lastY = 0, idle = 0, vel = 0;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); idle = 0; });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    target.y += dx * 0.012; target.x = Math.max(-0.6, Math.min(0.6, target.x + dy * 0.006)); vel = dx * 0.012;
  });
  const end = () => { dragging = false; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  const flip = document.getElementById('flip');
  if (flip) flip.addEventListener('click', () => { target.y += Math.PI; idle = 0; });

  function resize() {
    const r = box.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(box); resize();

  let visible = true;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(box);

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!dragging) { target.y += vel; vel *= 0.92; idle += dt; }
    const sway = (!reduce && !dragging && idle > 2) ? Math.sin(clock.elapsedTime * 0.6) * 0.18 : 0;
    rot.y += (target.y + sway - rot.y) * Math.min(1, dt * 6);
    rot.x += (target.x - rot.x) * Math.min(1, dt * 6);
    coin.rotation.set(rot.x, rot.y, 0);
    shadow.scale.x = 0.55 + 0.45 * Math.abs(Math.cos(rot.y));
    renderer.render(scene, camera);
  }
  tick();
  window.__coin3d = { set: (y) => { target.y = rot.y = y; }, build };
}

if (box && canvas && ok()) { try { start(); } catch (e) { box.classList.remove('is3d'); } }
