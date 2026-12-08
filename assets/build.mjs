// Builds the README's SVGs in the style of the portfolio site.
// Run from anywhere: `node assets/build.mjs`. Edit `site` below, then rebuild.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));

const site = {
  name: "Domukas",
  tagline: "Full-stack developer",
  intro: "Self-taught programmer and designer from Lithuania. Coding for fun!",
  projects: [
    {
      id: "forge3d",
      title: "Forge3d",
      type: "Game Engine",
      description: "3D engine and editor, written in Rust.",
      tags: ["Rust"],
    },
    {
      id: "suchan",
      title: "Suchan",
      type: "Website",
      description:
        "An anonymous imageboard with topic boards, searchable catalogs and a moderation panel.",
      tags: ["Next.js", "TypeScript", "SQLite"],
    },
    {
      id: "dmkas-v2",
      title: "DMKAS V2",
      type: "Website",
      description:
        "The anime search engine, rebuilt with Next.js. The Jikan API it used is no longer available.",
      tags: ["Next.js", "TypeScript"],
    },
  ],
  links: [
    { id: "instagram", label: "Instagram", icon: "instagram" },
    { id: "discord", label: "Discord", icon: "discord" },
  ],
};

// Palette and fonts from the portfolio's globals.css / layout.tsx.
const c = {
  bg: "#0e0c10",
  surface: "#15131a",
  border: "#2a2630",
  pink: "#f2a5b6",
  coral: "#e8636b",
  text: "#f0ece8",
  muted: "#a39ca9",
  desc: "#c0b4bf",
};

const font = (file) =>
  readFileSync(join(dir, "fonts", file)).toString("base64");
const fonts = `
@font-face{font-family:"Space Grotesk";font-weight:300 700;src:url(data:font/woff2;base64,${font("space-grotesk-latin.woff2")}) format("woff2")}
@font-face{font-family:"Roboto Mono";font-weight:100 700;src:url(data:font/woff2;base64,${font("roboto-mono-latin.woff2")}) format("woff2")}`;

const DISPLAY = `'Space Grotesk',ui-sans-serif,system-ui,sans-serif`;
const MONO = `'Roboto Mono',ui-monospace,SFMono-Regular,Menlo,monospace`;

const ease = { snap: "cubic-bezier(.87,0,.13,1)", soft: "cubic-bezier(.16,1,.3,1)" };
const style = (css) => `<style>${fonts}
.d{font-family:${DISPLAY}}.m{font-family:${MONO}}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
@keyframes blink{0%{opacity:0}20%{opacity:1}30%{opacity:0}40%{opacity:1}50%{opacity:0}60%,100%{opacity:1}}
.rise{animation:rise .8s ${ease.soft} both}
.flicker{animation:blink .6s .15s linear both}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Roboto Mono glyphs are 0.6em wide, so wrapping is a character count.
function wrap(text, width, size) {
  const max = Math.floor(width / (size * 0.6));
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? line + " " + word : word;
  }
  if (line) lines.push(line);
  return lines;
}

const svg = (w, h, body, css = "", label = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${label ? ` aria-label="${esc(label)}"` : ""}>
${style(css)}
${body}
</svg>
`;

const gear =
  "M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z";

const icons = {
  github: {
    w: 496,
    d: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z",
  },
  instagram: {
    w: 448,
    d: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
  },
  discord: {
    w: 640,
    d: "M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z",
  },
};

const icon = (name, x, y, size, fill) => {
  const i = icons[name];
  const s = size / 512;
  return `<path transform="translate(${x + (size - i.w * s) / 2} ${y}) scale(${s})" fill="${fill}" d="${i.d}"/>`;
};

// The portfolio's stand-in cover for projects without a picture.
const coverDefs = (id) => `
<radialGradient id="${id}a" cx=".2" cy=".15" r=".55"><stop offset="0" stop-color="${c.pink}" stop-opacity=".44"/><stop offset="1" stop-color="${c.pink}" stop-opacity="0"/></radialGradient>
<radialGradient id="${id}b" cx=".9" cy=".9" r=".6"><stop offset="0" stop-color="#c0392b" stop-opacity=".5"/><stop offset="1" stop-color="#c0392b" stop-opacity="0"/></radialGradient>`;
const cover = (id, title, x, y, w, h, size) => `
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b1526"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}a)"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}b)"/>
<text class="d" x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${c.text}">${esc(title)}</text>`;

const write = (file, content) => {
  writeFileSync(join(dir, file), content);
  console.log(`wrote assets/${file} (${(content.length / 1024).toFixed(0)} KB)`);
};

// ── Hero ────────────────────────────────────────────────────────────────
{
  const W = 1200,
    H = 500;
  const win = (p, x, y, rot, delay) => {
    const w = 330,
      bar = 30,
      h = Math.round(w / 1.6);
    return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${(h + bar) / 2})">
<g class="float" style="animation-delay:${delay}s">
<g class="win">
<clipPath id="clip-${p.id}"><rect width="${w}" height="${h + bar}" rx="16"/></clipPath>
<g clip-path="url(#clip-${p.id})">
<rect width="${w}" height="${h + bar}" fill="${c.surface}"/>
<text class="m" x="14" y="19" font-size="10" fill="${c.coral}">● ● ●</text>
${cover("c-" + p.id, p.title, 0, bar, w, h, 30)}
</g>
<rect x=".5" y=".5" width="${w - 1}" height="${h + bar - 1}" rx="16" fill="none" stroke="#74485b"/>
</g></g></g>`;
  };
  const gearAt = (x, y, size, cls) =>
    `<g transform="translate(${x} ${y}) scale(${size / 512})"><path class="${cls}" fill="#1a1318" opacity=".65" d="${gear}"/></g>`;
  const intro = wrap(site.intro, 400, 15);
  const [left, right] = site.projects;
  const body = `
<defs>
<clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<radialGradient id="glowL" cx=".2" cy=".5" r=".5" gradientTransform="translate(.2 .5) scale(1 1.4) translate(-.2 -.5)"><stop offset="0" stop-color="${c.pink}" stop-opacity=".18"/><stop offset="1" stop-color="${c.pink}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowR" cx=".8" cy=".5" r=".5" gradientTransform="translate(.8 .5) scale(1 1.4) translate(-.8 -.5)"><stop offset="0" stop-color="#b42828" stop-opacity=".2"/><stop offset="1" stop-color="#b42828" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.bg}" stop-opacity="0"/><stop offset="1" stop-color="${c.bg}"/></linearGradient>
<linearGradient id="title" x1="0" y1=".3" x2="1" y2=".7"><stop offset="0" stop-color="#ff9fba"/><stop offset="1" stop-color="${c.coral}"/></linearGradient>
${coverDefs("c-" + left.id)}${coverDefs("c-" + right.id)}
</defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="${c.bg}"/>
<rect width="${W}" height="${H}" fill="url(#glowL)"/>
<rect width="${W}" height="${H}" fill="url(#glowR)"/>
${gearAt(-130, -110, 430, "spin")}
${gearAt(W - 340, H - 340, 460, "spin rev")}
${gearAt(540, 70, 170, "spin fast")}
${win(left, 30, 140, -7, 0)}
${win(right, W - 360, 175, 7, -4)}
<rect y="${H - 160}" width="${W}" height="160" fill="url(#fade)"/>
<g text-anchor="middle">
<text class="d title" x="${W / 2}" y="228" font-size="88" font-weight="700" letter-spacing="-2.6" fill="url(#title)">${esc(site.name)}</text>
<text class="d rise" style="animation-delay:.35s" x="${W / 2}" y="272" font-size="17" font-weight="600" letter-spacing="3" fill="${c.muted}">${esc(site.tagline.toUpperCase())}</text>
<g class="m rise" style="animation-delay:.5s" font-size="15" font-weight="500" fill="#c5bdc9">
${intro.map((l, i) => `<text x="${W / 2}" y="${310 + i * 24}">${esc(l)}</text>`).join("\n")}
</g>
</g>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${c.border}"/>`;
  const css = `
.spin{transform-box:fill-box;transform-origin:center;animation:spin 90s linear infinite}
.spin.rev{animation-direction:reverse}.spin.fast{animation-duration:45s}
@keyframes spin{to{transform:rotate(360deg)}}
.float{animation:float 8s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-12px)}}
.win{animation:fadein 1s .6s both}
@keyframes fadein{from{opacity:0}}
.title{transform-box:fill-box;transform-origin:center;animation:title-in 1.1s ${ease.snap} both,glow 5s 1.1s infinite}
@keyframes title-in{from{transform:scaleX(4.5);opacity:0}30%{opacity:1}to{transform:none}}
@keyframes glow{50%{filter:drop-shadow(0 0 26px #f2a5b659)}}`;
  write("hero.svg", svg(W, H, body, css, `${site.name}. ${site.tagline}. ${site.intro}`));
}

// ── Featured projects ───────────────────────────────────────────────────
const codeChip = (x, y) => `
<g transform="translate(${x} ${y})">
<rect x=".5" y=".5" width="111" height="45" rx="10" fill="${c.surface}" stroke="${c.border}"/>
${icon("github", 20, 14, 18, c.text)}
<text class="m" x="48" y="28.5" font-size="15" font-weight="600" fill="${c.text}">Code</text>
</g>`;

const copy = (p, x, top, width, eyebrow) => {
  const desc = wrap(p.description, width, 17);
  let y = top;
  const out = [];
  if (eyebrow) {
    out.push(
      `<text class="m" x="${x}" y="${y}" font-size="13" font-weight="700" letter-spacing="1.7" fill="${c.pink}">${esc(eyebrow.toUpperCase())}</text>`,
    );
    y += 54;
  } else y += 40;
  out.push(
    `<text class="d" x="${x}" y="${y}" font-size="44" font-weight="700" fill="${c.text}">${esc(p.title)}</text>`,
  );
  y += 36;
  out.push(
    `<text class="m" x="${x}" y="${y}" font-size="15" fill="${c.pink}">${esc(p.tags.join(" · "))}</text>`,
  );
  y += 42;
  desc.forEach((l, i) =>
    out.push(
      `<text class="m" x="${x}" y="${y + i * 29}" font-size="17" fill="${c.desc}">${esc(l)}</text>`,
    ),
  );
  y += (desc.length - 1) * 29 + 30;
  out.push(codeChip(x, y));
  return { svg: `<g class="rise" style="animation-delay:.2s">${out.join("\n")}</g>`, bottom: y + 46 };
};

site.projects.forEach((p, i) => {
  const W = 1200;
  const id = "c-" + p.id;
  const label = `${p.title} (${p.type}): ${p.description} Built with ${p.tags.join(", ")}.`;
  if (i === 0) {
    // The big featured card: cover on the left, copy on the right.
    const H = 375;
    const text = copy(p, 640, 0, 500, `Featured · ${p.type}`);
    const top = Math.round((H - text.bottom) / 2) + 13;
    const body = `
<defs>
<clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<linearGradient id="card" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="#261927"/><stop offset="1" stop-color="#19141d"/></linearGradient>
${coverDefs(id)}
</defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="url(#card)"/>
<g class="flicker">${cover(id, p.title, 0, 0, 600, H, 56)}</g>
<g transform="translate(0 ${top})">${text.svg}</g>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="#493040"/>`;
    write(`project-${p.id}.svg`, svg(W, H, body, "", label));
    return;
  }
  // The two bands, mirrored like on the site.
  const mirrored = i % 2 === 0;
  const pad = 56,
    gap = 60;
  const colW = (W - pad * 2 - gap) / 2;
  const coverH = Math.round(colW / 1.6);
  const H = coverH + pad * 2;
  const copyX = mirrored ? pad + colW + gap : pad;
  const coverX = mirrored ? pad : pad + colW + gap;
  const text = copy(p, copyX, 0, colW, `Featured · ${p.type}`);
  const top = Math.round((H - text.bottom) / 2) + 13;
  const bg = mirrored
    ? { from: "#231015", to: "#110a10", glow: "#c0392b", op: ".2", cx: ".8" }
    : { from: "#351828", to: "#140a10", glow: c.pink, op: ".16", cx: ".2" };
  const body = `
<defs>
<clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<clipPath id="cov"><rect x="${coverX}" y="${pad}" width="${colW}" height="${coverH}" rx="16"/></clipPath>
<linearGradient id="band" x1="${mirrored ? 1 : 0}" y1="0" x2="${mirrored ? 0 : 1}" y2="1"><stop offset="0" stop-color="${bg.from}"/><stop offset="1" stop-color="${bg.to}"/></linearGradient>
<radialGradient id="bandGlow" cx="${bg.cx}" cy=".4" r=".45" gradientTransform="translate(${bg.cx} .4) scale(1 1.6) translate(-${bg.cx} -.4)"><stop offset="0" stop-color="${bg.glow}" stop-opacity="${bg.op}"/><stop offset="1" stop-color="${bg.glow}" stop-opacity="0"/></radialGradient>
${coverDefs(id)}
</defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="url(#band)"/>
<rect width="${W}" height="${H}" fill="url(#bandGlow)"/>
<g class="flicker"><g clip-path="url(#cov)">${cover(id, p.title, coverX, pad, colW, coverH, 46)}</g>
<rect x="${coverX + 0.5}" y="${pad + 0.5}" width="${colW - 1}" height="${coverH - 1}" rx="16" fill="none" stroke="${c.pink}" stroke-opacity=".2"/></g>
<g transform="translate(0 ${top})">${text.svg}</g>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${c.border}"/>`;
  write(`project-${p.id}.svg`, svg(W, H, body, "", label));
});

// ── Contact heading and link chips ──────────────────────────────────────
{
  const W = 1200,
    H = 150;
  const body = `
<defs><radialGradient id="g" cx=".5" cy="1" r=".6" gradientTransform="translate(.5 1) scale(1 2) translate(-.5 -1)"><stop offset="0" stop-color="${c.pink}" stop-opacity=".12"/><stop offset="1" stop-color="${c.pink}" stop-opacity="0"/></radialGradient></defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="${c.bg}" stroke="${c.border}"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" fill="url(#g)"/>
<g text-anchor="middle" class="rise">
<text class="m" x="${W / 2}" y="62" font-size="13" font-weight="700" letter-spacing="1.7" fill="${c.pink}">SAY HI</text>
<text class="d" x="${W / 2}" y="108" font-size="40" font-weight="700" fill="${c.text}">Find me here</text>
</g>`;
  write("contact.svg", svg(W, H, body, "", "Say hi — find me here"));

  for (const l of site.links) {
    const w = Math.round(58 + l.label.length * 9.6 + 22),
      h = 46;
    const body = `
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${h / 2}" fill="${c.surface}" stroke="${c.border}"/>
${icon(l.icon, 20, 14, 18, c.pink)}
<text class="m" x="48" y="28.5" font-size="15" font-weight="600" fill="${c.text}">${esc(l.label)}</text>`;
    write(`link-${l.id}.svg`, svg(w, h, body, "", l.label));
  }
}
