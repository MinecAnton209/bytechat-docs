import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { ImageResponse } from "takumi-js/response";
import { i18n } from "@/lib/i18n";
import { source } from "@/lib/source";

export const prerender = true;

// The renderer's default font has no Cyrillic, and Russian titles are prerendered too.
const cyrillicFont = await readFile(join(process.cwd(), "public/fonts/Inter.ttf"));
// The real mark, not an invented one; sized down from its 256px canvas.
const logo = (await readFile(join(process.cwd(), "public/favicon.svg"), "utf8")).replace(
  'width="256" height="256"',
  'width="60" height="60"',
);

export const getStaticPaths = (() => {
  const paths = [];
  for (const { language, pages } of source.getLanguages()) {
    for (const page of pages) {
      paths.push({
        params: {
          lang: language === i18n.defaultLanguage ? undefined : language,
          slug: decodeURI(page.slugs.join("/")) || undefined,
        },
        props: { page },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const clamp = (value: string, max: number) => {
  const text = value.trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

// Continuous glyph ramp without blank spaces so every cell contributes to the texture
const ASCII_RAMP = "·:-~≈=+*#%@";
const ASCII_COLUMNS = 80;
const ASCII_ROWS = 42;
const ASCII_CELL_W = 15; // 80 * 15 = 1200px
const ASCII_CELL_H = 15; // 42 * 15 = 630px

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

// Deterministic hash so each doc page gets a unique yet reproducible wave composition
function seedFromText(text: string): [number, number, number, number] {
  let h1 = 0x811c9dc5;
  let h2 = 0x1b873593;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i * 17), 0x85ebca6b);
  }
  const tau = Math.PI * 2;
  return [
    ((h1 >>> 0) / 0xffffffff) * tau,
    (((h1 ^ (h1 >>> 13)) >>> 0) / 0xffffffff) * tau,
    ((h2 >>> 0) / 0xffffffff) * tau,
    (((h2 ^ (h2 >>> 16)) >>> 0) / 0xffffffff) * tau,
  ];
}

function asciiField(seedKey: string) {
  const [seedA, seedB, seedC, seedD] = seedFromText(seedKey);
  const rows: string[] = [];

  for (let y = 0; y < ASCII_ROWS; y++) {
    const cells: string[] = [];
    const vNorm = y / (ASCII_ROWS - 1);

    for (let x = 0; x < ASCII_COLUMNS; x++) {
      const uNorm = x / (ASCII_COLUMNS - 1);

      // Multi-layered domain warp for rich, swirling ASCII wave patterns across all edges
      const warpX =
        Math.sin(y * 0.13 + seedA) * 1.65 + Math.cos(x * 0.055 - seedB) * 1.1;
      const warpY =
        Math.cos(x * 0.085 + seedC) * 1.55 + Math.sin(y * 0.095 - seedD) * 1.0;

      const phase1 = x * 0.095 + y * 0.145 + warpX + seedA;
      const phase2 = x * 0.062 - y * 0.125 + warpY + seedB;
      const phase3 = (x - y) * 0.075 + Math.sin(phase1 * 0.6) * 1.4 + seedC;

      const swell1 = 0.5 + 0.5 * Math.sin(phase1);
      const swell2 = 0.5 + 0.5 * Math.cos(phase2);
      const crest = Math.pow(swell1 * 0.6 + swell2 * 0.4, 1.15);
      const interference = Math.pow(0.5 + 0.5 * Math.sin(phase3), 1.45);

      // Keep subtle visible ripples right through the center while blooming toward all edges
      const dxCenter = (uNorm - 0.42) / 0.46;
      const dyCenter = (vNorm - 0.5) / 0.4;
      const centerDist = Math.hypot(dxCenter, dyCenter);
      const centerBalance = 0.3 + 0.7 * smoothstep(0.15, 0.92, centerDist);

      // Extra energy near outer perimeter so left, right, top & bottom borders stay rich
      const borderDist = Math.max(Math.abs(uNorm - 0.5) * 2, Math.abs(vNorm - 0.5) * 2);
      const perimeterBoost = 0.92 + 0.24 * smoothstep(0.45, 1.0, borderDist);

      const rawEnergy = 0.24 + crest * 0.54 + interference * 0.3;
      const intensity = Math.min(1, rawEnergy * centerBalance * perimeterBoost);

      const glyphIdx = Math.min(
        ASCII_RAMP.length - 1,
        Math.floor(intensity * ASCII_RAMP.length),
      );
      const glyph = ASCII_RAMP[glyphIdx];

      // Muted deep-violet base -> understated lavender crests -> subtle orchid shimmer
      const highlight = Math.max(0, (intensity - 0.4) / 0.6);
      const orchidShift = 0.5 + 0.5 * Math.sin(phase2 + seedD);
      const r = Math.round(112 + highlight * 68 + orchidShift * 14);
      const g = Math.round(48 + highlight * 96 - orchidShift * 6);
      const b = Math.round(220 + highlight * 18);
      const alpha = (0.09 + intensity * 0.36).toFixed(3);

      cells.push(
        `<div style="display:flex;width:${ASCII_CELL_W}px;justify-content:center;font-size:13.5px;font-weight:700;line-height:${ASCII_CELL_H}px;color:rgba(${r},${g},${b},${alpha});">${glyph}</div>`,
      );
    }

    rows.push(`<div style="display:flex;height:${ASCII_CELL_H}px;">${cells.join("")}</div>`);
  }

  return rows.join("");
}

function card({
  title,
  description,
  language,
  logo,
}: {
  title: string;
  description?: string;
  language: string;
  logo: string;
}) {
  const safeTitle = escapeHtml(clamp(title, 90));
  const safeDescription = description ? escapeHtml(clamp(description, 160)) : "";
  const languageName = language === "ru" ? "Русский" : "English";
  // One scale jump between short and long titles keeps the block from crowding.
  const size =
    safeTitle.length > 70 ? 52 : safeTitle.length > 50 ? 62 : safeTitle.length > 30 ? 76 : 88;

  return `<div style="display:flex;position:relative;width:1200px;height:630px;background-color:#06040E;background-image:radial-gradient(circle at 84% 52%, rgba(124,58,237,0.14) 0%, rgba(91,33,182,0.06) 44%, rgba(6,4,14,0) 74%), radial-gradient(circle at 14% 20%, rgba(109,40,217,0.09) 0%, rgba(6,4,14,0) 50%), radial-gradient(circle at 90% 86%, rgba(192,38,211,0.08) 0%, rgba(6,4,14,0) 52%);color:#F5F3FF;font-family:Inter;overflow:hidden;">
  <div style="display:flex;position:absolute;top:0;left:0;width:1200px;height:630px;flex-direction:column;">${asciiField(title)}</div>
  <div style="display:flex;position:absolute;top:16px;left:16px;width:1168px;height:598px;border:1px solid rgba(196,181,253,0.08);border-radius:16px;"></div>
  <div style="display:flex;position:relative;flex-direction:column;width:1200px;height:630px;padding:72px 88px 60px;">
    <div style="display:flex;align-items:center;">
      ${logo}
      <div style="display:flex;margin-left:20px;font-size:31px;font-weight:700;letter-spacing:-0.02em;text-shadow:0 2px 18px rgba(6,4,14,0.98);">ByteChat</div>
      <div style="display:flex;margin-left:16px;font-size:25px;font-weight:400;color:#B8B2D1;text-shadow:0 2px 18px rgba(6,4,14,0.98);">Documentation</div>
    </div>
    <div style="display:flex;flex-direction:column;margin-top:auto;margin-bottom:auto;max-width:1010px;">
      <div style="display:flex;font-size:${size}px;font-weight:800;line-height:1.02;letter-spacing:-0.045em;color:#FFFFFF;text-shadow:0 4px 28px rgba(6,4,14,0.99);">${safeTitle}</div>
      ${
        safeDescription
          ? `<div style="display:flex;margin-top:28px;font-size:30px;font-weight:400;line-height:1.4;color:#C9C3E6;text-shadow:0 2px 20px rgba(6,4,14,0.99);">${safeDescription}</div>`
          : ""
      }
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(245,243,255,0.13);padding-top:22px;">
      <div style="display:flex;font-size:22px;color:#B8B2D1;text-shadow:0 2px 14px rgba(6,4,14,0.98);">docs.bytechat.pp.ua</div>
      <div style="display:flex;font-size:22px;color:#B8B2D1;text-shadow:0 2px 14px rgba(6,4,14,0.98);">${escapeHtml(languageName)}</div>
    </div>
  </div>
</div>`;
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { page },
}) => {
  return new ImageResponse(
    card({
      title: page.data.title,
      description: page.data.description,
      language: page.locale ?? i18n.defaultLanguage,
      logo,
    }),
    {
      width: 1200,
      height: 630,
      format: "webp",
      fonts: [cyrillicFont],
    },
  );
};
