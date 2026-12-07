import {
  CAT_ASLEEP,
  CAT_AWAKE,
  CAT_SITTING,
  CAT_WALK,
  HATS,
  HAT_SPOTS,
  hatFor,
  isNight,
  spriteMarkup,
  zzzMarkup,
  type Hat,
} from '../lib/sprites';

// Add ?cat=night, ?cat=day, ?cat=santa, ?cat=party, ?cat=witch or ?cat=nohat to a page's
// address to see the cat at another time of day or year.
const ask = new URLSearchParams(location.search).get('cat');
const now = new Date();
const night = ask === 'night' || (ask !== 'day' && isNight(now));
const hat: Hat | null = ask === 'nohat' ? null : ask && ask in HATS ? (ask as Hat) : hatFor(now);

const footerCat = document.querySelector<HTMLButtonElement>('.footer-cat');
const toggle = document.querySelector<HTMLButtonElement>('.cat-out');

// ---------- The cat in the footer: asleep at night, awake in the day ----------

if (footerCat) {
  footerCat.dataset.state = night ? 'asleep' : 'awake';
  if (hat) footerCat.dataset.hat = hat;
  const said = footerCat.querySelector('[aria-live]');
  let timer: number | undefined;
  const pet = () => {
    footerCat.dataset.petted = '';
    if (said) said.textContent = 'Purr.';
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      delete footerCat.dataset.petted;
      if (said) said.textContent = '';
    }, 1800);
  };
  footerCat.addEventListener('click', pet);
  footerCat.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') pet();
  });
}

// ---------- Letting the cat out to chase the mouse ----------

const SCALE = 2; // screen pixels per sprite pixel
const SPEED = 190; // screen pixels per second
const PAD = 10; // sprite pixels around each pose, for a hat or the z's

type Pose = 'walk0' | 'walk1' | 'sitting' | 'asleep' | 'awake';
const POSES: Record<Pose, { rows: string[]; spot: keyof typeof HAT_SPOTS }> = {
  walk0: { rows: CAT_WALK[0], spot: 'walk' },
  walk1: { rows: CAT_WALK[1], spot: 'walk' },
  sitting: { rows: CAT_SITTING, spot: 'sitting' },
  asleep: { rows: CAT_ASLEEP, spot: 'lying' },
  awake: { rows: CAT_AWAKE, spot: 'lying' },
};

// Each pose as an SVG whose bottom centre is the cat's feet.
const drawings = new Map<Pose, { svg: string; w: number; h: number }>();
function drawing(pose: Pose) {
  let d = drawings.get(pose);
  if (!d) {
    const { rows, spot } = POSES[pose];
    const vw = rows[0].length + PAD * 2;
    const vh = rows.length + PAD;
    let body = spriteMarkup(rows);
    if (hat) body += spriteMarkup(HATS[hat], ...HAT_SPOTS[spot][hat]);
    if (pose === 'asleep') body += `<g class="cat-zzz">${zzzMarkup(24, 2)}</g>`;
    d = {
      svg: `<svg width="${vw * SCALE}" height="${vh * SCALE}" viewBox="${-PAD} ${-PAD} ${vw} ${vh}" shape-rendering="crispEdges">${body}</svg>`,
      w: vw * SCALE,
      h: vh * SCALE,
    };
    drawings.set(pose, d);
  }
  return d;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(Math.max(n, lo), Math.max(lo, hi));

let pet: HTMLDivElement | null = null;
let shown: Pose | null = null;
let state: 'walk' | 'sit' | 'sleep' | 'wake' = 'sit';
let since = 0;
let facing = 1;
let x = 0; // the cat's feet
let y = 0;
let mouse: { x: number; y: number } | null = null;
let raf = 0;
let lastTime = 0;
let nap: number | undefined;

function show(pose: Pose) {
  if (!pet) return;
  const d = drawing(pose);
  if (pose !== shown) {
    pet.innerHTML = d.svg;
    shown = pose;
  }
  const svg = pet.firstElementChild as SVGElement;
  svg.style.transform = pose.startsWith('walk') && facing < 0 ? 'scaleX(-1)' : '';
  pet.style.transform = `translate(${Math.round(x - d.w / 2)}px, ${Math.round(y - d.h)}px)`;
}

function setState(next: typeof state) {
  state = next;
  since = performance.now();
  clearTimeout(nap);
  if (next === 'sit') {
    show('sitting');
    // Sit still long enough and it falls asleep. It's sleepier at night.
    nap = window.setTimeout(() => {
      if (state === 'sit') {
        state = 'sleep';
        show('asleep');
      }
    }, night ? 3000 : 8000);
  }
}

function tick(time: number) {
  raf = 0;
  const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0;
  lastTime = time;
  // Stand just under the pointer, and stay on screen.
  const tx = clamp(mouse ? mouse.x : x, 30, innerWidth - 30);
  const ty = clamp(mouse ? mouse.y + 36 : y, 60, innerHeight - 2);
  const dx = tx - x;
  const dy = ty - y;
  const dist = Math.hypot(dx, dy);

  if (dist > 6) {
    if (state === 'sleep') setState('wake');
    if (state === 'wake' && time - since < 450) {
      show('awake');
    } else {
      if (state !== 'walk') setState('walk');
      const step = Math.min(dist, SPEED * dt);
      x += (dx / dist) * step;
      y += (dy / dist) * step;
      if (Math.abs(dx) > 3) facing = dx > 0 ? 1 : -1;
      show(Math.floor(time / 130) % 2 ? 'walk1' : 'walk0');
    }
    raf = requestAnimationFrame(tick);
  } else if (state === 'walk' || state === 'wake') {
    setState('sit');
  }
}

function onMove(e: MouseEvent) {
  mouse = { x: e.clientX, y: e.clientY };
  if (state === 'sit') setState('sit'); // still watching, so not sleepy yet
  if (!raf) {
    lastTime = 0;
    raf = requestAnimationFrame(tick);
  }
}

function letOut() {
  if (!toggle) return;
  pet = document.createElement('div');
  pet.className = 'pet';
  pet.setAttribute('aria-hidden', 'true');
  document.body.append(pet);

  // Start where the footer cat is if it's on screen, or where it was on the last page.
  const box = footerCat?.getBoundingClientRect();
  let saved: { x: number; y: number } | null = null;
  try {
    saved = JSON.parse(sessionStorage.getItem('cat-spot') ?? 'null');
  } catch {}
  if (box && box.bottom > 0 && box.top < innerHeight) {
    x = box.left + 26;
    y = box.bottom;
  } else if (saved) {
    x = clamp(saved.x, 30, innerWidth - 30);
    y = clamp(saved.y, 60, innerHeight - 2);
  } else {
    x = innerWidth - 60;
    y = innerHeight - 8;
  }

  footerCat?.classList.add('is-out');
  addEventListener('mousemove', onMove, { passive: true });
  setState('sit');
  toggle.textContent = 'Put the cat back';
  try {
    localStorage.setItem('cat-out', '1');
  } catch {}
}

function putBack() {
  if (!toggle) return;
  cancelAnimationFrame(raf);
  raf = 0;
  clearTimeout(nap);
  removeEventListener('mousemove', onMove);
  pet?.remove();
  pet = null;
  shown = null;
  mouse = null;
  footerCat?.classList.remove('is-out');
  toggle.textContent = 'Let the cat out';
  try {
    localStorage.removeItem('cat-out');
    sessionStorage.removeItem('cat-spot');
  } catch {}
}

// Only with a mouse, and not for people who've asked their computer for less motion.
const allowed =
  matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;

if (toggle && allowed) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => (pet ? putBack() : letOut()));
  let wasOut = false;
  try {
    wasOut = localStorage.getItem('cat-out') === '1';
  } catch {}
  if (wasOut) letOut();
  addEventListener('pagehide', () => {
    if (!pet) return;
    try {
      sessionStorage.setItem('cat-spot', JSON.stringify({ x: Math.round(x), y: Math.round(y) }));
    } catch {}
  });
}
