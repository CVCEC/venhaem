/*!
 * ipa.js – Chuyển chữ tiếng Việt sang phiên âm IPA, giọng Hà Nội (Ẩm thực Việt, CVCEC 04-12-2026).
 * Tự viết cho Trường Tiếng Việt Của Em (CVCEC). Dùng chung cho trình duyệt (window.VNE_IPA) và Node (module.exports).
 *
 * Quy ước (một bộ duy nhất, ghi rõ để CVCEC soát):
 *  - Giọng Hà Nội (khớp giọng đọc Kore của trường). Ghi theo âm tiết, cách nhau bằng dấu cách, cả cụm đặt trong /…/.
 *  - Thanh điệu bằng chữ thanh Chao, đặt sau mỗi âm tiết (bảng THANH dưới đây, đổi một chỗ là đổi cả trang):
 *      ngang ˧ · huyền ˨˩ · sắc ˧˥ · hỏi ˧˩˧ · ngã ˧ˀ˥ · nặng ˨ˀ˩ʔ
 *  - Âm đầu: b ɓ · c/k/q k · ch c · d z · đ ɗ · g/gh ɣ · gi z · h h · kh x · l l · m m · n n · ng/ngh ŋ · nh ɲ ·
 *    p p · ph f · qu kw · r z · s s · t t · th tʰ · tr c · v v · x s · không có âm đầu ʔ.
 *  - Âm chính: a aː · ă a · â ə · e ɛ · ê e · i/y i · o ɔ · ô o · ơ əː · u u · ư ɨ · iê/yê/ia/ya iə · uô/ua uə · ươ/ưa ɨə.
 *    a trước -u, -y đọc ngắn (au aw, ay aj); oo ɔː (xoong).
 *  - Âm đệm o/u → w (hoa hwaː˧, thuỷ tʰwi˧˩˧, qu kw).
 *  - Âm cuối: m n p t · ng ŋ · c k · -i/-y j · -o/-u w.
 *    Sau a: -nh ajŋ̟, -ch ajk̟ · sau ê: -nh əjŋ̟, -ch əjk̟ · sau i: -nh iŋ̟, -ch ik̟.
 *    Sau o, ô, u (không có âm cuối khác): -ng ŋ͡m, -c k͡p (môi khép: ong ɔŋ͡m, ông oŋ͡m, ung uŋ͡m, học hɔk͡p).
 *  - Không ghi dấu không bật hơi (p̚ t̚ k̚) cho dòng đọc nhanh gọn.
 *  - Từ ngoại lệ: bảng NGOAI_LE (khoá là âm tiết viết thường, NFC).
 */
(function (goc, tao) {
  if (typeof module === "object" && module.exports) module.exports = tao();
  else goc.VNE_IPA = tao();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var THANH = { ngang: "˧", huyen: "˨˩", sac: "˧˥", hoi: "˧˩˧", nga: "˧ˀ˥", nang: "˨ˀ˩ʔ" };
  var DAU_THANH = { "́": "sac", "̀": "huyen", "̉": "hoi", "̃": "nga", "̣": "nang" };

  var AM_DAU = ["ngh", "ng", "nh", "ch", "gh", "gi", "kh", "ph", "th", "tr", "qu",
    "b", "c", "d", "đ", "g", "h", "k", "l", "m", "n", "p", "r", "s", "t", "v", "x"];
  var IPA_DAU = { "": "ʔ", ngh: "ŋ", ng: "ŋ", nh: "ɲ", ch: "c", gh: "ɣ", gi: "z", kh: "x", ph: "f", th: "tʰ", tr: "c",
    qu: "kw", b: "ɓ", c: "k", d: "z", "đ": "ɗ", g: "ɣ", h: "h", k: "k", l: "l", m: "m", n: "n", p: "p", r: "z",
    s: "s", t: "t", v: "v", x: "s" };
  var NGUYEN_AM = "aăâeêioôơuưy";

  // Cụm nguyên âm (chữ viết) → [âm đệm, âm chính, bán âm cuối]
  var CUM = {
    a: ["", "aː", ""], "ă": ["", "a", ""], "â": ["", "ə", ""], e: ["", "ɛ", ""], "ê": ["", "e", ""],
    i: ["", "i", ""], y: ["", "i", ""], o: ["", "ɔ", ""], "ô": ["", "o", ""], "ơ": ["", "əː", ""],
    u: ["", "u", ""], "ư": ["", "ɨ", ""], oo: ["", "ɔː", ""], "ôô": ["", "oː", ""],
    ai: ["", "aː", "j"], ay: ["", "a", "j"], ao: ["", "aː", "w"], au: ["", "a", "w"],
    "âu": ["", "ə", "w"], "ây": ["", "ə", "j"], eo: ["", "ɛ", "w"], "êu": ["", "e", "w"], iu: ["", "i", "w"],
    oi: ["", "ɔ", "j"], "ôi": ["", "o", "j"], "ơi": ["", "əː", "j"], ui: ["", "u", "j"], "ưi": ["", "ɨ", "j"],
    "ưu": ["", "ɨ", "w"],
    ia: ["", "iə", ""], ya: ["", "iə", ""], "iê": ["", "iə", ""], "yê": ["", "iə", ""],
    ua: ["", "uə", ""], "uô": ["", "uə", ""], "ưa": ["", "ɨə", ""], "ươ": ["", "ɨə", ""],
    "iêu": ["", "iə", "w"], "yêu": ["", "iə", "w"], "uôi": ["", "uə", "j"], "ươi": ["", "ɨə", "j"], "ươu": ["", "ɨə", "w"],
    oa: ["w", "aː", ""], "oă": ["w", "a", ""], oe: ["w", "ɛ", ""], "uê": ["w", "e", ""], "uâ": ["w", "ə", ""],
    uy: ["w", "i", ""], "uơ": ["w", "əː", ""], uya: ["w", "iə", ""], "uyê": ["w", "iə", ""],
    oai: ["w", "aː", "j"], oay: ["w", "a", "j"], "uây": ["w", "ə", "j"], uyu: ["w", "i", "w"], oeo: ["w", "ɛ", "w"]
  };
  // Sau qu (âm đệm đã nằm trong kw): chỉ còn âm chính
  var CUM_SAU_QU = { a: ["", "aː", ""] };
  var AM_CUOI = { "": "", m: "m", n: "n", p: "p", t: "t", ng: "ŋ", c: "k", nh: "ŋ̟", ch: "k̟" };

  // Ngoại lệ: âm tiết đọc khác quy tắc chính tả (giọng Hà Nội)
  var NGOAI_LE = {
    "quốc": "kuək˧˥"   // qu + ôc: Hà Nội đọc kuək, không phải kwok͡p
  };

  function nfc(s) { return String(s).normalize("NFC"); }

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
    if (cuoiChu === "nh" || cuoiChu === "ch") {
      if (chinh === "aː" || chinh === "a") chinh = "aj";
      else if (chinh === "e") chinh = "əj";
      else if (chinh !== "i") return null;
    } else if ((cuoiChu === "ng" || cuoiChu === "c") && (chinh === "ɔ" || chinh === "o" || chinh === "u")) {
      cuoi = cuoiChu === "ng" ? "ŋ͡m" : "k͡p";
    }
    return IPA_DAU[dau] + dem + chinh + ban + cuoi + THANH[t.thanh];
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

  return { ipa: ipa, amTiet: amTiet, khongDoc: khongDoc, tachThanh: tachThanh, THANH: THANH, NGOAI_LE: NGOAI_LE,
    NHAN: { vi: "IPA (giọng Hà Nội)", en: "IPA (Hanoi pronunciation)" } };
});
