/* ============ 3D-ЕДА ============ */
const FOODS = [
  { id: 'brot',   art: 'das', w: 'Brot',     ru: 'хлеб' },
  { id: 'brezel', art: 'die', w: 'Brezel',   ru: 'брецель' },
  { id: 'wurst',  art: 'die', w: 'Wurst',    ru: 'колбаса' },
  { id: 'kaese',  art: 'der', w: 'Käse',     ru: 'сыр' },
  { id: 'apfel',  art: 'der', w: 'Apfel',    ru: 'яблоко' },
  { id: 'tomate', art: 'die', w: 'Tomate',   ru: 'помидор' },
  { id: 'ei',     art: 'das', w: 'Ei',       ru: 'яйцо' },
  { id: 'bier',   art: 'das', w: 'Bier',     ru: 'пиво' },
  { id: 'kuchen', art: 'der', w: 'Kuchen',   ru: 'пирог' },
  { id: 'fisch',  art: 'der', w: 'Fisch',    ru: 'рыба' }
];

const els = {
  canvas: document.getElementById('c3d'),
  stage:  document.querySelector('.scene__stage'),
  hint:   document.getElementById('sceneHint'),
  fall:   document.getElementById('sceneFallback'),
  art:    document.getElementById('s3dArt'),
  word:   document.getElementById('s3dWord'),
  ru:     document.getElementById('s3dRu'),
  speak:  document.getElementById('s3dSpeak'),
  chips:  document.getElementById('s3dChips')
};

let current = 0;

/* --- чипсы-переключатели --- */
FOODS.forEach((f, i) => {
  const b = document.createElement('button');
  b.textContent = f.w;
  if (i === 0) b.classList.add('on');
  b.onclick = () => select(i);
  els.chips.appendChild(b);
});

function updateLabel(i) {
  const f = FOODS[i];
  els.art.textContent = f.art;
  els.word.textContent = f.w;
  els.ru.textContent = f.ru;
  els.art.style.color = f.art === 'die' ? '#E26E3A' : f.art === 'das' ? '#14456E' : '#3B7FC4';
  [...els.chips.children].forEach((c, k) => c.classList.toggle('on', k === i));
  els.chips.children[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

els.speak.onclick = () => {
  const f = FOODS[current];
  TTS.speak(`${f.art} ${f.w}`, els.speak);
};

/* ============ THREE ============ */
let THREE;
try {
  THREE = await import('https://unpkg.com/three@0.160.0/build/three.module.js');
} catch (e) {
  els.canvas.hidden = true;
  els.fall.hidden = false;
  els.hint.hidden = true;
}

let select = i => { current = i; updateLabel(i); };
updateLabel(0);

if (THREE) initScene();

function initScene() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 1.75, 5.15);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas: els.canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  scene.add(new THREE.HemisphereLight(0xEAF5FF, 0xBFD8EE, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(3.5, 5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xA8CCEC, 0.7);
  fill.position.set(-4, 1, -3);
  scene.add(fill);

  const root = new THREE.Group();
  scene.add(root);

  const cache = new Map();
  let mesh = null, targetScale = 1, currentScale = 1;

  const M = (color, rough = 0.62, opts = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.04, ...opts });

  /* ---------- модели ---------- */
  function wedge(radius, angle, depth, material) {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(radius, 0);
    s.absarc(0, 0, radius, 0, angle, false);
    s.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(s, {
      depth, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 24
    });
    g.center();
    return new THREE.Mesh(g, material);
  }

  const BUILD = {
    brot() {
      const g = new THREE.Group();
      const loaf = new THREE.Mesh(new THREE.SphereGeometry(1, 44, 32), M(0xC17F3E, 0.82));
      loaf.scale.set(1.45, 0.92, 0.95);
      g.add(loaf);
      // надрезы на корке — лежат вдоль корки, чуть утоплены
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.58;
        const y = 0.92 * Math.sqrt(Math.max(0, 1 - (x / 1.45) ** 2)) - 0.015;
        const len = 0.55 * Math.sqrt(Math.max(0.15, 1 - (x / 1.45) ** 2));
        const cut = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, len, 6, 12), M(0xF6D9A6, 0.85));
        cut.position.set(x, y, 0);
        cut.rotation.set(Math.PI / 2, 0.5, 0);
        g.add(cut);
      }
      g.scale.setScalar(1.08);
      return g;
    },

    brezel() {
      const g = new THREE.Group();
      const m = M(0xB4712F, 0.68);
      const R = 1.0, pts = [];

      // правый кончик → вниз через центр → наружная дуга → вверх через центр → левый кончик
      pts.push(new THREE.Vector3(0.62, 1.34, 0.09));
      pts.push(new THREE.Vector3(0.30, 1.00, 0.07));
      pts.push(new THREE.Vector3(-0.02, 0.62, 0.05));
      pts.push(new THREE.Vector3(-0.30, 0.74, 0.02));
      for (let a = 120; a <= 420; a += 12) {
        const r = a * Math.PI / 180;
        pts.push(new THREE.Vector3(Math.cos(r) * R, Math.sin(r) * R, 0));
      }
      pts.push(new THREE.Vector3(0.30, 0.74, -0.02));
      pts.push(new THREE.Vector3(0.02, 0.62, -0.05));
      pts.push(new THREE.Vector3(-0.30, 1.00, -0.07));
      pts.push(new THREE.Vector3(-0.62, 1.34, -0.09));

      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 190, 0.165, 10, false), m));
      // закруглить кончики
      [pts[0], pts[pts.length - 1]].forEach(p => {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 10), m);
        cap.position.copy(p);
        g.add(cap);
      });
      // крупная соль
      for (let i = 0; i < 16; i++) {
        const salt = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.075), M(0xFFFFFF, 0.35));
        const p = curve.getPointAt(0.16 + (i / 16) * 0.72);
        salt.position.set(p.x, p.y, p.z + 0.16);
        salt.rotation.set(i, i * 0.7, i * 1.3);
        g.add(salt);
      }
      g.position.y = -0.25;
      g.scale.setScalar(1.02);
      return g;
    },

    wurst() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.7, 8, 24), M(0xB4553F, 0.6));
      body.rotation.z = Math.PI / 2 - 0.22;
      g.add(body);
      for (let i = 0; i < 5; i++) {
        const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.035, 8, 24), M(0x8E3A2A, 0.7));
        stripe.rotation.y = Math.PI / 2;
        stripe.position.set(-0.7 + i * 0.35, (-0.7 + i * 0.35) * 0.22, 0);
        stripe.rotation.z = -0.22;
        g.add(stripe);
      }
      g.scale.setScalar(1.12);
      return g;
    },

    kaese() {
      const g = new THREE.Group();
      const body = wedge(1.4, 1.15, 0.85, M(0xF0C24B, 0.5));
      body.rotation.x = Math.PI / 2;
      g.add(body);
      const holes = [[0.25, 0.1, 0.44], [-0.2, -0.15, 0.44], [0.45, -0.3, 0.44], [0.1, 0.3, -0.44], [-0.35, 0.05, -0.44]];
      holes.forEach(([x, y, z]) => {
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), M(0xD2A02F, 0.8));
        h.position.set(x, z, y);
        g.add(h);
      });
      g.rotation.x = -0.25;
      g.scale.setScalar(1.15);
      return g;
    },

    apfel() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), M(0xD8402F, 0.35));
      body.scale.set(1, 0.95, 1);
      g.add(body);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.5, 8), M(0x6B4423, 0.9));
      stem.position.y = 1.05;
      stem.rotation.z = 0.16;
      g.add(stem);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 10), M(0x4E9B48, 0.6));
      leaf.scale.set(1, 0.16, 0.5);
      leaf.position.set(0.32, 1.16, 0);
      leaf.rotation.z = 0.4;
      g.add(leaf);
      g.scale.setScalar(1.25);
      return g;
    },

    tomate() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), M(0xD93B32, 0.3));
      body.scale.set(1.05, 0.86, 1.05);
      g.add(body);
      for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8), M(0x3F8B3C, 0.7));
        leaf.scale.set(1, 0.12, 0.42);
        const a = (i / 6) * Math.PI * 2;
        leaf.position.set(Math.cos(a) * 0.34, 0.84, Math.sin(a) * 0.34);
        leaf.rotation.y = -a;
        leaf.rotation.z = 0.32;
        g.add(leaf);
      }
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.24, 8), M(0x3F8B3C, 0.8));
      top.position.y = 0.95;
      g.add(top);
      g.scale.setScalar(1.3);
      return g;
    },

    ei() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 32), M(0xF6EBD8, 0.42));
      body.scale.set(0.82, 1.1, 0.82);
      body.geometry.translate(0, 0, 0);
      g.add(body);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.34, 0.5, 24, 1, true), M(0x8FBEE8, 0.4, { side: THREE.DoubleSide }));
      cup.position.y = -0.85;
      g.add(cup);
      g.scale.setScalar(1.3);
      return g;
    },

    bier() {
      const g = new THREE.Group();
      const beer = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.57, 1.62, 32), M(0xE59A0C, 0.2));
      beer.position.y = -0.2;
      g.add(beer);
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.62, 2.1, 32, 1, true),
        M(0xE8F4FF, 0.05, { transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      g.add(glass);
      const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.66, 0.36, 32), M(0xFFFAF0, 0.85));
      foam.position.y = 0.75;
      g.add(foam);
      for (let i = 0; i < 8; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 8), M(0xFFFDF7, 0.9));
        const a = (i / 8) * Math.PI * 2;
        b.position.set(Math.cos(a) * 0.44, 0.95 + Math.sin(i * 2.3) * 0.08, Math.sin(a) * 0.44);
        g.add(b);
      }
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), M(0xFFFDF7, 0.9));
      cap.position.y = 1.0;
      g.add(cap);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 10, 28, Math.PI * 1.1), M(0xE8F4FF, 0.05, { transparent: true, opacity: 0.28, depthWrite: false }));
      handle.position.set(0.78, -0.1, 0);
      handle.rotation.z = -0.55;
      g.add(handle);
      g.scale.setScalar(1.02);
      return g;
    },

    kuchen() {
      const g = new THREE.Group();
      const base = wedge(1.35, 1.05, 0.9, M(0xD9A055, 0.75));
      base.rotation.x = Math.PI / 2;
      base.position.y = -0.18;
      g.add(base);
      const cream = wedge(1.33, 1.05, 0.26, M(0xFFF3F7, 0.5));
      cream.rotation.x = Math.PI / 2;
      cream.position.y = 0.42;
      g.add(cream);
      const jam = wedge(1.34, 1.05, 0.16, M(0xCC3358, 0.35));
      jam.rotation.x = Math.PI / 2;
      jam.position.y = 0.1;
      g.add(jam);
      const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), M(0xC02040, 0.25));
      cherry.position.set(0.1, 0.66, 0.12);
      g.add(cherry);
      g.rotation.x = -0.22;
      g.scale.setScalar(1.1);
      return g;
    },

    fisch() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 26), M(0x7FA9C9, 0.42));
      body.scale.set(1.45, 0.78, 0.5);
      g.add(body);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.9, 4), M(0x6B95B8, 0.5));
      tail.scale.set(1, 1, 0.28);
      tail.position.x = -1.7;
      tail.rotation.z = Math.PI / 2;
      g.add(tail);
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.7, 4), M(0x6B95B8, 0.5));
      fin.scale.set(1, 1, 0.22);
      fin.position.set(-0.1, 0.66, 0);
      g.add(fin);
      const eyeW = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), M(0xFFFFFF, 0.3));
      eyeW.position.set(0.92, 0.2, 0.34);
      g.add(eyeW);
      const eyeB = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), M(0x1A2430, 0.2));
      eyeB.position.set(0.98, 0.2, 0.45);
      g.add(eyeB);
      g.scale.setScalar(1.05);
      return g;
    }
  };

  function get(id) {
    if (!cache.has(id)) cache.set(id, BUILD[id]());
    return cache.get(id);
  }

  /* ---------- переключение ---------- */
  let pending = null;
  select = i => {
    if (i === current && mesh) return;
    current = i;
    updateLabel(i);
    pending = FOODS[i].id;
    targetScale = 0;
  };

  function swap(id) {
    if (mesh) root.remove(mesh);
    mesh = get(id);
    root.add(mesh);
    root.rotation.set(0, 0, 0);
    currentScale = 0.01;
    targetScale = 1;
  }
  swap(FOODS[0].id);

  /* ---------- вращение пальцем ---------- */
  let dragging = false, lastX = 0, lastY = 0, velX = 0.006, velY = 0, hinted = false;

  const down = e => {
    dragging = true;
    const p = e.touches ? e.touches[0] : e;
    lastX = p.clientX; lastY = p.clientY;
    if (!hinted) { hinted = true; els.hint.classList.add('gone'); }
  };
  const move = e => {
    if (!dragging) return;
    const p = e.touches ? e.touches[0] : e;
    const dx = p.clientX - lastX, dy = p.clientY - lastY;
    lastX = p.clientX; lastY = p.clientY;
    velX = dx * 0.008;
    velY = dy * 0.005;
    root.rotation.y += velX;
    root.rotation.x = Math.max(-0.9, Math.min(0.9, root.rotation.x + velY));
    if (Math.abs(dx) > Math.abs(dy) && e.cancelable) e.preventDefault();
  };
  const up = () => { dragging = false; };

  els.stage.addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: false });
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);

  /* ---------- размер ---------- */
  function resize() {
    const w = els.stage.clientWidth, h = els.stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 520 ? 44 : 38;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  /* ---------- рендер ---------- */
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 })
    .observe(els.stage);

  let t = 0;
  function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;

    t += 0.016;
    if (!dragging) {
      velX += (0.006 - velX) * 0.04;
      root.rotation.y += velX;
      root.rotation.x += (0 - root.rotation.x) * 0.04;
    }
    root.position.y = Math.sin(t * 1.3) * 0.09;

    currentScale += (targetScale - currentScale) * 0.18;
    if (pending && currentScale < 0.06) { const id = pending; pending = null; swap(id); }
    root.scale.setScalar(Math.max(currentScale, 0.001));

    renderer.render(scene, camera);
  }
  loop();
}
