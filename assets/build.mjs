// Builds the README's SVGs in the style of the portfolio site.
// Run from anywhere: `node assets/build.mjs`. Edit `site` below, then rebuild.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));

const site = {
  name: "Domukas",
  tagline: "Full-stack developer",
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

const ease = {
  snap: "cubic-bezier(.87,0,.13,1)",
  soft: "cubic-bezier(.16,1,.3,1)",
};
const style = (css) => `<style>${fonts}
.d{font-family:${DISPLAY}}.m{font-family:${MONO}}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
.rise{animation:rise .8s ${ease.soft} both}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const svg = (w, h, body, css = "", label = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${label ? ` aria-label="${esc(label)}"` : ""}>
${style(css)}
${body}
</svg>
`;

const gear =
  "M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z";

const icons = {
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

const write = (file, content) => {
  writeFileSync(join(dir, file), content);
  console.log(
    `wrote assets/${file} (${(content.length / 1024).toFixed(0)} KB)`,
  );
};

// ── Hero ────────────────────────────────────────────────────────────────
{
  const W = 1200,
    H = 500;
  const gearAt = (x, y, size, cls) =>
    `<g transform="translate(${x} ${y}) scale(${size / 512})"><path class="${cls}" fill="#1a1318" opacity=".65" d="${gear}"/></g>`;
  const body = `
<defs>
<clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<radialGradient id="glowL" cx=".2" cy=".5" r=".5" gradientTransform="translate(.2 .5) scale(1 1.4) translate(-.2 -.5)"><stop offset="0" stop-color="${c.pink}" stop-opacity=".18"/><stop offset="1" stop-color="${c.pink}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowR" cx=".8" cy=".5" r=".5" gradientTransform="translate(.8 .5) scale(1 1.4) translate(-.8 -.5)"><stop offset="0" stop-color="#b42828" stop-opacity=".2"/><stop offset="1" stop-color="#b42828" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.bg}" stop-opacity="0"/><stop offset="1" stop-color="${c.bg}"/></linearGradient>
<linearGradient id="title" x1="0" y1=".3" x2="1" y2=".7"><stop offset="0" stop-color="#ff9fba"/><stop offset="1" stop-color="${c.coral}"/></linearGradient>
</defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="${c.bg}"/>
<rect width="${W}" height="${H}" fill="url(#glowL)"/>
<rect width="${W}" height="${H}" fill="url(#glowR)"/>
${gearAt(-130, -110, 430, "spin")}
${gearAt(W - 340, H - 340, 460, "spin rev")}
${gearAt(540, 70, 170, "spin fast")}
<rect y="${H - 160}" width="${W}" height="160" fill="url(#fade)"/>
<g text-anchor="middle">
<text class="d title" x="${W / 2}" y="262" font-size="88" font-weight="700" letter-spacing="-2.6" fill="url(#title)">${esc(site.name)}</text>
<text class="d rise" style="animation-delay:.35s" x="${W / 2}" y="306" font-size="17" font-weight="600" letter-spacing="3" fill="${c.muted}">${esc(site.tagline.toUpperCase())}</text>
</g>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="22" fill="none" stroke="${c.border}"/>`;
  const css = `
.spin{transform-box:fill-box;transform-origin:center;animation:spin 90s linear infinite}
.spin.rev{animation-direction:reverse}.spin.fast{animation-duration:45s}
@keyframes spin{to{transform:rotate(360deg)}}
.title{transform-box:fill-box;transform-origin:center;animation:title-in 1.1s ${ease.snap} both,glow 5s 1.1s infinite}
@keyframes title-in{from{transform:scaleX(4.5);opacity:0}30%{opacity:1}to{transform:none}}
@keyframes glow{50%{filter:drop-shadow(0 0 26px #f2a5b659)}}`;
  write(
    "hero.svg",
    svg(W, H, body, css, `${site.name}. ${site.tagline}.`),
  );
}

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
