/*!
 * ipa.js – Chuyển chữ tiếng Việt sang phiên âm IPA rút gọn (Ẩm thực Việt, CVCEC 04-12-2026; quy ước rút gọn CVCEC 13-12-2026).
 * Tự viết cho Trường Tiếng Việt Của Em (CVCEC). Dùng chung cho trình duyệt (window.VNE_IPA) và Node (module.exports).
 *
 * Quy ước IPA rút gọn (CVCEC 13-12-2026, thay quy ước Wiktionary 12-12-2026): dễ đọc cho người học, giống phiên âm trong
 * từ điển Anh (/hænd/), bám chính tả, tham chiếu bảng âm vị ở Wikipedia "Vietnamese phonology". GIỐNG thẻ "Bảng âm (IPA)"
 * của cổng (cong-truong-tieng-viet, luyen-noi/bang-am.js) và Từ điển của cổng (sinh bằng chính tệp này).
 * Bảng quy ước: README của cổng, mục "Quy ước IPA". tests/ipa.test.js đối chiếu bang-am.js.
 *  - Ghi theo âm tiết, cách nhau bằng dấu cách, cả cụm đặt trong /…/. Chỉ dùng ký tự IPA cơ bản: KHÔNG ʔ đầu tiếng,
 *    KHÔNG dấu phụ ̚ ̟ ͡ ˀ, KHÔNG chữ chỉ thanh ˥ ˦ ˧ ˨ ˩.
 *  - Thanh điệu KHÔNG ghi trong IPA: hiện tên thanh cạnh phiên âm (tenThanh): ngang/level · huyền/falling · sắc/rising ·
 *    hỏi/dipping · ngã/broken rising · nặng/heavy (low, cut off).
 *  - Âm đầu: b ɓ · đ ɗ · c/k/q k · ch c · tr ʈ · d, gi z · r r · s ʂ · x s · g/gh ɣ · h h · kh x · l l · m m · n n ·
 *    nh ɲ · ng/ngh ŋ · ph f · th tʰ · t t · v v · p p. Âm đệm o/u (oa, oe, uy, uê, qu…) → w (quả kwaː, khoẻ xwɛ).
 *  - Âm chính: a aː · ă a · â ə · e ɛ · ê e · i/y i · o ɔ · ô o · ơ əː · u u · ư ɨ · iê/ia/yê/ya iə · uô/ua uə · ươ/ưa ɨə.
 *    a trước -u, -y, -nh, -ch đọc ngắn: au aw, ay aj, anh aɲ, ach ac.
 *  - Âm cuối: p t c→k m n ng→ŋ nh→ɲ ch→c; bán âm i/y → j, o/u → w (ưu ɨw, ươu ɨəw). ong/oc ɔŋ/ɔk, ông/ôc oŋ/ok,
 *    ung/uc uŋ/uk, inh/ich iɲ/ic, ênh/êch eɲ/ec (không ghi tròn môi hay biến thể như Wiktionary).
 *  - Từ ngoại lệ: bảng NGOAI_LE (khoá là âm tiết viết thường, NFC; giá trị không có thanh).
 */
(function (goc, tao) {
  if (typeof module === "object" && module.exports) module.exports = tao();
  else goc.VNE_IPA = tao();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Thứ tự quen thuộc ở lớp tiếng Việt; mã số 0–5 dùng trong Từ điển của cổng (trường q của chung/tu-dien.js).
  var THU_TU_THANH = ["ngang", "huyen", "sac", "hoi", "nga", "nang"];
  // Tên thanh hiện cạnh phiên âm (CVCEC 13-12-2026). "ngan": tên gọn khi liệt kê nhiều tiếng ("huyền · ngang").
  var TEN_THANH = {
    vi: { ngang: "ngang", huyen: "huyền", sac: "sắc", hoi: "hỏi", nga: "ngã", nang: "nặng" },
    en: { ngang: "level", huyen: "falling", sac: "rising", hoi: "dipping", nga: "broken rising", nang: "heavy (low, cut off)" },
    enNgan: { nang: "heavy" }
  };
  var DAU_THANH = { "́": "sac", "̀": "huyen", "̉": "hoi", "̃": "nga", "̣": "nang" };

  var AM_DAU = ["ngh", "ng", "nh", "ch", "gh", "gi", "kh", "ph", "th", "tr", "qu",
    "b", "c", "d", "đ", "g", "h", "k", "l", "m", "n", "p", "r", "s", "t", "v", "x"];
  var IPA_DAU = { "": "", ngh: "ŋ", ng: "ŋ", nh: "ɲ", ch: "c", gh: "ɣ", gi: "z", kh: "x", ph: "f", th: "tʰ", tr: "ʈ",
    qu: "kw", b: "ɓ", c: "k", d: "z", "đ": "ɗ", g: "ɣ", h: "h", k: "k", l: "l", m: "m", n: "n", p: "p", r: "r",
    s: "ʂ", t: "t", v: "v", x: "s" };
  var NGUYEN_AM = "aăâeêioôơuưy";

  // Cụm nguyên âm (chữ viết) → [âm đệm, âm chính, bán âm cuối]
  var CUM = {
    a: ["", "aː", ""], "ă": ["", "a", ""], "â": ["", "ə", ""], e: ["", "ɛ", ""], "ê": ["", "e", ""],
    i: ["", "i", ""], y: ["", "i", ""], o: ["", "ɔ", ""], "ô": ["", "o", ""], "ơ": ["", "əː", ""],
    u: ["", "u", ""], "ư": ["", "ɨ", ""], oo: ["", "ɔ", ""], "ôô": ["", "o", ""],
    ai: ["", "aː", "j"], ay: ["", "a", "j"], ao: ["", "aː", "w"], au: ["", "a", "w"],
    "âu": ["", "ə", "w"], "ây": ["", "ə", "j"], eo: ["", "ɛ", "w"], "êu": ["", "e", "w"], iu: ["", "i", "w"],
    oi: ["", "ɔ", "j"], "ôi": ["", "o", "j"], "ơi": ["", "əː", "j"], ui: ["", "u", "j"], "ưi": ["", "ɨ", "j"],
    "ưu": ["", "ɨ", "w"], // cứu kɨw
    ia: ["", "iə", ""], ya: ["", "iə", ""], "iê": ["", "iə", ""], "yê": ["", "iə", ""],
    ua: ["", "uə", ""], "uô": ["", "uə", ""], "ưa": ["", "ɨə", ""], "ươ": ["", "ɨə", ""],
    "iêu": ["", "iə", "w"], "yêu": ["", "iə", "w"], "uôi": ["", "uə", "j"], "ươi": ["", "ɨə", "j"], "ươu": ["", "ɨə", "w"], // rượu rɨəw
    oa: ["w", "aː", ""], "oă": ["w", "a", ""], oe: ["w", "ɛ", ""], "uê": ["w", "e", ""], "uâ": ["w", "ə", ""],
    uy: ["w", "i", ""], "uơ": ["w", "əː", ""], uya: ["w", "iə", ""], "uyê": ["w", "iə", ""],
    oai: ["w", "aː", "j"], oay: ["w", "a", "j"], "uây": ["w", "ə", "j"], uyu: ["w", "i", "w"], oeo: ["w", "ɛ", "w"]
  };
  // Sau qu (âm đệm đã nằm trong kw): chỉ còn âm chính
  var CUM_SAU_QU = { a: ["", "aː", ""] };
  var AM_CUOI = { "": "", m: "m", n: "n", p: "p", t: "t", ng: "ŋ", c: "k", nh: "ɲ", ch: "c" };

  // Ngoại lệ: âm tiết đọc khác quy tắc chính tả (giọng Hà Nội)
  var NGOAI_LE = {
    "quốc": "kuək"   // q + uô + c: đọc kuək (nguyên âm đôi uô), không phải kwok; Bảng âm không có tiếng này
  };

  function nfc(s) { return String(s).normalize("NFC"); }

  /** Âm chính trước âm cuối: a trước -nh, -ch đọc ngắn (anh aɲ, ach ac). Các âm khác giữ theo chính tả
   *  (ong ɔŋ, ông oŋ, ung uŋ, inh iɲ, ênh eɲ – không ghi tròn môi hay biến thể như Wiktionary). */
  function bienDoi(chinh, cuoiChu) {
    if ((cuoiChu === "ch" || cuoiChu === "nh") && chinh === "aː") return "a";
    return chinh;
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

  /** IPA của một âm tiết (không có /…/, không có thanh). Trả null nếu không phải âm tiết tiếng Việt hợp lệ. */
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
    return IPA_DAU[dau] + dem + bienDoi(chinh, cuoiChu) + ban + cuoi;
  }

  /** Thanh của một âm tiết ("ngang", "huyen"…), null nếu không phải âm tiết đọc được. */
  function thanhAmTiet(chu) {
    if (amTiet(chu) === null) return null;
    return tachThanh(chu).thanh;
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

  /** Thanh của từng âm tiết đọc được trong từ/câu: ["huyen", "ngang"]. */
  function thanh(cau) {
    return tachAmTiet(cau).map(thanhAmTiet).filter(Boolean);
  }

  /** Tên thanh theo ngôn ngữ ("vi" | "en"), cách nhau bằng " · ": bàn tay → "huyền · ngang" / "falling · level".
   *  Nhận chữ (từ, câu) hoặc mảng mã thanh. Một tiếng ghi tên đầy đủ (nặng: "heavy (low, cut off)"); nhiều tiếng ghi gọn. */
  function tenThanh(cau, nn) {
    var ds = Array.isArray(cau) ? cau : thanh(cau);
    var en = nn === "en";
    return ds.map(function (t) {
      if (en && ds.length > 1 && TEN_THANH.enNgan[t]) return TEN_THANH.enNgan[t];
      return TEN_THANH[en ? "en" : "vi"][t] || "";
    }).join(" · ");
  }

  /** Các âm tiết không chuyển được (để kiểm thử dữ liệu). */
  function khongDoc(cau) {
    return tachAmTiet(cau).filter(function (a) { return amTiet(a) === null; });
  }

  return { ipa: ipa, amTiet: amTiet, khongDoc: khongDoc, tachThanh: tachThanh, thanh: thanh, tenThanh: tenThanh,
    TEN_THANH: TEN_THANH, THU_TU_THANH: THU_TU_THANH, NGOAI_LE: NGOAI_LE,
    NHAN: { vi: "Phiên âm IPA", en: "IPA" } };
});
