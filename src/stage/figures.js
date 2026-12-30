// Every figure the particles can form. Each one is drawn once on a 400x400
// canvas and sampled into points. White strokes take the main particle colour,
// red strokes take the accent colour.
const S = 400;
const MAIN = "#fff";
const HOT = "#f00";
const FONT = '"Archivo Variable", system-ui, sans-serif';

const pen = (c, color = MAIN, width = 9) => {
  c.strokeStyle = color;
  c.fillStyle = color;
  c.lineWidth = width;
};
const line = (c, ...p) => {
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
};
const box = (c, x, y, w, h, r = 12) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.stroke();
};
const circle = (c, x, y, r, a = 0, b = Math.PI * 2) => {
  c.beginPath();
  c.arc(x, y, r, a, b);
  c.stroke();
};
const word = (c, text, y, size, width = 380) => {
  c.font = `800 ${size}px ${FONT}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(text, S / 2, y, width);
};
const cloud = (c, x, y, k = 1) => {
  c.beginPath();
  c.moveTo(x + 60 * k, y + 150 * k);
  c.arc(x + 60 * k, y + 100 * k, 50 * k, Math.PI / 2, Math.PI * 1.42);
  c.arc(x + 130 * k, y + 60 * k, 62 * k, Math.PI * 1.05, Math.PI * 1.8);
  c.arc(x + 218 * k, y + 95 * k, 55 * k, Math.PI * 1.45, Math.PI / 2);
  c.closePath();
  c.stroke();
};
const level = (n) => (c) => {
  pen(c);
  word(c, `L${n}`, 165, 290);
  for (let i = 0; i < 3; i++) {
    pen(c, i < n ? HOT : MAIN, i < n ? 26 : 5);
    line(c, 62 + i * 100, 340, 138 + i * 100, 340);
  }
};

const draw = {
  // Draft, review, approved: three documents stepping down to a tick.
  approval(c) {
    pen(c);
    box(c, 14, 14, 122, 150);
    line(c, 40, 52, 108, 52);
    line(c, 40, 82, 108, 82);
    line(c, 40, 112, 82, 112);
    box(c, 139, 125, 122, 150);
    circle(c, 192, 188, 27);
    line(c, 212, 208, 236, 234);
    box(c, 264, 236, 122, 150);
    pen(c, HOT, 7);
    line(c, 152, 60, 200, 60, 200, 104);
    line(c, 186, 90, 200, 106, 214, 90);
    line(c, 277, 171, 325, 171, 325, 215);
    line(c, 311, 201, 325, 217, 339, 201);
    pen(c, HOT, 17);
    line(c, 294, 312, 318, 338, 358, 286);
  },
  compass(c) {
    pen(c);
    circle(c, 200, 200, 182);
    pen(c, MAIN, 5);
    circle(c, 200, 200, 152);
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      const r = i % 6 ? 138 : 116;
      line(c, 200 + Math.cos(a) * 150, 200 + Math.sin(a) * 150, 200 + Math.cos(a) * r, 200 + Math.sin(a) * r);
    }
    pen(c, MAIN, 7);
    line(c, 176, 176, 108, 292, 224, 224, 176, 176);
    pen(c, HOT);
    c.beginPath();
    c.moveTo(292, 108);
    c.lineTo(224, 224);
    c.lineTo(176, 176);
    c.fill();
  },
  translate(c) {
    pen(c);
    word(c, "COBOL", 74, 118);
    word(c, "Java", 322, 158);
    pen(c, HOT, 15);
    line(c, 200, 138, 200, 226);
    line(c, 164, 192, 200, 230, 236, 192);
  },
  weather(c) {
    pen(c, HOT, 10);
    circle(c, 272, 118, 54, Math.PI * 0.86, Math.PI * 2.32);
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI * 0.98 + (i * Math.PI) / 5.6;
      line(c, 272 + Math.cos(a) * 74, 118 + Math.sin(a) * 74, 272 + Math.cos(a) * 104, 118 + Math.sin(a) * 104);
    }
    pen(c, MAIN, 11);
    cloud(c, 34, 128, 1.06);
    for (let i = 0; i < 5; i++) line(c, 100 + i * 48, 318, 78 + i * 48, 376);
  },
  storefront(c) {
    pen(c);
    line(c, 62, 30, 338, 30, 384, 128, 16, 128, 62, 30);
    for (let i = 0; i < 5; i++) {
      pen(c, i % 2 ? MAIN : HOT);
      circle(c, 53 + i * 73.5, 130, 36, 0, Math.PI);
    }
    pen(c, MAIN, 6);
    for (let i = 1; i < 5; i++) line(c, 62 + i * 55, 32, 16 + i * 73.5, 126);
    pen(c);
    line(c, 38, 178, 38, 384, 362, 384, 362, 178);
    box(c, 242, 214, 84, 168, 4);
    circle(c, 262, 300, 5);
    box(c, 70, 214, 142, 118, 4);
    pen(c, HOT, 7);
    box(c, 112, 262, 58, 52, 5);
    circle(c, 141, 262, 16, Math.PI, 0);
  },
  blocks(c) {
    pen(c);
    box(c, 14, 14, 372, 372, 18);
    line(c, 14, 78, 386, 78);
    box(c, 46, 108, 134, 104);
    box(c, 46, 244, 134, 108);
    pen(c, MAIN, 6);
    c.setLineDash([14, 13]);
    box(c, 214, 108, 140, 244);
    c.setLineDash([]);
    pen(c, HOT);
    box(c, 236, 156, 146, 112);
    c.beginPath();
    c.moveTo(302, 218);
    c.lineTo(302, 318);
    c.lineTo(326, 296);
    c.lineTo(344, 334);
    c.lineTo(360, 326);
    c.lineTo(343, 290);
    c.lineTo(374, 288);
    c.fill();
  },
  languages(c) {
    pen(c);
    word(c, "{   }", 186, 330);
    pen(c, HOT);
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(150 + i * 50, 212, 14, 0, 7);
      c.fill();
    }
  },
  frontend(c) {
    pen(c);
    box(c, 14, 44, 372, 312, 20);
    line(c, 14, 108, 386, 108);
    for (let i = 0; i < 3; i++) circle(c, 50 + i * 34, 77, 8);
    pen(c, HOT, 17);
    line(c, 148, 178, 92, 232, 148, 286);
    line(c, 252, 178, 308, 232, 252, 286);
    line(c, 220, 164, 180, 300);
  },
  backend(c) {
    for (let i = 0; i < 3; i++) {
      pen(c);
      box(c, 34, 26 + i * 122, 332, 96, 16);
      line(c, 190, 74 + i * 122, 330, 74 + i * 122);
      pen(c, HOT);
      circle(c, 80, 74 + i * 122, 11);
      circle(c, 126, 74 + i * 122, 11);
    }
  },
  databases(c) {
    const ring = (y, a, b) => {
      c.beginPath();
      c.ellipse(200, y, 146, 46, 0, a, b);
      c.stroke();
    };
    pen(c, MAIN, 10);
    ring(66, 0, 7);
    ring(334, 0, Math.PI);
    line(c, 54, 66, 54, 334);
    line(c, 346, 66, 346, 334);
    pen(c, HOT, 10);
    ring(155, 0, Math.PI);
    ring(245, 0, Math.PI);
  },
  devops(c) {
    const loop = (from, to) => {
      c.beginPath();
      for (let t = from; t <= to; t += 0.02) {
        const d = 1 + Math.sin(t) ** 2;
        c.lineTo(200 + (180 * Math.cos(t)) / d, 200 + (290 * Math.sin(t) * Math.cos(t)) / d);
      }
      c.stroke();
    };
    pen(c, MAIN, 30);
    loop(Math.PI / 2, Math.PI * 1.5);
    pen(c, HOT, 30);
    loop(-Math.PI / 2, Math.PI / 2);
  },
  cloud(c) {
    pen(c, MAIN, 11);
    cloud(c, 22, 14, 1.3);
    const nodes = [[90, 292], [200, 372], [310, 292], [200, 130]];
    pen(c, HOT, 6);
    nodes.forEach(([x, y], i) => {
      nodes.slice(i + 1).forEach(([u, v]) => line(c, x, y, u, v));
    });
    nodes.forEach(([x, y]) => {
      c.beginPath();
      c.arc(x, y, 17, 0, 7);
      c.fill();
    });
  },
  resume(c) {
    pen(c);
    line(c, 246, 14, 62, 14, 62, 386, 338, 386, 338, 106, 246, 14, 246, 106, 338, 106);
    circle(c, 130, 92, 30);
    for (let i = 0; i < 4; i++) line(c, 104, 176 + i * 34, i % 2 ? 250 : 296, 176 + i * 34);
    pen(c, HOT, 13);
    line(c, 200, 300, 200, 356);
    line(c, 172, 334, 200, 360, 228, 334);
  },
  lost(c) {
    pen(c);
    word(c, "404", 180, 230);
    pen(c, HOT, 9);
    line(c, 30, 316, 370, 316);
  },
  level1: level(1),
  level2: level(2),
  level3: level(3),
};

function canvas() {
  const el = document.createElement("canvas");
  el.width = el.height = S;
  const c = el.getContext("2d", { willReadFrequently: true });
  c.lineCap = c.lineJoin = "round";
  return c;
}

// Returns [x, y, hot, x, y, hot, ...] with x and y in -1..1.
function sample(c, isOn, isHot) {
  const { data } = c.getImageData(0, 0, S, S);
  const out = [];
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = (y * S + x) * 4;
      if (isOn(data, i)) out.push(x / (S / 2) - 1, y / (S / 2) - 1, isHot(data, i, x, y) ? 1 : 0);
    }
  }
  return out;
}

const cache = {};

export async function loadFigure(name) {
  if (cache[name]) return cache[name];
  const c = canvas();
  if (name === "portrait") {
    const img = new Image();
    img.src = `${import.meta.env.BASE_URL}profile.jpg`;
    await img.decode();
    c.drawImage(img, 200, 155, 680, 680, 0, 0, S, S);
    // The prompt and the binary beside the head take the accent colour.
    cache[name] = sample(c, (d, i) => d[i] > 130, (_, __, x, y) => x > 262 && y < 246 && (y < 205 || x > 292));
  } else {
    await document.fonts?.load(`800 100px ${FONT}`).catch(() => {});
    draw[name](c);
    cache[name] = sample(c, (d, i) => d[i + 3] > 120, (d, i) => d[i + 1] < 128);
  }
  return cache[name];
}
