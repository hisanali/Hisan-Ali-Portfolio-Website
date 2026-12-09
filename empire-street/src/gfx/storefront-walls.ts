import * as THREE from 'three';
import type { ThemeDef } from '../config/types';
import { Builder, shade } from './builder';

type Finish = 'enamel' | 'joinery' | 'brick' | 'fluted';
const finishes: Record<string, Finish | undefined> = {
  burger: 'enamel', icecream: 'enamel', supermarket: 'joinery', coffee: 'joinery', pizza: 'brick', bakery: 'brick', fashion: 'fluted',
};

function mix(a: number, b: number, amount: number) {
  return new THREE.Color(a).lerp(new THREE.Color(b), amount).getHex();
}

export function storefrontPalette(id: string, theme: ThemeDef) {
  const finish = finishes[id];
  if (!finish) return;
  const accent = theme.wallTrim;
  switch (finish) {
    case 'enamel': return { finish, field: mix(0xfff2cd, theme.wall, 0.35), cap: 0xe1e1d7, rail: accent, frame: 0x83908e };
    case 'joinery': return { finish, field: mix(accent, 0x65877d, 0.25), cap: 0xc49968, rail: shade(accent, -0.25), frame: shade(accent, -0.15) };
    case 'brick': return { finish, field: mix(id === 'bakery' ? 0xb57556 : 0x995a41, accent, 0.09), cap: 0xe3cfac, rail: 0xb09a7c, frame: shade(accent, -0.24) };
    case 'fluted': return { finish, field: mix(0xe2cfb5, theme.wall, 0.25), cap: 0xf4e7ce, rail: 0xb0925e, frame: mix(accent, 0x594648, 0.56) };
  }
}
export type StorefrontPalette = NonNullable<ReturnType<typeof storefrontPalette>>;

/** Local metres, viewed straight on. One baked strip wraps all the street-facing walls. */
export function paintStorefront(ctx: CanvasRenderingContext2D, width: number, height: number, p: StorefrontPalette) {
  function fill(x: number, y: number, w: number, h: number, color: number) {
    ctx.fillStyle = '#' + color.toString(16).padStart(6, '0');
    ctx.fillRect(x, y, w, h);
  }
  fill(0, 0, width, height, p.field);
  switch (p.finish) {
    case 'enamel':
    case 'brick': {
      const brick = p.finish === 'brick';
      const length = brick ? 0.71 : 0.57, course = brick ? 0.255 : 0.29;
      fill(0, 0, width, height, brick ? 0xd8c6ab : 0xcac8b7);
      for (let row = 0; row * course < height; row++) {
        const stagger = row % 2 ? length / 2 : 0;
        for (let i = 0; i * length - stagger < width; i++) {
          const x = i * length - stagger, y = row * course;
          const variation = ((i * 17 + row * 23 + (i % 4) * row) % 11) / 10 - 0.5;
          fill(x + 0.016, y + 0.018, length - 0.032, course - 0.036, shade(p.field, variation * (brick ? 0.22 : 0.055)));
          fill(x + 0.023, y + course - 0.044, length - 0.046, 0.024, mix(p.field, p.cap, brick ? 0.24 : 0.46));
        }
      }
      if (!brick) {
        fill(0, 0.39, width, 0.115, p.rail);
        fill(0, 0.54, width, 0.048, shade(p.rail, -0.16));
      }
      break;
    }
    case 'joinery': {
      const panel = 1.29;
      fill(0, 0.67, width, height - 0.67, mix(p.field, 0xe9e4ce, 0.80));
      for (let x = 0; x < width; x += panel) {
        fill(x + 0.075, 0.12, panel - 0.15, 0.46, shade(p.field, -0.36));
        fill(x + 0.104, 0.143, panel - 0.208, 0.405, shade(p.field, 0.11));
        fill(x + 0.144, 0.18, panel - 0.288, 0.328, shade(p.field, -0.09));
      }
      fill(0, 0.63, width, 0.067, p.rail);
      fill(0, 0.697, width, 0.04, p.cap);
      break;
    }
    case 'fluted': {
      const spacing = 0.22;
      const flute = ctx.createLinearGradient(0, 0, spacing, 0);
      for (const [offset, tint] of [[0, -0.01], [0.20, 0.04], [0.35, -0.03], [0.69, -0.29], [0.83, -0.11], [1, -0.01]]) {
        flute.addColorStop(offset, '#' + shade(p.field, tint).toString(16).padStart(6, '0'));
      }
      ctx.save();
      for (let x = 0; x < width; x += spacing) {
        ctx.fillStyle = flute;
        ctx.fillRect(0, 0.12, spacing + 0.006, height - 0.12);
        ctx.translate(spacing, 0);
      }
      ctx.restore();
      break;
    }
  }
  const base = p.finish === 'brick' ? p.rail : shade(p.frame, -0.15);
  fill(0, 0, width, 0.095, base);
  fill(0, 0.095, width, 0.03, mix(base, p.cap, 0.47));
}

/** Coping and its projecting lower edge are visible even almost directly overhead. */
export function storefrontCoping(b: Builder, x: number, y: number, z: number, w: number, d: number, p: StorefrontPalette) {
  b.box(w, 0.044, d, p.rail, x, y, z);
  const alongX = w >= d, length = Math.max(w, d);
  const unit = p.finish === 'joinery' ? 3.1 : p.finish === 'fluted' ? 1.6 : 0.92;
  const count = Math.max(1, Math.round(length / unit));
  const step = (length + 0.026) / count;
  const joint = count === 1 ? 0 : p.finish === 'joinery' ? 0.026 : 0.033;
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * step;
    const cap = i % 3 === 1 ? shade(p.cap, -0.045) : p.cap;
    b.box(alongX ? step - joint : w + 0.026, 0.077, alongX ? d + 0.026 : step - joint,
      cap, x + (alongX ? offset : 0), y + 0.044, z + (alongX ? 0 : offset));
  }
}

export function storefrontPier(b: Builder, x: number, z: number, height: number, p: StorefrontPalette) {
  const face = p.finish === 'brick' || p.finish === 'fluted' ? p.cap : p.field;
  b.box(0.48, 0.16, 0.48, p.rail, x, 0, z);
  if (p.finish === 'brick') {
    const courses = Math.ceil((height - 0.28) / 0.37);
    const step = (height - 0.28) / courses;
    b.box(0.416, height - 0.28, 0.416, p.rail, x, 0.16, z);
    for (let i = 0; i < courses; i++) b.box(0.44, step - 0.018, 0.44, face, x, 0.16 + i * step, z);
  } else {
    b.box(0.435, height - 0.28, 0.435, face, x, 0.16, z, { r: 0.023 });
  }
  storefrontCoping(b, x, height - 0.12, z, 0.485, 0.485, p);
}
