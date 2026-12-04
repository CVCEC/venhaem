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

console.log((dem - loi) + "/" + dem + " kiểm thử đạt");
process.exit(loi ? 1 : 0);
