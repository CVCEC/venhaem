// Kiểm thử bộ chuyển chữ Việt → IPA giọng Hà Nội (tools/ipa.js). Chạy: node tests/ipa.test.js
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const I = require("../tools/ipa.js");

// Đáp án làm tay (giọng Hà Nội, quy ước Wiktionary từ 12-12-2026, cùng Bảng âm của cổng; ghi ở đầu tools/ipa.js)
const MAU = [
  ["phở", "/fəː˧˩/"],
  ["bánh mì", "/ʔɓajŋ̟˧˦ mi˨˩/"],
  ["ma", "/maː˧˧/"], ["mà", "/maː˨˩/"], ["má", "/maː˧˦/"], ["mả", "/maː˧˩/"], ["mã", "/maː˦ˀ˥/"], ["mạ", "/maː˧˨ʔ/"],
  ["gà", "/ɣaː˨˩/"], ["ghế", "/ɣe˧˦/"],
  ["đỏ", "/ʔɗɔ˧˩/"],
  ["dừa", "/zɨə˨˩/"], ["giòn", "/zɔn˨˩/"], ["rau", "/zaw˧˧/"], ["gì", "/zi˨˩/"], ["giếng", "/ziəŋ˧˦/"],
  ["xôi", "/soj˧˧/"], ["sả", "/saː˧˩/"],
  ["chả", "/t͡ɕaː˧˩/"], ["trứng", "/t͡ɕɨŋ˧˦/"],
  ["nhỏ", "/ɲɔ˧˩/"], ["ngâm", "/ŋəm˧˧/"], ["nghệ", "/ŋe˧˨ʔ/"],
  ["kho", "/xɔ˧˧/"], ["thịt", "/tʰit̚˧˨ʔ/"],
  ["quả", "/kwaː˧˩/"], ["quế", "/kwe˧˦/"], ["quốc", "/kuək̚˧˦/"],
  ["hoa", "/hwaː˧˧/"], ["khoai", "/xwaːj˧˧/"], ["thuỷ", "/tʰwi˧˩/"], ["khuấy", "/xwəj˧˦/"], ["khuya", "/xwiə˧˧/"],
  ["canh", "/kajŋ̟˧˧/"], ["sạch", "/sajk̟̚˧˨ʔ/"], ["bệnh", "/ʔɓəjŋ̟˧˨ʔ/"], ["ninh", "/nïŋ˧˧/"], ["thích", "/tʰïk̟̚˧˦/"],
  ["trong", "/t͡ɕawŋ͡m˧˧/"], ["không", "/xəwŋ͡m˧˧/"], ["gừng", "/ɣɨŋ˨˩/"], ["nhúng", "/ɲʊwŋ͡m˧˦/"], ["học", "/hawk͡p̚˧˨ʔ/"], ["mộc nhĩ", "/məwk͡p̚˧˨ʔ ɲi˦ˀ˥/"], ["múc", "/mʊwk͡p̚˧˦/"],
  ["xoong", "/sɔŋ˧˧/"],
  ["cay", "/kaj˧˧/"], ["cao", "/kaːw˧˧/"], ["gạo", "/ɣaːw˧˨ʔ/"], ["thái", "/tʰaːj˧˦/"], ["đậu", "/ʔɗəw˧˨ʔ/"], ["tây", "/təj˧˧/"],
  ["xèo", "/sɛw˨˩/"], ["kêu", "/kew˧˧/"],
  ["miến", "/miən˧˦/"], ["tiêu", "/tiəw˧˧/"], ["đĩa", "/ʔɗiə˦ˀ˥/"],
  ["chua", "/t͡ɕuə˧˧/"], ["cuốn", "/kuən˧˦/"], ["muối", "/muəj˧˦/"],
  ["nước", "/nɨək̚˧˦/"], ["xương", "/sɨəŋ˧˧/"], ["người", "/ŋɨəj˨˩/"],
  ["ăn", "/ʔan˧˧/"], ["ớt", "/ʔəːt̚˧˦/"], ["ướp", "/ʔɨəp̚˧˦/"], ["yến", "/ʔiən˧˦/"],
  ["nước mắm", "/nɨək̚˧˦ mam˧˦/"],
  ["Ngâm miến và mộc nhĩ cho mềm.", "/ŋəm˧˧ miən˧˦ vaː˨˩ məwk͡p̚˧˨ʔ ɲi˦ˀ˥ t͡ɕɔ˧˧ mem˨˩/"]
];

let loi = 0, dem = 0;
function thu(ten, fn) {
  dem++;
  try { fn(); } catch (e) { loi++; console.error("✗ " + ten + "\n   " + e.message); }
}

MAU.forEach(([chu, dung]) => thu(chu, () => assert.strictEqual(I.ipa(chu), dung)));

// Bộ mẫu Wiktionary (CVCEC 12-12-2026, chị Trang duyệt "cách 2"): IPA giọng Hà Nội chép từ các mục từ Wiktionary
// (en.wiktionary.org, dòng "Hà Nội" do Module:vi-pron sinh), đối chiếu ngày 12-12-2026. Wiktionary ghi trong [ ], ở đây trong / /.
// Bảng quy ước: README cổng, "Quy ước IPA".
const MAU_WIKT = [
  ["ma", "/maː˧˧/"], ["má", "/maː˧˦/"], ["mà", "/maː˨˩/"], ["mả", "/maː˧˩/"], ["mã", "/maː˦ˀ˥/"], ["mạ", "/maː˧˨ʔ/"],
  ["bánh", "/ʔɓajŋ̟˧˦/"], ["ông", "/ʔəwŋ͡m˧˧/"], ["việt", "/viət̚˧˨ʔ/"], ["học", "/hawk͡p̚˧˨ʔ/"], ["cách", "/kajk̟̚˧˦/"],
  ["trường", "/t͡ɕɨəŋ˨˩/"], ["nước", "/nɨək̚˧˦/"], ["phở", "/fəː˧˩/"], ["ăn", "/ʔan˧˧/"], ["gà", "/ɣaː˨˩/"],
  ["khoẻ", "/xwɛ˧˩/"], ["khỏe", "/xwɛ˧˩/"], ["quả", "/kwaː˧˩/"], ["nhà", "/ɲaː˨˩/"], ["gi", "/zi˧˧/"], ["gì", "/zi˨˩/"],
  ["Nguyễn", "/ŋwiən˦ˀ˥/"], ["tiếng", "/tiəŋ˧˦/"], ["chị", "/t͡ɕi˧˨ʔ/"], ["đẹp", "/ʔɗɛp̚˧˨ʔ/"], ["xanh", "/sajŋ̟˧˧/"],
  ["uống", "/ʔuəŋ˧˦/"], ["thích", "/tʰïk̟̚˧˦/"], ["xinh", "/sïŋ˧˧/"], ["huỳnh", "/hwïŋ̟˨˩/"], ["khuếch", "/xwəjk̟̚˧˦/"],
  ["nhúng", "/ɲʊwŋ͡m˧˦/"], ["múc", "/mʊwk͡p̚˧˦/"], ["xoong", "/sɔŋ˧˧/"], ["rượu", "/ziəw˧˨ʔ/"], ["cứu", "/kiw˧˦/"],
  ["quốc", "/kuək̚˧˦/"]
];
MAU_WIKT.forEach(([chu, dung]) => thu("Wiktionary 12-12: " + chu, () => assert.strictEqual(I.ipa(chu), dung)));

// Chỉ dùng đúng ký tự IPA (Unicode): không chữ g Latin, không ε Hy Lạp, không ":" thay "ː", không "'" hay chữ số thay chữ
// chỉ thanh điệu. Mỗi âm tiết kết thúc bằng đúng một chuỗi chữ chỉ thanh trong bảng THANH.
const KY_TU_DOAN = "acefhijklmnopstuvwxzïɓɗɛɔəɨʊɣŋɲɕʰːʔ\u031A\u031F\u0361";
const CHUOI_THANH = Object.values(I.THANH).sort((x, y) => y.length - x.length);
const AM_TIET_IPA = new RegExp("^[" + KY_TU_DOAN + "]+?(" + CHUOI_THANH.join("|") + ")$", "u");
function kiemKyTu(p, chu) {
  assert.match(p, /^\/.+\/$/, chu);
  p.slice(1, -1).split(" ").forEach(a => assert.match(a, AM_TIET_IPA, chu + " → " + p + " (âm tiết " + a + ")"));
  assert.doesNotMatch(p, /[g:'0-9ε\u0261\u02BC\u02B2]/u, chu + " có ký tự lạ: " + p);
}
thu("ký tự IPA đúng chuẩn Unicode (từ mẫu)", () => MAU.concat(MAU_WIKT).forEach(([chu]) => kiemKyTu(I.ipa(chu), chu)));
thu("bảng thanh như Wiktionary: ˀ chỉ ở ngã, ʔ cuối chỉ ở nặng, chữ thanh U+02E5–U+02E9", () => {
  assert.deepStrictEqual(I.THANH, { ngang: "˧˧", huyen: "˨˩", sac: "˧˦", hoi: "˧˩", nga: "˦ˀ˥", nang: "˧˨ʔ" });
  assert.deepStrictEqual(I.THANH_TAC, { sac: "˧˦", nang: "˧˨ʔ" });
  CHUOI_THANH.forEach(t => assert.match(t, /^[\u02E5-\u02E9\u02C0ʔ]+$/u, t));
});

thu("đủ ít nhất 40 từ mẫu", () => assert.ok(MAU.length >= 40, "chỉ có " + MAU.length));
thu("NFD và chữ hoa cho cùng kết quả", () => {
  assert.strictEqual(I.ipa("Phở Bò".normalize("NFD")), "/fəː˧˩ ʔɓɔ˨˩/");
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
thu("giống Bảng âm của cổng (cả ʔ, từ 12-12-2026)", () => {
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
    const ref = B.ipaTieng(t.dau, t.van, t.cuoi, t.thanh, "hanoi");
    if (I.ipa(a) !== ref) khac.push(a + " " + I.ipa(a) + " ≠ " + ref);
  }));
  assert.deepStrictEqual(khac, []);
  assert.ok(so > 200, "chỉ đối chiếu " + so);
});

// Chữ thanh giống Bảng âm của cổng (luyen-noi/bang-am.js, THANH_IPA.hanoi). Từ 12-12-2026 chữ IPA theo Wiktionary, KHÔNG còn
// lấy từ số Chao của đường mẫu (luyen-noi/cao-do.js vẫn vẽ đường theo Kirby 2011).
thu("thanh giống THANH_IPA của Bảng âm", () => {
  const ds = [process.env.CONG_DIR, path.join(__dirname, "../../cong-truong-tieng-viet"), "/home/user/cong-truong-tieng-viet"].filter(Boolean)
    .map(d => path.join(d, "luyen-noi/bang-am.js")).filter(f => fs.existsSync(f));
  if (!ds.length) { console.log("  (bỏ qua: không thấy kho cổng)"); return; }
  const B = require(ds[0]);
  if (!B.THANH_IPA) { console.log("  (bỏ qua: kho cổng chưa có THANH_IPA)"); return; }
  assert.deepStrictEqual(I.THANH, B.THANH_IPA.hanoi);
});

console.log((dem - loi) + "/" + dem + " kiểm thử đạt");
process.exit(loi ? 1 : 0);
