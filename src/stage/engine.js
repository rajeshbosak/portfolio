import { loadFigure } from "./figures";

// One full-screen canvas sits behind the whole site. Pages place empty <Figure>
// slots in their layout; the particles gather in whichever slot belongs to the
// scene the visitor is looking at.
const slots = new Set();

export function addSlot(slot) {
  slots.add(slot);
  return () => slots.delete(slot);
}

const VERT = `
attribute vec3 p; attribute vec3 k; uniform vec2 res; uniform float dpr;
varying float hot; varying float kind; varying float fade;
void main(){
  gl_Position = vec4(p.x/res.x*2.-1., 1.-p.y/res.y*2., 0., 1.);
  float depth = clamp(1.+p.z*.5, .5, 1.6);
  gl_PointSize = k.x*depth*dpr; hot = k.y; kind = k.z; fade = clamp(.45+depth*.5, .3, 1.);
}`;

// Most particles are chalk dots. A few are drawn as a 0 or a 1.
const FRAG = `
precision mediump float; uniform vec3 main_; uniform vec3 hot_;
varying float hot; varying float kind; varying float fade;
void main(){
  vec2 q = gl_PointCoord-.5; float a;
  if(kind<.5) a = smoothstep(.5,.3,length(q));
  else if(kind<1.5){ float r = length(q*vec2(1.5,1.)); a = smoothstep(.5,.44,r)*smoothstep(.24,.3,r); }
  else a = step(abs(q.x),.1)*step(abs(q.y),.46);
  if(a<.02) discard;
  a *= fade; gl_FragColor = vec4(mix(main_,hot_,hot)*a, a);
}`;

function renderer(canvas, kinds) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const attribute = (name) => {
    const buffer = gl.createBuffer();
    const at = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
    return buffer;
  };
  const positions = attribute("p");
  const looks = attribute("k");
  const u = (name) => gl.getUniformLocation(program, name);
  const uniforms = { res: u("res"), dpr: u("dpr"), main: u("main_"), hot: u("hot_") };
  return {
    looksChanged() {
      gl.bindBuffer(gl.ARRAY_BUFFER, looks);
      gl.bufferData(gl.ARRAY_BUFFER, kinds, gl.DYNAMIC_DRAW);
    },
    draw(pos, count, w, h, dpr, main, hot) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.res, w, h);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform3fv(uniforms.main, main);
      gl.uniform3fv(uniforms.hot, hot);
      gl.bindBuffer(gl.ARRAY_BUFFER, positions);
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STREAM_DRAW);
      gl.drawArrays(gl.POINTS, 0, count);
    },
  };
}

// The build shortens #ffffff to #fff, so both forms have to work.
const hex = (text) => {
  let s = text.trim().slice(1);
  if (s.length === 3) s = s.replace(/./g, "$&$&");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
};

export function startStage(canvas) {
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 900px)");
  const N = wide.matches ? 9000 : 4500;

  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const goal = new Float32Array(N * 3);
  const look = new Float32Array(N * 3); // size, accent, kind
  const pull = new Float32Array(N);

  let w = 0, h = 0, dpr = 1;
  const resize = () => {
    w = innerWidth;
    h = canvas.clientHeight || innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  };
  resize();

  for (let i = 0; i < N; i++) {
    const glyph = Math.random() < 0.035;
    look[i * 3] = glyph ? (wide.matches ? 8 : 6) + Math.random() * (wide.matches ? 5 : 3) : 1.5 + Math.random() * 1.5;
    look[i * 3 + 2] = glyph ? (Math.random() < 0.5 ? 1 : 2) : 0;
    pull[i] = 0.012 + Math.random() * 0.03;
    pos[i * 3] = Math.random() * w;
    pos[i * 3 + 1] = Math.random() * h;
  }

  const out = renderer(canvas, look);
  if (!out) {
    // No WebGL: drop the empty slots and let the text have the page.
    root.classList.add("no-stage");
    return () => {};
  }
  out.looksChanged();

  let wanted = null; // name of the figure being formed
  let ready = false;
  async function form(name) {
    wanted = name;
    const pts = await loadFigure(name).catch(() => null);
    if (wanted !== name || !pts?.length) return;
    const count = pts.length / 3;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      if (i % 28 === 0) {
        // Loose dust orbiting the figure.
        const a = Math.random() * Math.PI * 2;
        const r = 0.9 + Math.random() * 0.5;
        goal[j] = Math.cos(a) * r;
        goal[j + 1] = Math.sin(a) * r;
        goal[j + 2] = (Math.random() - 0.5) * 1.6;
        look[j + 1] = Math.random() < 0.3 ? 1 : 0;
        continue;
      }
      const s = Math.floor(Math.random() * count) * 3;
      goal[j] = pts[s] + (Math.random() - 0.5) * 0.006;
      goal[j + 1] = pts[s + 1] + (Math.random() - 0.5) * 0.006;
      goal[j + 2] = (Math.random() - 0.5) * 0.12;
      look[j + 1] = pts[s + 2];
    }
    out.looksChanged();
    ready = true;
  }

  const mouse = { x: -9999, y: -9999, tx: 0, ty: 0 };
  const move = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  const leave = () => {
    mouse.x = mouse.y = -9999;
  };
  const lift = (e) => {
    if (e.pointerType !== "mouse") leave();
  };
  const tap = (e) => {
    if (still.matches) return;
    for (let i = 0; i < N * 3; i += 3) {
      const dx = pos[i] - e.clientX;
      const dy = pos[i + 1] - e.clientY;
      const d = Math.hypot(dx, dy) + 1;
      if (d > 320) continue;
      const f = (1 - d / 320) * 26 * (0.4 + Math.random());
      vel[i] += (dx / d) * f;
      vel[i + 1] += (dy / d) * f;
    }
  };

  // Which slot is being looked at, and where it is on screen right now.
  function locate() {
    const eye = h * 0.52;
    let best = null;
    let bestGap = Infinity;
    for (const slot of slots) {
      const r = slot.el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const s = (slot.el.closest("[data-scene]") || slot.el).getBoundingClientRect();
      const gap = Math.max(s.top - eye, eye - s.bottom, 0);
      if (gap < bestGap) {
        bestGap = gap;
        best = { slot, r };
      }
    }
    if (!best) return null;
    const { slot, r } = best;
    let y = r.top + r.height / 2;
    const story = wide.matches && slot.el.closest("[data-story]");
    if (story) {
      // On wide screens the figure stays put while the text scrolls past it.
      const s = story.getBoundingClientRect();
      const half = r.height / 2;
      y = Math.max(s.top + half, Math.min(s.bottom - half, h / 2 + 24));
    }
    const scene = slot.el.closest("[data-scene]");
    return {
      slot,
      x: r.left + r.width / 2,
      y,
      size: Math.min(r.width, r.height) / 2,
      field: bestGap === 0 ? scene?.dataset.field || "" : "",
    };
  }

  const main = [1, 1, 1];
  const hot = [1, 1, 1];
  let last = null;
  let before = 0;
  let frame = 0;
  let blank = false;

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - before) / 16.7, 2.5) || 1;
    before = now;
    const calm = still.matches;

    const at = locate();
    const field = at?.field || "";
    if ((root.dataset.field || "") !== field) root.dataset.field = field;
    if (at && at.slot.name !== wanted) form(at.slot.name);

    if (!at || !ready || at.y + at.size * 1.6 < 0 || at.y - at.size * 1.6 > h) {
      if (!blank) out.draw(pos, 0, w, h, dpr, main, hot);
      blank = true;
      if (at) last = at;
      return;
    }

    const css = getComputedStyle(root);
    const toMain = hex(css.getPropertyValue("--dot"));
    const toHot = hex(css.getPropertyValue("--dot-hot"));
    const ease = calm || blank ? 1 : 1 - Math.pow(0.93, dt);
    for (let i = 0; i < 3; i++) {
      main[i] += (toMain[i] - main[i]) * ease;
      hot[i] += (toHot[i] - hot[i]) * ease;
    }

    // Scrolling carries the particles along with their slot.
    const same = last && last.slot === at.slot;
    const sx = same ? at.x - last.x : 0;
    const sy = same ? at.y - last.y : 0;
    last = at;

    const hovering = !calm && mouse.x > -999;
    mouse.tx += ((hovering ? (mouse.x / w - 0.5) * 0.7 : 0) - mouse.tx) * 0.05 * dt;
    mouse.ty += ((hovering ? (mouse.y / h - 0.5) * -0.4 : 0) - mouse.ty) * 0.05 * dt;
    const t = now / 1000;
    const yaw = calm ? 0 : mouse.tx + Math.sin(t * 0.5) * 0.16;
    const pitch = calm ? 0 : mouse.ty + Math.cos(t * 0.4) * 0.06;
    const cy = Math.cos(yaw), siy = Math.sin(yaw), cp = Math.cos(pitch), sip = Math.sin(pitch);
    const drag = Math.pow(0.86, dt);
    const R = 105;

    for (let i = 0; i < N; i++) {
      const j = i * 3;
      const gx = goal[j], gy = goal[j + 1], gz = goal[j + 2];
      const x1 = gx * cy + gz * siy;
      const z1 = gz * cy - gx * siy;
      const y1 = gy * cp - z1 * sip;
      const z2 = gy * sip + z1 * cp;
      const persp = 1 / (1 - z2 * 0.22);
      const tx = at.x + x1 * at.size * persp;
      const ty = at.y + y1 * at.size * persp;
      if (calm) {
        pos[j] = tx;
        pos[j + 1] = ty;
        pos[j + 2] = z2;
        continue;
      }
      let x = pos[j] + sx, y = pos[j + 1] + sy;
      const dx = tx - x, dy = ty - y;
      const far = Math.min(Math.abs(dx) + Math.abs(dy), 400) / 400;
      let ax = dx * pull[i] + Math.sin(y * 0.012 + t * 1.3 + i) * far * 1.5;
      let ay = dy * pull[i] + Math.cos(x * 0.012 + t * 1.1 + i) * far * 1.5;
      if (hovering) {
        const mx = x - mouse.x, my = y - mouse.y;
        const d2 = mx * mx + my * my;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) + 0.01;
          const f = (1 - d / R) * 3.4;
          ax += (mx / d) * f;
          ay += (my / d) * f;
        }
      }
      vel[j] = (vel[j] + ax * dt) * drag;
      vel[j + 1] = (vel[j + 1] + ay * dt) * drag;
      pos[j] = x + vel[j] * dt;
      pos[j + 1] = y + vel[j + 1] * dt;
      pos[j + 2] += (z2 - pos[j + 2]) * 0.08 * dt;
    }
    out.draw(pos, N, w, h, dpr, main, hot);
    blank = false;
  }
  frame = requestAnimationFrame(tick);

  addEventListener("resize", resize);
  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerdown", tap, { passive: true });
  addEventListener("pointerup", lift, { passive: true });
  addEventListener("pointercancel", leave);
  root.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("resize", resize);
    removeEventListener("pointermove", move);
    removeEventListener("pointerdown", tap);
    removeEventListener("pointerup", lift);
    removeEventListener("pointercancel", leave);
    root.removeEventListener("pointerleave", leave);
  };
}
