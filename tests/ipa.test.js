// Kiểm thử bộ chuyển chữ Việt → IPA giọng Hà Nội (tools/ipa.js). Chạy: node tests/ipa.test.js
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const I = require("../tools/ipa.js");

// Đáp án làm tay (giọng Hà Nội, cùng quy ước Bảng âm của cổng; ghi ở đầu tools/ipa.js)
const MAU = [
  ["phở", "/fəː˧˩˨/"],
  ["bánh mì", "/ɓaːɲ˨˦ mi˧˨/"],
  ["ma", "/maː˧˧/"], ["mà", "/maː˧˨/"], ["má", "/maː˨˦/"], ["mả", "/maː˧˩˨/"], ["mã", "/maː˧ˀ˥/"], ["mạ", "/maː˨˩ˀ/"],
  ["gà", "/ɣaː˧˨/"], ["ghế", "/ɣe˨˦/"],
  ["đỏ", "/ɗɔ˧˩˨/"],
  ["dừa", "/zɨə˧˨/"], ["giòn", "/zɔn˧˨/"], ["rau", "/zaw˧˧/"], ["gì", "/zi˧˨/"], ["giếng", "/ziəŋ˨˦/"],
  ["xôi", "/soj˧˧/"], ["sả", "/saː˧˩˨/"],
  ["chả", "/caː˧˩˨/"], ["trứng", "/cɨŋ˨˦/"],
  ["nhỏ", "/ɲɔ˧˩˨/"], ["ngâm", "/ŋəm˧˧/"], ["nghệ", "/ŋe˨˩ˀ/"],
  ["kho", "/xɔ˧˧/"], ["thịt", "/tʰit̚˨˩/"],
  ["quả", "/kwaː˧˩˨/"], ["quế", "/kwe˨˦/"], ["quốc", "/kuək̚˦˥/"],
  ["hoa", "/hwaː˧˧/"], ["khoai", "/xwaːj˧˧/"], ["thuỷ", "/tʰwi˧˩˨/"], ["khuấy", "/xwəj˨˦/"], ["khuya", "/xwiə˧˧/"],
  ["canh", "/kaːɲ˧˧/"], ["sạch", "/saːc̚˨˩/"], ["bệnh", "/ɓeɲ˨˩ˀ/"], ["ninh", "/niɲ˧˧/"], ["thích", "/tʰic̚˦˥/"],
  ["trong", "/cɔŋ˧˧/"], ["không", "/xoŋ˧˧/"], ["gừng", "/ɣɨŋ˧˨/"], ["nhúng", "/ɲuŋ˨˦/"], ["học", "/hɔk̚˨˩/"], ["mộc nhĩ", "/mok̚˨˩ ɲi˧ˀ˥/"], ["múc", "/muk̚˦˥/"],
  ["xoong", "/sɔːŋ˧˧/"],
  ["cay", "/kaj˧˧/"], ["cao", "/kaːw˧˧/"], ["gạo", "/ɣaːw˨˩ˀ/"], ["thái", "/tʰaːj˨˦/"], ["đậu", "/ɗəw˨˩ˀ/"], ["tây", "/təj˧˧/"],
  ["xèo", "/sɛw˧˨/"], ["kêu", "/kew˧˧/"],
  ["miến", "/miən˨˦/"], ["tiêu", "/tiəw˧˧/"], ["đĩa", "/ɗiə˧ˀ˥/"],
  ["chua", "/cuə˧˧/"], ["cuốn", "/kuən˨˦/"], ["muối", "/muəj˨˦/"],
  ["nước", "/nɨək̚˦˥/"], ["xương", "/sɨəŋ˧˧/"], ["người", "/ŋɨəj˧˨/"],
  ["ăn", "/an˧˧/"], ["ớt", "/əːt̚˦˥/"], ["ướp", "/ɨəp̚˦˥/"], ["yến", "/iən˨˦/"],
  ["nước mắm", "/nɨək̚˦˥ mam˨˦/"],
  ["Ngâm miến và mộc nhĩ cho mềm.", "/ŋəm˧˧ miən˨˦ vaː˧˨ mok̚˨˩ ɲi˧ˀ˥ cɔ˧˧ mem˧˨/"]
];

let loi = 0, dem = 0;
function thu(ten, fn) {
  dem++;
  try { fn(); } catch (e) { loi++; console.error("✗ " + ten + "\n   " + e.message); }
}

MAU.forEach(([chu, dung]) => thu(chu, () => assert.strictEqual(I.ipa(chu), dung)));

// Bộ mẫu rà soát 12-12-2026 (chị Trang): đối chiếu bảng IPA chính thức của Hiệp hội Ngữ âm Quốc tế (IPA_Kiel_vie.pdf, bản 2015,
// nhãn tiếng Việt 2020) cho ký hiệu, và Wikipedia "Help:IPA/Vietnamese", "Vietnamese phonology" (dẫn Kirby 2011, JIPA 41(3))
// cho âm vị giọng Hà Nội. Thanh theo Kirby (2011): ngang 33, huyền 32, sắc 24, hỏi 312, ngã 3ˀ5, nặng 21ˀ; tiếng tắc 45 / 21.
const MAU_RA_SOAT = [
  ["ma", "/maː˧˧/"], ["má", "/maː˨˦/"], ["mà", "/maː˧˨/"], ["mả", "/maː˧˩˨/"], ["mã", "/maː˧ˀ˥/"], ["mạ", "/maː˨˩ˀ/"],
  ["phở", "/fəː˧˩˨/"],   // ph = f
  ["nước", "/nɨək̚˦˥/"],  // ươ = ɨə; c cuối không bật hơi; sắc trong tiếng tắc 45
  ["gà", "/ɣaː˧˨/"],     // g = ɣ (xát), không phải g
  ["trường", "/cɨəŋ˧˨/"], // Hà Nội: tr đọc như ch
  ["việt", "/viət̚˨˩/"],  // iê = iə; nặng trong tiếng tắc 21
  ["khoẻ", "/xwɛ˧˩˨/"], ["khỏe", "/xwɛ˧˩˨/"], // kh = x; âm đệm o = w; dấu kiểu cũ/mới như nhau
  ["nhà", "/ɲaː˧˨/"],    // nh = ɲ
  ["quả", "/kwaː˧˩˨/"],  // qu = k + âm đệm w
  ["gi", "/zi˧˧/"],      // Hà Nội: gi = z
  ["cách", "/kaːc̚˦˥/"], ["bánh", "/ɓaːɲ˨˦/"], // ch, nh cuối sau a: c̚, ɲ (theo Thompson 1965)
  ["ông", "/oŋ˧˧/"]      // không ghi ʔ đầu (CVCEC 04-12-2026)
];
MAU_RA_SOAT.forEach(([chu, dung]) => thu("rà soát 12-12: " + chu, () => assert.strictEqual(I.ipa(chu), dung)));

// Chỉ dùng đúng ký tự IPA (Unicode) của bảng IPA chính thức: không chữ g Latin, không ε Hy Lạp, không ":" thay "ː",
// không "'" hay chữ số thay chữ chỉ thanh điệu. Mỗi âm tiết kết thúc bằng đúng một chuỗi chữ chỉ thanh trong bảng THANH.
const KY_TU_DOAN = "acefhijklmnopstuvwxzɓɗɛɔəɨɣŋɲʰː\u031A";
const CHUOI_THANH = Object.values(I.THANH).concat(Object.values(I.THANH_TAC));
const AM_TIET_IPA = new RegExp("^[" + KY_TU_DOAN + "]+(" + CHUOI_THANH.join("|") + ")$", "u");
function kiemKyTu(p, chu) {
  assert.match(p, /^\/.+\/$/, chu);
  p.slice(1, -1).split(" ").forEach(a => assert.match(a, AM_TIET_IPA, chu + " → " + p + " (âm tiết " + a + ")"));
  assert.doesNotMatch(p, /[g:'0-9ε\u0261\u02BC\u02B2ʔ]/u, chu + " có ký tự lạ: " + p);
}
thu("ký tự IPA đúng chuẩn Unicode (từ mẫu)", () => MAU.concat(MAU_RA_SOAT).forEach(([chu]) => kiemKyTu(I.ipa(chu), chu)));
thu("bảng thanh: 6 thanh + 2 thanh tiếng tắc, ˀ chỉ ở ngã và nặng, chữ thanh U+02E5–U+02E9", () => {
  assert.deepStrictEqual(I.THANH, { ngang: "˧˧", huyen: "˧˨", sac: "˨˦", hoi: "˧˩˨", nga: "˧ˀ˥", nang: "˨˩ˀ" });
  assert.deepStrictEqual(I.THANH_TAC, { sac: "˦˥", nang: "˨˩" });
  CHUOI_THANH.forEach(t => assert.match(t, /^[\u02E5-\u02E9\u02C0]+$/u, t));
});

thu("đủ ít nhất 40 từ mẫu", () => assert.ok(MAU.length >= 40, "chỉ có " + MAU.length));
thu("NFD và chữ hoa cho cùng kết quả", () => {
  assert.strictEqual(I.ipa("Phở Bò".normalize("NFD")), "/fəː˧˩˨ ɓɔ˧˨/");
  assert.strictEqual(I.ipa("hòa"), I.ipa("hoà")); // bỏ dấu kiểu cũ/mới như nhau
});
thu("âm tiết không hợp lệ trả null", () => {
  assert.strictEqual(I.amTiet("abc"), null);
  assert.strictEqual(I.amTiet("hello"), null);
  assert.strictEqual(I.amTiet("anhh"), null);
});

// Mọi chữ tiếng Việt trên trang (Vào Bếp, trang chủ, danh sách món) đều chuyển được
thu("dữ liệu trang chuyển đủ sang IPA", () => {
  const goc = path.join(__dirname, "..");
  const vb = fs.readFileSync(path.join(goc, "vao-bep/index.html"), "utf8");
  const MON = eval(vb.match(/const MON_AN = (\[[\s\S]*?\n\]);/)[1]);
  const ih = fs.readFileSync(path.join(goc, "index.html"), "utf8");
  const DISHES = JSON.parse(ih.match(/var DISHES=(\[.*?\]);\n/)[1]);
  require(path.join(goc, "data/danh-sach-mon.js"));
  const chu = [];
  MON.forEach(d => { chu.push(d.vi); d.words.forEach(w => chu.push(w[0])); d.steps.forEach(s => chu.push(s[0])); });
  DISHES.forEach(d => { chu.push(d.vi); d.words.forEach(w => chu.push(w[0])); });
  globalThis.window.VNE_DANH_SACH.forEach(d => chu.push(d.vi));
  const hong = {};
  chu.forEach(c => I.khongDoc(c).forEach(a => { hong[a] = c; }));
  assert.deepStrictEqual(hong, {}, "không chuyển được: " + JSON.stringify(hong));
  chu.forEach(c => kiemKyTu(I.ipa(c), c)); // mọi dòng IPA trên trang dùng đúng ký tự IPA
  assert.ok(chu.length > 300);
});

// Đối chiếu với Bảng âm của cổng (luyen-noi/bang-am.js), nếu có bản sao kho cổng trên máy
thu("giống Bảng âm của cổng (bỏ ʔ)", () => {
  const ds = [process.env.CONG_DIR, path.join(__dirname, "../../cong-truong-tieng-viet"), "/home/user/cong-truong-tieng-viet"].filter(Boolean)
    .map(d => path.join(d, "luyen-noi/bang-am.js")).filter(f => fs.existsSync(f));
  if (!ds.length) { console.log("  (bỏ qua: không thấy kho cổng)"); return; }
  const B = require(ds[0]);
  const goc = path.join(__dirname, "..");
  const vb = fs.readFileSync(path.join(goc, "vao-bep/index.html"), "utf8");
  const MON = eval(vb.match(/const MON_AN = (\[[\s\S]*?\n\]);/)[1]);
  const am = new Set(MAU.map(m => m[0]));
  MON.forEach(d => [d.vi].concat(d.words.map(w => w[0]), d.steps.map(x => x[0])).forEach(c => am.add(c)));
  const khac = [];
  let so = 0;
  am.forEach(c => c.normalize("NFC").toLowerCase().split(/[\s,.;:!?()“”"…\-]+/).filter(Boolean).forEach(a => {
    const t = B.tachTieng(a); if (!t) return;
    so++;
    const ref = B.ipaTieng(t.dau, t.van, t.cuoi, t.thanh, "hanoi").replace(/^\/ʔ/, "/");
    if (I.ipa(a) !== ref) khac.push(a + " " + I.ipa(a) + " ≠ " + ref);
  }));
  assert.deepStrictEqual(khac, []);
  assert.ok(so > 200, "chỉ đối chiếu " + so);
});

// Thanh giống đường mẫu Hà Nội của cổng (luyen-noi/cao-do.js, MAU.hanoi và MAU.tac.hanoi), nếu có kho cổng trên máy
thu("thanh giống cao-do.js của cổng", () => {
  const ds = [process.env.CONG_DIR, path.join(__dirname, "../../cong-truong-tieng-viet"), "/home/user/cong-truong-tieng-viet"].filter(Boolean)
    .map(d => path.join(d, "luyen-noi/cao-do.js")).filter(f => fs.existsSync(f));
  if (!ds.length) { console.log("  (bỏ qua: không thấy kho cổng)"); return; }
  const C = require(ds[0]);
  Object.keys(I.THANH).forEach(t => assert.strictEqual(I.THANH[t], C.chuIPA(C.MAU.hanoi[t].chao), t));
  Object.keys(I.THANH_TAC).forEach(t => assert.strictEqual(I.THANH_TAC[t], C.chuIPA(C.MAU.tac.hanoi[t].chao), "tắc " + t));
});

console.log((dem - loi) + "/" + dem + " kiểm thử đạt");
process.exit(loi ? 1 : 0);
