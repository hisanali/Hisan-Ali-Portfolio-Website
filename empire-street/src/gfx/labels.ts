import * as THREE from 'three';
import type { ItemKind } from '../config/types';
import { formatCash } from '../config/economy';

// Canvas-drawn textures: pay pads, order bubbles and shop signs.

const FONT = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", "Trebuchet MS", system-ui, sans-serif';

export function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export type BubbleKind = ItemKind | 'angry' | 'happy' | 'stale' | 'bolt' | 'trend' | 'zzz' | 'wrench' | 'express' | 'plane';

export function drawItemIcon(ctx: CanvasRenderingContext2D, kind: BubbleKind | 'vip', cx: number, cy: number, s: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s / 100, s / 100);
  ctx.lineJoin = 'round';
  switch (kind) {
    case 'burger':
      ctx.fillStyle = '#e09a45';
      ctx.beginPath(); ctx.arc(0, -8, 42, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6cc04a'; rounded(ctx, -46, -8, 92, 10, 5); ctx.fill();
      ctx.fillStyle = '#ffc93c'; rounded(ctx, -44, 1, 88, 8, 3); ctx.fill();
      ctx.fillStyle = '#6b3a1e'; rounded(ctx, -44, 9, 88, 16, 7); ctx.fill();
      ctx.fillStyle = '#d98b3a'; rounded(ctx, -42, 26, 84, 18, 9); ctx.fill();
      break;
    case 'coffee':
      ctx.fillStyle = '#fdfaf3';
      ctx.beginPath(); ctx.moveTo(-32, -30); ctx.lineTo(32, -30); ctx.lineTo(24, 44); ctx.lineTo(-24, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2f7d67';
      ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(30, -8); ctx.lineTo(27, 22); ctx.lineTo(-27, 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4a3628'; rounded(ctx, -37, -44, 74, 16, 6); ctx.fill();
      break;
    case 'croissant':
      ctx.strokeStyle = '#d68f38'; ctx.lineWidth = 30; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 26, 40, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
      ctx.strokeStyle = '#e9b25c'; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.arc(0, 26, 44, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
      break;
    case 'beans':
      ctx.fillStyle = '#7a4a2a';
      ctx.beginPath(); ctx.ellipse(0, 0, 28, 40, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3d2413'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-10, -30); ctx.quadraticCurveTo(14, 0, 6, 34); ctx.stroke();
      break;
    case 'dough':
      ctx.fillStyle = '#f3e2c0'; ctx.beginPath(); ctx.ellipse(0, 6, 44, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fbf3df'; ctx.beginPath(); ctx.ellipse(-10, -4, 20, 11, -0.3, 0, Math.PI * 2); ctx.fill();
      break;
    case 'pizza':
      ctx.fillStyle = '#d9a05b'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c8402f';
      for (const [x, y] of [[14, -12], [-16, -8], [-6, 18], [18, 14]]) { ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill(); }
      break;
    case 'bread':
      ctx.fillStyle = '#c98a45'; rounded(ctx, -46, -24, 92, 52, 26); ctx.fill();
      ctx.strokeStyle = '#f0d39a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (const x of [-22, 0, 22]) { ctx.beginPath(); ctx.moveTo(x - 6, -12); ctx.lineTo(x + 6, 8); ctx.stroke(); }
      break;
    case 'donut':
      ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(0, 2, 27, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#f28ab2'; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(0, -1, 27, 0, Math.PI * 2); ctx.stroke();
      break;
    case 'produce':
      ctx.fillStyle = '#e24a3b'; ctx.beginPath(); ctx.arc(0, 6, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f7826f'; ctx.beginPath(); ctx.ellipse(-14, -8, 10, 14, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4fa63a';
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(-22, -44); ctx.lineTo(-6, -26); ctx.lineTo(0, -48); ctx.lineTo(6, -26); ctx.lineTo(22, -44); ctx.closePath(); ctx.fill();
      break;
    case 'milk':
      ctx.fillStyle = '#fdfdf8';
      ctx.beginPath(); ctx.moveTo(-26, 44); ctx.lineTo(-26, -18); ctx.lineTo(-12, -40); ctx.lineTo(12, -40); ctx.lineTo(26, -18); ctx.lineTo(26, 44); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#c9d2e0'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#4c8df6'; ctx.fillRect(-26, 0, 52, 22);
      ctx.fillStyle = '#c9d2e0'; rounded(ctx, -14, -48, 28, 10, 3); ctx.fill();
      break;
    case 'snack':
      ctx.fillStyle = '#f28a2e'; rounded(ctx, -34, -42, 68, 84, 10); ctx.fill();
      ctx.fillStyle = '#d96a1a'; ctx.fillRect(-34, -42, 68, 10); ctx.fillRect(-34, 32, 68, 10);
      ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 15, -0.3, 0, Math.PI * 2); ctx.fill();
      break;
    case 'icecream':
      ctx.fillStyle = '#d9a05b';
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.lineTo(0, 48); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f7a8c4'; ctx.beginPath(); ctx.arc(0, -8, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fdf3dc'; ctx.beginPath(); ctx.arc(2, -32, 18, 0, Math.PI * 2); ctx.fill();
      break;
    case 'shake':
      ctx.fillStyle = '#f9d7e3';
      ctx.beginPath(); ctx.moveTo(-28, -18); ctx.lineTo(28, -18); ctx.lineTo(20, 46); ctx.lineTo(-20, 46); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f28ab2';
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(23, 24); ctx.lineTo(-23, 24); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.beginPath(); ctx.arc(0, -18, 28, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#4c8df6'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(6, -30); ctx.lineTo(18, -50); ctx.stroke();
      break;
    case 'soap':
      ctx.fillStyle = '#4c8df6';
      ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(30, -6); ctx.lineTo(23, 44); ctx.lineTo(-23, 44); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#2f6fd0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -8, 30, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      for (const [x, y, r] of [[-14, -12, 14], [8, -16, 16], [22, -4, 10], [-2, -28, 10]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
      break;
    case 'fuel':
      ctx.fillStyle = '#d9412f'; rounded(ctx, -36, -26, 72, 70, 10); ctx.fill();
      ctx.fillStyle = '#b8301f'; ctx.fillRect(-22, -44, 34, 12); ctx.fillRect(-28, -44, 10, 22);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(18, -40, 14, 16);
      ctx.strokeStyle = '#b8301f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, -8); ctx.lineTo(20, 28); ctx.moveTo(20, -8); ctx.lineTo(-20, 28); ctx.stroke();
      break;
    case 'oil':
      ctx.fillStyle = '#3a4250'; rounded(ctx, -30, -18, 60, 62, 10); ctx.fill();
      ctx.fillRect(2, -36, 20, 20);
      ctx.fillStyle = '#d9412f'; ctx.fillRect(0, -46, 24, 12);
      ctx.fillStyle = '#ffc23d'; ctx.fillRect(-30, 2, 60, 26);
      ctx.fillStyle = '#3a4250'; ctx.beginPath(); ctx.moveTo(0, 5); ctx.quadraticCurveTo(12, 18, 0, 25); ctx.quadraticCurveTo(-12, 18, 0, 5); ctx.fill();
      break;
    case 'tee':
      ctx.fillStyle = '#2bb3a3';
      ctx.beginPath(); ctx.moveTo(-18, -40); ctx.lineTo(-46, -22); ctx.lineTo(-34, -2); ctx.lineTo(-24, -8); ctx.lineTo(-24, 42); ctx.lineTo(24, 42);
      ctx.lineTo(24, -8); ctx.lineTo(34, -2); ctx.lineTo(46, -22); ctx.lineTo(18, -40); ctx.quadraticCurveTo(0, -24, -18, -40); ctx.fill();
      break;
    case 'jeans':
      ctx.fillStyle = '#3b5ba5';
      ctx.beginPath(); ctx.moveTo(-28, -44); ctx.lineTo(28, -44); ctx.lineTo(32, 44); ctx.lineTo(8, 44); ctx.lineTo(0, -10); ctx.lineTo(-8, 44); ctx.lineTo(-32, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2c4580'; ctx.fillRect(-28, -44, 56, 10);
      ctx.fillStyle = '#c9a26b'; ctx.fillRect(12, -30, 12, 9);
      break;
    case 'sneakers':
      ctx.fillStyle = '#f28a2e';
      ctx.beginPath(); ctx.moveTo(-44, 18); ctx.lineTo(-44, -18); ctx.quadraticCurveTo(-30, -26, -22, -10); ctx.lineTo(8, -6); ctx.quadraticCurveTo(44, 0, 46, 18); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; rounded(ctx, -46, 16, 94, 14, 6); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(-10, 8); ctx.moveTo(-4, -5); ctx.lineTo(2, 8); ctx.stroke();
      break;
    case 'parts':
      ctx.fillStyle = '#2f9e5b'; rounded(ctx, -36, -36, 72, 72, 8); ctx.fill();
      ctx.fillStyle = '#22262e'; rounded(ctx, -18, -18, 36, 36, 4); ctx.fill();
      ctx.strokeStyle = '#ffc23d'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (const v of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(v, -44); ctx.lineTo(v, -34); ctx.moveTo(v, 34); ctx.lineTo(v, 44); ctx.moveTo(-44, v); ctx.lineTo(-34, v); ctx.moveTo(34, v); ctx.lineTo(44, v); ctx.stroke(); }
      break;
    case 'phone':
      ctx.fillStyle = '#22262e'; rounded(ctx, -26, -46, 52, 92, 10); ctx.fill();
      ctx.fillStyle = '#7ee0ff'; rounded(ctx, -20, -38, 40, 68, 5); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.beginPath(); ctx.arc(0, 38, 4, 0, Math.PI * 2); ctx.fill();
      break;
    case 'laptop':
      ctx.fillStyle = '#22262e'; rounded(ctx, -36, -36, 72, 50, 6); ctx.fill();
      ctx.fillStyle = '#7ee0ff'; ctx.fillRect(-30, -30, 60, 38);
      ctx.fillStyle = '#cfd6dd'; ctx.beginPath(); ctx.moveTo(-36, 16); ctx.lineTo(36, 16); ctx.lineTo(48, 36); ctx.lineTo(-48, 36); ctx.closePath(); ctx.fill();
      break;
    case 'ticket':
      ctx.fillStyle = '#ffd166'; rounded(ctx, -44, -24, 88, 48, 8); ctx.fill();
      ctx.fillStyle = '#b3263a'; ctx.fillRect(-44, -24, 22, 48);
      ctx.fillStyle = '#b3263a';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16; const a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(12 + Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      break;
    case 'popcorn':
      ctx.fillStyle = '#fff3c4';
      for (const [x, y, r] of [[-18, -22, 16], [2, -30, 17], [20, -20, 15], [-4, -14, 16]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#fdfdf8'; ctx.beginPath(); ctx.moveTo(-32, -12); ctx.lineTo(32, -12); ctx.lineTo(22, 44); ctx.lineTo(-22, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d9412f';
      for (const x of [-24, 0, 24]) { ctx.beginPath(); ctx.moveTo(x - 6, -12); ctx.lineTo(x + 6, -12); ctx.lineTo(x * 0.7 + 4, 44); ctx.lineTo(x * 0.7 - 4, 44); ctx.closePath(); ctx.fill(); }
      break;
    case 'soda':
      ctx.fillStyle = '#4c8df6'; ctx.fillRect(4, -48, 7, 30);
      ctx.fillStyle = '#fdfdf8'; rounded(ctx, -30, -24, 60, 12, 5); ctx.fill();
      ctx.fillStyle = '#e24a3b'; ctx.beginPath(); ctx.moveTo(-26, -12); ctx.lineTo(26, -12); ctx.lineTo(18, 44); ctx.lineTo(-18, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.fillRect(-23, 6, 46, 14);
      break;
    case 'towel':
      ctx.fillStyle = '#fdfdf8'; rounded(ctx, -42, -26, 84, 54, 14); ctx.fill();
      ctx.fillStyle = '#12a3a8'; ctx.fillRect(-42, 2, 84, 12);
      ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(34, -8); ctx.stroke();
      break;
    case 'smoothie':
      ctx.fillStyle = '#f28a2e'; ctx.fillRect(2, -48, 7, 30);
      ctx.fillStyle = '#e9f4fb'; ctx.beginPath(); ctx.arc(0, -16, 27, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#8fd16a'; ctx.beginPath(); ctx.moveTo(-27, -16); ctx.lineTo(27, -16); ctx.lineTo(19, 44); ctx.lineTo(-19, 44); ctx.closePath(); ctx.fill();
      break;
    case 'water':
      ctx.fillStyle = '#4c8df6'; rounded(ctx, -10, -48, 20, 12, 3); ctx.fill();
      ctx.fillStyle = '#9fd4f2'; ctx.beginPath(); ctx.moveTo(-8, -36); ctx.lineTo(8, -36); ctx.lineTo(20, -18); ctx.lineTo(20, 38); ctx.quadraticCurveTo(20, 46, 12, 46); ctx.lineTo(-12, 46); ctx.quadraticCurveTo(-20, 46, -20, 38); ctx.lineTo(-20, -18); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.fillRect(-20, -4, 40, 22);
      break;
    case 'timber':
      for (const [x, y] of [[-20, 14], [20, 14], [0, -18]]) {
        ctx.fillStyle = '#8a5c36'; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e2c08d'; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#c79a5e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
      }
      break;
    case 'plank':
      ctx.fillStyle = '#d9b27a'; rounded(ctx, -46, -22, 86, 20, 4); ctx.fill();
      ctx.fillStyle = '#e2c08d'; rounded(ctx, -40, 2, 86, 20, 4); ctx.fill();
      ctx.strokeStyle = '#b98a50'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-36, -12); ctx.lineTo(28, -12); ctx.moveTo(-30, 12); ctx.lineTo(34, 12); ctx.stroke();
      break;
    case 'chair':
      ctx.fillStyle = '#8a5c36'; rounded(ctx, -26, -46, 14, 56, 5); ctx.fill();
      rounded(ctx, -26, -46, 46, 12, 5); ctx.fill();
      ctx.fillStyle = '#b3563a'; rounded(ctx, -28, 0, 60, 16, 6); ctx.fill();
      ctx.fillStyle = '#6b4a2e'; ctx.fillRect(-24, 16, 9, 30); ctx.fillRect(19, 16, 9, 30);
      break;
    case 'sidetable':
      ctx.fillStyle = '#b9824f'; rounded(ctx, -46, -22, 92, 18, 6); ctx.fill();
      ctx.fillStyle = '#6b4a2e'; ctx.fillRect(-38, -4, 10, 46); ctx.fillRect(28, -4, 10, 46);
      ctx.fillStyle = '#8a5c36'; ctx.fillRect(-28, 8, 56, 8);
      break;
    case 'sofa':
      ctx.fillStyle = '#4f7396'; rounded(ctx, -36, -34, 72, 44, 12); ctx.fill();
      ctx.fillStyle = '#456685'; rounded(ctx, -48, -10, 22, 44, 9); ctx.fill(); rounded(ctx, 26, -10, 22, 44, 9); ctx.fill();
      ctx.fillStyle = '#7fa3c4'; rounded(ctx, -26, 2, 25, 24, 6); ctx.fill(); rounded(ctx, 1, 2, 25, 24, 6); ctx.fill();
      ctx.fillStyle = '#3b2c22'; ctx.fillRect(-40, 34, 10, 10); ctx.fillRect(30, 34, 10, 10);
      break;
    case 'keycard':
      ctx.fillStyle = '#2c2238'; rounded(ctx, -44, -28, 88, 56, 9); ctx.fill();
      ctx.fillStyle = '#e2b857'; ctx.fillRect(-44, -16, 88, 12);
      ctx.fillStyle = '#f1d27a'; rounded(ctx, -32, 4, 22, 16, 4); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.fillRect(2, 8, 30, 5); ctx.fillRect(2, 17, 20, 5);
      break;
    case 'tray':
      ctx.fillStyle = '#cfd6dd'; rounded(ctx, -46, 18, 92, 12, 6); ctx.fill();
      ctx.fillStyle = '#e6ebf0'; ctx.beginPath(); ctx.arc(0, 18, 36, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fdfdf8'; ctx.beginPath(); ctx.arc(-12, 4, 10, Math.PI * 1.1, Math.PI * 1.6); ctx.lineTo(-12, 4); ctx.fill();
      ctx.fillStyle = '#e2b857'; ctx.beginPath(); ctx.arc(0, -22, 7, 0, Math.PI * 2); ctx.fill();
      break;
    case 'bottle':
      ctx.fillStyle = '#e2b857'; rounded(ctx, -8, -48, 16, 22, 4); ctx.fill();
      ctx.fillStyle = '#1f5a3c'; ctx.beginPath(); ctx.moveTo(-7, -28); ctx.lineTo(7, -28); ctx.lineTo(19, -4); ctx.lineTo(19, 40); ctx.quadraticCurveTo(19, 47, 12, 47); ctx.lineTo(-12, 47); ctx.quadraticCurveTo(-19, 47, -19, 40); ctx.lineTo(-19, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#faf3e3'; ctx.fillRect(-19, 6, 38, 22);
      break;
    case 'coil':
      ctx.fillStyle = '#b5bec8'; ctx.beginPath(); ctx.arc(0, 4, 38, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8d99a6'; ctx.lineWidth = 3;
      for (const r of [30, 22]) { ctx.beginPath(); ctx.arc(0, 4, r, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = '#5a6472'; ctx.beginPath(); ctx.arc(0, 4, 13, 0, Math.PI * 2); ctx.fill();
      break;
    case 'panel':
      ctx.fillStyle = '#b5bec8'; rounded(ctx, -40, -4, 86, 22, 3); ctx.fill();
      ctx.fillStyle = '#c9d1da'; rounded(ctx, -46, -22, 86, 22, 3); ctx.fill();
      ctx.fillStyle = '#e6ebf0'; ctx.fillRect(-40, -18, 60, 4);
      break;
    case 'gearbox':
      ctx.fillStyle = '#3c5a78'; rounded(ctx, -42, -26, 70, 56, 8); ctx.fill();
      ctx.fillStyle = '#f2a51e'; ctx.beginPath(); ctx.arc(30, 2, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d5dbe2'; ctx.beginPath(); ctx.arc(30, 2, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b3e52'; ctx.fillRect(-30, -38, 14, 12); ctx.fillRect(-6, -38, 14, 12);
      break;
    case 'appliance':
      ctx.fillStyle = '#fbf8f2'; rounded(ctx, -34, -42, 68, 86, 8); ctx.fill();
      ctx.strokeStyle = '#c3cad2'; ctx.lineWidth = 3; rounded(ctx, -34, -42, 68, 86, 8); ctx.stroke();
      ctx.fillStyle = '#d5dbe2'; ctx.fillRect(-34, -30, 68, 4);
      ctx.fillStyle = '#9aa4b0'; ctx.beginPath(); ctx.arc(0, 10, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a3a4c'; ctx.beginPath(); ctx.arc(0, 10, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4c8df6'; ctx.beginPath(); ctx.arc(22, -36, 4, 0, Math.PI * 2); ctx.fill();
      break;
    case 'robot':
      ctx.fillStyle = '#3a3e4a'; rounded(ctx, -30, 32, 46, 12, 4); ctx.fill();
      ctx.strokeStyle = '#f2a51e'; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, 30); ctx.lineTo(4, -14); ctx.lineTo(34, -26); ctx.stroke();
      ctx.fillStyle = '#3a3e4a'; ctx.beginPath(); ctx.arc(4, -14, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(34, -34, 8, 22);
      break;
    case 'freight':
      ctx.fillStyle = '#b9824f'; ctx.fillRect(-44, 30, 88, 12);
      ctx.fillStyle = '#c9a26b'; rounded(ctx, -40, -36, 80, 66, 6); ctx.fill();
      ctx.fillStyle = 'rgba(232,238,242,0.7)'; rounded(ctx, -42, -38, 84, 70, 6); ctx.fill();
      ctx.fillStyle = '#1f6f78'; ctx.fillRect(-42, -6, 84, 10);
      break;
    case 'parcel':
      ctx.fillStyle = '#c9a26b'; rounded(ctx, -40, -28, 80, 58, 5); ctx.fill();
      ctx.fillStyle = '#e7d3a8'; ctx.fillRect(-8, -28, 16, 58);
      ctx.fillStyle = '#fdfdf8'; ctx.fillRect(14, 4, 20, 14);
      break;
    case 'handbag':
      ctx.strokeStyle = '#3b2c22'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -14, 20, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#1f7a5a'; rounded(ctx, -40, -16, 80, 58, 10); ctx.fill();
      ctx.fillStyle = '#17604a'; ctx.fillRect(-40, -16, 80, 16);
      ctx.fillStyle = '#d9a93c'; rounded(ctx, -9, -6, 18, 12, 3); ctx.fill();
      break;
    case 'perfume':
      ctx.fillStyle = '#d9a93c'; rounded(ctx, -8, -44, 16, 14, 3); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -46, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f0b8dc'; rounded(ctx, -30, -28, 60, 72, 14); ctx.fill();
      ctx.fillStyle = '#d77fbb'; rounded(ctx, -20, -10, 40, 40, 8); ctx.fill();
      break;
    case 'noodles':
      ctx.strokeStyle = '#b9824f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-4, -20); ctx.lineTo(18, -50); ctx.moveTo(6, -20); ctx.lineTo(28, -46); ctx.stroke();
      ctx.fillStyle = '#f2c46b'; ctx.beginPath(); ctx.ellipse(0, -20, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fdfaf3'; ctx.beginPath(); ctx.moveTo(-36, -18); ctx.lineTo(36, -18); ctx.lineTo(26, 44); ctx.lineTo(-26, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d9412f'; ctx.fillRect(-32, 4, 64, 14);
      break;
    case 'boba':
      ctx.fillStyle = '#1f7a5a'; ctx.fillRect(4, -50, 9, 32);
      ctx.fillStyle = '#fdfdf8'; rounded(ctx, -30, -24, 60, 10, 4); ctx.fill();
      ctx.fillStyle = '#e3c29a'; ctx.beginPath(); ctx.moveTo(-27, -14); ctx.lineTo(27, -14); ctx.lineTo(19, 44); ctx.lineTo(-19, 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2b1d16';
      for (const [x, y] of [[-10, 34], [2, 36], [13, 33], [-4, 26], [8, 25]]) { ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill(); }
      break;
    case 'token':
      ctx.fillStyle = '#c98a16'; ctx.beginPath(); ctx.ellipse(6, 22, 36, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2b731'; ctx.beginPath(); ctx.arc(0, -6, 36, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(0, -6, 25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c98a16';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 15; const a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(Math.cos(a) * r, -6 + Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      break;
    case 'boardingpass':
      ctx.fillStyle = '#fdfdf8'; rounded(ctx, -44, -26, 88, 52, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(40,40,60,0.25)'; ctx.lineWidth = 3; rounded(ctx, -44, -26, 88, 52, 7); ctx.stroke();
      ctx.fillStyle = '#2f6fb5'; ctx.fillRect(-44, -26, 24, 52);
      ctx.fillStyle = '#2b2d42'; ctx.fillRect(-12, -12, 44, 8); ctx.fillRect(-12, 4, 30, 6);
      ctx.fillStyle = '#f2b134'; ctx.fillRect(22, 4, 14, 6);
      break;
    case 'suitcase':
      ctx.strokeStyle = '#22262e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-12, -24); ctx.lineTo(-12, -36); ctx.lineTo(12, -36); ctx.lineTo(12, -24); ctx.stroke();
      ctx.fillStyle = '#2f4a6b'; rounded(ctx, -40, -26, 80, 64, 9); ctx.fill();
      ctx.fillStyle = '#22344d'; ctx.fillRect(-24, -26, 8, 64); ctx.fillRect(16, -26, 8, 64);
      ctx.fillStyle = '#f2b134'; ctx.fillRect(-40, 2, 80, 8);
      break;
    case 'souvenir':
      ctx.fillStyle = '#8a5c36'; rounded(ctx, -30, 22, 60, 20, 6); ctx.fill();
      ctx.fillStyle = '#cfe8f7'; ctx.beginPath(); ctx.arc(0, -8, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2f6fb5'; ctx.fillRect(-14, -24, 10, 36);
      ctx.fillStyle = '#e2507a'; ctx.fillRect(2, -12, 10, 24);
      ctx.fillStyle = '#ffffff'; for (const [x, y] of [[-20, -22], [16, -26], [20, 0], [-22, 4]]) { ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }
      break;
    case 'chocolate':
      ctx.fillStyle = '#5a3420'; rounded(ctx, -42, -26, 84, 54, 8); ctx.fill();
      ctx.fillStyle = '#d9a93c'; ctx.fillRect(-42, -4, 84, 10); ctx.fillRect(-5, -26, 10, 54);
      ctx.beginPath(); ctx.ellipse(-10, -30, 12, 7, -0.5, 0, Math.PI * 2); ctx.ellipse(10, -30, 12, 7, 0.5, 0, Math.PI * 2); ctx.fill();
      break;
    case 'plane':
      ctx.fillStyle = '#2f6fb5'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.save(); ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, -34); ctx.quadraticCurveTo(6, -30, 6, -20); ctx.lineTo(6, -6); ctx.lineTo(30, 8); ctx.lineTo(30, 14); ctx.lineTo(6, 6);
      ctx.lineTo(6, 22); ctx.lineTo(14, 29); ctx.lineTo(14, 33); ctx.lineTo(0, 29); ctx.lineTo(-14, 33); ctx.lineTo(-14, 29); ctx.lineTo(-6, 22);
      ctx.lineTo(-6, 6); ctx.lineTo(-30, 14); ctx.lineTo(-30, 8); ctx.lineTo(-6, -6); ctx.lineTo(-6, -20); ctx.quadraticCurveTo(-6, -30, 0, -34);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      break;
    case 'wrench':
      ctx.fillStyle = '#e8503a'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.rotate(-Math.PI / 4);
      ctx.fillStyle = '#ffffff'; rounded(ctx, -6, -8, 12, 42, 5); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -16, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8503a'; ctx.fillRect(-6, -34, 12, 16);
      ctx.restore();
      break;
    case 'zzz':
      ctx.fillStyle = '#5b3f8f'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-24, -4); ctx.lineTo(-4, -4); ctx.lineTo(-24, 22); ctx.lineTo(-4, 22); ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(6, -26); ctx.lineTo(22, -26); ctx.lineTo(6, -6); ctx.lineTo(22, -6); ctx.stroke();
      break;
    case 'trend':
      ctx.fillStyle = '#c2457a'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 13 : 31; const a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
      break;
    case 'wax':
      ctx.fillStyle = '#d98c12'; ctx.beginPath(); ctx.ellipse(0, 18, 40, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffb52e'; ctx.fillRect(-40, -8, 80, 26);
      ctx.beginPath(); ctx.ellipse(0, -8, 40, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.ellipse(0, -8, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(26, -40); ctx.lineTo(26, -24); ctx.moveTo(18, -32); ctx.lineTo(34, -32); ctx.stroke();
      break;
    case 'stale':
      ctx.fillStyle = '#f2a51e'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 33, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 0); ctx.lineTo(15, 9); ctx.stroke();
      break;
    case 'bolt':
    case 'express':
      ctx.fillStyle = '#ffc933'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b2d42';
      ctx.beginPath(); ctx.moveTo(8, -32); ctx.lineTo(-20, 6); ctx.lineTo(-2, 6); ctx.lineTo(-8, 32); ctx.lineTo(20, -6); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill();
      break;
    case 'angry':
      ctx.fillStyle = '#ef5350'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-26, -18); ctx.lineTo(-8, -8); ctx.moveTo(26, -18); ctx.lineTo(8, -8); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 30, 18, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      break;
    case 'happy':
      ctx.fillStyle = '#ff6b8b';
      ctx.beginPath();
      ctx.moveTo(0, 38); ctx.bezierCurveTo(-60, -4, -30, -52, 0, -20); ctx.bezierCurveTo(30, -52, 60, -4, 0, 38);
      ctx.fill();
      break;
    case 'vip':
      ctx.fillStyle = '#ffc933';
      ctx.beginPath(); ctx.moveTo(-40, 26); ctx.lineTo(-44, -24); ctx.lineTo(-18, 0); ctx.lineTo(0, -34); ctx.lineTo(18, 0); ctx.lineTo(44, -24); ctx.lineTo(40, 26); ctx.closePath(); ctx.fill();
      break;
    default:
      ctx.fillStyle = '#4fbf6b'; rounded(ctx, -40, -22, 80, 44, 8); ctx.fill();
  }
  ctx.restore();
}

const bubbleCache = new Map<string, THREE.Texture>();

/** Speech bubble with a product icon and a count ("burger x2"). */
export function bubbleTexture(kind: BubbleKind, count: number, vip = false): THREE.Texture {
  const key = `${kind}:${count}:${vip}`;
  const hit = bubbleCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = vip || kind === 'express' ? '#fff4c9' : kind === 'plane' ? '#e8f1fb' : '#ffffff';
  ctx.strokeStyle = vip || kind === 'express' ? '#f0b400' : kind === 'plane' ? '#2f6fb5' : 'rgba(40,40,60,0.18)';
  ctx.lineWidth = 5;
  rounded(ctx, 6, 6, 180, 94, 34);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(82, 98); ctx.lineTo(96, 122); ctx.lineTo(110, 98); ctx.closePath(); ctx.fill();
  if (kind === 'angry' || kind === 'happy' || kind === 'stale' || kind === 'bolt' || kind === 'trend' || kind === 'zzz' || kind === 'wrench') {
    drawItemIcon(ctx, kind, 96, 53, 74);
  } else {
    drawItemIcon(ctx, kind, 62, 53, 66);
    ctx.fillStyle = '#2b2d42';
    ctx.font = `800 50px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const timer = kind === 'express' || kind === 'plane';
    ctx.fillText(timer ? `${count}s` : String(count), timer ? 132 : 136, 57);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  bubbleCache.set(key, tex);
  return tex;
}

export class PadLabel {
  canvas = document.createElement('canvas');
  texture: THREE.CanvasTexture;
  private last = '';

  constructor(private label: string, private cost: number) {
    this.canvas.width = 256;
    this.canvas.height = 256;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.draw(0);
  }

  draw(paid: number) {
    const remaining = Math.max(0, this.cost - paid);
    const frac = this.cost > 0 ? Math.min(1, paid / this.cost) : 1;
    const key = `${formatCash(remaining)}|${Math.round(frac * 40)}`;
    if (key === this.last) return;
    this.last = key;
    const ctx = this.canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 256, 256);
    rounded(ctx, 10, 10, 236, 236, 40);
    ctx.fillStyle = 'rgba(38, 44, 66, 0.5)';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(84, 214, 124, 0.85)';
    ctx.fillRect(0, 256 - 256 * frac, 256, 256 * frac);
    ctx.restore();
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#ffffff';
    ctx.setLineDash([34, 16]);
    rounded(ctx, 10, 10, 236, 236, 40);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 6;
    const words = this.label.toUpperCase().split(' ');
    const lines: string[] = [];
    let line = '';
    for (const w of words) {
      if ((line + ' ' + w).trim().length > 11 && line) { lines.push(line); line = w; } else line = (line + ' ' + w).trim();
    }
    if (line) lines.push(line);
    ctx.font = `800 ${lines.length > 2 ? 27 : 31}px ${FONT}`;
    const top = lines.length > 2 ? 52 : 66;
    lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, 128, top + i * 32));
    ctx.font = `800 52px ${FONT}`;
    const text = formatCash(remaining);
    ctx.fillStyle = '#fffbe0';
    ctx.fillText(text, 128, 178);
    ctx.shadowBlur = 0;
    this.texture.needsUpdate = true;
  }

  dispose() { this.texture.dispose(); }
}

export function signTexture(text: string, bg: string, fg: string, sub?: string): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  rounded(ctx, 0, 0, 512, 128, 26);
  ctx.fill();
  ctx.strokeStyle = fg;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 5;
  rounded(ctx, 10, 10, 492, 108, 18);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let size = sub ? 58 : 70;
  ctx.font = `800 ${size}px ${FONT}`;
  while (ctx.measureText(text).width > 450 && size > 24) { size -= 4; ctx.font = `800 ${size}px ${FONT}`; }
  ctx.fillText(text, 256, sub ? 52 : 68);
  if (sub) {
    ctx.font = `700 26px ${FONT}`;
    ctx.globalAlpha = 0.9;
    ctx.fillText(sub, 256, 98);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function signMesh(text: string, bg: string, fg: string, w: number, h: number, sub?: string): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({ map: signTexture(text, bg, fg, sub), transparent: true });
  mat.userData.ownTexture = true;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

/** Immediate-mode speech bubbles: call begin(), draw() for each visible bubble, then end(). */
export class Bubbles {
  recording: Parameters<Bubbles['draw']>[] | null = null;
  private sprites: THREE.Sprite[] = [];
  private used = 0;

  constructor(private scene: THREE.Scene) {}

  begin() { this.used = 0; }

  draw(x: number, y: number, z: number, kind: BubbleKind, count: number, vip = false, scale = 1) {
    this.recording?.push([x, y, z, kind, count, vip, scale]);
    let sp = this.sprites[this.used];
    if (!sp) {
      sp = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true }));
      sp.renderOrder = 20;
      this.sprites.push(sp);
      this.scene.add(sp);
    }
    this.used++;
    const mat = sp.material;
    const tex = bubbleTexture(kind, count, vip);
    if (mat.map !== tex) { mat.map = tex; mat.needsUpdate = true; }
    sp.position.set(x, y, z);
    sp.scale.set(1.35 * scale, 0.9 * scale, 1);
    sp.visible = true;
  }

  end() {
    for (let i = this.used; i < this.sprites.length; i++) this.sprites[i].visible = false;
  }
}
