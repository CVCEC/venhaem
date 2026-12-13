// Kiểm thử bộ chuyển chữ Việt → IPA giọng Hà Nội (tools/ipa.js). Chạy: node tests/ipa.test.js
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const I = require("../tools/ipa.js");

// Đáp án làm tay – IPA rút gọn (CVCEC 13-12-2026, cùng Bảng âm của cổng; quy ước ở đầu tools/ipa.js, README cổng "Quy ước IPA")
const MAU = [
  ["phở", "/fəː/"],
  ["bánh mì", "/ɓaɲ mi/"],
  ["ma", "/maː/"], ["mà", "/maː/"], ["má", "/maː/"], ["mả", "/maː/"], ["mã", "/maː/"], ["mạ", "/maː/"],
  ["gà", "/ɣaː/"], ["ghế", "/ɣe/"],
  ["đỏ", "/ɗɔ/"],
  ["dừa", "/zɨə/"], ["giòn", "/zɔn/"], ["rau", "/raw/"], ["gì", "/zi/"], ["giếng", "/ziəŋ/"],
  ["xôi", "/soj/"], ["sả", "/ʂaː/"],
  ["chả", "/caː/"], ["trứng", "/ʈɨŋ/"],
  ["nhỏ", "/ɲɔ/"], ["ngâm", "/ŋəm/"], ["nghệ", "/ŋe/"],
  ["kho", "/xɔ/"], ["thịt", "/tʰit/"],
  ["quả", "/kwaː/"], ["quế", "/kwe/"], ["quốc", "/kuək/"],
  ["hoa", "/hwaː/"], ["khoai", "/xwaːj/"], ["thuỷ", "/tʰwi/"], ["khuấy", "/xwəj/"], ["khuya", "/xwiə/"],
  ["canh", "/kaɲ/"], ["sạch", "/ʂac/"], ["bệnh", "/ɓeɲ/"], ["ninh", "/niɲ/"], ["thích", "/tʰic/"],
  ["trong", "/ʈɔŋ/"], ["không", "/xoŋ/"], ["gừng", "/ɣɨŋ/"], ["nhúng", "/ɲuŋ/"], ["học", "/hɔk/"], ["mộc nhĩ", "/mok ɲi/"], ["múc", "/muk/"],
  ["xoong", "/sɔŋ/"],
  ["cay", "/kaj/"], ["cao", "/kaːw/"], ["gạo", "/ɣaːw/"], ["thái", "/tʰaːj/"], ["đậu", "/ɗəw/"], ["tây", "/təj/"],
  ["xèo", "/sɛw/"], ["kêu", "/kew/"],
  ["miến", "/miən/"], ["tiêu", "/tiəw/"], ["đĩa", "/ɗiə/"],
  ["chua", "/cuə/"], ["cuốn", "/kuən/"], ["muối", "/muəj/"],
  ["nước", "/nɨək/"], ["xương", "/sɨəŋ/"], ["người", "/ŋɨəj/"],
  ["ăn", "/an/"], ["ớt", "/əːt/"], ["ướp", "/ɨəp/"], ["yến", "/iən/"],
  ["cứu", "/kɨw/"], ["huỳnh", "/hwiɲ/"], ["khuếch", "/xwec/"], ["oanh", "/waɲ/"],
  ["nước mắm", "/nɨək mam/"],
  ["Ngâm miến và mộc nhĩ cho mềm.", "/ŋəm miən vaː mok ɲi cɔ mem/"]
];

let loi = 0, dem = 0;
function thu(ten, fn) {
  dem++;
  try { fn(); } catch (e) { loi++; console.error("✗ " + ten + "\n   " + e.message); }
}

MAU.forEach(([chu, dung]) => thu(chu, () => assert.strictEqual(I.ipa(chu), dung)));

// Bộ mẫu bắt buộc của quy ước rút gọn (CVCEC 13-12-2026): IPA và tên thanh (VI/EN).
const MAU_CVCEC = [
  ["bàn tay", "/ɓaːn taj/", "huyền · ngang", "falling · level"], ["học", "/hɔk/", "nặng", "heavy (low, cut off)"],
  ["trường", "/ʈɨəŋ/", "huyền", "falling"], ["nước", "/nɨək/", "sắc", "rising"], ["phở", "/fəː/", "hỏi", "dipping"],
  ["khoẻ", "/xwɛ/", "hỏi", "dipping"], ["khỏe", "/xwɛ/", "hỏi", "dipping"], ["nhà", "/ɲaː/", "huyền", "falling"],
  ["xanh", "/saɲ/", "ngang", "level"], ["cách", "/kac/", "sắc", "rising"], ["ông", "/oŋ/", "ngang", "level"],
  ["việt", "/viət/", "nặng", "heavy (low, cut off)"], ["Nguyễn", "/ŋwiən/", "ngã", "broken rising"],
  ["rượu", "/rɨəw/", "nặng", "heavy (low, cut off)"], ["gì", "/zi/", "huyền", "falling"], ["quả", "/kwaː/", "hỏi", "dipping"],
  ["thích", "/tʰic/", "sắc", "rising"], ["ăn", "/an/", "ngang", "level"], ["đẹp", "/ɗɛp/", "nặng", "heavy (low, cut off)"],
  ["chị", "/ci/", "nặng", "heavy (low, cut off)"], ["uống", "/uəŋ/", "sắc", "rising"],
  ["mộc nhĩ", "/mok ɲi/", "nặng · ngã", "heavy · broken rising"]
];
MAU_CVCEC.forEach(([chu, dung, vi, en]) => thu("mẫu CVCEC 13-12: " + chu, () => {
  assert.strictEqual(I.ipa(chu), dung);
  assert.strictEqual(I.tenThanh(chu, "vi"), vi);
  assert.strictEqual(I.tenThanh(chu, "en"), en);
}));

// Chỉ ký tự IPA cơ bản: không ʔ, không dấu phụ ̚ ̟ ͡ ˀ, không chữ chỉ thanh ˥˦˧˨˩; không chữ g Latin, ε Hy Lạp, ":" hay "'".
const KY_TU_DOAN = "acefhijklmnoprstuvwxzɓɗɛɔəɨɣŋɲʈʂʰː";
const AM_TIET_IPA = new RegExp("^[" + KY_TU_DOAN + "]+$", "u");
const CAM = /[ʔ\u031A\u031F\u0361ˀ˥˦˧˨˩]/u;
function kiemKyTu(p, chu) {
  assert.match(p, /^\/.+\/$/, chu);
  assert.doesNotMatch(p, CAM, chu + " còn ký hiệu cũ: " + p);
  p.slice(1, -1).split(" ").forEach(a => assert.match(a, AM_TIET_IPA, chu + " → " + p + " (âm tiết " + a + ")"));
  assert.doesNotMatch(p, /[g:'0-9ε\u0261\u02BC\u02B2]/u, chu + " có ký tự lạ: " + p);
}
thu("ký tự IPA cơ bản (từ mẫu)", () => MAU.concat(MAU_CVCEC).forEach(([chu]) => kiemKyTu(I.ipa(chu), chu)));
thu("không còn ʔ ̚ ̟ ͡ ˀ ˥˦˧˨˩ trong bảng NGOAI_LE", () => Object.values(I.NGOAI_LE).forEach(v => assert.doesNotMatch(v, CAM, v)));
thu("tên thanh song ngữ đủ 6 thanh", () => {
  assert.deepStrictEqual(I.THU_TU_THANH, ["ngang", "huyen", "sac", "hoi", "nga", "nang"]);
  assert.deepStrictEqual(I.TEN_THANH.vi, { ngang: "ngang", huyen: "huyền", sac: "sắc", hoi: "hỏi", nga: "ngã", nang: "nặng" });
  assert.deepStrictEqual(I.TEN_THANH.en, { ngang: "level", huyen: "falling", sac: "rising", hoi: "dipping", nga: "broken rising", nang: "heavy (low, cut off)" });
  assert.deepStrictEqual(["ma", "mà", "má", "mả", "mã", "mạ"].map(w => I.thanh(w)[0]), I.THU_TU_THANH);
});

thu("đủ ít nhất 40 từ mẫu", () => assert.ok(MAU.length >= 40, "chỉ có " + MAU.length));
thu("NFD và chữ hoa cho cùng kết quả", () => {
  assert.strictEqual(I.ipa("Phở Bò".normalize("NFD")), "/fəː ɓɔ/");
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
thu("giống Bảng âm của cổng (IPA rút gọn, từ 13-12-2026)", () => {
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

// Tên thanh giống Bảng âm của cổng (luyen-noi/bang-am.js, THANH: ten, tenEn).
thu("tên thanh giống Bảng âm", () => {
  const ds = [process.env.CONG_DIR, path.join(__dirname, "../../cong-truong-tieng-viet"), "/home/user/cong-truong-tieng-viet"].filter(Boolean)
    .map(d => path.join(d, "luyen-noi/bang-am.js")).filter(f => fs.existsSync(f));
  if (!ds.length) { console.log("  (bỏ qua: không thấy kho cổng)"); return; }
  const B = require(ds[0]);
  if (!B.THANH || !B.THANH[0].tenEn) { console.log("  (bỏ qua: kho cổng chưa có tên thanh tiếng Anh)"); return; }
  B.THANH.forEach(t => { assert.strictEqual(I.TEN_THANH.vi[t.ma], t.ten); assert.strictEqual(I.TEN_THANH.en[t.ma], t.tenEn); });
});

console.log((dem - loi) + "/" + dem + " kiểm thử đạt");
process.exit(loi ? 1 : 0);
