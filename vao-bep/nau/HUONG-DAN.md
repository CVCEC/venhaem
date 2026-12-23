# Nấu cùng Trâu Con – game nấu ăn 2D (Nem rán)

Game Canvas trong Vào Bếp Nhà Em (tab 4 của món Nem rán). 6 chặng, theo ảnh mẫu CVCEC 22-12-2026:
**Ngâm → Thái → Trộn → Cuốn → Rán → Ăn**, mỗi chặng dùng đúng câu của bài (Cách làm) làm tiêu đề và lời đọc; mỗi từ khoá chỉ đọc một lần.

| Tệp | Việc |
|---|---|
| `nau-canvas.js` | Toàn bộ game: vẽ Canvas, kéo thả (chuột + cảm ứng), âm hiệu ứng Web Audio (nút 🎵 tắt/bật), hình vẽ thay thế khi thiếu ảnh |
| `manifest.json` | Danh sách ảnh (sprite) và kích thước gợi ý. Ghi đè ảnh là game dùng ngay |
| `assets/` | Ảnh PNG nền trong suốt xuất từ Gemini / Canva (chưa có tệp nào: game đang dùng hình tự vẽ) |
| `index.html` | Trang chạy thử riêng game (không lưu sao, không gửi kết quả) |

Nhân vật là **Trâu Con** (ảnh chính thức `../img/trau-con.png`), không dùng nhân vật khác (quy tắc 1 của trường).
Giọng đọc tiếng Việt dùng tệp giọng của trường (am-ai/), không dùng giọng máy trong game.

## 1. Thay ảnh bằng ảnh từ Gemini / Canva

1. Tạo ảnh theo prompt ở mục 2, xuất PNG nền trong suốt theo mục 3.
2. Đặt tên **đúng như trong `manifest.json`** rồi chép vào đúng thư mục, ví dụ `assets/ingredients/carrot_sliced.png`.
3. Nâng số `?v=` của `nau/nau-canvas.js` trong `vao-bep/index.html` (để máy học tải lại), rồi đẩy lên.

Ảnh nào chưa có hoặc tải lỗi, game tự vẽ hình 2D thay thế, nên có thể thay từng ảnh một.
Mỗi tệp dưới 25 MB (nên dưới 300 KB, nén bằng TinyPNG hoặc xuất "PNG nén" từ Canva).

| Tên (sprite) | Nội dung | Cỡ (px) |
|---|---|---|
| bg_kitchen | Bếp làng quê sáng, quầy gỗ ở 1/4 dưới, không có chữ, không người | 1920 × 1280 |
| board | Thớt gỗ nhìn từ trên chéo | 1200 × 800 |
| knife | Dao bếp, cán gỗ ở trên, lưỡi hướng xuống | 400 × 1000 |
| bowl | Bát trộn rỗng | 1200 × 800 |
| spoon | Thìa gỗ, đầu thìa ở dưới | 300 × 1200 |
| pan_empty / pan_frying | Chảo rỗng / chảo có dầu sôi (không có nem), cán bên phải | 1200 × 800 |
| plate_done | Đĩa trắng trống | 1200 × 800 |
| rice_paper | Một lá bánh đa nem tròn | 800 × 800 |
| carrot_raw / _sliced / _diced | Củ cà rốt / cà rốt thái lát tròn / cà rốt cắt hạt lựu | 800 × 800 |
| shallot_raw / _sliced / _diced | Hành khô (tím) / thái khoanh / băm nhỏ | 800 × 800 |
| mushroom_raw / _sliced / _diced | Mộc nhĩ (nâu đen) / thái sợi / băm nhỏ | 800 × 800 |
| pork, noodles, egg, lime | Thịt lợn xay trong bát nhỏ, bó miến, quả trứng, quả chanh | 800 × 800 |
| filling | Bát nhân nem đã trộn | 800 × 800 |
| nem_raw / nem_fried | Một cái nem sống nằm ngang / nem rán vàng nằm ngang | 800 × 800 |
| herbs, dipping_sauce, bun | Rổ rau sống / bát nước chấm có ớt tỏi / một nắm bún trắng | 800 × 800 |

## 2. Prompt mẫu cho Gemini (bộ ảnh đồng nhất)

Dán phần **Phong cách chung** trước mỗi yêu cầu, rồi thêm **một** dòng vật thể. Tạo từng ảnh một, giữ cùng cuộc trò chuyện để Gemini giữ nét vẽ.

> **Phong cách chung:** Flat 2D children's picture-book illustration of a single Vietnamese kitchen item, cute and friendly, bright warm pastel colours, soft rounded shapes, thick clean dark-brown outline (about 6 px), gentle cel shading with one soft highlight, no texture noise. Centered object, slight top-down 3/4 view, the object fills about 80% of a square canvas with even empty margin. Plain pure white background (#FFFFFF), no shadow on the background, no text, no letters, no logo, no watermark, no people, no hands, no flags. Same style for the whole set.
>
> **Vật thể (chọn một dòng):**
> - one whole orange carrot with green leafy top, lying diagonally
> - six round carrot slices in a neat fan, orange with lighter centres
> - a small heap of finely diced carrot cubes
> - one purple Vietnamese shallot, whole, plus one halved shallot showing rings
> - shallot sliced into thin purple rings / finely minced shallot heap
> - a clump of dried black wood-ear mushrooms / wood-ear cut into thin strips / finely minced wood-ear heap
> - pink minced pork in a small white bowl
> - a bundle of glass noodles tied with a red string
> - one brown egg, one green lime, one round sheet of Vietnamese rice paper with a faint grid pattern
> - a bowl of mixed spring-roll filling: pink pork with orange carrot, black mushroom and noodle bits
> - one raw Vietnamese spring roll (nem) lying horizontally, pale rice paper / one golden crispy fried spring roll lying horizontally
> - a small bowl of Vietnamese dipping sauce (nước chấm) with red chili and garlic slices / a pile of lettuce and fresh herbs
> - a wooden cutting board (wide, 3:2) / a kitchen knife pointing down, wooden handle on top (tall, 2:5) / a wooden spoon (tall)
> - an empty black frying pan with handle to the right (3:2) / the same pan filled with bubbling golden oil, no food (3:2)
> - an empty round white plate (3:2) / an empty light-blue mixing bowl (3:2)
>
> **Nền bếp (riêng):** Flat 2D children's picture-book background of a cheerful Vietnamese village kitchen, warm cream walls with tiles, wooden counter across the bottom quarter, colourful paper bunting at the top, soft light, no people, no text, no flags, landscape 3:2.

Lưu ý: ảnh Gemini có nền trắng, cần bỏ nền ở bước 3. Không đưa người, chữ, lá cờ vào ảnh.

## 3. Xuất PNG nền trong suốt từ Canva

1. Tạo thiết kế **Cỡ tuỳ chỉnh** đúng kích thước ở bảng mục 1 (ví dụ 800 × 800 px).
2. Tải ảnh Gemini lên, kéo vào trang, chọn ảnh → **Chỉnh sửa → BG Remover (Xoá nền)**. Kéo ảnh cho vật nằm giữa, chừa lề khoảng 6% mỗi cạnh.
3. **Chia sẻ → Tải xuống → PNG**, đánh dấu **Nền trong suốt**, giữ kích thước 1×, bấm Tải xuống. Đổi tên tệp đúng tên sprite (ví dụ `carrot_diced.png`).

Ảnh nền bếp (`bg_kitchen`) không cần trong suốt; xuất PNG hoặc JPG 1920 × 1280.

## 4. Chạy thử trên máy (3 bước)

1. Mở Terminal ở thư mục kho `venhaem`.
2. Chạy `python3 -m http.server 8000`.
3. Mở trình duyệt: `http://localhost:8000/vao-bep/nau/` (chỉ game) hoặc `http://localhost:8000/vao-bep/#nem` rồi bấm tab 4.

Cần chạy qua máy chủ như trên: mở thẳng tệp (file://) thì trình duyệt chặn đọc `manifest.json`, game vẫn chạy nhưng dùng hình tự vẽ.
