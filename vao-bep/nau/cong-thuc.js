/* Công thức trò "Nấu cùng Trâu Con" cho các món (khung chung trong nau-canvas.js).
   Mỗi chặng ứng với một câu "Cách làm" của bài (buoc = số thứ tự câu, tính từ 0); tiêu đề và giọng đọc là đúng câu đó.
   Kiểu chặng:
     tha  – kéo đúng nguyên liệu vào đồ đựng (ke: [tranh, tiếng Việt, tiếng Anh, 0 = không cần]); khuay: true thì khuấy 2 vòng; sau = tranh hiện khi xong.
     bien – chạm nhiều lần để biến đổi (thái, nặn, xé…): ds [{tu, den, vi, en}], lan = số lần chạm, cu = dụng cụ (knife/spoon).
     nau  – thả vào nồi/chảo/vỉ (bep), chờ thanh canh giờ tới vùng vàng rồi chạm; lat: true thì lật một lần.
   Tranh riêng của món ở assets/<mã món>/ (ghi trong manifest.json, tên "<mã món>/<tên>"). an: true = chưa đủ tranh, chưa hiện thẻ trò chơi. */
window.VAOBEP_CONG_THUC = {
  'xoi-gac': {
    an: false,
    thanhPham: 'xoi-gac/xoi_gac_plate',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Ngâm', en: 'Soak', loai: 'tha', dich: 'water_bowl', sau: 'xoi-gac/sticky_rice_soaked', sauCo: 220,
        ke: [['xoi-gac/sticky_rice', 'gạo nếp', 'glutinous rice', 1], ['xoi-gac/sugar', 'đường', 'sugar', 0]],
        sai: ['Đường cho vào sau khi đồ xôi.', 'The sugar goes in after steaming.'], xong: ['Gạo nếp ngâm qua đêm.', 'The rice soaks overnight.'] },
      { buoc: 1, vi: 'Bổ gấc', en: 'Cut gấc', loai: 'bien', cu: 'knife', lan: 3, nut: ['Bổ', 'Cut'], mau: '#D7263D',
        ds: [{ tu: 'xoi-gac/gac_fruit', den: 'xoi-gac/gac_halved', vi: 'quả gấc', en: 'gấc fruit' }, { tu: 'xoi-gac/gac_halved', den: 'xoi-gac/gac_flesh', vi: 'thịt gấc', en: 'gấc flesh' }],
        xong: ['Đã lấy phần thịt gấc đỏ.', 'The red flesh is scooped out.'] },
      { buoc: 2, vi: 'Trộn', en: 'Mix', loai: 'tha', dich: 'bowl', khuay: true, sau: 'xoi-gac/rice_red', sauCo: 220,
        ke: [['xoi-gac/sticky_rice_soaked', 'gạo nếp', 'glutinous rice', 1], ['xoi-gac/gac_flesh', 'gấc', 'gấc', 1], ['xoi-gac/salt', 'muối', 'salt', 1], ['xoi-gac/coconut_grated', 'dừa nạo', 'grated coconut', 0]],
        sai: ['Dừa nạo cho vào sau khi đồ.', 'The coconut goes in after steaming.'], xong: ['Gạo đã nhuộm đỏ gấc.', 'The rice is red with gấc.'] },
      { buoc: 3, vi: 'Đồ xôi', en: 'Steam', loai: 'nau', bep: 'steamer', bepCo: [400, 400], so: 1, co: 220, dy: 30,
        song: 'xoi-gac/rice_red', chin: 'xoi-gac/xoi_cooked', ten: ['xôi', 'sticky rice'], nut: ['Lấy ra', 'Take out'],
        cho: ['⏳ Chờ xôi chín…', 'Wait until cooked…'], ok: ['Xôi chín rồi, LẤY RA!', 'Cooked! TAKE OUT!'], xong: ['Xôi dẻo, đỏ bóng.', 'The rice is soft and shiny red.'] },
      { buoc: 4, vi: 'Thêm', en: 'Add', loai: 'tha', dich: 'bowl', khuay: true, sau: 'xoi-gac/xoi_cooked', sauCo: 220,
        ke: [['xoi-gac/sugar', 'đường', 'sugar', 1], ['xoi-gac/coconut_grated', 'dừa nạo', 'grated coconut', 1], ['xoi-gac/salt', 'muối', 'salt', 0]],
        sai: ['Muối đã trộn từ trước rồi.', 'The salt is already in.'], xong: ['Xôi ngọt bùi.', 'Sweet and rich.'] },
      { buoc: 5, vi: 'Khuôn', en: 'Mould', loai: 'tha', dich: 'xoi-gac/mold', dichCo: [340, 340], dichY: 400, sau: 'xoi-gac/xoi_gac_plate', sauCo: 340, sauY: 20,
        ke: [['xoi-gac/xoi_cooked', 'xôi gấc', 'gấc sticky rice', 1], ['xoi-gac/gac_fruit', 'quả gấc', 'gấc fruit', 0]],
        sai: ['Quả gấc đã lấy thịt rồi.', 'The gấc is already used.'], xong: ['Mời các bạn ăn xôi gấc!', 'Enjoy your xôi gấc!'] }
    ]
  },
  'canh-chua': {
    an: false,
    thanhPham: 'canh-chua/canh_chua_bowl',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Nước me', en: 'Tamarind', loai: 'tha', dich: 'bowl', khuay: true, sau: 'canh-chua/tamarind_water', sauCo: 220,
        ke: [['canh-chua/tamarind', 'me', 'tamarind', 1], ['canh-chua/fried_garlic', 'tỏi phi', 'fried garlic', 0]],
        sai: ['Tỏi phi rắc lên sau cùng.', 'The fried garlic goes on at the end.'], xong: ['Đã lọc được nước me chua.', 'The tamarind water is ready.'] },
      { buoc: 1, vi: 'Đun sôi', en: 'Boil', loai: 'tha', dich: 'pot', dichCo: [470, 350],
        ke: [['canh-chua/tamarind_water', 'nước me', 'tamarind water', 1], ['canh-chua/pineapple_sliced', 'dứa', 'pineapple', 1], ['canh-chua/tomato_sliced', 'cà chua', 'tomato', 1], ['canh-chua/bean_sprouts', 'giá', 'bean sprouts', 0]],
        sai: ['Giá cho vào sau, kẻo nhũn.', 'Bean sprouts go in later.'], xong: ['Nồi canh sôi, thơm chua.', 'The soup is boiling.'] },
      { buoc: 2, vi: 'Thả cá', en: 'Fish', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 220, dy: 60,
        song: 'canh-chua/fish_raw', chin: 'canh-chua/fish_cooked', ten: ['cá', 'fish'], nut: ['Được rồi', 'Done'],
        cho: ['⏳ Chờ cá chín…', 'Wait until cooked…'], ok: ['Cá chín rồi!', 'The fish is cooked!'], xong: ['Cá chín mềm.', 'The fish is tender.'] },
      { buoc: 3, vi: 'Thêm rau', en: 'Veg', loai: 'tha', dich: 'pot', dichCo: [470, 350], khuay: true,
        ke: [['canh-chua/okra', 'đậu bắp', 'okra', 1], ['canh-chua/bean_sprouts', 'giá', 'bean sprouts', 1], ['canh-chua/fish_sauce', 'nước mắm', 'fish sauce', 1], ['canh-chua/rice_cooked', 'cơm', 'rice', 0]],
        sai: ['Cơm để ăn kèm, không cho vào nồi.', 'The rice is served on the side.'], xong: ['Canh đã vừa ăn.', 'The soup is well seasoned.'] },
      { buoc: 4, vi: 'Rắc', en: 'Sprinkle', loai: 'tha', dich: 'pot', dichCo: [470, 350], sau: 'canh-chua/canh_chua_bowl', sauCo: 300, sauY: 30,
        ke: [['canh-chua/rau_ngo', 'rau ngổ', 'rice-paddy herb', 1], ['canh-chua/fried_garlic', 'tỏi phi', 'fried garlic', 1], ['canh-chua/tamarind', 'me', 'tamarind', 0]],
        sai: ['Me đã có trong nước canh rồi.', 'The tamarind is already in the soup.'], xong: ['Canh chua thơm lừng.', 'The soup smells wonderful.'] },
      { buoc: 5, vi: 'Ăn cơm', en: 'Eat', loai: 'tha', dich: 'tray', dichCo: [520, 300], dichY: 420, sau: 'canh-chua/canh_chua_bowl', sauCo: 260, sauY: 20,
        ke: [['canh-chua/canh_chua_bowl', 'canh chua', 'sour soup', 1], ['canh-chua/rice_cooked', 'cơm nóng', 'hot rice', 1], ['canh-chua/okra', 'đậu bắp', 'okra', 0]],
        sai: ['Đậu bắp đã ở trong canh rồi.', 'The okra is already in the soup.'], xong: ['Mời các bạn ăn canh chua với cơm nóng!', 'Enjoy the soup with hot rice!'] }
    ]
  },
  'mi-quang': {
    an: false,
    thanhPham: 'mi-quang/mi_quang_bowl',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Ướp', en: 'Marinate', loai: 'tha', dich: 'bowl', khuay: true,
        ke: [['mi-quang/chicken_pieces', 'thịt gà', 'chicken', 1], ['mi-quang/turmeric', 'nghệ', 'turmeric', 1], ['mi-quang/shallot', 'hành khô', 'shallot', 1], ['mi-quang/fish_sauce', 'nước mắm', 'fish sauce', 1], ['mi-quang/peanuts', 'lạc rang', 'roasted peanuts', 0]],
        sai: ['Lạc rang để rắc lên sau cùng.', 'The peanuts go on at the end.'], xong: ['Gà đã ngấm nghệ vàng.', 'The chicken is golden with turmeric.'] },
      { buoc: 1, vi: 'Xào gà', en: 'Stir-fry', loai: 'nau', bep: 'pan_empty', bepDang: 'pan_frying', bepCo: [560, 380], so: 2, co: 120, dy: 20,
        song: 'mi-quang/chicken_pieces', chin: 'mi-quang/chicken_yellow', ten: ['thịt gà', 'chicken'], nut: ['Lấy ra', 'Take out'],
        cho: ['⏳ Chờ gà săn…', 'Wait until firm…'], ok: ['Săn rồi, LẤY RA!', 'Firm! TAKE OUT!'], xong: ['Gà săn, thêm chút nước.', 'Firm; add a little water.'] },
      { buoc: 2, vi: 'Trứng cút', en: 'Quail eggs', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 200, dy: 60,
        song: 'mi-quang/quail_eggs', chin: 'mi-quang/quail_eggs_peeled', ten: ['trứng cút', 'quail eggs'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ trứng chín…', 'Wait until cooked…'], ok: ['Chín rồi, VỚT RA!', 'Cooked! TAKE OUT!'], xong: ['Trứng đã bóc vỏ.', 'The eggs are peeled.'] },
      { buoc: 3, vi: 'Vào bát', en: 'Bowl', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315],
        ke: [['mi-quang/herbs', 'rau sống', 'fresh herbs', 1], ['mi-quang/mi_noodles', 'mì', 'noodles', 1], ['mi-quang/fish_sauce', 'nước mắm', 'fish sauce', 0]],
        sai: ['Nước mắm đã ướp gà rồi.', 'The fish sauce is in the chicken.'], xong: ['Rau và mì đã vào bát.', 'Greens and noodles are in.'] },
      { buoc: 4, vi: 'Xếp', en: 'Top', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315],
        ke: [['mi-quang/chicken_yellow', 'thịt gà', 'chicken', 1], ['mi-quang/quail_eggs_peeled', 'trứng cút', 'quail egg', 1], ['mi-quang/quail_eggs', 'trứng sống', 'raw eggs', 0]],
        sai: ['Trứng phải luộc chín, bóc vỏ.', 'The eggs must be boiled and peeled.'], xong: ['Gà và trứng đã xếp lên.', 'Chicken and eggs on top.'] },
      { buoc: 5, vi: 'Rắc', en: 'Sprinkle', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315], sau: 'mi-quang/mi_quang_bowl', sauCo: 320, sauY: 40,
        ke: [['mi-quang/peanuts', 'lạc rang', 'roasted peanuts', 1], ['mi-quang/cracker_broken', 'bánh tráng mè', 'sesame cracker', 1], ['mi-quang/turmeric', 'nghệ', 'turmeric', 0]],
        sai: ['Nghệ đã ướp gà rồi.', 'The turmeric is in the chicken.'], xong: ['Mời các bạn ăn mì Quảng!', 'Enjoy your mì Quảng!'] }
    ]
  },
  'bun-bo-hue': {
    an: false,
    thanhPham: 'bun-bo-hue/bun_bo_hue_bowl',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Ninh', en: 'Simmer', loai: 'tha', dich: 'pot', dichCo: [470, 350],
        ke: [['bun-bo-hue/beef_bones', 'xương bò', 'beef bones', 1], ['bun-bo-hue/lemongrass_crushed', 'sả', 'lemongrass', 1], ['bun-bo-hue/lime', 'chanh', 'lime', 0]],
        sai: ['Chanh để ăn kèm, không ninh.', 'The lime is served on the side.'], xong: ['Nồi xương thơm mùi sả.', 'The broth smells of lemongrass.'] },
      { buoc: 1, vi: 'Luộc', en: 'Boil', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 220, dy: 60,
        song: 'bun-bo-hue/beef_shank', chin: 'bun-bo-hue/beef_shank_sliced', ten: ['bắp bò', 'beef shank'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ bắp bò chín…', 'Wait until cooked…'], ok: ['Chín rồi, VỚT RA!', 'Cooked! TAKE OUT!'], xong: ['Bắp bò chín, thái mỏng rồi.', 'The beef shank is cooked and sliced.'] },
      { buoc: 2, vi: 'Mắm ruốc', en: 'Shrimp paste', loai: 'tha', dich: 'pot', dichCo: [470, 350], khuay: true, sau: 'bun-bo-hue/broth_red', sauCo: 300, sauY: 10,
        ke: [['bun-bo-hue/shrimp_paste', 'mắm ruốc', 'shrimp paste', 1], ['bun-bo-hue/herbs', 'rau thơm', 'herbs', 0]],
        sai: ['Rau thơm để ăn kèm.', 'The herbs are served on the side.'], xong: ['Nước dùng đậm đà rồi.', 'The broth is rich now.'] },
      { buoc: 3, vi: 'Sa tế', en: 'Chili oil', loai: 'tha', dich: 'pan_frying', dichCo: [560, 380], dichY: 400, sau: 'bun-bo-hue/satay', sauCo: 200, sauY: 20,
        ke: [['bun-bo-hue/lemongrass', 'sả', 'lemongrass', 1], ['bun-bo-hue/chili', 'ớt', 'chili', 1], ['bun-bo-hue/banana_flower', 'hoa chuối', 'banana blossom', 0]],
        sai: ['Hoa chuối ăn sống, không phi.', 'Banana blossom is eaten fresh.'], xong: ['Sa tế cay thơm.', 'The chili oil is ready.'] },
      { buoc: 4, vi: 'Trần bún', en: 'Blanch', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 210, dy: 60,
        song: 'bun-bo-hue/bun_thick', chin: 'bun-bo-hue/bun_thick', ten: ['bún', 'rice noodles'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ bún nóng…', 'Wait until hot…'], ok: ['Được rồi, VỚT RA!', 'Ready! TAKE OUT!'], xong: ['Bún đã vào bát.', 'The noodles are in the bowl.'] },
      { buoc: 5, vi: 'Chan', en: 'Serve', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315], sau: 'bun-bo-hue/bun_bo_hue_bowl', sauCo: 320, sauY: 40,
        ke: [['bun-bo-hue/bun_thick', 'bún', 'rice noodles', 1], ['bun-bo-hue/beef_shank_sliced', 'bắp bò', 'beef shank', 1], ['bun-bo-hue/satay', 'sa tế', 'chili oil', 1], ['bun-bo-hue/herbs', 'rau thơm', 'herbs', 1], ['bun-bo-hue/banana_flower', 'hoa chuối', 'banana blossom', 1], ['bun-bo-hue/shrimp_paste', 'mắm ruốc', 'shrimp paste', 0]],
        sai: ['Mắm ruốc đã hoà vào nước dùng rồi.', 'The shrimp paste is already in the broth.'], xong: ['Mời các bạn ăn bún bò Huế!', 'Enjoy your bún bò Huế!'] }
    ]
  },
  'pho-ga': {
    an: false,
    thanhPham: 'pho-ga/pho_ga_bowl',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Nướng', en: 'Char', loai: 'bien', nen: 'grill', nenCo: [440, 385], lan: 3, nut: ['Nướng', 'Char'], mau: '#5A3412',
        ds: [{ tu: 'pho-ga/ginger', den: 'pho-ga/ginger_charred', vi: 'gừng', en: 'ginger' }, { tu: 'pho-ga/shallot', den: 'pho-ga/shallot_charred', vi: 'hành khô', en: 'shallot' }],
        xong: ['Gừng và hành đã thơm.', 'The ginger and shallot smell lovely.'] },
      { buoc: 1, vi: 'Luộc gà', en: 'Boil', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 230, dy: 60,
        song: 'pho-ga/chicken_raw', chin: 'pho-ga/chicken_boiled', ten: ['gà', 'chicken'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ gà chín…', 'Wait until cooked…'], ok: ['Gà chín rồi, VỚT RA!', 'Cooked! TAKE OUT!'], xong: ['Gà luộc vàng óng.', 'The chicken is golden.'] },
      { buoc: 2, vi: 'Xé gà', en: 'Shred', loai: 'bien', lan: 4, nut: ['Xé', 'Shred'], mau: '#F3D9A4',
        ds: [{ tu: 'pho-ga/chicken_boiled', den: 'pho-ga/chicken_shredded', vi: 'gà luộc', en: 'boiled chicken' }], xong: ['Gà đã xé nhỏ.', 'The chicken is shredded.'] },
      { buoc: 3, vi: 'Nêm', en: 'Season', loai: 'tha', dich: 'pot', dichCo: [470, 350], khuay: true,
        ke: [['pho-ga/fish_sauce', 'nước mắm', 'fish sauce', 1], ['pho-ga/chili', 'ớt', 'chili', 0]],
        sai: ['Ớt để ăn kèm, không nêm vào nồi.', 'The chili is served on the side.'], xong: ['Nước dùng trong và vừa ăn.', 'The broth is clear and well seasoned.'] },
      { buoc: 4, vi: 'Trần phở', en: 'Blanch', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 210, dy: 60,
        song: 'pho-ga/pho_noodles', chin: 'pho-ga/pho_noodles', ten: ['bánh phở', 'pho noodles'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ bánh phở mềm…', 'Wait until soft…'], ok: ['Mềm rồi, VỚT RA!', 'Soft! TAKE OUT!'], xong: ['Bánh phở mềm vừa.', 'The noodles are soft.'] },
      { buoc: 5, vi: 'Chan', en: 'Serve', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315], sau: 'pho-ga/pho_ga_bowl', sauCo: 320, sauY: 40,
        ke: [['pho-ga/pho_noodles', 'bánh phở', 'pho noodles', 1], ['pho-ga/chicken_shredded', 'gà', 'chicken', 1], ['pho-ga/spring_onion', 'hành lá', 'spring onion', 1], ['pho-ga/lime_leaf_sliced', 'lá chanh', 'lime leaves', 1], ['pho-ga/ginger', 'gừng', 'ginger', 0]],
        sai: ['Gừng đã luộc cùng gà rồi.', 'The ginger was boiled with the chicken.'], xong: ['Mời các bạn ăn phở gà!', 'Enjoy your chicken phở!'] }
    ]
  },
  'banh-mi': {
    an: false,
    thanhPham: 'banh-mi/banh_mi_full',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Đồ chua', en: 'Pickles', loai: 'tha', dich: 'bowl', sau: 'banh-mi/pickles', sauCo: 220,
        ke: [['banh-mi/carrot', 'cà rốt', 'carrot', 1], ['banh-mi/daikon', 'củ cải', 'daikon', 1], ['banh-mi/vinegar', 'giấm', 'vinegar', 1], ['banh-mi/chili', 'ớt', 'chili', 0]],
        sai: ['Ớt để sau, giờ mình làm đồ chua.', 'The chili comes later; now make the pickles.'], xong: ['Đồ chua giòn, chua ngọt.', 'The pickles are crunchy and tangy.'] },
      { buoc: 1, vi: 'Nướng', en: 'Toast', loai: 'nau', bep: 'grill', bepCo: [440, 385], so: 1, co: 300, dy: 30,
        song: 'banh-mi/baguette', chin: 'banh-mi/baguette', ten: ['bánh mì', 'baguette'], nut: ['Lấy ra', 'Take out'],
        cho: ['⏳ Chờ bánh giòn…', 'Wait until crispy…'], ok: ['Giòn rồi, LẤY RA!', 'Crispy! TAKE OUT!'], xong: ['Bánh mì giòn rụm.', 'The baguette is crispy.'] },
      { buoc: 2, vi: 'Xẻ bánh', en: 'Split', loai: 'bien', cu: 'knife', lan: 3, nut: ['Xẻ', 'Split'], mau: '#E2B07A',
        ds: [{ tu: 'banh-mi/baguette', den: 'banh-mi/baguette_open', vi: 'bánh mì', en: 'baguette' }, { tu: 'banh-mi/pate', den: 'banh-mi/baguette_open', vi: 'pa tê', en: 'pâté' }],
        xong: ['Bánh đã xẻ và phết pa tê.', 'Split and spread with pâté.'] },
      { buoc: 3, vi: 'Kẹp', en: 'Fill', loai: 'tha', dich: 'banh-mi/baguette_open', dichCo: [480, 330], dichY: 410,
        ke: [['banh-mi/cha_lua', 'chả lụa', 'pork roll', 1], ['banh-mi/cucumber_sliced', 'dưa chuột', 'cucumber', 1], ['banh-mi/vinegar', 'giấm', 'vinegar', 0]],
        sai: ['Giấm đã ngâm trong đồ chua rồi.', 'The vinegar is already in the pickles.'], xong: ['Đã kẹp chả lụa và dưa chuột.', 'Pork roll and cucumber are in.'] },
      { buoc: 4, vi: 'Thêm', en: 'Top', loai: 'tha', dich: 'banh-mi/baguette_open', dichCo: [480, 330], dichY: 410,
        ke: [['banh-mi/pickles', 'đồ chua', 'pickles', 1], ['banh-mi/coriander', 'rau mùi', 'coriander', 1], ['banh-mi/chili', 'ớt', 'chili', 1], ['banh-mi/daikon', 'củ cải', 'daikon', 0]],
        sai: ['Củ cải phải làm đồ chua trước.', 'The daikon goes into the pickles first.'], xong: ['Bánh mì đầy đủ rồi.', 'The bánh mì is full.'] },
      { buoc: 5, vi: 'Ăn ngay', en: 'Eat', loai: 'tha', dich: 'banh-mi/baguette_open', dichCo: [480, 330], dichY: 410, sau: 'banh-mi/banh_mi_full', sauCo: 380, sauY: 10,
        ke: [['banh-mi/soy_sauce', 'xì dầu', 'soy sauce', 1], ['banh-mi/vinegar', 'giấm', 'vinegar', 0]],
        sai: ['Mình rưới xì dầu nhé.', 'Let’s drizzle soy sauce.'], xong: ['Mời các bạn ăn bánh mì!', 'Enjoy your bánh mì!'] }
    ]
  },
  'goi-cuon': {
    an: false,
    thanhPham: 'goi-cuon/goi_cuon_plate',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Luộc', en: 'Boil', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 200, dy: 60, giay: 5,
        song: 'goi-cuon/shrimp_raw', chin: 'goi-cuon/shrimp_cooked', ten: ['tôm', 'shrimp'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ tôm đỏ…', 'Wait until pink…'], ok: ['Tôm chín rồi, VỚT RA!', 'Cooked! TAKE OUT!'], xong: ['Tôm và thịt đã chín.', 'The shrimp and pork are cooked.'] },
      { buoc: 1, vi: 'Thái', en: 'Slice', loai: 'bien', cu: 'knife', lan: 4, nut: ['Thái', 'Slice'], mau: '#F4A28C',
        ds: [{ tu: 'goi-cuon/shrimp_cooked', den: 'goi-cuon/shrimp_halved', vi: 'tôm', en: 'shrimp' }, { tu: 'goi-cuon/pork_belly', den: 'goi-cuon/pork_belly_sliced', vi: 'thịt ba chỉ', en: 'pork belly' }],
        xong: ['Tôm đã bổ đôi, thịt thái mỏng.', 'Shrimp halved, pork sliced thin.'] },
      { buoc: 2, vi: 'Nhúng', en: 'Dip', loai: 'tha', dich: 'water_bowl', dichCo: [480, 320],
        ke: [['goi-cuon/rice_paper', 'bánh tráng', 'rice paper', 1], ['goi-cuon/peanuts', 'lạc rang', 'roasted peanuts', 0]],
        sai: ['Chỉ nhúng bánh tráng thôi.', 'Only dip the rice paper.'], xong: ['Bánh tráng mềm rồi.', 'The rice paper is soft.'] },
      { buoc: 3, vi: 'Xếp', en: 'Fill', loai: 'tha', dich: 'goi-cuon/rice_paper', dichCo: [420, 420], dichY: 400,
        ke: [['goi-cuon/lettuce', 'xà lách', 'lettuce', 1], ['goi-cuon/herbs', 'rau thơm', 'herbs', 1], ['goi-cuon/bun', 'bún', 'rice noodles', 1], ['goi-cuon/pork_belly_sliced', 'thịt ba chỉ', 'pork belly', 1], ['goi-cuon/shrimp_halved', 'tôm', 'shrimp', 1], ['goi-cuon/hoisin', 'tương đen', 'hoisin sauce', 0]],
        sai: ['Tương đen để chấm, không cuốn vào.', 'The sauce is for dipping.'], xong: ['Nhân đã xếp đủ.', 'The filling is ready.'] },
      { buoc: 4, vi: 'Cuốn', en: 'Roll', loai: 'bien', lan: 4, nut: ['Cuốn', 'Roll'], mau: '#BFE3A8',
        ds: [{ tu: 'goi-cuon/rice_paper', den: 'goi-cuon/goi_cuon_roll', vi: 'gỏi cuốn', en: 'fresh spring roll' }], xong: ['Cuốn chặt tay rồi!', 'Rolled up tightly!'] },
      { buoc: 5, vi: 'Chấm', en: 'Dip', loai: 'tha', dich: 'plate_done', dichCo: [520, 340], sau: 'goi-cuon/goi_cuon_plate', sauCo: 330, sauY: 30,
        ke: [['goi-cuon/hoisin', 'tương đen', 'hoisin sauce', 1], ['goi-cuon/peanuts', 'lạc rang', 'roasted peanuts', 1], ['goi-cuon/shrimp_raw', 'tôm sống', 'raw shrimp', 0]],
        sai: ['Tôm sống thì chưa ăn được.', 'Raw shrimp isn’t ready to eat.'], xong: ['Mời các bạn ăn gỏi cuốn!', 'Enjoy your fresh spring rolls!'] }
    ]
  },
  'com-tam': {
    an: false,
    thanhPham: 'com-tam/com_tam_plate',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Ướp', en: 'Marinate', loai: 'tha', dich: 'bowl', khuay: true, nutKhuay: ['Trộn', 'Mix'],
        ke: [['com-tam/pork_chop_raw', 'sườn', 'pork chop', 1], ['com-tam/lemongrass', 'sả', 'lemongrass', 1], ['com-tam/garlic', 'tỏi', 'garlic', 1], ['com-tam/fish_sauce', 'nước mắm', 'fish sauce', 1], ['com-tam/sugar', 'đường', 'sugar', 1], ['com-tam/cucumber_sliced', 'dưa chuột', 'cucumber', 0]],
        sai: ['Dưa chuột để ăn kèm, không ướp.', 'Cucumber is a side, not for the marinade.'], xong: ['Sườn đã ướp thơm.', 'The pork chop is marinated.'] },
      { buoc: 1, vi: 'Nấu cơm', en: 'Cook rice', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 200, dy: 60, giay: 5,
        song: 'com-tam/broken_rice', chin: 'com-tam/broken_rice_cooked', ten: ['gạo tấm', 'broken rice'], nut: ['Cơm chín', 'Done'],
        cho: ['⏳ Chờ cơm chín…', 'Wait for the rice…'], ok: ['Chạm vào khi cơm chín!', 'Tap when the rice is cooked!'], xong: ['Cơm tấm chín dẻo rồi.', 'The broken rice is cooked.'] },
      { buoc: 2, vi: 'Nướng', en: 'Grill', loai: 'nau', bep: 'grill', bepCo: [440, 385], so: 1, co: 230, dy: 30, lat: true, xeo: true,
        song: 'com-tam/pork_chop_raw', chin: 'com-tam/pork_chop_grilled', ten: ['sườn', 'pork chop'],
        cho: ['⏳ Chờ sườn vàng…', 'Wait until golden…'], xong: ['Sườn nướng vàng thơm.', 'The pork chop is golden.'] },
      { buoc: 3, vi: 'Rán trứng', en: 'Fry egg', loai: 'nau', bep: 'pan_empty', bepDang: 'pan_frying', so: 1, co: 210, dy: 20, xeo: true,
        song: 'com-tam/egg', chin: 'com-tam/fried_egg', ten: ['trứng', 'egg'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ trứng chín…', 'Wait for the egg…'], xong: ['Trứng ốp la đẹp quá!', 'A lovely fried egg!'] },
      { buoc: 4, vi: 'Phi hành', en: 'Scallion oil', loai: 'bien', nen: 'pan_frying', nenCo: [560, 380], lan: 3, nut: ['Phi', 'Fry'], mau: '#7CC24E',
        ds: [{ tu: 'com-tam/spring_onion', den: 'com-tam/scallion_oil', vi: 'mỡ hành', en: 'scallion oil' }], xong: ['Mỡ hành thơm rồi.', 'The scallion oil is ready.'] },
      { buoc: 5, vi: 'Bày', en: 'Serve', loai: 'tha', dich: 'plate_done', dichCo: [520, 340], sau: 'com-tam/com_tam_plate', sauCo: 330, sauY: 30,
        ke: [['com-tam/broken_rice_cooked', 'cơm', 'rice', 1], ['com-tam/pork_chop_grilled', 'sườn nướng', 'grilled pork chop', 1], ['com-tam/fried_egg', 'trứng ốp la', 'fried egg', 1], ['com-tam/cucumber_sliced', 'dưa chuột', 'cucumber', 1], ['com-tam/fish_sauce', 'nước mắm', 'fish sauce', 1], ['com-tam/lemongrass', 'sả', 'lemongrass', 0]],
        sai: ['Sả đã ướp trong sườn rồi.', 'The lemongrass is already in the marinade.'], xong: ['Mời các bạn ăn cơm tấm!', 'Enjoy your cơm tấm!'] }
    ]
  },
  'pho-bo': {
    an: false,
    thanhPham: 'pho-bo/pho_bo_bowl',
    ke: [],
    chang: [
      { buoc: 0, vi: 'Chần', en: 'Blanch', loai: 'nau', bep: 'pot', bepCo: [470, 350], so: 1, co: 200, dy: 60,
        song: 'pho-bo/beef_bones', chin: 'pho-bo/beef_bones_clean', ten: ['xương bò', 'beef bones'], nut: ['Vớt ra', 'Take out'],
        cho: ['⏳ Chờ nước sôi…', 'Wait for the boil…'], xong: ['Xương đã chần và rửa sạch.', 'The bones are blanched and clean.'] },
      { buoc: 1, vi: 'Nướng', en: 'Char', loai: 'bien', nen: 'grill', nenCo: [440, 385], lan: 3, nut: ['Nướng', 'Char'], mau: '#5A3412',
        ds: [{ tu: 'pho-bo/ginger', den: 'pho-bo/ginger_charred', vi: 'gừng', en: 'ginger' }, { tu: 'pho-bo/shallot', den: 'pho-bo/shallot_charred', vi: 'hành khô', en: 'shallot' }],
        xong: ['Gừng và hành đã thơm.', 'The ginger and shallot smell lovely.'] },
      { buoc: 2, vi: 'Ninh', en: 'Simmer', loai: 'tha', dich: 'pot', dichCo: [470, 350], sau: 'pho-bo/broth_pot', sauCo: 300, sauY: 10,
        ke: [['pho-bo/beef_bones_clean', 'xương bò', 'beef bones', 1], ['pho-bo/ginger_charred', 'gừng', 'ginger', 1], ['pho-bo/shallot_charred', 'hành khô', 'shallot', 1], ['pho-bo/star_anise', 'hoa hồi', 'star anise', 1], ['pho-bo/cinnamon', 'quế', 'cinnamon', 1], ['lime', 'chanh', 'lime', 0]],
        sai: ['Nước dùng phở không ninh với chanh.', 'No lime in the broth.'], xong: ['Nồi nước dùng thơm mùi hồi, quế.', 'The broth smells of star anise and cinnamon.'] },
      { buoc: 3, vi: 'Nêm', en: 'Season', loai: 'tha', dich: 'pho-bo/broth_pot', dichCo: [420, 420], dichY: 400, khuay: true,
        ke: [['pho-bo/fish_sauce', 'nước mắm', 'fish sauce', 1], ['pho-bo/beef_raw', 'thịt bò', 'beef', 0]],
        sai: ['Thịt bò để sau, giờ mình nêm nước mắm.', 'The beef comes later; now add fish sauce.'], xong: ['Nước dùng trong và vừa ăn.', 'The broth is clear and well seasoned.'] },
      { buoc: 4, vi: 'Thái', en: 'Slice', loai: 'bien', cu: 'knife', lan: 5, nut: ['Thái', 'Slice'], mau: '#C9483C',
        ds: [{ tu: 'pho-bo/beef_raw', den: 'pho-bo/beef_sliced', vi: 'thịt bò', en: 'beef' }], xong: ['Thịt bò thái thật mỏng.', 'The beef is sliced very thin.'] },
      { buoc: 5, vi: 'Chan', en: 'Serve', loai: 'tha', dich: 'bowl_pho', dichCo: [460, 315], sau: 'pho-bo/pho_bo_bowl', sauCo: 320, sauY: 40,
        ke: [['pho-bo/pho_noodles', 'bánh phở', 'pho noodles', 1], ['pho-bo/beef_sliced', 'thịt bò', 'beef', 1], ['pho-bo/spring_onion', 'hành lá', 'spring onion', 1], ['pho-bo/ginger', 'gừng', 'ginger', 0]],
        sai: ['Gừng đã ninh trong nước dùng rồi.', 'The ginger is already in the broth.'], xong: ['Mời các bạn ăn phở!', 'Enjoy your phở!'] }
    ]
  },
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
