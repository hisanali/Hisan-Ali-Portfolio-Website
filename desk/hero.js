/* Home hero: the portrait assembles from the page's own dot grid, sheds dots in a light wind,
   and breaks into dots under the pointer. Plain WebGL2, no library. */
(() => {
  const root = document.querySelector('[data-hq]'); if (!root) return;
  /* websites circle the portrait: each card rides a tilted ring, passing behind the shoulders and across the chest */
  const orbit = root.querySelector('[data-hq-orbit]');
  if (orbit) {
    const fig = orbit.parentElement, cards = [...orbit.querySelectorAll('a')], n = cards.length, TAU = Math.PI * 2;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    const born = performance.now();
    let W = 0, H = 0, rx = 0, angle = .5, speed = 1, held = false, seen = true, last = 0, frame = 0;
    /* the ring the cards ride on, as two dotted halves: one behind the portrait, one in front */
    const lines = [0, 3].map((z) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), path = document.createElementNS(svg.namespaceURI, 'path');
      svg.setAttribute('class', 'hq-path'); svg.setAttribute('aria-hidden', 'true'); svg.style.zIndex = z; svg.appendChild(path); orbit.appendChild(svg);
      return [svg, path];
    });
    const spot = (a, open) => { const sin = Math.sin(a), cos = Math.cos(a); return [sin * rx * open, H * .5 + cos * H * .14 * open + sin * dir * W * .07 * open, sin, cos]; };
    const measure = () => {
      const box = fig.getBoundingClientRect(), wide = root.getBoundingClientRect();
      W = box.width; H = box.height;
      const room = Math.min(box.left + W / 2 - wide.left, wide.right - box.left - W / 2) - W * .42 * .8 / 2 - 6;
      rx = Math.max(W * .4, Math.min(W * .66, room));
      lines.forEach(([, path], half) => {
        let d = '';
        for (let k = 0; k <= 40; k++) { const [x, y] = spot((half ? -.5 : .5) * Math.PI + k / 40 * Math.PI, 1); d += (k ? 'L' : 'M') + (W / 2 + x).toFixed(1) + ' ' + y.toFixed(1); }
        path.setAttribute('d', d);
      });
    };
    const place = (open) => {
      for (let i = 0; i < n; i++) {
        const [x, y, sin, cos] = spot(angle + i / n * TAU, open), depth = (cos + 1) / 2;
        const card = cards[i];
        card.style.transform = `perspective(1100px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${(-sin * 32).toFixed(1)}deg) scale(${((.46 + .54 * depth) * (.6 + .4 * open)).toFixed(3)})`;
        card.style.zIndex = cos > 0 ? 4 : 0;
        card.style.opacity = open.toFixed(2);
        card.style.pointerEvents = open > .9 && depth > .22 ? 'auto' : 'none';
        card.style.setProperty('--shade', ((1 - depth) * .42).toFixed(2));
      }
      lines[0][0].style.opacity = lines[1][0].style.opacity = open.toFixed(2);
    };
    const tick = (now) => {
      frame = 0;
      const gap = Math.min(now - (last || now), 400), dt = Math.min(gap, 60); last = now;
      const t = Math.min(Math.max((now - born - 2500) / 1500, 0), 1), open = 1 - Math.pow(1 - t, 3);
      speed += ((held ? 0 : 1) - speed) * (1 - Math.exp(-gap / 170));
      if (held && speed < .004) speed = 0;
      angle = (angle + dt * TAU / 34000 * speed * dir) % TAU;
      place(open);
      if (seen && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const run = () => { if (!still && !frame && seen && !document.hidden) { last = 0; frame = requestAnimationFrame(tick); } };
    measure();
    if (still) place(1); else run();
    new ResizeObserver(() => { measure(); if (still) place(1); }).observe(root);
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; run(); }, { rootMargin: '80px' }).observe(root);
    document.addEventListener('visibilitychange', run);
    orbit.addEventListener('pointerover', () => { held = true; });
    orbit.addEventListener('pointerout', () => { held = false; });
    orbit.addEventListener('focusin', () => { held = true; });
    orbit.addEventListener('focusout', () => { held = false; });
  }
  const canvas = root.querySelector('canvas'), img = root.querySelector('[data-hq-photo]'), note = root.querySelector('[data-hq-note]');
  if (!canvas || !img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fail = () => { root.classList.remove('is-live'); root.classList.add('hq-nogl'); };
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return fail();

  const VS_P = `#version 300 es
  precision highp float;
  in vec2 aTarget; in vec2 aStart; in vec4 aRand; in vec3 aColor; in float aKind;
  uniform vec2 uRes, uMouse; uniform vec4 uRect;
  uniform float uTime, uIntro, uDpr, uPitch, uForce, uRadius, uScroll, uShed, uReveal, uDir;
  uniform vec3 uDot, uInk, uBlue, uSun;
  out vec4 vColor;
  float ease(float t) { return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }
  void main() {
    vec2 target = uRect.xy + aTarget * uRect.zw;
    float wait = (uDir > 0. ? 1. - aStart.x / uRes.x : aStart.x / uRes.x) * .5 + aRand.x * .5;
    float e = ease(clamp((uIntro - wait) / 1.35, 0., 1.));
    vec2 dv = target - aStart;
    vec2 p = mix(aStart, target, e) + vec2(-dv.y, dv.x) * sin(e * 3.14159) * .3 * (aRand.y - .5);
    float size = mix(2.3, uPitch * 1.55, smoothstep(.15, .9, e));
    float alpha = 1.;
    vec3 col;
    float sc = smoothstep(0., 1., clamp(uScroll * 1.45 - aRand.x * .45, 0., 1.));
    if (aKind < .5) {
      col = mix(uDot, aColor, smoothstep(.1, .8, e));
      float k = uForce * (1. - smoothstep(uRadius * .3, uRadius, distance(target, uMouse)));
      vec2 dir = normalize(target - uMouse + vec2(.001));
      p += dir * k * uRadius * (.2 + .95 * aRand.z) + vec2(-dir.y, dir.x) * k * uRadius * .28 * sin(uTime * 1.7 + aRand.w * 6.283);
      p += vec2((aRand.z - .2) * .9 * uDir, -(.3 + aRand.w)) * sc * sc * uRes.y * .75;
      float seen = max(smoothstep(0., .2, k), smoothstep(0., .1, uScroll));
      alpha = mix(1., seen, uReveal) * (1. - smoothstep(.7, 1., sc));
      size *= 1. + k * .45 - sc * .45;
    } else {
      vec3 tint = aColor.r < .66 ? uInk : (aColor.r < .9 ? uBlue : uSun);
      col = mix(uDot, tint, smoothstep(.1, .8, e));
      float life = fract(uTime * .085 * (.55 + aRand.x) + aRand.w);
      vec2 wind = vec2(uDir, -.3 - .32 * aRand.y) * life * uRect.z * (.28 + .8 * aRand.z);
      wind += vec2(sin(life * 7. + aRand.x * 6.283), cos(life * 5. + aRand.y * 6.283)) * 10. * life;
      p += wind * uShed;
      alpha = mix(1., pow(1. - life, 1.5) * smoothstep(0., .05, life), uShed) * (1. - smoothstep(.05, .5, uScroll));
      size = mix(size, uPitch * 1.5 * (1. - .6 * life), uShed);
    }
    gl_Position = alpha < .004 ? vec4(2., 2., 2., 1.) : vec4((p / uRes * 2. - 1.) * vec2(1., -1.), 0., 1.);
    gl_PointSize = max(size * uDpr, 1.);
    vColor = vec4(col * alpha, alpha);
  }`;
  const FS_P = `#version 300 es
  precision mediump float; in vec4 vColor; out vec4 o;
  void main() { float a = smoothstep(.5, .36, length(gl_PointCoord - .5)); o = vColor * a; }`;
  const VS_Q = `#version 300 es
  precision highp float; in vec2 aPos; uniform vec2 uRes; uniform vec4 uRect; out vec2 vUv; out vec2 vPx;
  void main() { vUv = aPos; vPx = uRect.xy + aPos * uRect.zw; gl_Position = vec4((vPx / uRes * 2. - 1.) * vec2(1., -1.), 0., 1.); }`;
  const FS_Q = `#version 300 es
  precision mediump float; in vec2 vUv; in vec2 vPx; uniform sampler2D uTex, uLids; uniform vec2 uMouse; uniform vec4 uLidRect; uniform float uForce, uRadius, uScroll, uReveal, uBlink; out vec4 o;
  void main() {
    float hole = uForce * (1. - smoothstep(uRadius * .3, uRadius, distance(vPx, uMouse)));
    vec4 c = texture(uTex, vUv);
    /* a blink: the closed lids are a small strip laid over the eyes, wiped in from the top */
    vec2 l = (vUv - uLidRect.xy) / uLidRect.zw;
    if (uBlink > 0. && l.x > 0. && l.x < 1. && l.y > 0. && l.y < 1.) {
      vec4 lid = texture(uLids, l);
      float shut = clamp(uBlink * 2. - (l.y - .25) / .46, 0., 1.);
      c.rgb = c.rgb * (1. - shut * lid.a) + lid.rgb * shut * c.a;
    }
    o = c * uReveal * (1. - smoothstep(0., .85, hole)) * (1. - smoothstep(0., .12, uScroll));
  }`;
  const build = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  };
  const hex = (v, fallback) => { const m = /^#?([0-9a-f]{6})$/i.exec((v || '').trim()) || /^#?([0-9a-f]{6})$/i.exec(fallback); const n = parseInt(m[1], 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

  const start = () => {
    let points, quad;
    try { points = build(VS_P, FS_P); quad = build(VS_Q, FS_Q); } catch (err) { return fail(); }

    /* ---- sample the portrait into dots ---- */
    const SW = innerWidth < 760 ? 112 : 150, SH = Math.round(SW * img.naturalHeight / img.naturalWidth);
    const sample = document.createElement('canvas'); sample.width = SW; sample.height = SH;
    const sx = sample.getContext('2d', { willReadFrequently: true }); sx.drawImage(img, 0, 0, SW, SH);
    let px; try { px = sx.getImageData(0, 0, SW, SH).data; } catch (err) { return fail(); }
    const alphaAt = (x, y) => (x < 0 || y < 0 || x >= SW || y >= SH) ? 0 : px[(y * SW + x) * 4 + 3];
    const box = root.getBoundingClientRect();
    const GRID = 26, cols = Math.max(1, Math.floor(box.width / GRID)), rows = Math.max(1, Math.floor(box.height / GRID));
    const data = [], wide = box.width > 760, rtl = document.documentElement.dir === 'rtl', arabic = document.documentElement.lang === 'ar'; let count = 0;
    const push = (u, v, r, g, b, kind) => {
      data.push(u, v, (Math.floor((wide ? (rtl ? 0 : .3) + Math.random() * .7 : Math.random()) * cols) + .5) * GRID, (Math.floor(Math.random() * rows) + .5) * GRID, Math.random(), Math.random(), Math.random(), Math.random(), r, g, b, kind); count++;
    };
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
      const i = (y * SW + x) * 4; if (px[i + 3] < 128) continue;
      push((x + .5 + (Math.random() - .5) * .5) / SW, (y + .5 + (Math.random() - .5) * .5) / SH, px[i] / 255, px[i + 1] / 255, px[i + 2] / 255, 0);
      const edge = (alphaAt(rtl ? x - 3 : x + 3, y) < 40 && y < SH * .88) || (alphaAt(x, y - 3) < 40 && (rtl ? x < SW * .6 : x > SW * .4));
      if (edge) for (let n = 0; n < 4; n++) push((x + .5) / SW, (y + .5) / SH, Math.random(), 0, 0, 1);
    }
    const STRIDE = 12, buffer = gl.createBuffer(), vao = gl.createVertexArray();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    [['aTarget', 2, 0], ['aStart', 2, 2], ['aRand', 4, 4], ['aColor', 3, 8], ['aKind', 1, 11]].forEach(([name, size, offset]) => { const loc = gl.getAttribLocation(points.p, name); if (loc < 0) return; gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, offset * 4); });
    const qvao = gl.createVertexArray(), qbuf = gl.createBuffer();
    gl.bindVertexArray(qvao); gl.bindBuffer(gl.ARRAY_BUFFER, qbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    { const loc = gl.getAttribLocation(quad.p, 'aPos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); }
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    /* the closed-eyes strip loads on its own; until it arrives the portrait simply does not blink */
    const lidTex = gl.createTexture(), lids = new Image(); let canBlink = false, blinkAt = 0, blinkTwice = false;
    lids.onload = () => {
      if (lost) return;
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, lidTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, lids);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.activeTexture(gl.TEXTURE0); canBlink = true;
    };
    if (img.dataset.hqLids) lids.src = img.dataset.hqLids;
    /* where the strip sits in the photo, and how far shut the eyes are at a moment of a blink: down fast, a short hold, up slower */
    const LIDS = [280 / 744, 188 / 1144, 192 / 744, 48 / 1144];
    const lidAt = (s) => s < 0 || s > .3 ? 0 : s < .075 ? s / .075 : s < .135 ? 1 : 1 - (s - .135) / .165;

    /* ---- layout and theme ---- */
    let W = 1, H = 1, dpr = 1, rect = [0, 0, 1, 1], radius = 100, scrollFrom = 0, colors = {};
    const theme = () => {
      const dark = document.documentElement.dataset.theme === 'dark', cs = getComputedStyle(root);
      colors = { dot: hex(cs.getPropertyValue('--hq-dot'), dark ? '#2a3152' : '#b9c0d6'), ink: dark ? [.87, .9, 1] : [.05, .07, .13], blue: dark ? [.5, .6, 1] : [.14, .26, .93], sun: [1, .77, .19] };
    };
    const resize = () => {
      const r = root.getBoundingClientRect(), f = img.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height); dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      rect = [f.left - r.left, f.top - r.top, f.width, f.height];
      radius = Math.max(64, f.width * (W < 760 ? .27 : .23));
      scrollFrom = Math.max(0, f.top + scrollY - innerHeight * .25) + 40;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    theme(); resize();
    new ResizeObserver(resize).observe(root);
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    /* ---- pointer, idle gusts, scroll ---- */
    const touch = !matchMedia('(hover: hover)').matches;
    let mx = -9999, my = -9999, smx = -9999, smy = -9999, force = 0, moved = -1e9, gust = -1, nextGust = 3.7, scroll = 0;
    const at = (e) => { const r = root.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; moved = performance.now(); gust = -1; };
    root.addEventListener('pointermove', at, { passive: true }); root.addEventListener('pointerdown', at, { passive: true });
    const onScroll = () => { scroll = Math.min(1, Math.max(0, (scrollY - scrollFrom) / (rect[3] * .7))); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (note) {
      const n = document.createElement('b'); n.textContent = count.toLocaleString('en-US');
      const [before, after, hint] = arabic ? ['هذه الصورة مكوّنة من ', ' نقطة. ', touch ? 'المسها.' : 'حرّك المؤشر فوقها.'] : ['This portrait is ', ' dots. ', touch ? 'Tap it.' : 'Move your cursor over it.'];
      const line = document.createElement('span'); line.append(before, n, after, hint); note.replaceChildren(line);
    }

    let visible = true, raf = 0, t0 = 0, lost = false;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; fail(); });
    const frame = (now) => {
      raf = 0; if (!visible || lost || document.hidden) return;
      if (!t0) { t0 = now; root.classList.add('is-live'); }
      const T = (now - t0) / 1000;
      let wanted = 0;
      const inside = mx > rect[0] - radius && mx < rect[0] + rect[2] + radius && my > rect[1] - radius && my < rect[1] + rect[3] + radius;
      if (now - moved < (touch ? 1100 : 900) && inside) wanted = 1;
      else if (T > nextGust && now - moved > 3500 && scroll < .02) { gust = T; nextGust = T + 7.5; }
      if (gust >= 0) {
        const g = (T - gust) / 1.9;
        if (g >= 1) gust = -1; else { mx = rect[0] + rect[2] * (rtl ? -.08 + g * .95 : 1.08 - g * .95); my = rect[1] + rect[3] * (.3 + g * .34); wanted = Math.sin(Math.PI * g) * .95; if (g < .03) { smx = mx; smy = my; } }
      }
      if (smx < -9000) { smx = mx; smy = my; }
      smx += (mx - smx) * .2; smy += (my - smy) * .2;
      force += (wanted - force) * (wanted > force ? .16 : .045);
      const reveal = Math.min(1, Math.max(0, (T - 2.1) / .8)), shed = Math.min(1, Math.max(0, (T - 2.7) / 1.3));
      if (!blinkAt) blinkAt = 4.6;
      let blink = canBlink ? lidAt(T - blinkAt) : 0;
      if (T - blinkAt > .3) { blinkAt = blinkTwice ? T + .12 : T + 2.6 + Math.random() * 3.8; blinkTwice = !blinkTwice && Math.random() < .22; }
      blink = blink * blink * (3 - 2 * blink);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(quad.p); gl.bindVertexArray(qvao); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, lidTex); gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(quad.u.uLids, 1); gl.uniform4f(quad.u.uLidRect, ...LIDS); gl.uniform1f(quad.u.uBlink, blink);
      gl.uniform1i(quad.u.uTex, 0); gl.uniform2f(quad.u.uRes, W, H); gl.uniform4f(quad.u.uRect, ...rect); gl.uniform2f(quad.u.uMouse, smx, smy);
      gl.uniform1f(quad.u.uForce, force); gl.uniform1f(quad.u.uRadius, radius); gl.uniform1f(quad.u.uScroll, scroll); gl.uniform1f(quad.u.uReveal, reveal * reveal * (3 - 2 * reveal));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const u = points.u;
      gl.useProgram(points.p); gl.bindVertexArray(vao);
      gl.uniform2f(u.uRes, W, H); gl.uniform4f(u.uRect, ...rect); gl.uniform2f(u.uMouse, smx, smy);
      gl.uniform1f(u.uDir, rtl ? -1 : 1); gl.uniform1f(u.uTime, T); gl.uniform1f(u.uIntro, T - .25); gl.uniform1f(u.uDpr, dpr); gl.uniform1f(u.uPitch, rect[2] / SW);
      gl.uniform1f(u.uForce, force); gl.uniform1f(u.uRadius, radius); gl.uniform1f(u.uScroll, scroll); gl.uniform1f(u.uShed, shed * shed * (3 - 2 * shed)); gl.uniform1f(u.uReveal, reveal * reveal * (3 - 2 * reveal));
      gl.uniform3f(u.uDot, ...colors.dot); gl.uniform3f(u.uInk, ...colors.ink); gl.uniform3f(u.uBlue, ...colors.blue); gl.uniform3f(u.uSun, ...colors.sun);
      gl.drawArrays(gl.POINTS, 0, count);
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && !lost) raf = requestAnimationFrame(frame); };
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) kick(); }, { rootMargin: '80px' }).observe(root);
    document.addEventListener('visibilitychange', kick);
    kick();
  };
  if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
})();
