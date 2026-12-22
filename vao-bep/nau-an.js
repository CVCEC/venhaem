/* Nấu cùng Trâu Con – trò mô phỏng nấu ăn 2D cho Vào Bếp Nhà Em (CVCEC 22-12-2026, món mẫu: Nem rán).
   Người học làm từng bước của món theo đúng thứ tự: kéo nguyên liệu vào đúng chỗ (hoặc chạm nguyên liệu rồi
   chạm chỗ đặt), vuốt để thái, xoay vòng để khuấy, vuốt lên để cuốn, chạm đúng lúc để lật và vớt.
   Vòng học 5 bước: câu mục tiêu có loa → xem mẫu 2 giây ở mỗi trạm → chơi → sao + bưu thiếp → Ôn lại / Món tiếp.
   Chạm/kéo bằng Pointer Events; mọi tiếng đọc đi qua trang (API.noi → TTV.phat), không gọi speechSynthesis.
   Dữ liệu món: NAU[id]. Trang chỉ hiện tab "Nấu cùng Trâu Con" cho món có trong NAU. */
(function () {
  'use strict';
  const W = 'img/words/', V = '?v=20261222';
  const the = (tep, vi) => ({ img: W + tep + '.jpg' + V, vi: vi });

  const NAU = {
    nem: {
      tram: [
        { loai: 'tha', buoc: 0, vi: 'Ngâm miến và mộc nhĩ', en: 'Soak the noodles and mushrooms', cho: 'bat-nuoc',
          dung: [the('nem-mien', 'miến'), the('nem-moc-nhi', 'mộc nhĩ')],
          nhieu: [the('nem-trung', 'trứng'), the('nem-thit-lon-xay', 'thịt lợn xay')],
          sai: ['Chỉ ngâm đồ khô cho mềm thôi.', 'Only the dry things need soaking.'] },
        { loai: 'thai', buoc: 1, vi: 'Thái nhỏ', en: 'Chop finely',
          mon: [the('nem-moc-nhi', 'mộc nhĩ'), the('nem-ca-rot', 'cà rốt'), the('nem-hanh-kho', 'hành khô')] },
        { loai: 'tha', buoc: 2, vi: 'Trộn nhân', en: 'Mix the filling', cho: 'bat-tron', khuay: true,
          dung: [the('nem-thit-lon-xay', 'thịt lợn xay'), the('nem-mien', 'miến'), the('nem-moc-nhi', 'mộc nhĩ'),
                 the('nem-ca-rot', 'cà rốt'), the('nem-hanh-kho', 'hành khô'), the('nem-trung', 'trứng')],
          nhieu: [the('phoga-chanh', 'chanh')],
          sai: ['Nhân nem không có chanh.', 'There is no lime in the filling.'] },
        { loai: 'cuon', buoc: 3, vi: 'Cuốn nem', en: 'Roll the nem' },
        { loai: 'ran', buoc: 4, vi: 'Rán vàng', en: 'Fry until golden' },
        { loai: 'tha', buoc: 5, vi: 'Bày ra đĩa', en: 'Serve on a plate', cho: 'dia',
          dung: [the('nem-ran', 'rán'), the('bunmoc-bun', 'bún'), the('buncha-rau-song', 'rau sống'), the('buncha-nuoc-cham', 'nước chấm')],
          nhieu: [the('phoga-banh-pho', 'bánh phở'), the('chay-xi-dau', 'xì dầu')],
          sai: ['Nem ăn với bún, rau sống và nước chấm.', 'Nem is eaten with rice noodles, herbs and dipping sauce.'] }
      ]
    }
  };
  // thẻ "rán" là ảnh nem đã rán: đọc tên món thay vì động từ
  const docTen = t => t.img.indexOf('nem-ran') > -1 ? 'Nem rán' : t.vi;

  /* ---------- hình vẽ phẳng (màu chức năng riêng của trò, giữ trong trang) ---------- */
  const SVG = {
    'bat-nuoc': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="70" rx="135" ry="38" fill="#8C5A35"/><path d="M15 70 Q30 190 150 190 Q270 190 285 70Z" fill="#A86E43"/><ellipse cx="150" cy="72" rx="122" ry="30" fill="#9FD0E6"/><path d="M60 72 q20 -8 40 0 M150 66 q20 -8 40 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/></svg>',
    'bat-tron': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="70" rx="135" ry="38" fill="#C9D9DE"/><path d="M15 70 Q30 190 150 190 Q270 190 285 70Z" fill="#EEF3F4"/><path d="M40 120 q110 40 220 0" stroke="#4A7FA0" stroke-width="6" fill="none"/><ellipse cx="150" cy="72" rx="122" ry="30" fill="#F8FAFA"/></svg>',
    'dia': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="110" rx="140" ry="78" fill="#E4E9EA"/><ellipse cx="150" cy="104" rx="140" ry="78" fill="#fff"/><ellipse cx="150" cy="104" rx="104" ry="54" fill="none" stroke="#4A7FA0" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg>',
    'thot': '<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="10" y="20" width="280" height="170" rx="26" fill="#B98552"/><rect x="10" y="12" width="280" height="168" rx="26" fill="#D7A46F"/><path d="M40 50 h120 M60 140 h170 M150 95 h110" stroke="#C48F5B" stroke-width="3" stroke-linecap="round"/></svg>',
    'chao': '<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="232" y="92" width="80" height="18" rx="9" transform="rotate(-12 232 92)" fill="#3A2E28"/><ellipse cx="135" cy="108" rx="128" ry="84" fill="#3A2E28"/><ellipse cx="135" cy="104" rx="112" ry="72" fill="#E9B84A" opacity=".55"/><ellipse cx="100" cy="80" rx="30" ry="10" fill="#fff" opacity=".25"/></svg>'
  };
  const NUOC_SOI = '<span class="nau-bot" style="left:30%"></span><span class="nau-bot" style="left:55%;animation-delay:.5s"></span><span class="nau-bot" style="left:72%;animation-delay:1s"></span>';

  /* ---------- CSS của trò ---------- */
  function ganCSS() {
    if (document.getElementById('nau-css')) return;
    const s = document.createElement('style'); s.id = 'nau-css';
    s.textContent = `
.nau{display:flex;flex-direction:column;gap:12px;position:relative}
.nau-dau{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.nau-dau .loa{min-width:44px;min-height:44px;border-radius:999px;border:0;background:var(--paper-2);cursor:pointer;font-size:20px}
.nau-ten{font-family:var(--f-display);font-weight:800;font-size:clamp(20px,4.6vw,26px)}
.nau-en{font-size:14.5px;color:var(--ink-soft)}
.nau-tien{display:flex;gap:6px}
.nau-tien i{width:28px;height:8px;border-radius:9px;background:var(--paper-2)}
.nau-tien i.xong{background:var(--wood)} .nau-tien i.dang{background:var(--straw)}
.nau-san{position:relative;width:min(100%,420px,52vh);margin:0 auto;aspect-ratio:3/2;touch-action:none;user-select:none;-webkit-user-select:none}
.nau-san>svg{position:absolute;inset:0;width:100%;height:100%}
.nau-san.cho-tha{outline:3px dashed transparent;border-radius:24px;transition:outline-color .15s}
.nau-san.cho-tha.sang{outline-color:var(--straw)}
.nau-trong{position:absolute;left:12%;right:12%;top:18%;bottom:22%;display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:center;pointer-events:none}
.nau-trong img{width:clamp(40px,11vw,56px);height:clamp(40px,11vw,56px);object-fit:cover;object-position:50% 30%;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.18);animation:nau-vao .35s ease-out}
.nau-khay{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.nau-the{width:clamp(72px,20vw,100px);padding:0;border:3px solid transparent;border-radius:16px;background:var(--card);box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:grab;touch-action:none;overflow:hidden;min-height:44px}
.nau-the img{display:block;width:100%;height:auto;pointer-events:none}
.nau-the[aria-pressed="true"]{border-color:var(--straw)}
.nau-the.sai{animation:nau-lac .4s}
.nau-the.da-dung{visibility:hidden}
.nau-keo{position:fixed;z-index:50;pointer-events:none;width:96px;border-radius:16px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.25);transform:translate(-50%,-50%) scale(1.05)}
.nau-keo img{display:block;width:100%;height:auto}
.nau-ma{position:absolute;z-index:3;width:72px;border-radius:14px;overflow:hidden;opacity:.85;pointer-events:none;box-shadow:0 6px 16px rgba(0,0,0,.2)}
.nau-ma img{display:block;width:100%;height:auto}
.nau-goi{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,255,255,.85);display:grid;place-items:center;font-size:28px;pointer-events:none;z-index:3}
.nau-mon{position:absolute;left:50%;top:48%;width:46%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none}
.nau-mon .lat{position:absolute;inset:0;background-size:166% auto;background-position:50% 28%;border-radius:18px;transition:transform .25s ease-out}
.nau-dem{position:absolute;right:8px;top:8px;background:var(--card);border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px}
.nau-nut{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.nau-cuon{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.nau-cuon svg{width:70%;height:auto}
.nau-nhan{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);width:76px;height:44px;border-radius:40% 40% 46% 46%;background:#B4746A;box-shadow:inset 0 -6px 0 rgba(0,0,0,.12);border:0;cursor:grab;touch-action:none}
.nau-cuon-nem{position:absolute;left:50%;top:50%;width:52%;height:22%;transform:translate(-50%,-56%);border-radius:999px;transition:background-color .2s linear;box-shadow:inset 0 -8px 0 rgba(0,0,0,.12),0 3px 0 rgba(0,0,0,.15)}
.nau-cuon-nem.lat-lai{animation:nau-lat .35s}
.nau-vach{position:absolute;left:8%;right:8%;bottom:6px;height:14px;border-radius:9px;background:linear-gradient(90deg,#F3E3B5 0 52%,#E2A33A 52% 82%,#5A3412 82%)}
.nau-kim{position:absolute;top:-6px;width:6px;height:26px;margin-left:-3px;border-radius:3px;background:var(--ink)}
.nau-buu{display:grid;grid-template-columns:minmax(110px,180px) 1fr;gap:14px;align-items:center;background:var(--peach);border-radius:18px;padding:14px}
.nau-buu img{width:100%;height:auto;max-height:220px;object-fit:cover;border-radius:12px;border:6px solid #fff;transform:rotate(-2deg)}
@media (max-width:520px){.nau-buu{grid-template-columns:1fr}}
@keyframes nau-vao{from{transform:scale(.3);opacity:0}}
@keyframes nau-lac{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes nau-lat{50%{transform:translate(-50%,-56%) scaleY(.2)}}
@keyframes nau-sui{0%{transform:translateY(0);opacity:.9}100%{transform:translateY(-28px);opacity:0}}
.nau-bot{position:absolute;top:34%;width:10px;height:10px;border-radius:50%;border:2px solid #fff;animation:nau-sui 1.5s infinite}
@media (prefers-reduced-motion:reduce){.nau *{animation:none!important;transition:none!important}}`;
    document.head.appendChild(s);
  }

  /* ---------- trò chơi ---------- */
  function chay(d, el, xongTro, API) {
    const mon = NAU[d.id]; if (!mon) return;
    ganCSS();
    const VN = API.VN, esc = API.esc;
    const batDau = Date.now();
    let k = -1, loi = 0, loiTram = [], huy = [];
    const don = () => { huy.forEach(f => { try { f(); } catch (e) {} }); huy = []; };
    const nn = () => (window.VNE_NN ? VNE_NN() : 'vi');
    const fb = (ok, vi, en) => {
      const f = el.querySelector('#nau-fb'); if (!f) return;
      f.innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + (ok ? VN('Đúng rồi!', 'Correct!') : VN('Thử lại nhé', 'Try again')) +
        (vi ? ' <small>' + VN(vi, en || vi) + '</small>' : '') + '</div>';
    };
    const sai = (vi, en) => { loi++; loiTram[k] = (loiTram[k] || 0) + 1; fb(false, vi, en); };
    const tienDo = () => '<div class="nau-tien" aria-hidden="true">' + mon.tram.map((t, i) => '<i class="' + (i < k ? 'xong' : i === k ? 'dang' : '') + '"></i>').join('') + '</div>';

    function dauTram(t) {
      const cau = d.steps[t.buoc][0];
      el.innerHTML = '<div class="nau">' + tienDo() +
        '<div class="nau-dau"><button class="loa" type="button" id="nau-loa" aria-label="' + esc(cau) + '">🔊</button><div><div class="nau-ten" lang="vi">' + esc(t.vi) + '</div>' +
        '<div class="nau-en vne-en" lang="en">' + esc(t.en) + '</div></div></div>' +
        '<div id="nau-chinh"></div><div id="nau-fb" aria-live="polite"></div></div>';
      el.querySelector('#nau-loa').onclick = () => API.noi(cau);
      return el.querySelector('#nau-chinh');
    }
    function tiep() { don(); k++; if (k >= mon.tram.length) return ketThuc(); const t = mon.tram[k]; ({ tha: tramTha, thai: tramThai, cuon: tramCuon, ran: tramRan })[t.loai](t); }
    function xongTram(vi, en) { fb(true, vi, en); const id = setTimeout(tiep, 1100); huy.push(() => clearTimeout(id)); }

    /* mẫu 2 giây: một thẻ mờ bay từ khay vào chỗ đặt */
    function mau(tu, toi, san) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const a = tu.getBoundingClientRect(), b = toi.getBoundingClientRect(), g = san.getBoundingClientRect();
      const m = document.createElement('div'); m.className = 'nau-ma'; m.innerHTML = tu.innerHTML;
      san.appendChild(m);
      const x0 = a.left - g.left + a.width / 2 - 36, y0 = a.top - g.top + a.height / 2 - 36, x1 = b.left - g.left + b.width / 2 - 36, y1 = b.top - g.top + b.height / 2 - 36;
      const an = m.animate([{ transform: 'translate(' + x0 + 'px,' + y0 + 'px)', opacity: 0 }, { opacity: .85, offset: .2 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px)', opacity: .85, offset: .8 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px)', opacity: 0 }], { duration: 2000, easing: 'ease-in-out' });
      an.onfinish = () => m.remove(); huy.push(() => m.remove());
    }

    /* Trạm kéo – thả: dung (phải vào hết), nhieu (không được vào). Kéo thẻ, hoặc chạm thẻ rồi chạm chỗ đặt. */
    function tramTha(t) {
      const c = dauTram(t);
      const the = API.tron(t.dung.map(x => ({ x, dung: true })).concat(t.nhieu.map(x => ({ x, dung: false }))));
      c.innerHTML = '<div class="nau">' +
        '<div class="nau-san cho-tha" id="nau-dich" role="button" tabindex="0" aria-label="' + esc(t.vi) + '">' + SVG[t.cho] + (t.cho === 'bat-nuoc' ? NUOC_SOI : '') + '<div class="nau-trong" id="nau-trong"></div></div>' +
        '<div class="nau-khay">' + the.map((o, i) => '<button class="nau-the" type="button" data-i="' + i + '" aria-pressed="false"><img src="' + o.x.img + '" alt="' + esc(o.x.vi) + '" lang="vi" width="600" height="600"></button>').join('') + '</div></div>';
      const dich = c.querySelector('#nau-dich'), trong = c.querySelector('#nau-trong');
      let chon = null, conLai = t.dung.length;
      const thaVao = (nut) => {
        const o = the[+nut.dataset.i];
        nut.setAttribute('aria-pressed', 'false'); chon = null;
        if (!o.dung) { nut.classList.remove('sai'); void nut.offsetWidth; nut.classList.add('sai'); sai(t.sai[0], t.sai[1]); return; }
        nut.classList.add('da-dung'); nut.disabled = true;
        trong.insertAdjacentHTML('beforeend', '<img src="' + o.x.img + '" alt="" width="600" height="600">');
        API.noi(docTen(o.x)); conLai--;
        if (!conLai) { if (t.khuay) khuay(dich, trong); else xongTram(); }
        else { const f = el.querySelector('#nau-fb'); if (f) f.innerHTML = '<div class="fb ok">' + VN('Đúng rồi!', 'Correct!') + ' <small>' + conLai + ' / ' + t.dung.length + '</small></div>'; }
      };
      c.querySelectorAll('.nau-the').forEach(nut => {
        nut.onclick = () => { if (nut.dataset.keo) { delete nut.dataset.keo; return; } c.querySelectorAll('.nau-the').forEach(b => b.setAttribute('aria-pressed', 'false')); chon = nut; nut.setAttribute('aria-pressed', 'true'); API.noi(docTen(the[+nut.dataset.i].x)); };
        keoDuoc(nut, dich, () => thaVao(nut));
      });
      const thaChon = () => { if (chon) thaVao(chon); };
      dich.onclick = thaChon; dich.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); thaChon(); } };
      const dau = c.querySelector('.nau-the:not([disabled])');
      const id = setTimeout(() => { const m = the.findIndex(o => o.dung); const n = c.querySelector('[data-i="' + m + '"]'); if (n) mau(n, dich, c.querySelector('.nau')); }, 250);
      huy.push(() => clearTimeout(id)); void dau;
    }
    /* kéo thẻ bằng Pointer Events; thả trên chỗ đặt thì gọi khiTha */
    function keoDuoc(nut, dich, khiTha) {
      nut.addEventListener('pointerdown', e => {
        if (nut.disabled || e.button > 0) return;
        const x0 = e.clientX, y0 = e.clientY; let bong = null;
        const trong = (x, y) => { const r = dich.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; };
        const di = ev => {
          if (!bong && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
          if (!bong) { bong = document.createElement('div'); bong.className = 'nau-keo'; bong.innerHTML = nut.innerHTML; document.body.appendChild(bong); nut.style.opacity = '.35'; }
          bong.style.left = ev.clientX + 'px'; bong.style.top = ev.clientY + 'px';
          dich.classList.toggle('sang', trong(ev.clientX, ev.clientY));
        };
        const len = ev => {
          window.removeEventListener('pointermove', di); window.removeEventListener('pointerup', len); window.removeEventListener('pointercancel', len);
          dich.classList.remove('sang'); nut.style.opacity = '';
          if (bong) { bong.remove(); nut.dataset.keo = '1'; setTimeout(() => delete nut.dataset.keo, 50); if (ev.type === 'pointerup' && trong(ev.clientX, ev.clientY)) khiTha(); }
        };
        window.addEventListener('pointermove', di); window.addEventListener('pointerup', len); window.addEventListener('pointercancel', len);
        huy.push(() => { window.removeEventListener('pointermove', di); window.removeEventListener('pointerup', len); if (bong) bong.remove(); });
      });
    }
    /* đếm cử chỉ: vuốt (thẳng, theo hướng) hoặc xoay vòng; nút dự phòng cho người không vuốt được */
    function cuChi(vung, kieu, can, moiLan) {
      let dem = 0, xong = false;
      const lan = () => { if (xong) return; dem++; moiLan(dem); if (dem >= can) xong = true; };
      vung.addEventListener('pointerdown', e => {
        if (xong) return;
        try { vung.setPointerCapture(e.pointerId); } catch (er) {}
        const r = vung.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let x0 = e.clientX, y0 = e.clientY, gocCu = Math.atan2(e.clientY - cy, e.clientX - cx), tong = 0;
        const di = ev => {
          if (kieu === 'xoay') {
            const g = Math.atan2(ev.clientY - cy, ev.clientX - cx); let dg = g - gocCu; if (dg > Math.PI) dg -= 2 * Math.PI; if (dg < -Math.PI) dg += 2 * Math.PI;
            tong += dg; gocCu = g; vung.style.setProperty('--goc', tong + 'rad');
            if (Math.abs(tong) >= Math.PI * 2) { tong = 0; lan(); }
          } else {
            const dx = ev.clientX - x0, dy = ev.clientY - y0;
            const du = kieu === 'len' ? -dy > 50 && Math.abs(dx) < 70 : Math.hypot(dx, dy) > 60;
            if (du) { x0 = ev.clientX; y0 = ev.clientY; lan(); }
          }
        };
        const len = () => { vung.removeEventListener('pointermove', di); vung.removeEventListener('pointerup', len); vung.removeEventListener('pointercancel', len); };
        vung.addEventListener('pointermove', di); vung.addEventListener('pointerup', len); vung.addEventListener('pointercancel', len);
      });
      return lan;
    }

    function khuay(dich, trong) {
      const f = el.querySelector('#nau-fb'); if (f) f.innerHTML = '<div class="fb ok">' + VN('Đúng rồi! Giờ khuấy đều nhé.', 'Correct! Now stir it well.') + '</div>';
      el.querySelectorAll('.nau-khay').forEach(x => x.remove());
      dich.insertAdjacentHTML('beforeend', '<span class="nau-goi" aria-hidden="true">🔄</span>');
      dich.insertAdjacentHTML('afterend', '<div class="nau-nut"><button class="btn btn-soft" type="button" id="nau-du">' + VN('Khuấy', 'Stir') + '</button></div>');
      trong.style.transition = 'transform .2s, filter .3s';
      const lan = cuChi(dich, 'xoay', 2, n => {
        trong.style.transform = 'rotate(' + n * 200 + 'deg) scale(' + (1 - n * .12) + ')'; trong.style.filter = 'saturate(' + (1 - n * .3) + ')';
        const g = dich.querySelector('.nau-goi'); if (g) g.remove();
        if (n >= 2) { trong.innerHTML = '<span style="width:58%;height:54%;border-radius:46%;background:#B4746A;box-shadow:inset 0 -8px 0 rgba(0,0,0,.12)"></span>'; trong.style.transform = ''; trong.style.filter = ''; xongTram(); }
      });
      let bam = 0; el.querySelector('#nau-du').onclick = () => { bam++; if (bam % 3 === 0) lan(); else trong.style.transform = 'rotate(' + bam * 60 + 'deg)'; };
    }

    /* Trạm thái: mỗi nguyên liệu vuốt 3 lần, miếng tách dần ra */
    function tramThai(t) {
      const c = dauTram(t); let i = 0;
      const ve = () => {
        const o = t.mon[i];
        c.innerHTML = '<div class="nau"><div class="nau-san" id="nau-thot">' + SVG.thot +
          '<div class="nau-mon" id="nau-mon">' + [0, 1, 2, 3].map(j => '<div class="lat" style="background-image:url(\'' + o.img + '\');clip-path:inset(0 ' + (75 - j * 25) + '% 0 ' + j * 25 + '%)"></div>').join('') + '</div>' +
          '<span class="nau-dem" id="nau-dem">0 / 3</span>' + (i === 0 ? '<span class="nau-goi" aria-hidden="true">🔪</span>' : '') + '</div>' +
          '<div class="nau-nut"><span class="vi" lang="vi" style="font-weight:700;align-self:center">' + esc(o.vi) + '</span><button class="btn btn-soft" type="button" id="nau-du">' + VN('Thái', 'Chop') + '</button></div></div>';
        API.noi(o.vi);
        const thot = c.querySelector('#nau-thot');
        const lan = cuChi(thot, 'vuot', 3, n => {
          const g = thot.querySelector('.nau-goi'); if (g) g.remove();
          c.querySelector('#nau-dem').textContent = n + ' / 3';
          c.querySelectorAll('.lat').forEach((l, j) => { l.style.transform = 'translateX(' + (j - 1.5) * n * 7 + 'px) rotate(' + (j - 1.5) * n * 2 + 'deg)'; });
          if (n >= 3) { i++; const id = setTimeout(() => { if (i < t.mon.length) ve(); else xongTram(); }, 600); huy.push(() => clearTimeout(id)); }
        });
        c.querySelector('#nau-du').onclick = lan;
        if (i === 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const g = thot.querySelector('.nau-goi');
          if (g) g.animate([{ transform: 'translate(-60px,-40px)' }, { transform: 'translate(60px,40px)' }, { transform: 'translate(-60px,-40px)' }], { duration: 2000 });
        }
      };
      ve();
    }

    /* Trạm cuốn: kéo nhân lên bánh đa nem, rồi vuốt lên 3 lần (gấp dưới, gấp hai bên, cuộn) */
    function tramCuon(t) {
      const c = dauTram(t);
      const hinh = [
        '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#F7EFD9" stroke="#E6D6AE" stroke-width="4"/><path d="M30 80 h140 M24 110 h152 M34 140 h132" stroke="#EADFBF" stroke-width="2"/>{N}</svg>',
        '<svg viewBox="0 0 200 200"><path d="M8 100 A92 92 0 0 1 192 100 Z" fill="#F7EFD9" stroke="#E6D6AE" stroke-width="4"/><rect x="40" y="100" width="120" height="40" rx="16" fill="#EFE3C2"/><rect x="50" y="88" width="100" height="22" rx="11" fill="#B4746A"/></svg>',
        '<svg viewBox="0 0 200 200"><path d="M40 40 h120 v100 h-120z" fill="#F7EFD9" stroke="#E6D6AE" stroke-width="4"/><rect x="40" y="100" width="120" height="40" rx="10" fill="#EFE3C2"/><rect x="40" y="40" width="34" height="100" fill="#EFE3C2"/><rect x="126" y="40" width="34" height="100" fill="#EFE3C2"/></svg>',
        '<svg viewBox="0 0 200 200"><rect x="30" y="80" width="140" height="44" rx="22" fill="#F1E6C8" stroke="#E0CFA2" stroke-width="3"/><path d="M60 82 v40 M100 82 v40 M140 82 v40" stroke="#E5D7AF" stroke-width="2"/></svg>'
      ];
      c.innerHTML = '<div class="nau"><div class="nau-san" id="nau-giay"><div class="nau-cuon" id="nau-hinh">' + hinh[0].replace('{N}', '') + '</div></div>' +
        '<div class="nau-nut" id="nau-nut"><button class="nau-nhan" type="button" id="nau-nhan" style="position:relative;left:auto;bottom:auto;transform:none" aria-label="nhân nem"></button></div></div>';
      API.noi('bánh đa nem');
      const giay = c.querySelector('#nau-giay'), nhan = c.querySelector('#nau-nhan');
      const coNhan = () => {
        c.querySelector('#nau-hinh').innerHTML = hinh[0].replace('{N}', '<rect x="50" y="110" width="100" height="26" rx="13" fill="#B4746A"/>');
        c.querySelector('#nau-nut').innerHTML = '<button class="btn btn-soft" type="button" id="nau-du">' + VN('Cuốn', 'Roll') + '</button>';
        giay.insertAdjacentHTML('beforeend', '<span class="nau-goi" aria-hidden="true">⬆️</span>');
        const g = giay.querySelector('.nau-goi');
        if (g && !matchMedia('(prefers-reduced-motion: reduce)').matches) g.animate([{ transform: 'translateY(40px)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'translateY(-40px)', opacity: 0 }], { duration: 1000, iterations: 2 });
        const f = el.querySelector('#nau-fb'); if (f) f.innerHTML = '<div class="fb ok">' + VN('Đúng rồi! Vuốt lên để cuốn.', 'Correct! Swipe up to roll.') + '</div>';
        const lan = cuChi(giay, 'len', 3, n => {
          const g2 = giay.querySelector('.nau-goi'); if (g2) g2.remove();
          c.querySelector('#nau-hinh').innerHTML = hinh[n];
          if (n >= 3) { API.noi('cuốn'); xongTram(); }
        });
        c.querySelector('#nau-du').onclick = lan;
      };
      let daDat = false;
      const dat = () => { if (daDat) return; daDat = true; coNhan(); };
      nhan.onclick = () => { if (!nhan.dataset.keo) dat(); };
      keoDuoc(nhan, giay, dat);
      const id = setTimeout(() => mau(nhan, giay, c.querySelector('.nau')), 250); huy.push(() => clearTimeout(id));
    }

    /* Trạm rán: nem vàng dần; chạm "Lật" khi vàng (vạch giữa), rồi "Vớt ra". Sớm quá: chưa vàng; muộn: cháy, làm lại mặt đó. */
    function tramRan(t) {
      const c = dauTram(t);
      let mat = 0, bd = 0, raf = 0, dang = true;
      const MAU = [[243, 227, 181], [226, 163, 58], [90, 52, 18]];
      const pha = (a, b, x) => a.map((v, i) => Math.round(v + (b[i] - v) * x));
      const mauLuc = p => p < .66 ? pha(MAU[0], MAU[1], Math.min(1, p / .66)) : pha(MAU[1], MAU[2], Math.min(1, (p - .66) / .34));
      const nhanh = matchMedia('(prefers-reduced-motion: reduce)').matches ? 9000 : 6000;
      c.innerHTML = '<div class="nau"><div class="nau-san" id="nau-chao" role="button" tabindex="0">' + SVG.chao + '<div class="nau-cuon-nem" id="nau-nem"></div><div class="nau-vach" aria-hidden="true"><span class="nau-kim" id="nau-kim"></span></div></div>' +
        '<div class="nau-nut"><button class="btn btn-primary" type="button" id="nau-lat">' + VN('Lật', 'Flip') + '</button></div>' +
        '<p class="muted" style="font-size:14px;text-align:center;margin:0">' + VN('Chạm khi nem vàng đều.', 'Tap when it turns golden.') + '</p></div>';
      API.noi('rán');
      const nem = c.querySelector('#nau-nem'), kim = c.querySelector('#nau-kim'), nut = c.querySelector('#nau-lat');
      const p = () => Math.min(1.05, (performance.now() - bd) / nhanh);
      const ve = () => {
        if (!dang) return; const x = p();
        nem.style.backgroundColor = 'rgb(' + mauLuc(Math.min(1, x)).join(',') + ')'; kim.style.left = Math.min(100, x * 100) + '%';
        if (x >= 1) { sai('Cháy rồi! Mình rán lại nhé.', 'It burned! Let’s fry again.'); bd = performance.now(); }
        raf = requestAnimationFrame(ve);
      };
      const bam = () => {
        if (!dang) return; const x = p();
        if (x < .52) { sai('Chưa vàng, chờ thêm chút.', 'Not golden yet, wait a little.'); return; }
        if (x > .82) { sai('Hơi cháy rồi! Mình rán lại nhé.', 'A little burnt! Let’s fry again.'); bd = performance.now(); return; }
        mat++; nem.classList.remove('lat-lai'); void nem.offsetWidth; nem.classList.add('lat-lai');
        if (mat === 1) { fb(true, 'Giờ rán mặt kia.', 'Now fry the other side.'); nut.innerHTML = VN('Vớt ra', 'Take out'); bd = performance.now(); }
        else { dang = false; cancelAnimationFrame(raf); nem.style.backgroundColor = 'rgb(' + MAU[1].join(',') + ')'; xongTram('Vàng giòn!', 'Golden and crispy!'); }
      };
      nut.onclick = bam; c.querySelector('#nau-chao').onclick = bam;
      // mẫu: chờ 2 giây cho người học nhìn nem đổi màu rồi mới bắt đầu tính
      const id = setTimeout(() => { bd = performance.now(); raf = requestAnimationFrame(ve); }, 300);
      huy.push(() => { clearTimeout(id); dang = false; cancelAnimationFrame(raf); });
    }

    function ketThuc() {
      don();
      const dungLan1 = mon.tram.filter((t, i) => !loiTram[i]).length, tong = mon.tram.length, tile = dungLan1 / tong;
      const sao = tile >= .8 ? 3 : tile >= .5 ? 2 : 1;
      API.setStar(d.id, 'cook', sao); xongTro();
      API.ghiKetQua(d, 'cook', dungLan1, tong, sao, batDau, mon.tram.map((t, i) => API.cauKQ('tram-' + (i + 1), d.steps[t.buoc][0], !loiTram[i], 'tu-vung', 'khac')));
      const yNghia = String(d.meaning || '').split(/(?<=\.)\s/)[0];
      el.innerHTML = '<div class="nau">' + tienDo() +
        '<div class="fb ok">' + VN('Xong món ' + d.vi + '!', 'Your ' + d.vi + ' is ready!') + '</div>' +
        '<div class="big-star">' + '★'.repeat(sao) + '<span class="off">' + '★'.repeat(3 - sao) + '</span></div>' +
        '<div class="nau-buu"><img src="' + d.img + '" alt="' + esc(d.en) + '" width="800" height="600"><div><p class="eyebrow" style="margin:0">' + VN('Bưu thiếp văn hoá', 'Culture postcard') + '</p>' +
        '<p style="margin:.3em 0 0">' + esc(yNghia) + '</p></div></div>' +
        '<div class="nau-nut"><button class="btn ' + (tile < .8 ? 'btn-primary' : 'btn-ghost') + '" type="button" id="nau-lai">' + (tile < .8 ? VN('Ôn lại', 'Practise again') : VN('Chơi lại', 'Play again')) + '</button></div></div>';
      el.querySelector('#nau-lai').onclick = () => chay(d, el, xongTro, API);
    }

    /* màn mở đầu: câu mục tiêu có loa */
    el.innerHTML = '<div class="nau" style="align-items:center;text-align:center">' +
      '<img src="img/trau-con.png" alt="" width="609" height="720" style="width:110px;height:auto">' +
      '<div class="nau-dau" style="justify-content:center"><button class="loa" type="button" id="nau-loa" aria-label="Cách làm ' + esc(d.vi) + '">🔊</button>' +
      '<div class="nau-ten">' + VN('Hôm nay mình học: nấu ' + d.vi.toLowerCase(), 'Today’s lesson: cook ' + d.vi) + '</div></div>' +
      '<button class="btn btn-primary" type="button" id="nau-bat">' + VN('Vào bếp', 'Start cooking') + ' →</button></div>';
    el.querySelector('#nau-loa').onclick = () => API.noi('Cách làm ' + d.vi + '.');
    el.querySelector('#nau-bat').onclick = () => { API.noi('Cách làm ' + d.vi + '.'); tiep(); };
    void nn;
  }

  window.VAOBEP_NAU = { co: id => !!NAU[id], chay: chay };
})();
