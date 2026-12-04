// Kiểm thử bộ chuyển chữ Việt → IPA giọng Hà Nội (tools/ipa.js). Chạy: node tests/ipa.test.js
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const I = require("../tools/ipa.js");

// Đáp án làm tay (giọng Hà Nội, quy ước ghi ở đầu tools/ipa.js)
const MAU = [
  ["phở", "/fəː˧˩˧/"],
  ["bánh mì", "/ɓajŋ̟˧˥ mi˨˩/"],
  ["ma", "/maː˧/"], ["mà", "/maː˨˩/"], ["má", "/maː˧˥/"], ["mả", "/maː˧˩˧/"], ["mã", "/maː˧ˀ˥/"], ["mạ", "/maː˨ˀ˩ʔ/"],
  ["gà", "/ɣaː˨˩/"], ["ghế", "/ɣe˧˥/"],
  ["đỏ", "/ɗɔ˧˩˧/"],
  ["dừa", "/zɨə˨˩/"], ["giòn", "/zɔn˨˩/"], ["rau", "/zaw˧/"], ["gì", "/zi˨˩/"], ["giếng", "/ziəŋ˧˥/"],
  ["xôi", "/soj˧/"], ["sả", "/saː˧˩˧/"],
  ["chả", "/caː˧˩˧/"], ["trứng", "/cɨŋ˧˥/"],
  ["nhỏ", "/ɲɔ˧˩˧/"], ["ngâm", "/ŋəm˧/"], ["nghệ", "/ŋe˨ˀ˩ʔ/"],
  ["kho", "/xɔ˧/"], ["thịt", "/tʰit˨ˀ˩ʔ/"],
  ["quả", "/kwaː˧˩˧/"], ["quế", "/kwe˧˥/"], ["quốc", "/kuək˧˥/"],
  ["hoa", "/hwaː˧/"], ["khoai", "/xwaːj˧/"], ["thuỷ", "/tʰwi˧˩˧/"], ["khuấy", "/xwəj˧˥/"], ["khuya", "/xwiə˧/"],
  ["canh", "/kajŋ̟˧/"], ["sạch", "/sajk̟˨ˀ˩ʔ/"], ["bệnh", "/ɓəjŋ̟˨ˀ˩ʔ/"], ["ninh", "/niŋ̟˧/"], ["thích", "/tʰik̟˧˥/"],
  ["trong", "/cɔŋ͡m˧/"], ["không", "/xoŋ͡m˧/"], ["gừng", "/ɣɨŋ˨˩/"], ["nhúng", "/ɲuŋ͡m˧˥/"], ["học", "/hɔk͡p˨ˀ˩ʔ/"], ["mộc nhĩ", "/mok͡p˨ˀ˩ʔ ɲi˧ˀ˥/"], ["múc", "/muk͡p˧˥/"],
  ["xoong", "/sɔːŋ˧/"],
  ["cay", "/kaj˧/"], ["cao", "/kaːw˧/"], ["gạo", "/ɣaːw˨ˀ˩ʔ/"], ["thái", "/tʰaːj˧˥/"], ["đậu", "/ɗəw˨ˀ˩ʔ/"], ["tây", "/təj˧/"],
  ["xèo", "/sɛw˨˩/"], ["kêu", "/kew˧/"],
  ["miến", "/miən˧˥/"], ["tiêu", "/tiəw˧/"], ["đĩa", "/ɗiə˧ˀ˥/"],
  ["chua", "/cuə˧/"], ["cuốn", "/kuən˧˥/"], ["muối", "/muəj˧˥/"],
  ["nước", "/nɨək˧˥/"], ["xương", "/sɨəŋ˧/"], ["người", "/ŋɨəj˨˩/"],
  ["ăn", "/ʔan˧/"], ["ớt", "/ʔəːt˧˥/"], ["ướp", "/ʔɨəp˧˥/"], ["yến", "/ʔiən˧˥/"],
  ["nước mắm", "/nɨək˧˥ mam˧˥/"],
  ["Ngâm miến và mộc nhĩ cho mềm.", "/ŋəm˧ miən˧˥ vaː˨˩ mok͡p˨ˀ˩ʔ ɲi˧ˀ˥ cɔ˧ mem˨˩/"]
];

let loi = 0, dem = 0;
function thu(ten, fn) {
  dem++;
  try { fn(); } catch (e) { loi++; console.error("✗ " + ten + "\n   " + e.message); }
}

MAU.forEach(([chu, dung]) => thu(chu, () => assert.strictEqual(I.ipa(chu), dung)));

thu("đủ ít nhất 40 từ mẫu", () => assert.ok(MAU.length >= 40, "chỉ có " + MAU.length));
thu("NFD và chữ hoa cho cùng kết quả", () => {
  assert.strictEqual(I.ipa("Phở Bò".normalize("NFD")), "/fəː˧˩˧ ɓɔ˨˩/");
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

console.log((dem - loi) + "/" + dem + " kiểm thử đạt");
process.exit(loi ? 1 : 0);
