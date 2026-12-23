/* Nấu cùng Trâu Con – game nấu ăn 2D bằng Canvas (CVCEC 22-12-2026, theo đề bài và ảnh mẫu của CVCEC).
   Món mẫu: Nem rán. 6 chặng: Nguyên liệu → Thái & cắt nhỏ → Trộn nhân → Cuốn nem → Rán nem → Thành phẩm.
   - Ảnh: đọc manifest.json (cùng thư mục). Ảnh nào chưa có/lỗi thì vẽ hình 2D thay thế (FB[...]) nên game không vỡ.
   - Thao tác: Pointer Events (chuột + cảm ứng): kéo thả, hoặc chạm vật rồi chạm chỗ đặt; vuốt/chạm dao;
     vẽ vòng để khuấy; vuốt lên để cuốn. Mỗi chặng có nút dự phòng cho người không vuốt được.
   - Âm hiệu ứng (dao, xèo xèo, đúng/sai, chúc mừng) tổng hợp bằng Web Audio, có nút tắt/bật; KHÔNG phải giọng đọc.
     Giọng đọc tiếng Việt đi qua trang (API.noi → TTV.phat, tệp giọng của trường), không gọi speechSynthesis.
   - Song ngữ: chữ tiếng Việt trước, tiếng Anh nhỏ bên dưới.
   - Dùng: window.VAOBEP_NAU.chay(monAn, phanTu, khiXong, API). Màu hình vẽ là màu chức năng riêng của game. */
(function () {
  'use strict';
  const W = 960, H = 640;
  const GOC = (function () { const s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : 'nau/'; })();

  /* ---------- ảnh: manifest + nạp, thiếu thì vẽ thay ---------- */
  const MAC_DINH = {
    bg_kitchen: 'assets/bg_kitchen.png', board: 'assets/board.png', knife: 'assets/knife.png', bowl: 'assets/bowl.png', spoon: 'assets/spoon.png',
    pan_empty: 'assets/pan_empty.png', pan_frying: 'assets/pan_frying.png', plate_done: 'assets/plate_done.png', rice_paper: 'assets/rice_paper.png',
    trau: '../img/trau-con.png'
  };
  ['carrot', 'shallot', 'mushroom'].forEach(n => ['raw', 'sliced', 'diced'].forEach(t => { MAC_DINH[n + '_' + t] = 'assets/ingredients/' + n + '_' + t + '.png'; }));
  ['pork', 'noodles', 'egg', 'lime', 'filling', 'nem_raw', 'nem_fried', 'herbs', 'dipping_sauce', 'bun'].forEach(n => { MAC_DINH[n] = 'assets/ingredients/' + n + '.png'; });
  const ANH = {};
  let daNap = null;
  function napAnh() {
    if (daNap) return daNap;
    const nap = ds => Promise.all(Object.keys(ds).map(ten => new Promise(xong => {
      const im = new Image(); im.decoding = 'async';
      im.onload = () => { ANH[ten] = im; xong(); }; im.onerror = () => xong();
      im.src = new URL(ds[ten], GOC).href;
    })));
    daNap = fetch(new URL('manifest.json', GOC).href, { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}))
      .then(m => nap(Object.assign({ trau: MAC_DINH.trau }, (m && m.sprites) || {}))); // chỉ nạp ảnh đã có (ghi trong manifest), tránh lỗi 404
    return daNap;
  }

  /* ---------- hình vẽ thay thế (hộp 100 x 100) ---------- */
  const P = (c, d, f, s, lw) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(p); } };
  const E = (c, x, y, rx, ry, f, s, lw) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } };
  const R = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } };
  const hatLuu = (c, mau, sang, so, hat) => { let s = 7; const ng = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    E(c, 50, 74, 40, 12, 'rgba(0,0,0,.08)');
    for (let i = 0; i < so; i++) { const a = ng() * Math.PI * 2, r = Math.sqrt(ng()) * 32, x = 50 + Math.cos(a) * r, y = 58 + Math.sin(a) * r * .55; hat(x, y, mau, sang, ng); } };
  const FB = {
    board: c => { R(c, 3, 12, 94, 84, 16, '#A9733F', '#4A2E1C', 2.4); R(c, 3, 5, 94, 84, 16, '#E0AE72', '#4A2E1C', 2.4); R(c, 9, 10, 82, 16, 8, 'rgba(255,255,255,.22)'); P(c, 'M16 34h36M22 70h52M58 52h26', null, '#C48A52', 1.6); E(c, 88, 16, 3.4, 3.4, '#8A5A30', '#4A2E1C', 1.2); },
    knife: c => { R(c, 36, 0, 28, 36, 10, '#8A5230', '#4A2E1C', 2.4); R(c, 40, 4, 6, 26, 3, 'rgba(255,255,255,.25)'); E(c, 50, 11, 2.6, 2.6, '#F2D9A0'); E(c, 50, 25, 2.6, 2.6, '#F2D9A0'); R(c, 31, 34, 38, 7, 3, '#B8C2C8', '#4A2E1C', 2); P(c, 'M31 41h38v44c0 9-20 15-38 15z', '#E9EEF1', '#4A2E1C', 2.4); P(c, 'M36 45v42', null, 'rgba(255,255,255,.9)', 3); },
    spoon: c => { R(c, 44, 0, 12, 68, 6, '#C68E52', '#4A2E1C', 2.2); E(c, 50, 82, 17, 15, '#D9A066', '#4A2E1C', 2.4); E(c, 45, 78, 6, 4, 'rgba(255,255,255,.35)'); },
    bowl: c => { P(c, 'M4 34Q8 96 50 96T96 34Z', '#9FD3EE', '#4A2E1C', 2.4); E(c, 50, 34, 46, 15, '#E8F5FB', '#4A2E1C', 2.4); E(c, 50, 37, 38, 10, '#CFE9F5'); P(c, 'M14 54q8 24 26 30', null, 'rgba(255,255,255,.5)', 4); },
    pan_empty: c => { R(c, 80, 42, 22, 8, 4, '#6B4630', '#4A2E1C', 2); E(c, 45, 50, 43, 42, '#2F2A28', '#4A2E1C', 2.6); E(c, 45, 49, 36, 35, '#4A4340'); E(c, 32, 34, 11, 5, 'rgba(255,255,255,.16)'); },
    pan_frying: c => { FB.pan_empty(c); E(c, 45, 49, 36, 35, '#E9B84A'); E(c, 45, 49, 30, 29, 'rgba(255,214,110,.6)'); E(c, 33, 37, 12, 5, 'rgba(255,255,255,.45)'); },
    plate_done: c => { E(c, 50, 55, 48, 40, '#D7E3E8', '#4A2E1C', 2.2); E(c, 50, 52, 48, 40, '#FFFFFF', '#4A2E1C', 2.2); E(c, 50, 52, 41, 33, null, '#7FB7D8', 2.2); E(c, 50, 52, 33, 26, '#F7FAFB'); },
    rice_paper: c => { E(c, 50, 50, 46, 46, '#F5ECD2', '#DCCDA3', 2); c.globalAlpha = .7; for (let i = 18; i <= 82; i += 16) { P(c, 'M' + i + ' 8v84', null, '#E6D9B5', 1); P(c, 'M8 ' + i + 'h84', null, '#E6D9B5', 1); } c.globalAlpha = 1; },
    carrot_raw: c => { P(c, 'M16 30c6-8 18-6 22 2L88 84c2 4-2 6-6 4L20 50c-8-4-10-14-4-20z', '#F08A24', '#D9721A', 1.5); P(c, 'M34 46l6-2M50 60l6-3M64 70l5-2', null, '#C9661A', 2.5); P(c, 'M20 30c-6-10-4-20 2-22 0 8 2 14 6 18M24 28c2-12 10-18 16-14-6 4-8 10-10 16M18 34c-10-2-16 2-16 8 6-4 12-4 16-2', '#5E9E3A', '#4B8A2C', 1.2); },
    carrot_sliced: c => { for (let i = 0; i < 6; i++) { const x = 20 + i * 12, y = 52 + (i % 2) * 6; E(c, x, y, 13, 13, '#F08A24', '#D9721A', 1.5); E(c, x, y, 6, 6, '#F7B061'); } },
    carrot_diced: c => hatLuu(c, '#F08A24', '#F7B061', 46, (x, y, m, s) => { R(c, x - 3.5, y - 3.5, 7, 7, 1.5, m); R(c, x - 2.5, y - 3, 3, 3, 1, s); }),
    shallot_raw: c => { P(c, 'M42 16c4 10 24 22 24 42 0 16-11 24-24 24S18 74 18 58c0-20 20-32 24-42z', '#B45A7A'); P(c, 'M42 20c-4 14-13 22-13 40M42 20c4 14 13 22 13 40', null, '#D88AA5', 2.2); E(c, 74, 62, 18, 22, '#B45A7A'); E(c, 74, 62, 12, 16, '#F3D6E0'); E(c, 74, 62, 7, 10, null, '#D88AA5', 1.5); P(c, 'M42 16c-2-6 0-10 4-12', null, '#A88A5A', 2.5); },
    shallot_sliced: c => { for (let i = 0; i < 6; i++) { const x = 22 + (i % 3) * 28, y = 40 + Math.floor(i / 3) * 26; E(c, x, y, 12, 10, null, '#B45A7A', 4); E(c, x, y, 6, 5, null, '#E4A9BE', 2); } },
    shallot_diced: c => hatLuu(c, '#C46A8A', '#F0C2D2', 50, (x, y, m, s) => { R(c, x - 3, y - 3, 6, 6, 1.5, s); R(c, x - 3, y - 3, 6, 2, 1, m); }),
    mushroom_raw: c => { P(c, 'M14 58c-4-16 10-30 24-24 4-14 26-14 28 2 14-2 24 14 14 24 6 12-8 22-20 16-8 10-26 8-28-4-12 2-22-6-18-14z', '#4B2F24', '#2C1A13', 2.5); P(c, 'M30 50c8 4 14 2 20-4M42 64c8 2 16 0 22-6M26 62c4 2 8 2 12 0', null, '#7A5242', 2.5); },
    mushroom_sliced: c => { for (let i = 0; i < 9; i++) { c.save(); c.translate(20 + (i % 3) * 30, 34 + Math.floor(i / 3) * 18); c.rotate((i * 37 % 60 - 30) * Math.PI / 180); R(c, -13, -3, 26, 6, 3, '#4B2F24'); c.restore(); } },
    mushroom_diced: c => hatLuu(c, '#4B2F24', '#7A5242', 44, (x, y, m, s, ng) => { c.save(); c.translate(x, y); c.rotate(ng() * 3); R(c, -5, -1.6, 10, 3.2, 1.5, m); c.restore(); }),
    pork: c => { P(c, 'M8 76c0-28 18-46 42-46s42 18 42 46z', '#E7A0A0', '#C97C7C', 1.5); const dots = [[28, 58], [44, 46], [60, 52], [74, 64], [50, 64], [34, 68], [66, 40]]; dots.forEach(([x, y], i) => E(c, x, y, 2.6, 2.6, i % 2 ? '#FBE9E6' : '#C46C6C')); },
    noodles: c => { E(c, 50, 56, 42, 26, '#F6F0E2', '#D9CCAE', 1.5); c.lineCap = 'round'; ['M14 52q10-14 22-2t22-2 22 4', 'M12 62q12-12 24 0t24-2 24 2', 'M20 72q10-8 20 0t22-2 18 0', 'M22 42q12-8 24 0t24 0'].forEach(d => P(c, d, null, '#DCCFB2', 1.5)); R(c, 44, 30, 12, 52, 4, 'rgba(201,72,60,.85)'); },
    egg: c => { E(c, 50, 54, 27, 34, '#D9A074', '#B97E53', 2); E(c, 40, 40, 6, 10, 'rgba(255,255,255,.45)'); },
    lime: c => { E(c, 50, 56, 32, 30, '#6DB33F', '#4E8F2A', 2); E(c, 40, 44, 8, 5, 'rgba(255,255,255,.35)'); P(c, 'M52 26c8-10 20-10 24-6-6 6-16 8-24 6z', '#3F8A2A'); },
    filling: c => { P(c, 'M8 74c0-24 18-40 42-40s42 16 42 40z', '#C98A7E', '#A86E62', 1.5); hatLuu(c, '#F08A24', '#3C2519', 18, (x, y, m, s, ng) => R(c, x - 2, y - 6, 4, 4, 1, ng() > .5 ? m : s)); c.lineCap = 'round'; P(c, 'M30 46q6 4 12 0M56 62q6 4 12 0', null, '#F6F0E2', 1.4); },
    nem_raw: c => { R(c, 8, 38, 84, 26, 13, '#F3E8CB', '#DCCDA3', 2); P(c, 'M30 40v22M50 40v22M70 40v22', null, '#E6D9B5', 1.4); },
    nem_fried: c => { R(c, 8, 38, 84, 26, 13, '#D99030', '#A9661C', 2); [[22, 46], [38, 55], [56, 45], [72, 54], [84, 47]].forEach(([x, y]) => E(c, x, y, 2.2, 2.2, '#B8711F')); P(c, 'M14 44q36-6 72 0', null, 'rgba(255,240,200,.5)', 2); },
    bun: c => { E(c, 50, 58, 40, 26, '#FFFFFF', '#4A2E1C', 2.2); c.lineCap = 'round'; ['M16 56q10-12 20 0t20 0 20 0 14 -2', 'M18 64q10-10 20 0t20 0 20 0', 'M24 48q10-10 20 0t20 0 14 0', 'M26 72q10-8 18 0t18 0 16 0'].forEach(d => P(c, d, null, '#D9D2C2', 2)); E(c, 38, 46, 8, 4, 'rgba(255,255,255,.8)'); },
    herbs: c => { P(c, 'M10 72c-4-22 14-40 30-36-2-12 18-20 26-8 14-4 26 12 20 24 6 10-2 22-14 22H22c-6 0-12 0-12-2z', '#7CC24E', '#5A9E36', 1.5); P(c, 'M26 70c4-14 12-24 22-30M52 70c0-12 6-22 16-26', null, '#5A9E36', 2.2); P(c, 'M70 28c4-8 12-10 16-6-4 6-10 8-16 6zM74 34c8-2 14 2 14 8-6 0-12-2-14-8z', '#3F8A2A'); },
    dipping_sauce: c => { P(c, 'M10 44h80c0 24-18 42-40 42S10 68 10 44z', '#fff', '#4A7FA0', 2.5); E(c, 50, 44, 40, 11, '#E8A548'); E(c, 38, 43, 3.5, 3.5, '#D23B2B'); E(c, 60, 45, 3.5, 3.5, '#D23B2B'); E(c, 48, 41, 2.5, 2.5, '#F8F1DC'); E(c, 68, 42, 2, 2, '#F8F1DC'); },
    trau: c => { E(c, 50, 60, 30, 32, '#555D68'); E(c, 50, 70, 16, 11, '#9AA0A8'); E(c, 40, 52, 5, 6, '#fff'); E(c, 60, 52, 5, 6, '#fff'); E(c, 41, 53, 2.5, 3, '#222'); E(c, 61, 53, 2.5, 3, '#222'); P(c, 'M14 36L50 8 86 36Z', '#F3D27A', '#D6A94A', 2); }
  };
  function nen(c, t) {
    if (ANH.bg_kitchen) { c.drawImage(ANH.bg_kitchen, 0, 0, W, H); return; }
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#FFF4DE'); g.addColorStop(1, '#FBE6C2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(214,180,130,.25)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 48) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, 470); c.stroke(); }
    for (let y = 40; y < 470; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    const mau = ['#F08A8A', '#7FC4E8', '#F6C34A', '#8CCB6A', '#C99BE0'];
    c.strokeStyle = '#C9A877'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 14); c.quadraticCurveTo(W / 2, 46, W, 14); c.stroke();
    for (let i = 0; i < 16; i++) { const x = 20 + i * 60, y = 14 + Math.sin(Math.PI * x / W) * 26; c.fillStyle = mau[i % 5]; c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.lineTo(x, y + 26 + Math.sin(t / 600 + i) * 2); c.closePath(); c.fill(); }
    c.fillStyle = '#C98D52'; c.fillRect(0, 466, W, 10); c.fillStyle = '#E2B07A'; c.fillRect(0, 476, W, H - 476);
    c.strokeStyle = 'rgba(160,110,60,.25)'; for (let y = 500; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  }
  // vẽ sprite tại tâm (x, y), cỡ w x h
  function ve(c, ten, x, y, w, h, o) {
    o = o || {};
    c.save(); c.translate(x, y); if (o.xoay) c.rotate(o.xoay); if (o.mo != null) c.globalAlpha = o.mo; if (o.sy) c.scale(1, o.sy);
    if (o.loc) c.filter = o.loc;
    const im = ANH[ten];
    if (im) c.drawImage(im, -w / 2, -h / 2, w, h);
    else if (FB[ten]) { c.translate(-w / 2, -h / 2); c.scale(w / 100, h / 100); FB[ten](c); }
    else if (ten && ten.indexOf('/') > 0) { E(c, 0, 0, w * .42, h * .36, 'rgba(255,255,255,.75)', '#C9A877', 3); }
    c.restore();
  }

  /* ---------- âm hiệu ứng (Web Audio, không phải giọng đọc) ---------- */
  const AM = {
    ac: null, tat: false, xeo: null,
    lay() { if (this.tat) return null; try { if (!this.ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; this.ac = new C(); } if (this.ac.state === 'suspended') this.ac.resume(); return this.ac; } catch (e) { return null; } },
    not(tan, bd, dai, kieu, to) { const a = this.lay(); if (!a) return; const t = a.currentTime + (bd || 0), o = a.createOscillator(), g = a.createGain(); o.type = kieu || 'sine'; o.frequency.setValueAtTime(tan, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to || .15, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dai); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dai + .02); },
    on(dai, to, loc) { const a = this.lay(); if (!a) return null; const n = Math.max(1, Math.floor(a.sampleRate * dai)), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = loc || 2000; const g = a.createGain(); g.gain.value = to || .2; s.connect(f).connect(g).connect(a.destination); return { s, g, a }; },
    dao() { const x = this.on(.07, .35, 1800); if (x) { x.g.gain.exponentialRampToValueAtTime(.001, x.a.currentTime + .07); x.s.start(); } this.not(140, 0, .09, 'triangle', .25); },
    dung() { this.not(660, 0, .12, 'sine', .14); this.not(990, .09, .18, 'sine', .14); },
    sai() { this.not(320, 0, .14, 'triangle', .12); this.not(240, .12, .2, 'triangle', .12); },
    bop() { this.not(520, 0, .08, 'sine', .1); },
    vui() { [523, 659, 784, 1047].forEach((f, i) => this.not(f, i * .12, .3, 'triangle', .14)); },
    batXeo() { if (this.xeo || this.tat) return; const x = this.on(2, .05, 5200); if (!x) return; x.s.loop = true; x.s.start(); this.xeo = x; },
    tatXeo() { if (this.xeo) { try { this.xeo.s.stop(); } catch (e) {} this.xeo = null; } }
  };

  /* ---------- công thức (dữ liệu món) ---------- */
  const NAU = {
    nem: {
      ke: [ // kệ nguyên liệu chặng 1
        { id: 'pork', vi: 'thịt lợn xay', en: 'minced pork' }, { id: 'noodles', vi: 'miến', en: 'glass noodles', ngam: true },
        { id: 'mushroom_raw', vi: 'mộc nhĩ', en: 'wood-ear mushroom', thai: 'mushroom', ngam: true }, { id: 'carrot_raw', vi: 'cà rốt', en: 'carrot', thai: 'carrot' },
        { id: 'shallot_raw', vi: 'hành khô', en: 'shallot', thai: 'shallot' }, { id: 'egg', vi: 'trứng', en: 'egg' },
        { id: 'rice_paper', vi: 'bánh đa nem', en: 'rice paper' }
      ],
      chang: [
        { ma: 'ngam', vi: 'Ngâm', en: 'Soak', buoc: 0 },
        { ma: 'thai', vi: 'Thái', en: 'Chop', buoc: 1 },
        { ma: 'tron', vi: 'Trộn', en: 'Mix', buoc: 2 },
        { ma: 'cuon', vi: 'Cuốn', en: 'Roll', buoc: 3 },
        { ma: 'ran', vi: 'Rán', en: 'Fry', buoc: 4 },
        { ma: 'an', vi: 'Ăn', en: 'Eat', buoc: 5 }
      ]
    }
  };
  Object.assign(NAU, window.VAOBEP_CONG_THUC || {});
  const TEN_THAI = { mushroom: ['mộc nhĩ', 'mushroom'], carrot: ['cà rốt', 'carrot'], shallot: ['hành khô', 'shallot'] };

  function ganCSS() {
    if (document.getElementById('nc-css')) return;
    const s = document.createElement('style'); s.id = 'nc-css';
    s.textContent = `
.nc{display:flex;flex-direction:column;gap:10px}
.nc-buoc{display:flex;gap:6px;flex-wrap:wrap;list-style:none;margin:0;padding:0}
.nc-buoc li{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:999px;background:var(--paper-2,#f3ead8);font:700 13px/1.15 var(--f-display,inherit)}
.nc-buoc li b{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--card,#fff);font-size:13px}
.nc-buoc li.xong{opacity:.65} .nc-buoc li.dang{background:var(--straw,#f6c34a)}
.nc-buoc small{display:block;font-weight:400;font-size:11px;opacity:.8}
.nc-dau{display:flex;align-items:center;gap:10px}
.nc-dau .tron{min-width:44px;min-height:44px;border-radius:999px;border:0;background:var(--paper-2,#f3ead8);cursor:pointer;font-size:20px;flex:none}
.nc-ten{flex:1;font-family:var(--f-display,inherit);font-weight:800;font-size:clamp(19px,4.4vw,25px);line-height:1.2}
.nc-ten small{display:block;font:400 14px/1.3 var(--f-body,inherit);opacity:.8}
.nc-khung{position:relative;width:100%;max-width:min(100%,calc(66vh * 1.5));margin:0 auto;aspect-ratio:3/2;border-radius:22px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.12)}
.nc-khung canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
.nc-nut{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;min-height:44px}
.nc-nut .btn small{display:block;font-weight:400;font-size:.8em}
.nc-fb:empty{display:none}
.nc-buu{display:grid;grid-template-columns:minmax(110px,180px) 1fr;gap:14px;align-items:center;background:var(--peach,#fde7d4);border-radius:18px;padding:14px}
.nc-buu img{width:100%;height:auto;max-height:200px;object-fit:cover;border-radius:12px;border:6px solid #fff;transform:rotate(-2deg)}
@media (max-width:520px){.nc-buu{grid-template-columns:1fr}.nc-buoc small{display:none}}`;
    document.head.appendChild(s);
  }

  function chay(d, el, xongTro, API) {
    const mon = NAU[d.id]; if (!mon) return;
    ganCSS();
    if (el.__ncHuy) el.__ncHuy();
    const esc = API.esc;
    const SN = (vi, en) => '<span lang="vi">' + vi + '</span><small lang="en">' + en + '</small>';
    const it = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const batDau = Date.now();
    let chang = -1, loi = [], song = true, raf = 0;
    el.innerHTML = '<div class="nc">' +
      '<ol class="nc-buoc" aria-label="Các bước">' + mon.chang.map((c, i) => '<li data-i="' + i + '"><b>' + (i + 1) + '</b><span><span lang="vi">' + c.vi + '</span><small lang="en">' + c.en + '</small></span></li>').join('') + '</ol>' +
      '<div class="nc-dau"><button class="tron" type="button" id="nc-loa" aria-label="Nghe / Listen">🔊</button><div class="nc-ten" id="nc-ten"></div>' +
      '<button class="tron" type="button" id="nc-am" aria-pressed="true" aria-label="Tiếng hiệu ứng / Sound effects">🎵</button></div>' +
      '<div class="nc-khung"><canvas id="nc-cv" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(d.vi) + '"></canvas></div>' +
      '<div class="nc-nut" id="nc-nut"></div><div class="nc-fb" id="nc-fb" aria-live="polite"></div></div>';
    const cv = el.querySelector('#nc-cv'), c = cv.getContext('2d');
    const tl = Math.min(2, window.devicePixelRatio || 1); cv.width = W * tl; cv.height = H * tl;
    const PHONG = (getComputedStyle(el).fontFamily || 'sans-serif');
    const nutAm = el.querySelector('#nc-am');
    nutAm.onclick = () => { AM.tat = !AM.tat; nutAm.setAttribute('aria-pressed', String(!AM.tat)); nutAm.textContent = AM.tat ? '🔇' : '🎵'; if (AM.tat) AM.tatXeo(); else if (S.ran && S.ran.dang) AM.batXeo(); };
    nutAm.textContent = AM.tat ? '🔇' : '🎵';
    let cauLoa = 'Cách làm ' + d.vi + '.';
    el.querySelector('#nc-loa').onclick = () => API.noi(cauLoa);
    const tieuDe = (vi, en) => { el.querySelector('#nc-ten').innerHTML = SN(esc(vi), esc(en)); };
    const nut = (ds) => { const n = el.querySelector('#nc-nut'); n.innerHTML = ''; (ds || []).forEach(([vi, en, f, chinh]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (chinh ? 'btn-primary' : 'btn-soft'); b.innerHTML = SN(esc(vi), esc(en)); b.onclick = f; n.appendChild(b); }); };
    const fb = (ok, vi, en) => { el.querySelector('#nc-fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + API.VN(ok ? 'Đúng rồi!' : 'Thử lại nhé', ok ? 'Correct!' : 'Try again') + (vi ? ' <small>' + API.VN(vi, en) + '</small>' : '') + '</div>'; };
    const xoaFb = () => { el.querySelector('#nc-fb').innerHTML = ''; };
    const sai = (vi, en) => { loi[chang] = (loi[chang] || 0) + 1; AM.sai(); fb(false, vi, en); };

    /* trạng thái chung */
    const S = { t: 0, vat: [], keo: null, chon: null, hat: [], phao: [], dao: { x: 620, y: 300, t: -9 }, ran: null };
    const vat = (id, x, y, w, h, them) => Object.assign({ id, x, y, w, h, nhaX: x, nhaY: y, an: false }, them || {});
    const trong = (p, r) => p.x > r.x - r.w / 2 && p.x < r.x + r.w / 2 && p.y > r.y - r.h / 2 && p.y < r.y + r.h / 2;
    const vun = (x, y, mau, so) => { for (let i = 0; i < (so || 10); i++) S.hat.push({ x, y, vx: (Math.random() - .5) * 6, vy: -Math.random() * 5 - 1, s: 3 + Math.random() * 4, mau: mau || '#F6C34A', song: 40 }); };
    const chu = (text, x, y, co, mau, canh, dam) => { c.font = (dam || 700) + ' ' + co + 'px ' + PHONG; c.textAlign = canh || 'center'; c.fillStyle = mau || '#003060'; c.fillText(text, x, y); };
    // nhãn dưới vật: trên điện thoại khung nhỏ lại nên phóng chữ lên cho đọc được
    const coChu = () => { const r = cv.clientWidth || W; return Math.max(1, Math.min(1.45, (W / r) * .55)); };
    const nhan = (v) => { if (!v.vi) return; const k = coChu(), a = Math.round(19 * k), b = Math.round(14 * k); c.save(); c.font = '700 ' + a + 'px ' + PHONG; const w = Math.max(c.measureText(v.vi).width, 60) + 20; R(c, v.x - w / 2, v.y + v.h / 2 + 2, w, a + b + 18, 12, 'rgba(255,255,255,.94)'); chu(v.vi, v.x, v.y + v.h / 2 + 6 + a, a); chu(v.en, v.x, v.y + v.h / 2 + 10 + a + b, b, '#4a545e', 'center', 600); c.restore(); };
    const xoaCuChi = () => { S.xuong = S.di = S.len = null; };

    function veVat(v) {
      if (v.an) return;
      if (S.chon === v) { c.save(); c.globalAlpha = .9; E(c, v.x, v.y, v.w * .6, v.h * .6, 'rgba(246,195,74,.35)'); c.restore(); }
      ve(c, v.anh || v.id, v.x, v.y, v.w, v.h, { xoay: v.xoay });
      if (v.nhan !== false) nhan(v);
    }

    /* ---------- vòng vẽ ---------- */
    function khung(ts) {
      S.t = ts;
      c.setTransform(tl, 0, 0, tl, 0, 0);
      nen(c, ts);
      if (S.ve) S.ve(c, ts);
      // vật đang về chỗ
      S.vat.forEach(v => { if (v !== (S.keo && S.keo.v) && v.ve_nha) { v.x += (v.nhaX - v.x) * .25; v.y += (v.nhaY - v.y) * .25; if (Math.hypot(v.nhaX - v.x, v.nhaY - v.y) < 1) v.ve_nha = false; } });
      S.vat.forEach(veVat);
      if (S.keo) veVat(S.keo.v);
      if (S.veTren) S.veTren(c, ts);
      // hạt vụn, pháo giấy
      S.hat = S.hat.filter(h => { h.x += h.vx; h.y += h.vy; h.vy += .4; h.song--; c.fillStyle = h.mau; c.fillRect(h.x, h.y, h.s, h.s); return h.song > 0; });
      S.phao = S.phao.filter(h => { h.x += h.vx; h.y += h.vy; h.vy += .05; h.q += h.vq; c.save(); c.translate(h.x, h.y); c.rotate(h.q); c.fillStyle = h.mau; c.fillRect(-6, -3, 12, 6); c.restore(); return h.y < H + 20; });
      raf = requestAnimationFrame(khung);
    }

    /* ---------- chạm, kéo ---------- */
    const diem = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    let x0 = 0, y0 = 0, daDi = false;
    cv.addEventListener('pointerdown', e => {
      AM.lay(); const p = diem(e); x0 = p.x; y0 = p.y; daDi = false;
      try { cv.setPointerCapture(e.pointerId); } catch (er) {}
      const v = S.keoDuoc ? [...S.vat].reverse().find(v => !v.an && !v.khoa && trong(p, v)) : null;
      if (v) { S.keo = { v, dx: p.x - v.x, dy: p.y - v.y }; v.ve_nha = false; return; }
      if (S.xuong) S.xuong(p);
    });
    cv.addEventListener('pointermove', e => {
      const p = diem(e);
      if (Math.hypot(p.x - x0, p.y - y0) > 8) daDi = true;
      if (S.keo) { S.keo.v.x = p.x - S.keo.dx; S.keo.v.y = p.y - S.keo.dy; return; }
      if (S.di) S.di(p, e.buttons > 0 || e.pointerType === 'touch');
    });
    const len = e => {
      const p = diem(e);
      if (S.keo) {
        const v = S.keo.v; S.keo = null;
        if (!daDi) { S.chon = S.chon === v ? null : v; if (S.chon) { AM.bop(); noi1(v.vi); } v.ve_nha = true; return; }
        S.chon = null;
        if (S.tha) S.tha(v, p); else v.ve_nha = true;
        return;
      }
      if (S.chon && S.tha && S.dich && trong(p, S.dich)) { const v = S.chon; S.chon = null; S.tha(v, p); return; }
      if (S.len) S.len(p, daDi);
    };
    cv.addEventListener('pointerup', len); cv.addEventListener('pointercancel', () => { if (S.keo) { S.keo.v.ve_nha = true; S.keo = null; } });
    const traVe = v => { v.ve_nha = true; };

    function sang(i) {
      xoaFb(); chang = i; S.vat = []; S.ve = S.veTren = null; S.tha = null; S.dich = null; S.keoDuoc = false; S.chon = null; xoaCuChi(); nut([]);
      AM.tatXeo();
      el.querySelectorAll('.nc-buoc li').forEach((li, k) => li.className = k < i ? 'xong' : k === i ? 'dang' : '');
      const ch = mon.chang[i], cau = d.steps[Math.min(ch.buoc, d.steps.length - 1)];
      cauLoa = cau[0]; tieuDe(cau[0], cau[1] || ''); docCau(cau[0]);
      if (ch.loai) ({ tha: gTha, bien: gBien, nau: gNau })[ch.loai](ch);
      else ({ ngam: cNgam, thai: cThai, tron: cTron, cuon: cCuon, ran: cRan, an: cAn })[ch.ma]();
    }
    // mỗi từ khoá chỉ đọc một lần trong cả trò; câu của bài đọc ở đầu mỗi chặng
    const TU_KHOA = ['thịt lợn xay', 'miến', 'mộc nhĩ', 'cà rốt', 'hành khô', 'trứng', 'bánh đa nem', 'chanh', 'bún', 'rau sống', 'nước chấm'].concat((d.words || []).map(w => w[0]));
    const daNoi = new Set();
    const noi1 = t => { if (!t || daNoi.has(t)) return; daNoi.add(t); API.noi(t); };
    const docCau = cau => { const thuong = cau.toLowerCase(); TU_KHOA.forEach(t => { if (thuong.includes(t)) daNoi.add(t); }); API.noi(cau); };
    const tiep = (ms) => { const id = setTimeout(() => chang + 1 >= mon.chang.length ? ketThuc() : sang(chang + 1), ms || 1300); huyDs.push(() => clearTimeout(id)); };
    const huyDs = [];

    /* 1. Ngâm miến và mộc nhĩ cho mềm: thả đúng hai thứ vào bát nước */
    function cNgam() {
      const bat = { x: 480, y: 420, w: 400, h: 270 }; S.dich = bat; S.keoDuoc = true;
      mon.ke.forEach((k, i) => S.vat.push(vat(k.id, 84 + i * 132, 132, 104, 104, { vi: k.vi, en: k.en, ngam: k.ngam })));
      const vao = []; const can = mon.ke.filter(k => k.ngam).length; let tg = 0;
      S.ve = (c2, ts) => {
        ve(c2, 'bowl', bat.x, bat.y, bat.w, bat.h);
        c2.save(); c2.globalAlpha = .55; E(c2, bat.x, bat.y - 64, 166, 40, '#8FD0EE'); c2.restore();
        vao.forEach((id, i) => { const no = Math.min(1, (ts - tg) / 1500), to = id === 'mushroom_raw' ? 110 + 40 * no : 120; ve(c2, id, bat.x - 60 + i * 120, bat.y - 70 + Math.sin(ts / 500 + i) * 4, to, to, { mo: .95 }); });
        for (let i = 0; i < 6; i++) { const k = ((ts / 1400) + i / 6) % 1; c2.beginPath(); c2.arc(bat.x - 120 + i * 48, bat.y - 60 - k * 40, 4, 0, Math.PI * 2); c2.strokeStyle = 'rgba(255,255,255,' + (0.8 - k * .8) + ')'; c2.lineWidth = 2; c2.stroke(); }
      };
      S.tha = (v, p) => {
        if (!trong(p, bat)) return traVe(v);
        if (!v.ngam) { traVe(v); return sai('Chỉ ngâm miến và mộc nhĩ.', 'Only soak the noodles and mushrooms.'); }
        v.an = true; vao.push(v.id); tg = S.t; AM.dung(); noi1(v.vi); vun(bat.x, bat.y - 70, '#8FD0EE', 10);
        if (vao.length >= can) { fb(true, 'Miến và mộc nhĩ mềm rồi!', 'The noodles and mushrooms are soft!'); S.keoDuoc = false; tiep(1800); } else fb(true, vao.length + ' / ' + can, vao.length + ' / ' + can);
      };
      if (!it()) { const v = S.vat.find(v => v.ngam); let t0 = performance.now(); S.veTren = (c2, ts) => { const k = (ts - t0) / 2000; if (k > 1) { S.veTren = null; return; } const e = k < .5 ? k * 2 : 1; c2.save(); c2.globalAlpha = .55 * (1 - Math.max(0, k - .8) * 5); ve(c2, v.id, v.x + (bat.x - v.x) * e, v.y + (bat.y - 60 - v.y) * e, 80, 80); c2.font = '40px sans-serif'; c2.fillText('👆', v.x + (bat.x - v.x) * e + 20, v.y + (bat.y - 60 - v.y) * e + 50); c2.restore(); }; }
    }

    /* 2. Thái rồi cắt nhỏ: mỗi thứ 3 nhát thái → lát, 3 nhát nữa → hạt lựu */
    const daThai = [];
    function cThai() {
      const ds = ['mushroom', 'carrot', 'shallot']; let k = 0, nhat = 0;
      const thot = { x: 470, y: 380, w: 620, h: 330 };
      const vatNay = () => ds[k];
      const giai = () => nhat < 3 ? 'sliced' : 'diced';
      const capNhat = () => {};
      S.dao = { x: 560, y: 250, t: -9 };
      const chat = () => {
        if (k >= ds.length || S.dao.t > S.t - 180) return;
        S.dao.t = S.t; nhat++; AM.dao();
        const mau = { carrot: '#F08A24', shallot: '#C46A8A', mushroom: '#4B2F24' }[vatNay()];
        vun(S.dao.x - 20, 360, mau, 8);
        if (nhat === 3) { AM.dung(); fb(true, 'Thái nhỏ thêm nữa!', 'Chop it finer!'); }
        if (nhat === 6) {
          AM.dung(); daThai.push(vatNay()); fb(true, 'Thái nhỏ xong ' + TEN_THAI[vatNay()][0] + '.', 'Finely chopped!');
          k++; nhat = 0;
          if (k >= ds.length) { nut([]); tiep(1200); } 
        }
      };
      S.ve = (c2, ts) => {
        ve(c2, 'board', thot.x, thot.y, thot.w, thot.h);
        daThai.forEach((n, i) => ve(c2, n + '_diced', 230 + i * 120, 500, 110, 110));
        if (k < ds.length) {
          const n = vatNay(), nay = S.t - S.dao.t, nay01 = Math.min(1, nay / 260);
          const nay2 = nay < 160 ? 1 - Math.sin(nay / 160 * Math.PI) * .05 : 1; // nảy nhẹ khi dao chặt
          if (nhat < 3) {
            // thái: phần củ còn nguyên hụt dần bên phải, lát thái hiện dần bên cạnh
            const con = 1 - (nhat - 1 + nay01) / 3.4, cl = nhat === 0 ? 1 : Math.max(.2, con);
            c2.save(); c2.beginPath(); c2.rect(300, 200, 260 * cl, 320); c2.clip();
            ve(c2, n + '_raw', 430, 360, 260, 260, { sy: nay2 }); c2.restore();
            if (nhat > 0) ve(c2, n + '_sliced', 600, 380, 150 + nhat * 25, 150 + nhat * 25, { mo: Math.min(1, (nhat - 1 + nay01) / 2 + .35) });
          } else {
            // cắt nhỏ: lát chuyển dần thành hạt lựu
            const tien = Math.min(1, (nhat - 3 + (nhat < 6 ? nay01 : 0)) / 3);
            ve(c2, n + '_sliced', 440, 360, 270, 270, { mo: 1 - tien, sy: nay2 });
            ve(c2, n + '_diced', 440, 360, 250, 250, { mo: Math.min(1, tien * 1.2), sy: nay2 });
          }
          { const [tv, te] = TEN_THAI[n]; c2.save(); c2.font = '800 26px ' + PHONG; const w = c2.measureText(tv).width + 40; R(c2, 240 - w / 2, 120, w, 58, 16, 'rgba(255,255,255,.95)'); chu(tv, 240, 148, 26, '#003060', 'center', 800); chu(te, 240, 170, 16, '#55606a', 'center', 400); c2.restore(); }
          for (let i = 0; i < 6; i++) { E(c2, 360 + i * 26, 500, 8, 8, i < nhat ? '#5BA34A' : 'rgba(255,255,255,.8)', '#5BA34A', 2); }
        }
      };
      S.veTren = (c2, ts) => {
        if (k >= ds.length) return;
        const dt = ts - S.dao.t, xuong = dt < 180 ? Math.sin(dt / 180 * Math.PI) * 70 : Math.sin(ts / 400) * 4;
        ve(c2, 'knife', S.dao.x, S.dao.y + xuong, 90, 225, { xoay: -.12 });
        if (nhat === 0 && k === 0 && !it()) { c2.font = '44px sans-serif'; c2.textAlign = 'center'; c2.fillText('👆', S.dao.x + 30, 330 + Math.sin(ts / 250) * 10); }
      };
      S.di = (p) => { S.dao.x = Math.max(320, Math.min(640, p.x + 20)); };
      S.xuong = (p) => { S.dao.x = Math.max(320, Math.min(640, p.x + 20)); chat(); };
      nut([['Thái', 'Chop', chat, true]]);
    }

    /* 3. Trộn nhân: cho đủ vào bát (chanh thì không), rồi khuấy 2 vòng bằng thìa */
    function cTron() {
      const bat = { x: 480, y: 420, w: 400, h: 270 }; S.dich = bat; S.keoDuoc = true;
      const ke = [['mushroom_diced', 'mộc nhĩ', 'mushroom'], ['carrot_diced', 'cà rốt', 'carrot'], ['shallot_diced', 'hành khô', 'shallot'], ['pork', 'thịt lợn xay', 'minced pork'], ['noodles', 'miến', 'glass noodles'], ['egg', 'trứng', 'egg'], ['lime', 'chanh', 'lime']];
      API.tron(ke).forEach((k, i) => S.vat.push(vat(k[0], 84 + i * 132, 132, 100, 100, { vi: k[1], en: k[2], dung: k[0] !== 'lime' })));
      const vao = []; let goc = 0, tong = 0, cu = null, khuay = false, xong = false;
      S.ve = (c2) => {
        ve(c2, 'bowl', bat.x, bat.y, bat.w, bat.h);
        if (xong) { ve(c2, 'filling', bat.x, bat.y - 30, 230, 180); return; }
        vao.forEach((id, i) => { const a = goc + i * Math.PI * 2 / Math.max(1, vao.length), r = vao.length > 1 ? 70 : 0; ve(c2, id, bat.x + Math.cos(a) * r, bat.y - 40 + Math.sin(a) * r * .3, 90, 90); });
      };
      S.veTren = (c2) => { if (khuay && !xong) ve(c2, 'spoon', bat.x + Math.cos(goc) * 110, bat.y - 90 + Math.sin(goc) * 30, 40, 160, { xoay: Math.cos(goc) * .3 }); };
      S.tha = (v, p) => {
        if (!trong(p, bat)) return traVe(v);
        if (!v.dung) { traVe(v); return sai('Nhân nem không có chanh.', 'There is no lime in the filling.'); }
        v.an = true; vao.push(v.id); AM.dung(); noi1(v.vi); vun(bat.x, bat.y - 60, '#F6C34A', 8);
        const can = S.vat.filter(x => x.dung).length;
        if (vao.length < can) return fb(true, vao.length + ' / ' + can, vao.length + ' / ' + can);
        khuay = true; S.keoDuoc = false; fb(true, 'Giờ khuấy đều nhé: vẽ vòng tròn trên bát.', 'Now stir: draw circles on the bowl.');
        nut([['Khuấy', 'Stir', () => { buoc(Math.PI / 2); }, true]]);
      };
      const buoc = (dg) => {
        if (!khuay || xong) return; goc += dg; tong += Math.abs(dg);
        if (Math.floor(tong / Math.PI) !== Math.floor((tong - Math.abs(dg)) / Math.PI)) AM.bop();
        if (tong >= Math.PI * 4) { xong = true; AM.dung(); vun(bat.x, bat.y - 40, '#C98A7E', 14); fb(true, 'Nhân nem đã trộn đều.', 'The filling is mixed.'); nut([]); tiep(); }
      };
      S.di = (p, bam) => { if (!khuay || !bam) { cu = null; return; } const a = Math.atan2(p.y - (bat.y - 40), p.x - bat.x); if (cu !== null) { let dg = a - cu; if (dg > Math.PI) dg -= 2 * Math.PI; if (dg < -Math.PI) dg += 2 * Math.PI; buoc(dg); } cu = a; };
      S.len = () => { cu = null; };
    }

    /* 4. Cuốn nem: kéo nhân lên bánh đa nem, vuốt lên 3 lần */
    function cCuon() {
      const giay = { x: 430, y: 380, w: 320, h: 320 }; S.dich = giay; S.keoDuoc = true;
      S.vat.push(vat('filling', 800, 400, 150, 120, { vi: 'nhân', en: 'filling' }));
      let gd = -1, tg = 0;
      const R0 = 150;
      // vẽ một mảnh bánh đa (đường clip) bằng chính tranh bánh đa, có viền
      const giayTrong = (c2, x, y, duong, mo) => { c2.save(); c2.globalAlpha = mo == null ? 1 : mo; c2.clip(duong); ve(c2, 'rice_paper', x, y, R0 * 2.3, R0 * 2.3); c2.strokeStyle = '#B49A6A'; c2.lineWidth = 5; c2.stroke(duong); c2.restore(); };
      // khúc nhân nem: lấy phần nhân trong tranh bát nhân, cắt thành khúc dài bo tròn
      const khucNhan = (c2, x, y, mo) => { c2.save(); c2.globalAlpha = mo == null ? 1 : mo; const kh = new Path2D(); kh.roundRect ? kh.roundRect(x - 100, y - 26, 200, 52, 26) : kh.rect(x - 100, y - 26, 200, 52); c2.clip(kh); ve(c2, 'filling', x, y + 22, 560, 560); c2.strokeStyle = 'rgba(120,60,50,.55)'; c2.lineWidth = 4; c2.stroke(kh); c2.restore(); };
      S.ve = (c2, ts) => {
        ve(c2, 'board', 470, 400, 640, 330);
        const x = giay.x, y = giay.y, k = Math.min(1, (ts - tg) / 450), e = 1 - Math.pow(1 - k, 3);
        const tron = new Path2D(); tron.ellipse(x, y, R0, R0, 0, 0, Math.PI * 2);
        if (gd < 0) { ve(c2, 'rice_paper', x, y, R0 * 2.3, R0 * 2.3); return; }
        if (gd === 0) { ve(c2, 'rice_paper', x, y, R0 * 2.3, R0 * 2.3); khucNhan(c2, x, y + 62 + (1 - e) * -40, e); return; }
        // gấp: phản chiếu một chỏm bánh đa qua đường gấp, có hoạt hình
        const L = y + 96, xT = x - 104, xP = x + 104;
        const gap = (c2, kep, lat, ky) => { c2.save(); lat(c2, ky); c2.beginPath(); kep(c2); c2.clip(); giayTrong(c2, x, y, tron, .93); c2.restore(); };
        if (gd <= 2) {
          c2.save(); c2.beginPath(); c2.rect(x - R0, y - R0, R0 * 2, L - (y - R0)); if (gd === 2) { c2.rect(0, 0, 0, 0); } c2.clip();
          if (gd === 2) { c2.beginPath(); c2.rect(xT, y - R0, xP - xT, R0 * 2); c2.clip(); }
          giayTrong(c2, x, y, tron); c2.restore();
          khucNhan(c2, x, y + 62);
          const k1 = gd === 1 ? e : 1;
          gap(c2, c3 => c3.rect(x - R0, L, R0 * 2, R0), (c3) => { c3.translate(0, L); c3.scale(1, 1 - 2 * k1); c3.translate(0, -L); });
          if (gd === 2) {
            gap(c2, c3 => c3.rect(x - R0, y - R0, xT - (x - R0), R0 * 2), c3 => { c3.translate(xT, 0); c3.scale(1 - 2 * e, 1); c3.translate(-xT, 0); });
            gap(c2, c3 => c3.rect(xP, y - R0, R0, R0 * 2), c3 => { c3.translate(xP, 0); c3.scale(1 - 2 * e, 1); c3.translate(-xP, 0); });
          }
          return;
        }
        // gd 3: cuộn tròn: cuộn nem chạy lên, bánh đa phía trên thu dần
        const dinh = y + 70 - 110 * e;
        if (e < 1) { c2.save(); c2.beginPath(); c2.rect(x - R0, y - R0, R0 * 2, Math.max(0, dinh - (y - R0))); c2.clip(); const t2 = new Path2D(); t2.roundRect ? t2.roundRect(x - 82, y - R0 + 10, 164, R0 * 2 - 20, 60) : t2.rect(x - 82, y - R0 + 10, 164, R0 * 2 - 20); giayTrong(c2, x, y, t2); c2.restore(); }
        ve(c2, 'nem_raw', x, dinh, 240 + 40 * e, 240 + 40 * e, { xoay: Math.sin(e * Math.PI) * .04 });
        if (e >= 1) { ve(c2, 'nem_raw', x + 80, y + 105, 200, 200); ve(c2, 'nem_raw', x - 90, y + 105, 200, 200); }
      };
      S.veTren = (c2, ts) => { if (gd >= 0 && gd < 3 && !it()) { c2.font = '44px sans-serif'; c2.textAlign = 'center'; c2.fillText('⬆️', giay.x + 210, giay.y + 60 - ((ts / 8) % 80)); } };
      S.tha = (v, p) => {
        if (!trong(p, giay)) return traVe(v);
        v.an = true; gd = 0; tg = S.t; S.keoDuoc = false; AM.dung();
        fb(true, 'Vuốt lên để cuốn.', 'Swipe up to roll.');
        nut([['Cuốn', 'Roll', () => cuon(), true]]);
      };
      const cuon = () => {
        if (gd < 0 || gd >= 3 || S.t - tg < 350) return; gd++; tg = S.t; AM.bop();
        if (gd === 3) { AM.dung(); fb(true, 'Cuốn chặt tay rồi. Mình cuốn thêm hai cái nữa nhé!', 'Rolled tightly. Here are two more!'); nut([]); tiep(1600); }
      };
      S.len = (p) => { if (gd >= 0 && y0 - p.y > 60 && Math.abs(p.x - x0) < 120) cuon(); };
    }

    /* 5. Rán: thả 3 cái nem vào chảo dầu sôi; chạm khi vàng để lật, rồi vớt ra; để quá thì cháy */
    function cRan() {
      const chao = { x: 430, y: 380, w: 560, h: 380 }; S.dich = chao; S.keoDuoc = true;
      [0, 1, 2].forEach(i => S.vat.push(vat('nem_raw', 840, 250 + i * 100, 170, 170, { nhan: false })));
      const vao = []; const R0 = { dang: false, bd: 0, mat: 0, lat: -9 }; S.ran = R0;
      const MAU = [[243, 227, 181], [222, 158, 52], [90, 52, 18]];
      const pha = (a, b, x) => a.map((v, i) => Math.round(v + (b[i] - v) * x));
      const mauLuc = p => p < .66 ? pha(MAU[0], MAU[1], Math.min(1, p / .66)) : pha(MAU[1], MAU[2], Math.min(1, (p - .66) / .34));
      const nhanh = it() ? 9000 : 6000;
      const tienDo = () => R0.dang ? Math.min(1.05, (performance.now() - R0.bd) / nhanh) : 0;
      S.ve = (c2, ts) => {
        ve(c2, vao.length ? 'pan_frying' : 'pan_empty', chao.x, chao.y, chao.w, chao.h);
        const p = tienDo(), m = mauLuc(Math.min(1, p));
        vao.forEach((_, i) => {
          const dl = ts - R0.lat, lat = dl < 420 ? Math.cos(dl / 420 * Math.PI * 2) : 1, nhay = dl < 420 ? -Math.sin(dl / 420 * Math.PI) * 46 : 0;
          const vang = R0.xong ? 1 : R0.dang ? Math.min(1, p / .66) : 0, chay = R0.dang ? Math.max(0, (p - .82) / .2) : 0;
          const nx = chao.x - 20 + (R0.dang ? Math.sin(ts / 55 + i * 2) * 1.6 : 0), ny = chao.y - 70 + i * 70 + nhay;
          const xoay = dl < 420 ? Math.sin(dl / 420 * Math.PI) * .12 * (i % 2 ? 1 : -1) : 0;
          if (vang < 1) ve(c2, 'nem_raw', nx, ny, 250, 250, { sy: lat, xoay });
          if (vang > 0) ve(c2, 'nem_fried', nx, ny, 250, 250, { sy: lat, xoay, mo: vang, loc: chay > 0 ? 'brightness(' + (1 - Math.min(1, chay) * .5) + ')' : '' });
          if (R0.dang && !ANH.nem_fried) { c2.save(); c2.globalAlpha = .9; R(c2, chao.x - 125, chao.y - 70 + i * 70 - 16, 210, 32, 16, 'rgb(' + m.join(',') + ')'); c2.restore(); }
        });
        if (vao.length && !R0.xong) for (let i = 0; i < 9; i++) { const k = ((ts / 900) + i / 9) % 1; c2.beginPath(); c2.arc(chao.x - 200 + i * 45, chao.y + 90 - k * 150, 5 + i % 3, 0, Math.PI * 2); c2.strokeStyle = 'rgba(255,255,255,' + (0.8 - k * .8) + ')'; c2.lineWidth = 2; c2.stroke(); }
        if (R0.dang) {
          const bx = 230, bw = 500, by = 600;
          const g = c2.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, '#F3E3B5'); g.addColorStop(.52, '#F3E3B5'); g.addColorStop(.52, '#E2A33A'); g.addColorStop(.82, '#E2A33A'); g.addColorStop(.82, '#5A3412'); g.addColorStop(1, '#5A3412');
          R(c2, bx, by, bw, 18, 9, g); R(c2, bx + bw * Math.min(1, p) - 4, by - 8, 8, 34, 4, '#003060');
          chu('vàng / golden', bx + bw * .67, by - 12, 14, '#7a4a10', 'center', 700);
          // gợi ý rõ: chờ vàng → chạm vào chảo (không kéo)
          const vx = bx + bw * .67, nhip = Math.sin(ts / 160);
          c2.save(); c2.fillStyle = '#C9483C'; c2.beginPath(); c2.moveTo(vx - 12, by - 44 + nhip * 3); c2.lineTo(vx + 12, by - 44 + nhip * 3); c2.lineTo(vx, by - 28 + nhip * 3); c2.closePath(); c2.fill(); c2.restore();
          const bong = (vi, en, mau) => { c2.save(); c2.font = '800 38px ' + PHONG; const w = Math.max(c2.measureText(vi).width, 260) + 56; R(c2, 480 - w / 2, 70, w, 108, 26, 'rgba(255,255,255,.97)', mau, 4); c2.beginPath(); c2.moveTo(456, 176); c2.lineTo(470, 206); c2.lineTo(500, 176); c2.closePath(); c2.fillStyle = 'rgba(255,255,255,.97)'; c2.fill(); chu(vi, 480, 122, 38, mau, 'center', 800); chu(en, 480, 160, 26, '#55606a', 'center', 400); c2.restore(); };
          if (p < .52) bong('⏳ Chờ nem vàng…', 'Wait until golden…', '#7a4a10');
          else if (p <= .82) {
            const lat1 = R0.mat === 0;
            bong(lat1 ? 'Chạm vào chảo để LẬT!' : 'Chạm vào chảo để VỚT RA!', lat1 ? 'Tap the pan to FLIP!' : 'Tap the pan to TAKE OUT!', '#2E7D32');
            const k = (ts % 700) / 700, nhan = k < .3 ? k / .3 : 1 - (k - .3) / .7;
            c2.save(); c2.globalAlpha = .9 - nhan * .5; c2.strokeStyle = '#F6B21A'; c2.lineWidth = 6; c2.beginPath(); c2.arc(chao.x - 10, chao.y - 10, 40 + nhan * 50, 0, Math.PI * 2); c2.stroke(); c2.restore();
            c2.save(); c2.font = '96px sans-serif'; c2.textAlign = 'center'; c2.fillText('👆', chao.x + 10, chao.y + 90 - (1 - nhan) * 26); c2.restore();
          }
          if (p >= 1) { sai('Cháy rồi! Mình rán lại nhé.', 'It burned! Let’s fry again.'); R0.bd = performance.now(); }
        }
      };
      const bam = () => {
        if (!R0.dang) return; const p = tienDo();
        if (p < .52) return sai('Chưa vàng, chờ thêm chút.', 'Not golden yet, wait a little.');
        if (p > .82) { R0.bd = performance.now(); return sai('Hơi cháy rồi! Mình rán lại nhé.', 'A little burnt! Let’s fry again.'); }
        R0.mat++; R0.lat = S.t; AM.dung(); vun(chao.x, chao.y - 40, '#F6C34A', 12);
        if (R0.mat === 1) { R0.bd = performance.now(); fb(true, 'Giờ rán mặt kia.', 'Now fry the other side.'); nut([['Vớt ra', 'Take out', bam, true]]); }
        else { R0.dang = false; R0.xong = true; AM.tatXeo(); fb(true, 'Vàng giòn!', 'Golden and crispy!'); nut([]); tiep(1300); }
      };
      S.tha = (v, p) => {
        if (!trong(p, chao)) return traVe(v);
        v.an = true; vao.push(1); AM.bop(); AM.batXeo();
        if (vao.length === 3) { S.keoDuoc = false; R0.dang = true; R0.bd = performance.now(); fb(true, 'Chạm vào chảo khi nem vàng đều để lật.', 'Tap the pan when golden to flip.'); nut([['Lật', 'Flip', bam, true]]); }
      };
      S.xuong = () => bam();
    }

    /* 6. Thành phẩm */
    function cAn() {
      const dia = { x: 540, y: 410, w: 540, h: 350 }; S.dich = dia; S.keoDuoc = true;
      const ke = [['bun', 'bún', 'rice noodles', 1], ['herbs', 'rau sống', 'fresh herbs', 1], ['dipping_sauce', 'nước chấm', 'dipping sauce', 1], ['lime', 'chanh', 'lime', 0]];
      API.tron(ke).forEach((k, i) => S.vat.push(vat(k[0], 150 + i * 220, 120, 120, 120, { vi: k[1], en: k[2], dung: !!k[3] })));
      const VI_TRI = { bun: [-150, 30, 170], herbs: [150, -40, 190], dipping_sauce: [170, 90, 140] }, coRoi = [];
      S.ve = (c2) => {
        ve(c2, 'plate_done', dia.x, dia.y, dia.w, dia.h);
        [0, 1, 2].forEach(i => ve(c2, 'nem_fried', dia.x - 10 + (i - 1) * 18, dia.y - 40 + i * 44, 240, 240, { xoay: -.1 + i * .05 }));
        coRoi.forEach(id => { const [dx, dy, to] = VI_TRI[id]; ve(c2, id, dia.x + dx, dia.y + dy, to, to); });
      };
      S.tha = (v, p) => {
        if (!trong(p, dia)) return traVe(v);
        if (!v.dung) { traVe(v); return sai('Nem ăn với bún, rau sống và nước chấm.', 'Nem goes with rice noodles, herbs and dipping sauce.'); }
        v.an = true; coRoi.push(v.id); AM.dung(); noi1(v.vi); vun(dia.x, dia.y, '#8CCB6A', 10);
        const can = S.vat.filter(x => x.dung).length;
        if (coRoi.length < can) return fb(true, coRoi.length + ' / ' + can, coRoi.length + ' / ' + can);
        S.keoDuoc = false; const id = setTimeout(ketThuc, 900); huyDs.push(() => clearTimeout(id));
      };
    }
    /* ---------- chặng dùng chung cho các món (dữ liệu ở nau/cong-thuc.js) ---------- */
    const hang = (n, y, to) => { const gap = Math.min(150, 880 / Math.max(1, n)); return i => ({ x: 480 + (i - (n - 1) / 2) * gap, y: y, w: Math.min(to || 104, gap - 18), h: Math.min(to || 104, gap - 18) }); };
    // thả đúng nguyên liệu vào đồ đựng (sai thì về chỗ), có thể khuấy, xong thì hiện thành phẩm của chặng
    function gTha(ch) {
      const co = ch.dichCo || [400, 270], dich = { x: 480, y: ch.dichY || 420, w: co[0], h: co[1] }; S.dich = dich; S.keoDuoc = true;
      const ke = API.tron(ch.ke.slice()), vt = hang(ke.length, 132);
      ke.forEach((k, i) => { const q = vt(i); S.vat.push(vat(k[0], q.x, q.y, q.w, q.h, { vi: k[1], en: k[2], dung: k[3] !== 0 })); });
      const can = S.vat.filter(x => x.dung).length, vao = []; let goc = 0, tong = 0, cu = null, khuay = false, xong = false;
      S.ve = (c2) => {
        ve(c2, ch.dich || 'bowl', dich.x, dich.y, dich.w, dich.h);
        (ch.trong || []).forEach((id, i) => ve(c2, id, dich.x + (i - ((ch.trong.length - 1) / 2)) * 90, dich.y - 40, 150, 150));
        if (xong && ch.sau) { const t = ch.sauCo || 240; ve(c2, ch.sau, dich.x, dich.y - (ch.sauY == null ? 30 : ch.sauY), t, t); return; }
        vao.forEach((id, i) => { const a = goc + i * Math.PI * 2 / Math.max(1, vao.length), r = vao.length > 1 ? Math.min(90, co[0] * .2) : 0; ve(c2, id, dich.x + Math.cos(a) * r, dich.y - 40 + Math.sin(a) * r * .3, 100, 100); });
      };
      S.veTren = (c2) => { if (khuay && !xong) ve(c2, 'spoon', dich.x + Math.cos(goc) * 110, dich.y - 90 + Math.sin(goc) * 30, 40, 160, { xoay: Math.cos(goc) * .3 }); };
      const hoanTat = () => { xong = true; AM.dung(); vun(dich.x, dich.y - 40, ch.mau || '#F6C34A', 14); fb(true, (ch.xong || [])[0], (ch.xong || [])[1]); nut([]); tiep(1500); };
      S.tha = (v, p) => {
        if (!trong(p, dich)) return traVe(v);
        if (!v.dung) { traVe(v); const m = ch.sai || ['Món này không cần ' + v.vi + '.', 'This dish doesn’t need ' + v.en + '.']; return sai(m[0], m[1]); }
        v.an = true; vao.push(v.id); AM.dung(); noi1(v.vi); vun(dich.x, dich.y - 60, ch.mau || '#F6C34A', 8);
        if (vao.length < can) return fb(true, vao.length + ' / ' + can, vao.length + ' / ' + can);
        S.keoDuoc = false;
        if (!ch.khuay) return hoanTat();
        khuay = true; fb(true, 'Giờ khuấy đều nhé: vẽ vòng tròn trên bát.', 'Now stir: draw circles on the bowl.');
        nut([[ch.nutKhuay ? ch.nutKhuay[0] : 'Khuấy', ch.nutKhuay ? ch.nutKhuay[1] : 'Stir', () => buoc(Math.PI / 2), true]]);
      };
      const buoc = (dg) => {
        if (!khuay || xong) return; goc += dg; tong += Math.abs(dg);
        if (Math.floor(tong / Math.PI) !== Math.floor((tong - Math.abs(dg)) / Math.PI)) AM.bop();
        if (tong >= Math.PI * 4) hoanTat();
      };
      S.di = (p, bam) => { if (!khuay || !bam) { cu = null; return; } const a = Math.atan2(p.y - (dich.y - 40), p.x - dich.x); if (cu !== null) { let dg = a - cu; if (dg > Math.PI) dg -= 2 * Math.PI; if (dg < -Math.PI) dg += 2 * Math.PI; buoc(dg); } cu = a; };
      S.len = () => { cu = null; };
      if (!it()) { const v = S.vat.find(v => v.dung); let t0 = performance.now(); const sau = S.veTren; S.veTren = (c2, ts) => { sau(c2, ts); const k = (ts - t0) / 2000; if (k > 1 || !v || v.an) return; const e = k < .5 ? k * 2 : 1; c2.save(); c2.globalAlpha = .55 * (1 - Math.max(0, k - .8) * 5); c2.font = '44px sans-serif'; c2.textAlign = 'center'; c2.fillText('👆', v.x + (dich.x - v.x) * e + 20, v.y + (dich.y - 60 - v.y) * e + 50); c2.restore(); }; }
    }
    // chạm nhiều lần để biến đổi (thái, nặn, xé, bóc, cuốn…): tranh "tu" mờ dần thành "den"
    function gBien(ch) {
      const ds = ch.ds, L = ch.lan || 4, cu = ch.cu, xong = []; let k = 0, lan = 0, tg = -9;
      const nen = { x: 470, y: 380 }, co = ch.nenCo || [620, 330];
      const bam = () => {
        if (k >= ds.length || S.t - tg < 180) return;
        tg = S.t; lan++; if (cu === 'knife') AM.dao(); else AM.bop();
        vun(nen.x, nen.y - 20, ds[k].mau || ch.mau || '#F6C34A', 8);
        if (lan === 1) noi1(ds[k].vi);
        if (lan >= L) {
          AM.dung(); xong.push(ds[k].den); k++; lan = 0;
          if (k >= ds.length) { fb(true, (ch.xong || [])[0], (ch.xong || [])[1]); nut([]); tiep(1300); }
          else fb(true, k + ' / ' + ds.length, k + ' / ' + ds.length);
        }
      };
      S.ve = (c2) => {
        ve(c2, ch.nen || 'board', nen.x, nen.y, co[0], co[1]);
        const n = xong.length; xong.forEach((id, i) => ve(c2, id, 480 + (i - (n - 1) / 2) * 130 + (k < ds.length ? 0 : 0), k < ds.length ? 530 : 380, k < ds.length ? 110 : 220, k < ds.length ? 110 : 220));
        if (k >= ds.length) return;
        const m = ds[k], nay = S.t - tg, e = Math.min(1, (lan - (nay < 260 ? 1 - nay / 260 : 0)) / L), sy = nay < 160 ? 1 - Math.sin(nay / 160 * Math.PI) * .06 : 1;
        ve(c2, m.tu, 440, 360, 270, 270, { mo: 1 - e * .9, sy });
        ve(c2, m.den, 440, 360, 260, 260, { mo: Math.min(1, e * 1.1), sy });
        c2.save(); c2.font = '800 26px ' + PHONG; const w = c2.measureText(m.vi).width + 40; R(c2, 240 - w / 2, 120, w, 58, 16, 'rgba(255,255,255,.95)'); chu(m.vi, 240, 148, 26, '#003060', 'center', 800); chu(m.en, 240, 170, 16, '#55606a', 'center', 400); c2.restore();
        for (let i = 0; i < L; i++) E(c2, 440 - (L - 1) * 13 + i * 26, 520, 8, 8, i < lan ? '#5BA34A' : 'rgba(255,255,255,.8)', '#5BA34A', 2);
      };
      S.veTren = (c2, ts) => {
        if (k >= ds.length) return;
        const dt = ts - tg, xuong = dt < 180 ? Math.sin(dt / 180 * Math.PI) * 70 : Math.sin(ts / 400) * 4;
        if (cu) ve(c2, cu, 610, 250 + xuong, cu === 'knife' ? 90 : 50, cu === 'knife' ? 225 : 190, { xoay: -.12 });
        if (lan === 0 && k === 0 && !it()) { c2.font = '56px sans-serif'; c2.textAlign = 'center'; c2.fillText('👆', 470, 330 + Math.sin(ts / 250) * 12); }
      };
      S.xuong = () => bam();
      nut([[ch.nut[0], ch.nut[1], bam, true]]);
    }
    // nấu trên bếp: thả vào nồi/chảo/vỉ, chờ thanh canh giờ tới vùng vàng rồi chạm (lật nếu cần)
    function gNau(ch) {
      const co = ch.bepCo || [560, 380], bep = { x: 430, y: 380, w: co[0], h: co[1] }; S.dich = bep; S.keoDuoc = true;
      const so = ch.so || 1, ten = ch.ten || ['', ''];
      for (let i = 0; i < so; i++) S.vat.push(vat(ch.song, 840, so > 1 ? 230 + i * 110 : 330, 150, 150, i ? { nhan: false } : { vi: ten[0], en: ten[1] }));
      const vao = []; const R0 = { dang: false, bd: 0, mat: 0, lat: -9 };
      const lan = ch.lat ? 2 : 1, nhanh = it() ? 9000 : (ch.giay || 6) * 1000;
      const tienDo = () => R0.dang ? Math.min(1.05, (performance.now() - R0.bd) / nhanh) : 0;
      const choVi = ch.cho || ['⏳ Chờ chín…', 'Wait until cooked…'], ok1 = ch.ok || ['Chạm vào để VỚT RA!', 'Tap to TAKE OUT!'], okLat = ['Chạm vào để LẬT!', 'Tap to FLIP!'];
      S.ve = (c2, ts) => {
        ve(c2, vao.length && ch.bepDang ? ch.bepDang : ch.bep, bep.x, bep.y, bep.w, bep.h);
        const p = tienDo(), chin = R0.xong ? 1 : R0.dang ? Math.min(1, p / .66) : 0, chay = R0.dang ? Math.max(0, (p - .82) / .2) : 0;
        vao.forEach((_, i) => {
          const dl = ts - R0.lat, lat = dl < 420 ? Math.cos(dl / 420 * Math.PI * 2) : 1, nhay = dl < 420 ? -Math.sin(dl / 420 * Math.PI) * 46 : 0;
          const t = ch.co || 200, nx = bep.x - 10 + (so > 1 ? (i - (so - 1) / 2) * (t * .55) : 0) + (R0.dang ? Math.sin(ts / 70 + i * 2) * 1.5 : 0), ny = bep.y - (ch.dy == null ? 40 : ch.dy) + nhay;
          if (chin < 1) ve(c2, ch.song, nx, ny, t, t, { sy: lat });
          if (chin > 0) ve(c2, ch.chin, nx, ny, t, t, { sy: lat, mo: chin, loc: chay > 0 ? 'brightness(' + (1 - Math.min(1, chay) * .5) + ')' : '' });
        });
        if (vao.length && !R0.xong) for (let i = 0; i < 9; i++) { const k = ((ts / 900) + i / 9) % 1; c2.beginPath(); c2.arc(bep.x - 200 + i * 45, bep.y - 30 - k * 170, 5 + i % 3, 0, Math.PI * 2); c2.strokeStyle = 'rgba(255,255,255,' + (0.8 - k * .8) + ')'; c2.lineWidth = 2; c2.stroke(); }
        if (!R0.dang) return;
        const bx = 230, bw = 500, by = 600;
        const g = c2.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, '#F3E3B5'); g.addColorStop(.52, '#F3E3B5'); g.addColorStop(.52, '#E2A33A'); g.addColorStop(.82, '#E2A33A'); g.addColorStop(.82, '#5A3412'); g.addColorStop(1, '#5A3412');
        R(c2, bx, by, bw, 18, 9, g); R(c2, bx + bw * Math.min(1, p) - 4, by - 8, 8, 34, 4, '#003060');
        chu('vừa / ready', bx + bw * .67, by - 12, 14, '#7a4a10', 'center', 700);
        const bong = (vi, en, mau) => { c2.save(); c2.font = '800 38px ' + PHONG; const w = Math.max(c2.measureText(vi).width, 260) + 56; R(c2, 480 - w / 2, 70, w, 108, 26, 'rgba(255,255,255,.97)', mau, 4); chu(vi, 480, 122, 38, mau, 'center', 800); chu(en, 480, 160, 26, '#55606a', 'center', 400); c2.restore(); };
        if (p < .52) bong(choVi[0], choVi[1], '#7a4a10');
        else if (p <= .82) {
          const m = (lan === 2 && R0.mat === 0) ? okLat : ok1; bong(m[0], m[1], '#2E7D32');
          const k = (ts % 700) / 700, nh = k < .3 ? k / .3 : 1 - (k - .3) / .7;
          c2.save(); c2.globalAlpha = .9 - nh * .5; c2.strokeStyle = '#F6B21A'; c2.lineWidth = 6; c2.beginPath(); c2.arc(bep.x, bep.y - 20, 40 + nh * 50, 0, Math.PI * 2); c2.stroke(); c2.restore();
          c2.save(); c2.font = '96px sans-serif'; c2.textAlign = 'center'; c2.fillText('👆', bep.x + 20, bep.y + 80 - (1 - nh) * 26); c2.restore();
        }
        if (p >= 1) { sai('Quá lửa rồi! Mình làm lại nhé.', 'Overcooked! Let’s try again.'); R0.bd = performance.now(); }
      };
      const bam = () => {
        if (!R0.dang) return; const p = tienDo();
        if (p < .52) return sai('Chưa được, chờ thêm chút.', 'Not ready yet, wait a little.');
        if (p > .82) { R0.bd = performance.now(); return sai('Quá lửa rồi! Mình làm lại nhé.', 'Overcooked! Let’s try again.'); }
        R0.mat++; R0.lat = S.t; AM.dung(); vun(bep.x, bep.y - 40, '#F6C34A', 12);
        if (R0.mat < lan) { R0.bd = performance.now(); fb(true, 'Giờ làm mặt kia.', 'Now the other side.'); nut([['Vớt ra', 'Take out', bam, true]]); }
        else { R0.dang = false; R0.xong = true; AM.tatXeo(); fb(true, (ch.xong || [])[0], (ch.xong || [])[1]); nut([]); tiep(1300); }
      };
      S.tha = (v, p) => {
        if (!trong(p, bep)) return traVe(v);
        v.an = true; vao.push(1); AM.bop(); if (ch.xeo) AM.batXeo(); if (vao.length === 1) noi1(ten[0]);
        if (vao.length === so) { S.keoDuoc = false; R0.dang = true; R0.bd = performance.now(); fb(true, 'Chạm vào khi thanh tới vùng vàng.', 'Tap when the bar reaches the yellow zone.'); nut([[lan === 2 ? 'Lật' : (ch.nut || ['Vớt ra', 'Take out'])[0], lan === 2 ? 'Flip' : (ch.nut || ['Vớt ra', 'Take out'])[1], bam, true]]); }
      };
      S.xuong = () => bam();
    }
    function ketThuc() {
      xoaFb(); S.vat = []; S.tha = null; S.dich = null; xoaCuChi(); chang = mon.chang.length;
      el.querySelectorAll('.nc-buoc li').forEach(li => li.className = 'xong');
      tieuDe('Ngon tuyệt! Hoàn thành!', 'Delicious! All done!');
      AM.tatXeo(); AM.vui();
      const tong = mon.chang.length, dung = mon.chang.slice(0, tong).filter((x, i) => !loi[i]).length, tile = dung / tong;
      const sao = tile >= .8 ? 3 : tile >= .5 ? 2 : 1;
      API.setStar(d.id, 'cook', sao); xongTro();
      API.ghiKetQua(d, 'cook', dung, tong, sao, batDau, mon.chang.slice(0, tong).map((x, i) => API.cauKQ('chang-' + (i + 1), d.steps[Math.min(x.buoc, d.steps.length - 1)][0], !loi[i], 'tu-vung', 'khac')));
      const mau = ['#F08A8A', '#7FC4E8', '#F6C34A', '#8CCB6A', '#C99BE0', '#F7A64A'];
      for (let i = 0; i < (it() ? 0 : 140); i++) S.phao.push({ x: Math.random() * W, y: -Math.random() * 300, vx: (Math.random() - .5) * 2, vy: 1 + Math.random() * 3, q: Math.random() * 6, vq: (Math.random() - .5) * .3, mau: mau[i % mau.length] });
      S.ve = (c2, ts) => {
        ve(c2, 'trau', 150, 360, 220, 260);
        if (mon.thanhPham) ve(c2, mon.thanhPham, 580, 390, 420, 420);
        else {
        ve(c2, 'plate_done', 560, 390, 520, 340);
        ve(c2, 'herbs', 700, 315, 160, 160); ve(c2, 'bun', 660, 430, 130, 130); ve(c2, 'dipping_sauce', 770, 480, 120, 120);
        [0, 1, 2].forEach(i => ve(c2, 'nem_fried', 500 + (i - 1) * 20, 360 + i * 46, 260, 260, { xoay: -.1 + i * .05 }));
        }
        for (let i = 0; i < 3; i++) { const on = i < sao; c2.save(); c2.translate(410 + i * 80, 120 + (i === 1 ? -14 : 0)); c2.scale(1 + Math.sin(ts / 300 + i) * .04, 1 + Math.sin(ts / 300 + i) * .04); chu('★', 0, 26, 86, on ? '#F6B21A' : 'rgba(0,0,0,.12)'); c2.restore(); }
      };
      const yNghia = String(d.meaningVi || d.meaning || '').split(/(?<=\.)\s/)[0], yEn = String(d.meaning || '').split(/(?<=\.)\s/)[0];
      el.querySelector('#nc-fb').innerHTML = '<div class="nc-buu"><img src="' + esc(d.img) + '" alt="' + esc(d.en) + '" width="800" height="600"><div><p class="eyebrow" style="margin:0">' + API.VN('Bưu thiếp văn hoá', 'Culture postcard') + '</p>' +
        '<p lang="vi" style="margin:.3em 0 0">' + esc(yNghia) + '</p>' + (d.meaningVi ? '<p lang="en" class="muted" style="margin:.2em 0 0">' + esc(yEn) + '</p>' : '') + '</div></div>';
      nut([[tile < .8 ? 'Ôn lại' : 'Chơi lại', tile < .8 ? 'Practise again' : 'Play again', () => chay(d, el, xongTro, API), true]]);
    }

    /* màn mở đầu: câu mục tiêu có loa */
    function moDau() {
      tieuDe('Hôm nay mình học: nấu ' + d.vi.toLowerCase(), 'Today’s lesson: cook ' + d.vi);
      S.vat = []; S.ve = (c2, ts) => {
        ve(c2, 'trau', 200, 340, 260, 300);
        R(c2, 360, 150, 520, 300, 30, 'rgba(255,255,255,.93)');
        chu('Nấu ăn cùng Trâu Con', 620, 220, 40, '#C9483C', 'center', 800);
        chu('Cook with Trâu Con', 620, 256, 22, '#55606a', 'center', 400);
        if (mon.thanhPham) ve(c2, mon.thanhPham, 620, 330, 150, 150);
        else mon.ke.slice(0, 5).forEach((k, i) => ve(c2, k.id, 450 + i * 85, 340 + Math.sin(ts / 400 + i) * 5, 80, 80));
        chu(d.vi, 620, 430, 26, '#003060', 'center', 800);
      };
      nut([['Vào bếp', 'Start cooking', () => { AM.lay(); API.noi('Cách làm ' + d.vi + '.'); sang(0); }, true]]);
    }

    el.__ncHuy = () => { cancelAnimationFrame(raf); AM.tatXeo(); huyDs.forEach(f => { try { f(); } catch (e) {} }); };
    // tab khác thay nội dung thì dừng vòng vẽ và tiếng xèo
    const mo = new MutationObserver(() => { if (!cv.isConnected) { el.__ncHuy(); mo.disconnect(); } }); mo.observe(el, { childList: true });
    el.__ncS = S; // để kiểm thử tự động đọc vị trí vật
    moDau();
    raf = requestAnimationFrame(khung);
    napAnh();
    void song;
  }

  window.VAOBEP_NAU = { co: id => !!NAU[id] && NAU[id].an !== true, chay: chay, napAnh: napAnh, manifest: MAC_DINH };
})();
