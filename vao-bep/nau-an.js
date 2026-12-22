/* Nấu cùng Trâu Con – trò mô phỏng nấu ăn 2D cho Vào Bếp Nhà Em (CVCEC 22-12-2026, món mẫu: Nem rán).
   Vẽ lại 22-12-2026 theo góp ý của CVCEC: nguyên liệu, dụng cụ vẽ phẳng như thật (không dùng ảnh thẻ từ);
   thái bằng con dao: dao nằm trên thớt, chạm là dao chặt xuống, từng lát rơi ra đống bên cạnh;
   khuấy bằng thìa đi theo ngón tay; rán trong chảo dầu sôi, lật bằng đũa.
   Kéo bằng Pointer Events, hoặc chạm nguyên liệu rồi chạm chỗ đặt; mỗi trạm có nút dự phòng.
   Vòng học: câu mục tiêu có loa → mẫu 2 giây ở mỗi trạm → chơi → sao + bưu thiếp → Ôn lại.
   Mọi tiếng đọc đi qua trang (API.noi → TTV.phat), không gọi speechSynthesis.
   Màu của hình vẽ là màu chức năng riêng của trò (giữ trong tệp này). */
(function () {
  'use strict';

  /* ---------- hình vẽ nguyên liệu (viewBox 0 0 100 100) ---------- */
  const H = {
    'miến': '<ellipse cx="50" cy="56" rx="40" ry="26" fill="#F6F0E2" stroke="#D9CCAE" stroke-width="2"/><g fill="none" stroke="#DCCFB2" stroke-width="1.6" stroke-linecap="round"><path d="M16 52q10-14 22-2t22-2 22 4"/><path d="M14 62q12-12 24 0t24-2 24 2"/><path d="M22 72q10-8 20 0t22-2 18 0"/><path d="M24 42q12-8 24 0t24 0"/></g><rect x="44" y="30" width="12" height="52" rx="4" fill="#C9483C" opacity=".85"/>',
    'mộc nhĩ': '<path d="M18 58c-4-16 10-30 24-24 4-14 26-14 28 2 14-2 22 14 12 24 6 12-8 22-20 16-8 10-26 8-28-4-12 2-20-6-16-14z" fill="#4B2F24" stroke="#2C1A13" stroke-width="2.5"/><path d="M34 50c8 4 14 2 20-4M46 64c8 2 16 0 22-6M30 62c4 2 8 2 12 0" stroke="#6E4838" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    'trứng': '<ellipse cx="50" cy="54" rx="27" ry="34" fill="#D9A074"/><ellipse cx="50" cy="54" rx="27" ry="34" fill="none" stroke="#B97E53" stroke-width="2"/><ellipse cx="40" cy="40" rx="6" ry="10" fill="#fff" opacity=".45"/>',
    'thịt lợn xay': '<path d="M12 74c0-26 16-44 38-44s38 18 38 44z" fill="#E7A0A0"/><path d="M12 74h76" stroke="#C97C7C" stroke-width="3"/><g fill="#C46C6C"><circle cx="30" cy="58" r="3"/><circle cx="44" cy="46" r="3"/><circle cx="60" cy="52" r="3"/><circle cx="72" cy="64" r="3"/><circle cx="50" cy="64" r="3"/><circle cx="36" cy="68" r="2.5"/></g><g fill="#FBE9E6"><circle cx="38" cy="54" r="2.5"/><circle cx="56" cy="42" r="2.5"/><circle cx="64" cy="60" r="2.5"/><circle cx="46" cy="56" r="2"/></g>',
    'cà rốt': '<path d="M22 30c6-8 18-6 22 2L84 80c2 4-2 6-6 4L26 50c-8-4-10-14-4-20z" fill="#F08A24"/><path d="M38 46l6-2M52 58l6-3M64 68l5-2" stroke="#C9661A" stroke-width="2.5" stroke-linecap="round"/><path d="M26 30c-6-10-4-20 2-22 0 8 2 14 6 18M30 28c2-12 10-18 16-14-6 4-8 10-10 16M24 34c-10-2-16 2-16 8 6-4 12-4 16-2" fill="#5E9E3A" stroke="#4B8A2C" stroke-width="1.5"/>',
    'hành khô': '<path d="M50 18c4 10 26 22 26 44 0 16-12 24-26 24S24 78 24 62c0-22 22-34 26-44z" fill="#B45A7A"/><path d="M50 22c-4 14-14 24-14 42M50 22c4 14 14 24 14 42" stroke="#D88AA5" stroke-width="2.5" fill="none"/><path d="M50 18c-2-6 0-10 4-12" stroke="#A88A5A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 86l-2 6M50 86v7M60 86l2 6" stroke="#C9B48A" stroke-width="2" stroke-linecap="round"/>',
    'chanh': '<circle cx="50" cy="56" r="30" fill="#6DB33F"/><circle cx="50" cy="56" r="30" fill="none" stroke="#4E8F2A" stroke-width="2"/><ellipse cx="40" cy="44" rx="8" ry="5" fill="#fff" opacity=".35"/><path d="M52 26c8-10 20-10 24-6-6 6-16 8-24 6z" fill="#3F8A2A"/>',
    'bánh đa nem': '<circle cx="50" cy="52" r="38" fill="#F5ECD2" stroke="#DCCDA3" stroke-width="2.5"/><g stroke="#E6D9B5" stroke-width="1.5"><path d="M20 40h60M16 52h68M20 64h60M28 76h44M28 28h44"/><path d="M36 16v72M50 14v76M64 16v72"/></g>',
    'nem rán': '<g transform="rotate(-12 50 50)"><rect x="12" y="34" width="76" height="22" rx="11" fill="#D99030"/><rect x="12" y="34" width="76" height="22" rx="11" fill="none" stroke="#A9661C" stroke-width="2"/><g fill="#B8711F"><circle cx="26" cy="42" r="2"/><circle cx="40" cy="48" r="2"/><circle cx="56" cy="41" r="2"/><circle cx="70" cy="48" r="2"/></g></g><g transform="rotate(8 50 60)"><rect x="18" y="58" width="70" height="20" rx="10" fill="#E0A03C" stroke="#A9661C" stroke-width="2"/><g fill="#B8711F"><circle cx="34" cy="68" r="2"/><circle cx="52" cy="64" r="2"/><circle cx="68" cy="70" r="2"/></g></g>',
    'bún': '<ellipse cx="50" cy="58" rx="38" ry="26" fill="#FBF8F1" stroke="#E2DCCB" stroke-width="2"/><g fill="none" stroke="#E6E0D0" stroke-width="1.8"><ellipse cx="44" cy="56" rx="24" ry="12"/><ellipse cx="56" cy="60" rx="22" ry="11"/><ellipse cx="50" cy="52" rx="18" ry="8"/><ellipse cx="48" cy="64" rx="26" ry="10"/></g>',
    'rau sống': '<path d="M14 70c-4-22 14-40 30-36-2-12 18-20 26-8 14-4 24 12 18 24 6 10-2 22-14 22H24c-6 0-10 0-10-2z" fill="#7CC24E"/><path d="M30 70c4-14 12-24 22-30M54 70c0-12 6-22 16-26" stroke="#5A9E36" stroke-width="2.5" fill="none"/><path d="M20 62c10-6 20-6 26 0M50 52c8-4 18-2 22 4" stroke="#A9DB7F" stroke-width="2" fill="none"/><path d="M70 30c4-8 12-10 16-6-4 6-10 8-16 6zM74 36c8-2 14 2 14 8-6 0-12-2-14-8z" fill="#3F8A2A"/>',
    'nước chấm': '<path d="M14 46h72c0 22-16 38-36 38S14 68 14 46z" fill="#fff" stroke="#4A7FA0" stroke-width="3"/><ellipse cx="50" cy="46" rx="36" ry="10" fill="#E8A548"/><g fill="#D23B2B"><circle cx="38" cy="45" r="3.5"/><circle cx="58" cy="47" r="3.5"/></g><g fill="#F8F1DC"><circle cx="48" cy="43" r="2.5"/><circle cx="66" cy="44" r="2"/></g><path d="M18 60q32 10 64 0" stroke="#4A7FA0" stroke-width="2" fill="none"/>',
    'bánh phở': '<g stroke="#E2DBC8" stroke-width="2"><rect x="16" y="56" width="68" height="16" rx="5" fill="#FBF8F1"/><rect x="20" y="44" width="62" height="16" rx="5" fill="#FDFBF6"/><rect x="24" y="32" width="56" height="16" rx="5" fill="#FBF8F1"/></g>',
    'xì dầu': '<rect x="38" y="10" width="24" height="12" rx="3" fill="#C9483C"/><path d="M40 22h20v10c10 6 12 14 12 24v28c0 4-4 8-8 8H36c-4 0-8-4-8-8V56c0-10 2-18 12-24z" fill="#3A2416"/><rect x="32" y="52" width="36" height="22" rx="4" fill="#F3E4C2"/><path d="M38 62h24" stroke="#C9483C" stroke-width="3"/>',
    'nhân': '<path d="M12 72c0-22 16-38 38-38s38 16 38 38z" fill="#C98A7E"/><g fill="#F08A24"><rect x="30" y="54" width="5" height="5" rx="1"/><rect x="60" y="48" width="5" height="5" rx="1"/><rect x="48" y="62" width="4" height="4" rx="1"/></g><g fill="#3C2519"><rect x="40" y="46" width="7" height="3" rx="1"/><rect x="66" y="62" width="7" height="3" rx="1"/><rect x="24" y="64" width="6" height="3" rx="1"/></g><g stroke="#F6F0E2" stroke-width="1.6" fill="none"><path d="M34 44q6 4 12 0M54 66q6 4 12 0"/></g><g fill="#F3D27A"><circle cx="52" cy="50" r="2.5"/><circle cx="36" cy="60" r="2"/></g>'
  };
  const hinh = ten => '<svg viewBox="0 0 100 100" aria-hidden="true">' + H[ten] + '</svg>';

  /* ---------- thớt: hình nằm ngang (200 x 80) và miếng sau khi thái (24 x 24) ---------- */
  const THOT = {
    'cà rốt': { ve: '<path d="M8 40c0-14 10-22 22-22l160 14c6 1 6 15 0 16L30 62C18 62 8 54 8 40z" fill="#F08A24"/><path d="M60 30v6M100 33v6M140 36v5M60 46v6M100 44v6" stroke="#C9661A" stroke-width="2.5" stroke-linecap="round"/>',
      mieng: '<circle cx="12" cy="12" r="10" fill="#F08A24"/><circle cx="12" cy="12" r="5" fill="#F7B061"/>' },
    'mộc nhĩ': { ve: '<path d="M6 44c-4-14 8-24 22-20 6-12 30-12 34 2 10-8 32-8 36 6 10-8 32-6 36 6 10-6 30-4 34 8 12 0 18 14 8 22-4 10-24 10-30 2-10 8-30 6-34-4-10 8-30 8-36-2-10 8-30 6-34-4-10 6-30 4-30-6-10 2-14-6-6-10z" fill="#4B2F24" stroke="#2C1A13" stroke-width="2.5"/><path d="M24 44c10 4 20 2 28-4M78 46c10 4 20 2 26-4M130 46c10 4 18 2 26-4" stroke="#6E4838" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
      mieng: '<rect x="2" y="9" width="20" height="5" rx="2.5" fill="#4B2F24"/>' },
    'hành khô': { ve: '<path d="M8 40c0-16 14-24 30-22l140 6c10 1 14 9 14 16s-4 15-14 16L38 62C22 64 8 56 8 40z" fill="#B45A7A"/><path d="M30 30l150 6M30 50l150-6" stroke="#D88AA5" stroke-width="2.5" fill="none"/>',
      mieng: '<circle cx="12" cy="12" r="9" fill="none" stroke="#B45A7A" stroke-width="4"/><circle cx="12" cy="12" r="4" fill="none" stroke="#D88AA5" stroke-width="2"/>' }
  };
  const DAO = '<svg viewBox="0 0 60 150" aria-hidden="true"><rect x="20" y="0" width="20" height="46" rx="8" fill="#6B4226"/><circle cx="30" cy="14" r="3" fill="#C9B48A"/><circle cx="30" cy="32" r="3" fill="#C9B48A"/><rect x="18" y="44" width="24" height="8" rx="2" fill="#9AA3A8"/><path d="M18 52h24v72c0 10-12 22-24 24z" fill="#D9DFE2"/><path d="M42 52v72c0 10-12 22-24 24" stroke="#A9B2B7" stroke-width="2" fill="none"/></svg>';
  const THIA = '<svg viewBox="0 0 30 120" aria-hidden="true"><ellipse cx="15" cy="100" rx="13" ry="18" fill="#C79A63" stroke="#8C6038" stroke-width="2"/><rect x="11" y="0" width="8" height="86" rx="4" fill="#B3854F"/></svg>';
  const DUA = '<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M0 12l118 6M0 26l118-4" stroke="#B3854F" stroke-width="5" stroke-linecap="round"/></svg>';

  /* ---------- dụng cụ (viewBox 0 0 300 200) ---------- */
  const SVG = {
    'bat-nuoc': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="70" rx="135" ry="38" fill="#8C5A35"/><path d="M15 70 Q30 190 150 190 Q270 190 285 70Z" fill="#A86E43"/><ellipse cx="150" cy="72" rx="122" ry="30" fill="#9FD0E6"/><path d="M60 72 q20 -8 40 0 M170 66 q20 -8 40 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/></svg>',
    'bat-tron': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="70" rx="135" ry="38" fill="#C9D9DE"/><path d="M15 70 Q30 190 150 190 Q270 190 285 70Z" fill="#EEF3F4"/><path d="M40 120 q110 40 220 0" stroke="#4A7FA0" stroke-width="6" fill="none"/><ellipse cx="150" cy="72" rx="122" ry="30" fill="#F8FAFA"/></svg>',
    'dia': '<svg viewBox="0 0 300 200" aria-hidden="true"><ellipse cx="150" cy="110" rx="140" ry="78" fill="#E4E9EA"/><ellipse cx="150" cy="104" rx="140" ry="78" fill="#fff"/><ellipse cx="150" cy="104" rx="104" ry="54" fill="none" stroke="#4A7FA0" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></svg>',
    'thot': '<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="6" y="30" width="288" height="160" rx="26" fill="#B98552"/><rect x="6" y="22" width="288" height="158" rx="26" fill="#D7A46F"/><path d="M40 60 h120 M60 150 h170 M180 100 h90" stroke="#C48F5B" stroke-width="3" stroke-linecap="round"/><circle cx="268" cy="48" r="9" fill="#B98552"/></svg>',
    'chao': '<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="232" y="92" width="80" height="18" rx="9" transform="rotate(-12 232 92)" fill="#3A2E28"/><ellipse cx="135" cy="108" rx="128" ry="84" fill="#3A2E28"/><ellipse cx="135" cy="104" rx="112" ry="72" fill="#E9B84A" opacity=".55"/><ellipse cx="100" cy="80" rx="30" ry="10" fill="#fff" opacity=".25"/></svg>'
  };

  const NAU = {
    nem: {
      tram: [
        { loai: 'tha', buoc: 0, vi: 'Ngâm miến và mộc nhĩ', en: 'Soak the noodles and mushrooms', cho: 'bat-nuoc', ngam: true,
          dung: ['miến', 'mộc nhĩ'], nhieu: ['trứng', 'thịt lợn xay'],
          sai: ['Chỉ ngâm đồ khô cho mềm thôi.', 'Only the dry things need soaking.'] },
        { loai: 'thai', buoc: 1, vi: 'Thái nhỏ', en: 'Chop finely', mon: ['mộc nhĩ', 'cà rốt', 'hành khô'] },
        { loai: 'tha', buoc: 2, vi: 'Trộn nhân', en: 'Mix the filling', cho: 'bat-tron', khuay: true,
          dung: ['thịt lợn xay', 'miến', 'mộc nhĩ', 'cà rốt', 'hành khô', 'trứng'], nhieu: ['chanh'],
          sai: ['Nhân nem không có chanh.', 'There is no lime in the filling.'] },
        { loai: 'cuon', buoc: 3, vi: 'Cuốn nem', en: 'Roll the nem' },
        { loai: 'ran', buoc: 4, vi: 'Rán vàng', en: 'Fry until golden' },
        { loai: 'tha', buoc: 5, vi: 'Bày ra đĩa', en: 'Serve on a plate', cho: 'dia',
          dung: ['nem rán', 'bún', 'rau sống', 'nước chấm'], nhieu: ['bánh phở', 'xì dầu'],
          sai: ['Nem ăn với bún, rau sống và nước chấm.', 'Nem is eaten with rice noodles, herbs and dipping sauce.'] }
      ]
    }
  };
  // vị trí đặt trong bát/đĩa (% khung 3:2), theo thứ tự thả vào
  const CHO = {
    'bat-nuoc': [[28, 18], [50, 20]],
    'bat-tron': [[22, 16], [40, 12], [58, 14], [30, 28], [48, 28], [64, 24]],
    'dia': [[34, 22], [10, 26], [60, 14], [66, 48]]
  };
  const SAU_THAI = { 'cà rốt': 1, 'mộc nhĩ': 1, 'hành khô': 1 };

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
.nau-san{position:relative;width:min(100%,440px,54vh);margin:0 auto;aspect-ratio:3/2;touch-action:none;user-select:none;-webkit-user-select:none}
.nau-san>svg{position:absolute;inset:0;width:100%;height:100%}
.nau-san.cho-tha{border-radius:24px;outline:3px dashed transparent;transition:outline-color .15s}
.nau-san.cho-tha.sang{outline-color:var(--straw)}
.nau-dat{position:absolute;width:24%;aspect-ratio:1;pointer-events:none;animation:nau-vao .35s ease-out;transition:transform .8s ease,left .3s,top .3s,opacity .4s}
.nau-dat svg,.nau-the svg,.nau-keo svg,.nau-ma svg{display:block;width:100%;height:100%}
.nau-trong{position:absolute;inset:0;pointer-events:none}
.nau-khay{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.nau-the{width:clamp(76px,21vw,100px);padding:6px 4px 4px;border:3px solid transparent;border-radius:18px;background:var(--card);box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:grab;touch-action:none;display:flex;flex-direction:column;align-items:center;gap:2px;font:700 14px/1.2 var(--f-display);color:var(--ink);min-height:44px}
.nau-the .h{width:78%;aspect-ratio:1;pointer-events:none}
.nau-the[aria-pressed="true"]{border-color:var(--straw)}
.nau-the.sai{animation:nau-lac .4s}
.nau-the.da-dung{visibility:hidden}
.nau-keo{position:fixed;z-index:50;pointer-events:none;width:84px;height:84px;transform:translate(-50%,-50%) scale(1.1);filter:drop-shadow(0 8px 10px rgba(0,0,0,.25))}
.nau-ma{position:absolute;left:0;top:0;z-index:3;width:64px;height:64px;opacity:.8;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.2))}
.nau-goi{position:absolute;z-index:4;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.9);display:grid;place-items:center;font-size:24px;pointer-events:none}
.nau-dem{position:absolute;right:8px;top:8px;background:var(--card);border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px;z-index:2}
.nau-nut{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center}
.nau-cu{position:absolute;left:6%;top:36%;width:66%;height:36%}
.nau-cu .con{position:absolute;left:0;top:0;bottom:0;overflow:hidden;transition:width .15s}
.nau-cu .con svg{position:absolute;left:0;top:0;height:100%}
.nau-vach{position:absolute;top:-10%;bottom:-10%;width:0;border-left:3px dashed rgba(255,255,255,.95)}
.nau-dao{position:absolute;z-index:3;width:12%;top:0;pointer-events:none;transition:left .25s ease}
.nau-dao.chat{animation:nau-chat .22s ease-in}
.nau-dao svg{display:block;width:100%}
.nau-dong{position:absolute;right:5%;top:20%;width:20%;height:62%;display:flex;flex-wrap:wrap;align-content:flex-end;justify-content:center;gap:1px}
.nau-dong svg{width:30%;height:auto;animation:nau-roi .3s ease-out}
.nau-bay{position:absolute;z-index:2;pointer-events:none;overflow:hidden}
.nau-thia{position:absolute;z-index:3;left:45%;top:-10%;width:9%;transform-origin:50% 90%;pointer-events:none}
.nau-thia svg{display:block;width:100%}
.nau-cuon{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.nau-cuon svg{width:70%;height:auto}
.nau-nhan{width:96px;height:72px;border:0;background:none;padding:0;cursor:grab;touch-action:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2))}
.nau-nhan svg{width:100%;height:100%}
.nau-ran{position:absolute;left:14%;top:24%;width:62%;height:46%}
.nau-cuon-nem{position:absolute;left:4%;width:92%;height:24%;border-radius:999px;transition:background-color .2s linear;box-shadow:inset 0 -6px 0 rgba(0,0,0,.14),0 2px 0 rgba(0,0,0,.18)}
.nau-cuon-nem.lat-lai{animation:nau-lat .35s}
.nau-bot{position:absolute;width:8px;height:8px;border-radius:50%;border:2px solid rgba(255,255,255,.85);animation:nau-sui 1.2s infinite}
.nau-dua{position:absolute;z-index:3;width:40%;right:-4%;top:4%;transform:rotate(-20deg);pointer-events:none;transition:transform .3s}
.nau-dua.gap{transform:rotate(-8deg) translate(-30%,30%)}
.nau-vach-mau{position:absolute;left:8%;right:8%;bottom:4px;height:14px;border-radius:9px;background:linear-gradient(90deg,#F3E3B5 0 52%,#E2A33A 52% 82%,#5A3412 82%)}
.nau-kim{position:absolute;top:-6px;width:6px;height:26px;margin-left:-3px;border-radius:3px;background:var(--ink)}
.nau-buu{display:grid;grid-template-columns:minmax(110px,180px) 1fr;gap:14px;align-items:center;background:var(--peach);border-radius:18px;padding:14px}
.nau-buu img{width:100%;height:auto;max-height:220px;object-fit:cover;border-radius:12px;border:6px solid #fff;transform:rotate(-2deg)}
@media (max-width:520px){.nau-buu{grid-template-columns:1fr}}
@keyframes nau-vao{from{transform:scale(.3) translateY(-40px);opacity:0}}
@keyframes nau-lac{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes nau-lat{50%{transform:scaleY(.15)}}
@keyframes nau-chat{50%{transform:translateY(30%)}}
@keyframes nau-roi{from{transform:translate(-160%,-40%) rotate(-40deg);opacity:.3}}
@keyframes nau-sui{0%{transform:translateY(0);opacity:.9}100%{transform:translateY(-22px);opacity:0}}
@media (prefers-reduced-motion:reduce){.nau *{animation:none!important;transition:none!important}}`;
    document.head.appendChild(s);
  }

  function chay(d, el, xongTro, API) {
    const mon = NAU[d.id]; if (!mon) return;
    ganCSS();
    const VN = API.VN, esc = API.esc, itMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const batDau = Date.now();
    let k = -1, loiTram = [], huy = [];
    const don = () => { huy.forEach(f => { try { f(); } catch (e) {} }); huy = []; };
    const hen = (f, ms) => { const id = setTimeout(f, ms); huy.push(() => clearTimeout(id)); };
    const fb = (ok, vi, en) => {
      const f = el.querySelector('#nau-fb'); if (!f) return;
      f.innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + (ok ? VN('Đúng rồi!', 'Correct!') : VN('Thử lại nhé', 'Try again')) +
        (vi ? ' <small>' + VN(vi, en || vi) + '</small>' : '') + '</div>';
    };
    const sai = (vi, en) => { loiTram[k] = (loiTram[k] || 0) + 1; fb(false, vi, en); };
    const tienDo = () => '<div class="nau-tien" aria-hidden="true">' + mon.tram.map((t, i) => '<i class="' + (i < k ? 'xong' : i === k ? 'dang' : '') + '"></i>').join('') + '</div>';
    const goi = (san, kyHieu, x, y, chuyen) => {
      const g = document.createElement('span'); g.className = 'nau-goi'; g.textContent = kyHieu;
      g.style.left = 'calc(' + x + '% - 24px)'; g.style.top = 'calc(' + y + '% - 24px)'; san.appendChild(g);
      if (chuyen && !itMotion()) g.animate(chuyen, { duration: 1000, iterations: 2 });
      return g;
    };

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
    function xongTram(vi, en) { fb(true, vi, en); hen(tiep, 1300); }

    /* mẫu 2 giây: hình mờ bay từ khay vào chỗ đặt */
    function mau(tu, toi, khung) {
      if (itMotion()) return;
      const a = tu.getBoundingClientRect(), b = toi.getBoundingClientRect(), g = khung.getBoundingClientRect();
      const m = document.createElement('div'); m.className = 'nau-ma'; m.innerHTML = (tu.querySelector('svg') || tu).outerHTML;
      khung.appendChild(m);
      const x0 = a.left - g.left + a.width / 2 - 32, y0 = a.top - g.top + a.height / 2 - 32, x1 = b.left - g.left + b.width / 2 - 32, y1 = b.top - g.top + b.height / 2 - 32;
      const an = m.animate([{ transform: 'translate(' + x0 + 'px,' + y0 + 'px)', opacity: 0 }, { opacity: .8, offset: .2 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px)', opacity: .8, offset: .8 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px)', opacity: 0 }], { duration: 2000, easing: 'ease-in-out' });
      an.onfinish = () => m.remove(); huy.push(() => m.remove());
    }

    function keoDuoc(nut, dich, khiTha) {
      nut.addEventListener('pointerdown', e => {
        if (nut.disabled || e.button > 0) return;
        const x0 = e.clientX, y0 = e.clientY; let bong = null;
        const trong = (x, y) => { const r = dich.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; };
        const di = ev => {
          if (!bong && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
          if (!bong) { bong = document.createElement('div'); bong.className = 'nau-keo'; bong.innerHTML = (nut.querySelector('svg') || nut).outerHTML; document.body.appendChild(bong); nut.style.opacity = '.35'; }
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
    /* cử chỉ: 'cham' (chạm hoặc vuốt xuống = một nhát), 'len' (vuốt lên), 'xoay' (vẽ vòng, theoTay vẽ thìa) */
    function cuChi(vung, kieu, can, moiLan, theoTay) {
      let dem = 0, xong = false;
      const lan = () => { if (xong) return; dem++; moiLan(dem); if (dem >= can) xong = true; };
      vung.addEventListener('pointerdown', e => {
        if (xong) return;
        try { vung.setPointerCapture(e.pointerId); } catch (er) {}
        const r = vung.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let x0 = e.clientX, y0 = e.clientY, gocCu = Math.atan2(e.clientY - cy, e.clientX - cx), tong = 0, daTinh = false;
        if (theoTay) theoTay(gocCu);
        if (kieu === 'cham') { daTinh = true; lan(); }   // nhát dao tính ngay khi chạm
        const di = ev => {
          if (kieu === 'xoay') {
            const g = Math.atan2(ev.clientY - cy, ev.clientX - cx); let dg = g - gocCu; if (dg > Math.PI) dg -= 2 * Math.PI; if (dg < -Math.PI) dg += 2 * Math.PI;
            tong += dg; gocCu = g; if (theoTay) theoTay(g);
            if (Math.abs(tong) >= Math.PI * 2) { tong = 0; lan(); }
          } else if (kieu === 'len') {
            if (y0 - ev.clientY > 50 && Math.abs(ev.clientX - x0) < 70) { x0 = ev.clientX; y0 = ev.clientY; lan(); }
          }
        };
        const len = () => { vung.removeEventListener('pointermove', di); vung.removeEventListener('pointerup', len); vung.removeEventListener('pointercancel', len); };
        vung.addEventListener('pointermove', di); vung.addEventListener('pointerup', len); vung.addEventListener('pointercancel', len);
        void daTinh;
      });
      return lan;
    }

    /* Trạm kéo – thả vào bát nước, bát trộn, đĩa */
    function tramTha(t) {
      const c = dauTram(t);
      const the = API.tron(t.dung.map(x => ({ x, dung: true })).concat(t.nhieu.map(x => ({ x, dung: false }))));
      c.innerHTML = '<div class="nau" id="nau-khung">' +
        '<div class="nau-san cho-tha" id="nau-dich" role="button" tabindex="0" aria-label="' + esc(t.vi) + '">' + SVG[t.cho] + '<div class="nau-trong" id="nau-trong"></div></div>' +
        '<div class="nau-khay">' + the.map((o, i) => '<button class="nau-the" type="button" data-i="' + i + '" aria-pressed="false"><span class="h">' + hinh(o.x) + '</span><span lang="vi">' + esc(o.x) + '</span></button>').join('') + '</div></div>';
      const dich = c.querySelector('#nau-dich'), trong = c.querySelector('#nau-trong');
      let chon = null, da = 0;
      const thaVao = nut => {
        const o = the[+nut.dataset.i];
        nut.setAttribute('aria-pressed', 'false'); chon = null;
        if (!o.dung) { nut.classList.remove('sai'); void nut.offsetWidth; nut.classList.add('sai'); sai(t.sai[0], t.sai[1]); return; }
        nut.classList.add('da-dung'); nut.disabled = true;
        const [x, y] = CHO[t.cho][da] || [40, 20]; da++;
        const ve = t.cho === 'bat-tron' && SAU_THAI[o.x]
          ? '<svg viewBox="0 0 100 100" aria-hidden="true">' + [[20, 36], [44, 28], [36, 52], [58, 48], [24, 62]].map(([a, b]) => '<g transform="translate(' + a + ' ' + b + ')">' + THOT[o.x].mieng + '</g>').join('') + '</svg>'
          : o.x === 'trứng' && t.cho === 'bat-tron' ? '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="55" rx="34" ry="22" fill="#FFF9EC" opacity=".9"/><circle cx="50" cy="54" r="13" fill="#F4B63A"/></svg>'
          : hinh(o.x);
        trong.insertAdjacentHTML('beforeend', '<div class="nau-dat" style="left:' + x + '%;top:' + y + '%' + (t.cho === 'dia' ? ';width:30%' : '') + '">' + ve + '</div>');
        API.noi(o.x);
        if (da < t.dung.length) { const f = el.querySelector('#nau-fb'); if (f) f.innerHTML = '<div class="fb ok">' + VN('Đúng rồi!', 'Correct!') + ' <small>' + da + ' / ' + t.dung.length + '</small></div>'; return; }
        c.querySelector('.nau-khay').remove();
        if (t.khuay) return khuay(dich, trong);
        if (t.ngam) {   // ngâm: miến, mộc nhĩ nở to, mềm ra
          fb(true, 'Chờ một lát cho mềm…', 'Wait a moment until soft…');
          hen(() => trong.querySelectorAll('.nau-dat').forEach(n => { n.style.transform = 'scale(1.25)'; n.style.filter = 'brightness(1.1)'; }), 300);
          return hen(() => xongTram('Miến và mộc nhĩ đã mềm.', 'The noodles and mushrooms are soft.'), 1500);
        }
        xongTram();
      };
      c.querySelectorAll('.nau-the').forEach(nut => {
        nut.onclick = () => { if (nut.dataset.keo) return; c.querySelectorAll('.nau-the').forEach(b => b.setAttribute('aria-pressed', 'false')); chon = nut; nut.setAttribute('aria-pressed', 'true'); API.noi(the[+nut.dataset.i].x); };
        keoDuoc(nut, dich, () => thaVao(nut));
      });
      const thaChon = () => { if (chon) thaVao(chon); };
      dich.onclick = thaChon; dich.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); thaChon(); } };
      hen(() => { const m = the.findIndex(o => o.dung); const n = c.querySelector('[data-i="' + m + '"]'); if (n) mau(n, dich, c.querySelector('#nau-khung')); }, 250);
    }

    /* khuấy: thìa đi theo ngón tay quanh bát; 2 vòng thì thành nhân */
    function khuay(dich, trong) {
      fb(true, 'Giờ cầm thìa khuấy đều nhé.', 'Now stir it well with the spoon.');
      dich.insertAdjacentHTML('beforeend', '<div class="nau-thia" id="nau-thia">' + THIA + '</div>');
      dich.insertAdjacentHTML('afterend', '<div class="nau-nut"><button class="btn btn-soft" type="button" id="nau-du">' + VN('Khuấy', 'Stir') + '</button></div>');
      const thia = dich.querySelector('#nau-thia'), cac = [...trong.querySelectorAll('.nau-dat')];
      const g = goi(dich, '🔄', 50, 72);
      let quay = 0, tong = 0, cu = null;
      const dat = goc => {
        if (g.isConnected) g.remove();
        if (cu !== null) { let dg = goc - cu; if (dg > Math.PI) dg -= 2 * Math.PI; if (dg < -Math.PI) dg += 2 * Math.PI; tong += dg; }
        cu = goc;
        thia.style.left = (45 + Math.cos(goc) * 24) + '%'; thia.style.top = (-14 + Math.sin(goc) * 8) + '%';
        thia.style.transform = 'rotate(' + Math.cos(goc) * 16 + 'deg)';
        cac.forEach((m, i) => { const a = tong * .6 + i * (2 * Math.PI / cac.length); m.style.left = (38 + Math.cos(a) * 20) + '%'; m.style.top = (16 + Math.sin(a) * 7) + '%'; });
      };
      const lan = cuChi(dich, 'xoay', 2, n => {
        cac.forEach(m => { m.style.width = (24 - n * 5) + '%'; });
        if (n >= 2) {
          cac.forEach(m => m.style.opacity = 0);
          trong.insertAdjacentHTML('beforeend', '<div class="nau-dat" style="left:30%;top:2%;width:40%">' + hinh('nhân') + '</div>');
          thia.remove(); xongTram('Nhân nem đã trộn đều.', 'The filling is mixed.');
        }
      }, dat);
      if (!itMotion()) { let a = -Math.PI / 2; const id = setInterval(() => { a += .3; dat(a); if (a > 1.5 * Math.PI) { clearInterval(id); tong = 0; } }, 60); huy.push(() => clearInterval(id)); }
      el.querySelector('#nau-du').onclick = () => { quay++; dat(quay * Math.PI / 2); if (quay % 4 === 0) lan(); };
    }

    /* Trạm thái: dao trên thớt; chạm thớt (hoặc nút) là dao chặt một nhát ở vạch, lát rơi sang đống */
    function tramThai(t) {
      const c = dauTram(t); let i = 0;
      const CAT = [.8, .62, .44, .26];
      const ve = () => {
        const ten = t.mon[i], T = THOT[ten];
        c.innerHTML = '<div class="nau"><div class="nau-san" id="nau-thot" role="button" tabindex="0" aria-label="' + esc(t.vi + ' ' + ten) + '">' + SVG.thot +
          '<div class="nau-cu" id="nau-cu"><div class="con" id="nau-con" style="width:100%"><svg viewBox="0 0 200 80" preserveAspectRatio="none">' + T.ve + '</svg></div>' +
          '<span class="nau-vach" id="nau-vach"></span></div>' +
          '<div class="nau-dong" id="nau-dong"></div>' +
          '<div class="nau-dao" id="nau-dao">' + DAO + '</div>' +
          '<span class="nau-dem" id="nau-dem">0 / ' + CAT.length + '</span></div>' +
          '<div class="nau-nut"><span lang="vi" style="font-weight:700">' + esc(ten) + '</span><button class="btn btn-soft" type="button" id="nau-du">🔪 ' + VN('Thái', 'Chop') + '</button></div></div>';
        API.noi(ten);
        const thot = c.querySelector('#nau-thot'), cu = c.querySelector('#nau-cu'), con = c.querySelector('#nau-con'), dao = c.querySelector('#nau-dao'), vach = c.querySelector('#nau-vach'), dong = c.querySelector('#nau-dong');
        con.querySelector('svg').style.width = cu.getBoundingClientRect().width + 'px';
        // dao đặt ngay trên vạch cắt: lưỡi dao (mép trái) chạm vạch
        const datVach = f => { vach.style.left = (f * 100) + '%'; dao.style.left = 'calc(6% + 66% * ' + f + ' - 3%)'; };
        datVach(CAT[0]);
        const lan = cuChi(thot, 'cham', CAT.length, n => {
          dao.classList.remove('chat'); void dao.offsetWidth; dao.classList.add('chat');
          const f = CAT[n - 1], truoc = n === 1 ? 1 : CAT[n - 2];
          const r = cu.getBoundingClientRect(), g = thot.getBoundingClientRect();
          const bay = document.createElement('div'); bay.className = 'nau-bay';
          bay.style.left = (r.left - g.left + r.width * f) + 'px'; bay.style.top = (r.top - g.top) + 'px';
          bay.style.width = (r.width * (truoc - f)) + 'px'; bay.style.height = r.height + 'px';
          bay.innerHTML = '<svg viewBox="0 0 200 80" preserveAspectRatio="none" style="position:absolute;top:0;height:100%;width:' + r.width + 'px;left:' + (-r.width * f) + 'px">' + T.ve + '</svg>';
          thot.appendChild(bay);
          con.style.width = (f * 100) + '%';
          const roi = so => { for (let j = 0; j < so; j++) dong.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(' + ((j * 47 + n * 31) % 360) + 'deg)">' + T.mieng + '</svg>'); };
          const xongBay = () => { bay.remove(); roi(3); };
          if (itMotion()) xongBay();
          else {
            const dl = dong.getBoundingClientRect();
            bay.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + (dl.left - r.right + 10) + 'px,' + (r.height * .3) + 'px) rotate(20deg)', opacity: .1 }], { duration: 380, easing: 'ease-in' }).onfinish = xongBay;
          }
          c.querySelector('#nau-dem').textContent = n + ' / ' + CAT.length;
          const gg = thot.querySelector('.nau-goi'); if (gg) gg.remove();
          if (n < CAT.length) hen(() => datVach(CAT[n]), 220);
          else {
            vach.remove(); dao.style.left = '78%';
            hen(() => { con.style.width = '0'; roi(4); }, 450);
            i++; hen(() => { if (i < t.mon.length) ve(); else xongTram('Thái nhỏ xong rồi.', 'All finely chopped.'); }, 1300);
          }
        });
        c.querySelector('#nau-du').onclick = lan;
        thot.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lan(); } };
        if (i === 0) goi(thot, '👆', 6 + 66 * CAT[0], 84, [{ transform: 'translateY(0)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0)' }]);
      };
      ve();
    }

    /* Trạm cuốn: kéo nhân lên bánh đa nem, rồi vuốt lên 3 lần (gấp dưới, gấp hai bên, cuộn) */
    function tramCuon(t) {
      const c = dauTram(t);
      const nhanNgang = '<rect x="52" y="112" width="96" height="26" rx="13" fill="#C98A7E"/><g fill="#F08A24"><rect x="70" y="120" width="5" height="5"/><rect x="110" y="124" width="5" height="5"/></g><g fill="#3C2519"><rect x="88" y="118" width="7" height="3"/><rect x="126" y="128" width="7" height="3"/></g>';
      const hinhCuon = [
        '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#F5ECD2" stroke="#DCCDA3" stroke-width="4"/><g stroke="#E6D9B5" stroke-width="2"><path d="M30 70h140M18 100h164M30 130h140M64 20v160M100 10v180M136 20v160"/></g>{N}</svg>',
        '<svg viewBox="0 0 200 200"><path d="M8 100 A92 92 0 0 1 192 100 Z" fill="#F5ECD2" stroke="#DCCDA3" stroke-width="4"/><path d="M40 100h120v34c0 8-6 12-14 12H54c-8 0-14-4-14-12z" fill="#EFE3C2" stroke="#DCCDA3" stroke-width="2"/><rect x="52" y="88" width="96" height="24" rx="12" fill="#C98A7E"/></svg>',
        '<svg viewBox="0 0 200 200"><path d="M40 40h120v100H40z" fill="#F5ECD2" stroke="#DCCDA3" stroke-width="4"/><path d="M40 100h120v40H40z" fill="#EFE3C2"/><path d="M40 40h32v100H40zM128 40h32v100h-32z" fill="#EFE3C2" stroke="#DCCDA3" stroke-width="2"/></svg>',
        '<svg viewBox="0 0 200 200"><rect x="26" y="78" width="148" height="46" rx="23" fill="#F3E8CB" stroke="#DCCDA3" stroke-width="3"/><path d="M62 80v42M100 80v42M138 80v42" stroke="#E6D9B5" stroke-width="2"/></svg>'
      ];
      c.innerHTML = '<div class="nau" id="nau-khung"><div class="nau-san" id="nau-giay"><div class="nau-cuon" id="nau-hinh">' + hinhCuon[0].replace('{N}', '') + '</div></div>' +
        '<div class="nau-nut" id="nau-nut"><button class="nau-nhan" type="button" id="nau-nhan" aria-label="nhân nem">' + hinh('nhân') + '</button><span lang="vi" style="font-weight:700">nhân</span></div></div>';
      API.noi('bánh đa nem');
      const giay = c.querySelector('#nau-giay'), nhan = c.querySelector('#nau-nhan');
      const coNhan = () => {
        c.querySelector('#nau-hinh').innerHTML = hinhCuon[0].replace('{N}', nhanNgang);
        c.querySelector('#nau-nut').innerHTML = '<button class="btn btn-soft" type="button" id="nau-du">' + VN('Cuốn', 'Roll') + '</button>';
        goi(giay, '⬆️', 50, 70, [{ transform: 'translateY(30px)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'translateY(-40px)', opacity: 0 }]);
        fb(true, 'Vuốt lên để cuốn.', 'Swipe up to roll.');
        const lan = cuChi(giay, 'len', 3, n => {
          const g2 = giay.querySelector('.nau-goi'); if (g2) g2.remove();
          c.querySelector('#nau-hinh').innerHTML = hinhCuon[n];
          if (n >= 3) { API.noi('cuốn'); xongTram('Cuốn chặt tay rồi.', 'Rolled up tightly.'); }
        });
        c.querySelector('#nau-du').onclick = lan;
      };
      let daDat = false;
      const dat = () => { if (daDat) return; daDat = true; coNhan(); };
      nhan.onclick = () => { if (!nhan.dataset.keo) dat(); };
      keoDuoc(nhan, giay, dat);
      hen(() => mau(nhan, giay, c.querySelector('#nau-khung')), 250);
    }

    /* Trạm rán: 3 cái nem trong chảo dầu sôi; chạm "Lật" khi vàng (vạch giữa), rồi "Vớt ra" */
    function tramRan(t) {
      const c = dauTram(t);
      let mat = 0, bd = 0, raf = 0, dang = true;
      const MAU = [[243, 227, 181], [222, 158, 52], [90, 52, 18]];
      const pha = (a, b, x) => a.map((v, i) => Math.round(v + (b[i] - v) * x));
      const mauLuc = p => p < .66 ? pha(MAU[0], MAU[1], Math.min(1, p / .66)) : pha(MAU[1], MAU[2], Math.min(1, (p - .66) / .34));
      const nhanh = itMotion() ? 9000 : 6000;
      const bot = [10, 30, 50, 70, 88].map((x, i) => '<span class="nau-bot" style="left:' + x + '%;top:' + (28 + (i % 2) * 36) + '%;animation-delay:' + i * .25 + 's"></span>').join('');
      c.innerHTML = '<div class="nau"><div class="nau-san" id="nau-chao" role="button" tabindex="0" aria-label="' + esc(t.vi) + '">' + SVG.chao +
        '<div class="nau-ran">' + bot + [4, 38, 72].map(y => '<div class="nau-cuon-nem" style="top:' + y + '%"></div>').join('') + '</div>' +
        '<div class="nau-dua" id="nau-dua">' + DUA + '</div>' +
        '<div class="nau-vach-mau" aria-hidden="true"><span class="nau-kim" id="nau-kim"></span></div></div>' +
        '<div class="nau-nut"><button class="btn btn-primary" type="button" id="nau-lat">' + VN('Lật', 'Flip') + '</button></div>' +
        '<p class="muted" style="font-size:14px;text-align:center;margin:0">' + VN('Chạm khi nem vàng đều.', 'Tap when it turns golden.') + '</p></div>';
      API.noi('rán');
      const nems = [...c.querySelectorAll('.nau-cuon-nem')], kim = c.querySelector('#nau-kim'), nut = c.querySelector('#nau-lat'), dua = c.querySelector('#nau-dua');
      const p = () => Math.min(1.05, (performance.now() - bd) / nhanh);
      const ve = () => {
        if (!dang) return; const x = p();
        nems.forEach(n => n.style.backgroundColor = 'rgb(' + mauLuc(Math.min(1, x)).join(',') + ')'); kim.style.left = Math.min(100, x * 100) + '%';
        if (x >= 1) { sai('Cháy rồi! Mình rán lại nhé.', 'It burned! Let’s fry again.'); bd = performance.now(); }
        raf = requestAnimationFrame(ve);
      };
      const bam = () => {
        if (!dang) return; const x = p();
        if (x < .52) { sai('Chưa vàng, chờ thêm chút.', 'Not golden yet, wait a little.'); return; }
        if (x > .82) { sai('Hơi cháy rồi! Mình rán lại nhé.', 'A little burnt! Let’s fry again.'); bd = performance.now(); return; }
        mat++; dua.classList.add('gap'); hen(() => dua.classList.remove('gap'), 350);
        nems.forEach(n => { n.classList.remove('lat-lai'); void n.offsetWidth; n.classList.add('lat-lai'); });
        if (mat === 1) { fb(true, 'Giờ rán mặt kia.', 'Now fry the other side.'); nut.innerHTML = VN('Vớt ra', 'Take out'); bd = performance.now(); }
        else { dang = false; cancelAnimationFrame(raf); nems.forEach(n => n.style.backgroundColor = 'rgb(' + MAU[1].join(',') + ')'); xongTram('Vàng giòn!', 'Golden and crispy!'); }
      };
      nut.onclick = bam; c.querySelector('#nau-chao').onclick = bam;
      hen(() => { bd = performance.now(); raf = requestAnimationFrame(ve); }, 300);
      huy.push(() => { dang = false; cancelAnimationFrame(raf); });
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

    el.innerHTML = '<div class="nau" style="align-items:center;text-align:center">' +
      '<img src="img/trau-con.png" alt="" width="609" height="720" style="width:110px;height:auto">' +
      '<div class="nau-dau" style="justify-content:center"><button class="loa" type="button" id="nau-loa" aria-label="Cách làm ' + esc(d.vi) + '">🔊</button>' +
      '<div class="nau-ten">' + VN('Hôm nay mình học: nấu ' + d.vi.toLowerCase(), 'Today’s lesson: cook ' + d.vi) + '</div></div>' +
      '<button class="btn btn-primary" type="button" id="nau-bat">' + VN('Vào bếp', 'Start cooking') + ' →</button></div>';
    el.querySelector('#nau-loa').onclick = () => API.noi('Cách làm ' + d.vi + '.');
    el.querySelector('#nau-bat').onclick = () => { API.noi('Cách làm ' + d.vi + '.'); tiep(); };
  }

  window.VAOBEP_NAU = { co: id => !!NAU[id], chay: chay };
})();
