/*!
 * ipa.js – Chuyển chữ tiếng Việt sang phiên âm IPA, giọng Hà Nội (Ẩm thực Việt, CVCEC 04-12-2026).
 * Tự viết cho Trường Tiếng Việt Của Em (CVCEC). Dùng chung cho trình duyệt (window.VNE_IPA) và Node (module.exports).
 *
 * Quy ước (CVCEC 12-12-2026, chị Trang duyệt "cách 2"): ghi GIỐNG Wiktionary / Wikipedia (giọng Hà Nội) để người học
 * đối chiếu được; GIỐNG thẻ "Bảng âm (IPA)" của cổng (cong-truong-tieng-viet, luyen-noi/bang-am.js) và Từ điển của cổng
 * (sinh bằng chính tệp này). Bảng quy ước và nguồn: README của cổng, mục "Quy ước IPA". tests/ipa.test.js đối chiếu bang-am.js.
 *  - Ghi theo âm tiết, cách nhau bằng dấu cách, cả cụm đặt trong /…/.
 *  - Thanh (bảng THANH, như Wiktionary): ngang ˧˧ · huyền ˨˩ · sắc ˧˦ · hỏi ˧˩ · ngã ˦ˀ˥ · nặng ˧˨ʔ; tiếng tắc
 *    (âm cuối p, t, c, ch) ghi như tiếng thường (THANH_TAC giữ để tương thích, cùng giá trị).
 *  - Âm đầu: b ʔɓ · c/k/q k · ch t͡ɕ · d z · đ ʔɗ · g/gh ɣ · gi z · h h · kh x · l l · m m · n n · ng/ngh ŋ · nh ɲ ·
 *    p p · ph f · qu kw · r z · s s · t t · th tʰ · tr t͡ɕ · v v · x s · không có phụ âm đầu: ʔ (từ 12-12-2026 có ghi ʔ,
 *    trước đây CVCEC 04-12-2026 không ghi).
 *  - Âm chính: a aː · ă a · â ə · e ɛ · ê e · i/y i · o ɔ · ô o · ơ əː · u u · ư ɨ · iê/yê/ia/ya iə · uô/ua uə · ươ/ưa ɨə.
 *    a trước -u, -y đọc ngắn (au aw, ay aj).
 *  - Âm đệm o/u → w (hoa hwaː˧˧, thuỷ tʰwi˧˩, qu kw).
 *  - Âm cuối: p p̚ · t t̚ · c k̚ · m m · n n · ng ŋ · -i/-y j · -o/-u w; ch k̟̚ và nh ŋ̟ (a → aj, ê → əj, i → ï:
 *    cách kajk̟̚, bệnh ʔɓəjŋ̟, thích tʰïk̟̚; riêng inh ghi ïŋ như Wiktionary: xinh sïŋ, huỳnh hwïŋ̟);
 *    c, ng sau u, ô, o tròn môi: u → ʊw (múc mʊwk͡p̚) · ô → əw (ông ʔəwŋ͡m) · o → aw (học hawk͡p̚); oong ɔŋ (xoong).
 *    ưu iw, ươu iəw (cứu kiw, rượu ziəw) như Wiktionary.
 *  - Đã đối chiếu với Wiktionary (Module:vi-pron và các mục từ) ngày 12-12-2026.
 *  - Từ ngoại lệ: bảng NGOAI_LE (khoá là âm tiết viết thường, NFC).
 */
(function (goc, tao) {
  if (typeof module === "object" && module.exports) module.exports = tao();
  else goc.VNE_IPA = tao();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var THANH = { ngang: "˧˧", huyen: "˨˩", sac: "˧˦", hoi: "˧˩", nga: "˦ˀ˥", nang: "˧˨ʔ" }; // Wiktionary, Hà Nội
  var THANH_TAC = { sac: "˧˦", nang: "˧˨ʔ" }; // tiếng tắc: Wiktionary ghi như tiếng thường
  var DAU_THANH = { "́": "sac", "̀": "huyen", "̉": "hoi", "̃": "nga", "̣": "nang" };

  var AM_DAU = ["ngh", "ng", "nh", "ch", "gh", "gi", "kh", "ph", "th", "tr", "qu",
    "b", "c", "d", "đ", "g", "h", "k", "l", "m", "n", "p", "r", "s", "t", "v", "x"];
  var IPA_DAU = { "": "ʔ", ngh: "ŋ", ng: "ŋ", nh: "ɲ", ch: "t͡ɕ", gh: "ɣ", gi: "z", kh: "x", ph: "f", th: "tʰ", tr: "t͡ɕ",
    qu: "kw", b: "ʔɓ", c: "k", d: "z", "đ": "ʔɗ", g: "ɣ", h: "h", k: "k", l: "l", m: "m", n: "n", p: "p", r: "z",
    s: "s", t: "t", v: "v", x: "s" };
  var NGUYEN_AM = "aăâeêioôơuưy";

  // Cụm nguyên âm (chữ viết) → [âm đệm, âm chính, bán âm cuối]
  var CUM = {
    a: ["", "aː", ""], "ă": ["", "a", ""], "â": ["", "ə", ""], e: ["", "ɛ", ""], "ê": ["", "e", ""],
    i: ["", "i", ""], y: ["", "i", ""], o: ["", "ɔ", ""], "ô": ["", "o", ""], "ơ": ["", "əː", ""],
    u: ["", "u", ""], "ư": ["", "ɨ", ""], oo: ["", "ɔ", ""], "ôô": ["", "o", ""],
    ai: ["", "aː", "j"], ay: ["", "a", "j"], ao: ["", "aː", "w"], au: ["", "a", "w"],
    "âu": ["", "ə", "w"], "ây": ["", "ə", "j"], eo: ["", "ɛ", "w"], "êu": ["", "e", "w"], iu: ["", "i", "w"],
    oi: ["", "ɔ", "j"], "ôi": ["", "o", "j"], "ơi": ["", "əː", "j"], ui: ["", "u", "j"], "ưi": ["", "ɨ", "j"],
    "ưu": ["", "i", "w"], // Wiktionary (Hà Nội): ưu iw (cứu kiw˧˦)
    ia: ["", "iə", ""], ya: ["", "iə", ""], "iê": ["", "iə", ""], "yê": ["", "iə", ""],
    ua: ["", "uə", ""], "uô": ["", "uə", ""], "ưa": ["", "ɨə", ""], "ươ": ["", "ɨə", ""],
    "iêu": ["", "iə", "w"], "yêu": ["", "iə", "w"], "uôi": ["", "uə", "j"], "ươi": ["", "ɨə", "j"], "ươu": ["", "iə", "w"], // Wiktionary (Hà Nội): ươu iəw (rượu ziəw˧˨ʔ)
    oa: ["w", "aː", ""], "oă": ["w", "a", ""], oe: ["w", "ɛ", ""], "uê": ["w", "e", ""], "uâ": ["w", "ə", ""],
    uy: ["w", "i", ""], "uơ": ["w", "əː", ""], uya: ["w", "iə", ""], "uyê": ["w", "iə", ""],
    oai: ["w", "aː", "j"], oay: ["w", "a", "j"], "uây": ["w", "ə", "j"], uyu: ["w", "i", "w"], oeo: ["w", "ɛ", "w"]
  };
  // Sau qu (âm đệm đã nằm trong kw): chỉ còn âm chính
  var CUM_SAU_QU = { a: ["", "aː", ""] };
  var AM_CUOI = { "": "", m: "m", n: "n", p: "p̚", t: "t̚", ng: "ŋ", c: "k̚", nh: "ŋ̟", ch: "k̟̚" };
  var TAC = { p: 1, t: 1, c: 1, ch: 1 };

  // Ngoại lệ: âm tiết đọc khác quy tắc chính tả (giọng Hà Nội)
  var NGOAI_LE = {
    "quốc": "kuək̚˧˦"   // qu + ôc: Hà Nội đọc kuək (Wiktionary; Bảng âm không có tiếng này)
  };

  function nfc(s) { return String(s).normalize("NFC"); }

  /** Biến thể âm cuối giọng Hà Nội như Wiktionary (Module:vi-pron, bảng final_ipa, đối chiếu 12-12-2026): [âm chính, âm cuối].
   *  ch, nh: a → aj, ê → əj, u → uj, i → ï (cách kajk̟̚, bệnh əjŋ̟, thích tʰïk̟̚); riêng inh không có âm đệm ghi ïŋ (xinh sïŋ),
   *  uynh ghi wïŋ̟ (huỳnh); ic cũng ïk̟̚. c, ng sau u, ô, o tròn môi: u → ʊw, ô → əw, o → aw (múc mʊwk͡p̚, ông əwŋ͡m, học hawk͡p̚). */
  function bienDoi(chinh, cuoiChu, dem) {
    var cuoi = AM_CUOI[cuoiChu];
    if (cuoiChu === "ch" || cuoiChu === "nh") {
      if (chinh === "i" && cuoiChu === "nh" && !dem) return ["ï", "ŋ"];
      return [{ "aː": "aj", e: "əj", u: "uj", i: "ï" }[chinh] || chinh, cuoi];
    }
    if (cuoiChu === "c" && chinh === "i") return ["ï", "k̟̚"];
    if ((cuoiChu === "c" || cuoiChu === "ng") && { u: 1, o: 1, "ɔ": 1 }[chinh])
      return [{ u: "ʊw", o: "əw", "ɔ": "aw" }[chinh], cuoiChu === "c" ? "k͡p̚" : "ŋ͡m"];
    return [chinh, cuoi];
  }

  /** Tách dấu thanh: { goc: chữ không dấu thanh (vẫn giữ ă â ê ô ơ ư đ), thanh } */
  function tachThanh(am) {
    var thanh = "ngang", ra = "";
    var tach = nfc(am).toLowerCase().normalize("NFD");
    for (var i = 0; i < tach.length; i++) {
      var c = tach[i];
      if (DAU_THANH[c]) thanh = DAU_THANH[c]; else ra += c;
    }
    return { goc: ra.normalize("NFC"), thanh: thanh };
  }

  /** IPA của một âm tiết (không có /…/). Trả null nếu không phải âm tiết tiếng Việt hợp lệ. */
  function amTiet(chu) {
    var viet = nfc(chu).toLowerCase();
    if (NGOAI_LE[viet]) return NGOAI_LE[viet];
    var t = tachThanh(viet), goc = t.goc;
    if (!goc || !/^[a-zđăâêôơư]+$/.test(goc)) return null;
    var dau = "";
    for (var i = 0; i < AM_DAU.length; i++) {
      if (goc.indexOf(AM_DAU[i]) === 0) { dau = AM_DAU[i]; break; }
    }
    var con = goc.slice(dau.length);
    if (dau === "gi") {
      // gì, gìn: i là âm chính; giê(ng) = gi + iê
      if (con === "" || NGUYEN_AM.indexOf(con[0]) < 0 || con[0] === "ê") con = "i" + con;
    }
    if (dau === "qu" && con === "") return null;
    var k = 0;
    while (k < con.length && NGUYEN_AM.indexOf(con[k]) >= 0) k++;
    var cumChu = con.slice(0, k), cuoiChu = con.slice(k);
    if (!cumChu || !(cuoiChu in AM_CUOI)) return null;
    var cum = (dau === "qu" && CUM_SAU_QU[cumChu]) || CUM[cumChu];
    if (!cum) return null;
    var dem = cum[0], chinh = cum[1], ban = cum[2];
    if (dau === "qu" && dem) return null; // "quoa"… không có
    if (ban && cuoiChu) return null;       // bán âm cuối không đi với phụ âm cuối
    var cuoi = AM_CUOI[cuoiChu];
    if ((cuoiChu === "nh" || cuoiChu === "ch") && ["aː", "e", "i"].indexOf(chinh) < 0) return null; // chỉ sau a, ê, i
    var thanh = (TAC[cuoiChu] && THANH_TAC[t.thanh]) || THANH[t.thanh];
    var bd = (cumChu === "oo" || cumChu === "ôô") ? [chinh, cuoi] : bienDoi(chinh, cuoiChu, dem); // oong ɔŋ, ôông oŋ (không tròn môi)
    return IPA_DAU[dau] + dem + bd[0] + ban + bd[1] + thanh;
  }

  /** Tách câu thành các âm tiết (bỏ dấu câu, số giữ nguyên dạng chữ). */
  function tachAmTiet(cau) {
    return nfc(cau).split(/[\s,.;:!?()“”"'‘’…–—\-\/]+/).filter(Boolean);
  }

  /** IPA của một từ hoặc câu, có /…/. Âm tiết không đọc được thì giữ nguyên chữ. */
  function ipa(cau) {
    var am = tachAmTiet(cau);
    if (!am.length) return "";
    return "/" + am.map(function (a) { return amTiet(a) || a; }).join(" ") + "/";
  }

  /** Các âm tiết không chuyển được (để kiểm thử dữ liệu). */
  function khongDoc(cau) {
    return tachAmTiet(cau).filter(function (a) { return amTiet(a) === null; });
  }

  return { ipa: ipa, THANH_TAC: THANH_TAC, amTiet: amTiet, khongDoc: khongDoc, tachThanh: tachThanh, THANH: THANH, NGOAI_LE: NGOAI_LE,
    NHAN: { vi: "IPA (giọng Hà Nội)", en: "IPA (Hanoi pronunciation)" } };
});
