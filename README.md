# Về Nhà Em · Vào Bếp Nhà Em

Trang giới thiệu chương trình **Về Nhà Em** và các bài học nấu ăn **Vào Bếp Nhà Em** của **Trường Tiếng Việt Của Em** – Canada Vietnam Cultural & Educational Council (CVCEC): https://venhaem.cvcec.org

## Lưu ý về sử dụng tài liệu · Terms of use

Các hình ảnh, video và tài liệu học trên trang được đăng tải nhằm giới thiệu chương trình và phục vụ việc học, và có thể được dùng cho nghiên cứu về tiếng Việt như một ngoại ngữ. Các nhà nghiên cứu ngôn ngữ muốn tìm hiểu thêm xin liên hệ contact@cvcec.org.

Trang hoàn toàn phi lợi nhuận. Tài liệu không được sử dụng vào mục đích thương mại, và không được sao chép, tải xuống hay chia sẻ lại dưới bất kỳ hình thức nào khi chưa có sự đồng ý bằng văn bản của CVCEC.

The photos, video and learning materials are published to introduce the program and for learning, and may be used for research on Vietnamese as a foreign language (contact: contact@cvcec.org). This site is entirely non-profit. The materials may not be used for any commercial purpose, and may not be copied, downloaded or shared in any form without written permission from CVCEC.

Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026

## Bộ mẫu chung "Làng Trâu Con"

`index.html` và `vao-bep/index.html` nạp bộ mẫu chung từ https://mau.cvcec.org/v1/ (màu góc học `venhaem`). Bộ mẫu tự chèn thanh các góc học (khi mở riêng), dòng bản quyền và liên hệ. Trang nội bộ `giong-ai/` và thư mục `tools/` không gắn bộ mẫu.

## Giọng đọc tiếng Việt (Vào Bếp Nhà Em)

Các câu tiếng Việt dùng giọng VieNeu-TTS "Ngọc Huyền" (giọng nữ miền Bắc; CVCEC 13-12-2026, tạm dùng tới khi có giọng người thu; thay giọng Gemini Kore cũ), lưu trong `vao-bep/am-ai/`. Robot `.github/workflows/giong-ai.yml` → `tools/giong_vieneu.py` (gói vieneu 3.8.7, chạy CPU trên GitHub Actions, không cần khoá API) tạo tệp cho câu mới khi `giong-ai/can-doc.tsv` đổi, rồi chạy `tools/gan_am.py`.

**Quy ước (ngoại lệ riêng kho venhaem, xem quy tắc 7 trong `CLAUDE.md`):** trang không gọi `speechSynthesis` trực tiếp, mọi tiếng đọc đi qua bộ mẫu chung.

- Câu **tiếng Việt**: `TTV.phat({ tep: "am-ai/….mp3", chu })`, ưu tiên tệp giọng có sẵn. Câu nào chưa có tệp thì bộ mẫu tạm đọc bằng giọng máy và trang ghi cảnh báo trong console. Khi thêm câu mới vào bài, phải tạo tệp giọng cho câu đó (`tools/gan_am.py`). Nút Chậm/Thường đổi tốc độ phát tệp.
- Câu **tiếng Anh**: `TTV.giong.doc(chu, { ngonNgu: "en" })` (giọng máy của thiết bị, vì trường chưa có giọng chuẩn tiếng Anh; máy không có giọng Anh thì im lặng).
- Bộ mẫu chưa nạp (`window.TTV` chưa có): tệp tiếng Việt vẫn phát, tiếng Anh bỏ qua.
- Phiên âm (ngoại lệ riêng, CVCEC 04-12-2026): dưới chữ tiếng Việt có một dòng xám ghi **IPA rút gọn** (trang chủ: tên món, hộp món, từ khoá; Vào Bếp: tên món, từ, các bước, trò Nghe và chọn, Nói theo, bảng 6 thanh). Dòng này sinh tự động khi trang chạy bằng `tools/ipa.js` (`window.VNE_IPA.ipa(chu)`), không gõ tay. Từ 13-12-2026 (CVCEC) ghi kiểu **IPA rút gọn**, dễ đọc như phiên âm trong từ điển Anh (/hænd/), bám chính tả, tham chiếu Wikipedia "Vietnamese phonology": không ʔ, không dấu phụ ̚ ̟ ͡ ˀ, không chữ chỉ thanh (ví dụ bàn tay /ɓaːn taj/, học /hɔk/, trường /ʈɨəŋ/, xanh /saɲ/); cùng quy ước với thẻ Bảng âm (IPA) và Từ điển của cổng (bảng quy ước: README cổng, mục "Quy ước IPA"). Thanh không ghi trong IPA; bảng 6 thanh của Vào Bếp ghi tên thanh cạnh phiên âm (`VNE_IPA.tenThanh(chu, "vi" | "en")`: ngang/level · huyền/falling · sắc/rising · hỏi/dipping · ngã/broken rising · nặng/heavy (low, cut off)). Từ đọc khác quy tắc thêm vào bảng `NGOAI_LE`. Kiểm thử: `node tests/ipa.test.js` (bộ mẫu CVCEC 13-12-2026 + mọi chữ tiếng Việt trên trang đều chuyển được + không còn ký hiệu ʔ ̚ ̟ ͡ ˀ ˥˦˧˨˩ + giống Bảng âm của cổng). Dòng IPA dùng phông hệ thống có đủ ký tự IPA (phông bộ mẫu chỉ có dải Latin/Việt), không gọi Google Fonts.

- Danh sách câu: `giong-ai/can-doc.tsv` (thêm món mới thì chạy `python3 tools/tao_can_doc.py` rồi `python3 tools/gan_am.py`; robot VieNeu tự tạo tệp cho câu mới khi can-doc.tsv đổi) · trạng thái: `giong-ai/trang-thai.md`
- GitHub Actions (`Giọng đọc AI`) tự chạy mỗi ngày lúc 08:15 UTC cho đến khi đủ; cần secret `GEMINI_API_KEY` trong Settings → Secrets and variables → Actions.

## Ghi kết quả học (Vào Bếp Nhà Em)

Chơi xong một trò của một món, trang gọi `TTV.ghiKetQua` (bộ mẫu chỉ gửi khi trang nằm trong cổng vietclass.cvcec.org và người học đã đăng nhập; ngoài cổng hàm trả `false`):

| Trò | `hoatDong` | `diem` / `diemToiDa` |
|---|---|---|
| 1 · Xếp thứ tự | `order` | số bước đúng chỗ ở lần kiểm tra đầu / số bước |
| 2 · Nghe và chọn | `listen` | số từ chọn đúng / 6 |
| 3 · Nói theo | `speak` | tổng sao các câu / 3 × số câu |

`bai` là mã món (`id` trong `MON_AN` của `vao-bep/index.html`, ví dụ `nem`, `pho-ga`, `bun-cha`, `banh-mi`), `soTroChoi: 3`, `sao` (0–3) đúng như sao trang hiện, `thoiGianGiay` tính từ lúc mở trò. Sao trên máy vẫn lưu ở khoá `vaobep-stars-v1` như cũ; không có khoá localStorage mới.

### Kết quả từng câu (từ 26-11-2026)

Mỗi lần gọi có thêm `cau: [{ma, tu, dung, mang, loi}]` (tối đa 40) theo hợp đồng của bộ mẫu chung. `tu` luôn là từ/câu **đích** trong dữ liệu món (cắt còn ≤30 ký tự), không bao giờ là lời người học nói; `dung` = đúng ngay lần đầu.

| Trò | `ma` | `mang` | `loi` khi sai |
|---|---|---|---|
| 1 · Xếp thứ tự | `buoc-1`… | `ngu-phap` | `trat-tu` (theo lần kiểm tra đầu) |
| 2 · Nghe và chọn | `tu-1`… (theo `words`) | `nghe-hieu`; máy không có giọng (đọc nghĩa) → `tu-vung` | so từ đích với từ đã chọn bằng `TTV.loaiLoi` (vd. `dau-thanh`), không đoán được → `nghia`; chế độ đọc → `nghia` |
| 3 · Nói theo | `buoc-1`… | `noi` | lần nói đầu: thiếu âm tiết → `am-van`, chỉ sai thanh → `dau-thanh`; tự chấm → `khac` |

Bộ mẫu cũ bỏ qua `cau`; điểm, sao, mã món, mã trò không đổi.

## Danh sách món và tranh vẽ (04-12-2026)

- `data/danh-sach-mon.js`: kế hoạch khoảng 50 món của 3 miền (tên VI/EN, miền, nơi, một dòng mô tả, `bai` khi đã có bài). Trang chủ chia món theo miền; món chưa có bài hiện thẻ "Sắp có". Trang không ghi tổng số món.
- `data/ve-mon.js`: tranh vẽ SVG kiểu sách tranh phẳng cho banner trang chủ (quầy món ngon) và cho các món chưa có ảnh chụp (trường `ve` trong `MON_AN`). Trâu Con chỉ dùng ảnh chính thức.
- Ảnh AI giống thật cho món (05-12-2026): `tools/anh-ai/danh-sach.tsv` ghi ảnh Canva cho ảnh món, ảnh bước, ảnh từ (cột `media_id`; dòng "CHƯA TẠO" là ảnh còn thiếu). CVCEC tải ảnh từ Canva về một thư mục, rồi chạy `python3 tools/anh-ai/gan-anh.py <thư mục>` (cần Pillow): công cụ thu ảnh về 800×600 (thẻ từ 600×600), đóng dấu chữ mờ CVCEC, ghi đúng tệp (ảnh món ghi vào cả `img/dish/` và `vao-bep/img/dish/`), và gắn `img`/`photos`/`wimg` vào `MON_AN` cùng `img` vào `DISHES` (nâng `?v=`). Món cũ chỉ đổi ảnh món. Thêm `--thu` để chỉ xem trước.
