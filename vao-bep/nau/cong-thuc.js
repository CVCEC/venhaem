/* Công thức trò "Nấu cùng Trâu Con" cho các món (khung chung trong nau-canvas.js).
   Mỗi chặng ứng với một câu "Cách làm" của bài (buoc = số thứ tự câu, tính từ 0); tiêu đề và giọng đọc là đúng câu đó.
   Kiểu chặng:
     tha  – kéo đúng nguyên liệu vào đồ đựng (ke: [tranh, tiếng Việt, tiếng Anh, 0 = không cần]); khuay: true thì khuấy 2 vòng; sau = tranh hiện khi xong.
     bien – chạm nhiều lần để biến đổi (thái, nặn, xé…): ds [{tu, den, vi, en}], lan = số lần chạm, cu = dụng cụ (knife/spoon).
     nau  – thả vào nồi/chảo/vỉ (bep), chờ thanh canh giờ tới vùng vàng rồi chạm; lat: true thì lật một lần.
   Tranh riêng của món ở assets/<mã món>/ (ghi trong manifest.json, tên "<mã món>/<tên>"). an: true = chưa đủ tranh, chưa hiện thẻ trò chơi. */
window.VAOBEP_CONG_THUC = {
  'bun-cha': {
    an: false,
    thanhPham: 'bun-cha/bun_cha_set',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Ướp', en: 'Marinate', loai: 'tha', dich: 'bowl', khuay: true, nutKhuay: ['Trộn', 'Mix'],
        ke: [['bun-cha/pork_belly_sliced', 'thịt ba chỉ', 'pork belly', 1], ['bun-cha/pork_mince', 'thịt lợn xay', 'minced pork', 1], ['bun-cha/shallot', 'hành khô', 'shallot', 1], ['bun-cha/fish_sauce', 'nước mắm', 'fish sauce', 1], ['lime', 'chanh', 'lime', 0]],
        sai: ['Ướp thịt chưa cần chanh.', 'No lime in the marinade.'], xong: ['Thịt đã ướp xong.', 'The meat is marinated.'] },
      { buoc: 1, vi: 'Nặn', en: 'Shape', loai: 'bien', nen: 'board', lan: 4, nut: ['Nặn', 'Shape'], mau: '#E7A0A0',
        ds: [{ tu: 'bun-cha/pork_mince', den: 'bun-cha/patties_raw', vi: 'chả', en: 'patties' }], xong: ['Nặn xong những miếng chả nhỏ.', 'Small patties are ready.'] },
      { buoc: 2, vi: 'Nướng', en: 'Grill', loai: 'nau', bep: 'grill', bepCo: [440, 385], so: 3, co: 150, dy: 30, lat: true, xeo: true,
        song: 'bun-cha/patties_raw', chin: 'bun-cha/patties_grilled', ten: ['chả', 'patties'],
        cho: ['⏳ Chờ chả vàng…', 'Wait until golden…'], xong: ['Chả nướng thơm rồi!', 'The patties smell great!'] },
      { buoc: 3, vi: 'Pha', en: 'Mix', loai: 'tha', dich: 'bowl', sau: 'bun-cha/dipping_bowl', sauCo: 220,
        ke: [['bun-cha/fish_sauce', 'nước mắm', 'fish sauce', 1], ['lime', 'chanh', 'lime', 1], ['bun-cha/papaya_carrot', 'đu đủ xanh', 'green papaya', 1], ['bun-cha/charcoal', 'than hoa', 'charcoal', 0]],
        sai: ['Than hoa để nướng, không cho vào nước chấm.', 'Charcoal is for grilling, not for the sauce.'], xong: ['Nước chấm chua ngọt đã xong.', 'The sweet and sour sauce is ready.'] },
      { buoc: 4, vi: 'Thả', en: 'Add', loai: 'tha', dich: 'bun-cha/dipping_bowl', dichCo: [380, 380], dichY: 400,
        ke: [['bun-cha/patties_grilled', 'chả nướng', 'grilled patties', 1], ['bun-cha/belly_grilled', 'thịt ba chỉ', 'grilled pork belly', 1], ['bun', 'bún', 'rice noodles', 0]],
        sai: ['Bún để ăn kèm, chưa thả vào bát.', 'The noodles are served on the side.'], xong: ['Chả đã ngấm nước chấm.', 'The pork is in the sauce.'] },
      { buoc: 5, vi: 'Ăn', en: 'Eat', loai: 'tha', dich: 'plate_done', dichCo: [520, 340], sau: 'bun-cha/bun_cha_set', sauCo: 320, sauY: 20,
        ke: [['bun', 'bún', 'rice noodles', 1], ['herbs', 'rau sống', 'fresh herbs', 1], ['bun-cha/charcoal', 'than hoa', 'charcoal', 0]],
        sai: ['Bún chả ăn kèm bún và rau sống.', 'Bún chả comes with noodles and herbs.'], xong: ['Mời các bạn ăn bún chả!', 'Enjoy your bún chả!'] }
    ]
  }
};
