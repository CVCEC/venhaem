#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gắn ảnh AI (Canva, CVCEC duyệt 05-12-2026) vào Vào Bếp Nhà Em – một lệnh.

Cách dùng (chạy ở gốc kho venhaem):
    python3 tools/anh-ai/gan-anh.py <thư-mục-ảnh-tải-về> [--kho .] [--v 20261205] [--thu]

- <thư-mục-ảnh-tải-về>: ảnh CVCEC tải từ Canva (jpg/png/webp). Tên tệp là media_id
  (ví dụ "MAHc5TsOXYI.png", chấp nhận cả "MAHc5TsOXYI (1).jpg") hoặc tên đích
  (ví dụ "buncha-1.jpg", "phoga.png"). Bảng ánh xạ: tools/anh-ai/danh-sach.tsv.
  Dòng ghi "CHƯA TẠO" (chưa có media_id) vẫn nhận ảnh nếu tệp đặt đúng tên đích.
- Ảnh đại diện (dish) và ảnh bước (step): cắt 4:3, thu về 800×600 JPG (~110 KB).
  Ảnh đại diện ghi vào CẢ vao-bep/img/dish/ và img/dish/ (trang chủ).
- Ảnh từ (word): làm thẻ 600×600 như 53 thẻ cũ (viền xanh, nền trắng bo góc, chữ tiếng Việt ở dưới).
- Mọi ảnh đóng dấu chữ mờ chéo "© CVCEC · Trường Tiếng Việt Của Em · Chỉ xem, không sao chép".
- Cập nhật MON_AN trong vao-bep/index.html: món có ảnh đại diện thì thêm img:'img/dish/…?v=…'
  (giữ ve làm dự phòng); đủ 6 ảnh bước thì thêm photos:[…]; đủ 8 ảnh từ thì thêm wimg:[…]
  (từ đã có ảnh ở món cũ thì dùng lại ảnh đó). Món cũ chỉ đổi ảnh đại diện (thêm ?v= để máy tải ảnh mới).
  Trang chủ index.html (DISHES) cũng nhận "img".
- Món "Sắp có" (chưa có bài Vào Bếp, CVCEC duyệt 14-12-2026): dòng dish có tep_dich img/dish/sap-co/<id>.jpg,
  mon = id trong data/danh-sach-mon.js. Ảnh chỉ ghi vào img/dish/sap-co/ (trang chủ) và thêm img:'…?v=…' vào
  món đó trong data/danh-sach-mon.js (nâng ?v= của tệp này trong index.html); không đụng MON_AN.
- --thu: chỉ in ra việc sẽ làm, không ghi tệp.
Cần Pillow (pip install pillow).
"""
import argparse, csv, datetime, io, json, math, os, re, sys, unicodedata

from PIL import Image, ImageDraw, ImageFont, ImageOps

DAY = os.path.dirname(os.path.abspath(__file__))
DAU_MO = "© CVCEC · Trường Tiếng Việt Của Em · Chỉ xem, không sao chép · "
XANH_VIEN = (144, 178, 118)     # viền thẻ từ (đo từ ảnh cũ vao-bep/img/words/*.jpg)
DUOI_ANH = ('.jpg', '.jpeg', '.png', '.webp')

PHONG_DAU = ['NotoSans-Bold.ttf', 'Nunito-Bold.ttf', 'DejaVuSans-Bold.ttf', 'LiberationSans-Bold.ttf',
             'Arial Bold.ttf', 'Arial.ttf']
PHONG_CHU = ['NotoSerif-SemiBold.ttf', 'NotoSerif-Bold.ttf', 'LiberationSerif-Bold.ttf',
             'DejaVuSerif-Bold.ttf', 'Times New Roman Bold.ttf', 'Georgia Bold.ttf']
THU_MUC_PHONG = ['/usr/share/fonts', '/usr/local/share/fonts', os.path.expanduser('~/.fonts'),
                 '/Library/Fonts', '/System/Library/Fonts', os.path.expanduser('~/Library/Fonts'),
                 'C:/Windows/Fonts']


def tim_phong(ten_list, co):
    for ten in ten_list:
        for goc in THU_MUC_PHONG:
            if not os.path.isdir(goc):
                continue
            for r, _, fs in os.walk(goc):
                if ten in fs:
                    return ImageFont.truetype(os.path.join(r, ten), co)
    return ImageFont.load_default()


def nfc(s):
    return unicodedata.normalize('NFC', s or '')


# ---------- xử lý ảnh ----------
def cat_ty_le(im, w, h):
    """Cắt giữa theo tỉ lệ w:h rồi thu về w×h."""
    return ImageOps.fit(im.convert('RGB'), (w, h), Image.LANCZOS, centering=(0.5, 0.5))


def dong_dau(im):
    """Dấu chữ mờ chéo (chữ trắng viền xám nhạt, nghiêng ~25°) như ảnh hiện có."""
    w, h = im.size
    co = max(13, round(min(w, h) * 15 / 600))
    f = tim_phong(PHONG_DAU, co)
    d = int(math.hypot(w, h)) + 40
    lop = Image.new('RGBA', (d, d), (0, 0, 0, 0))
    ve = ImageDraw.Draw(lop)
    dong = DAU_MO * 12
    buoc = round(co * 6)
    for i, y in enumerate(range(0, d, buoc)):
        lech = -((i * co * 9) % (co * 30))
        ve.text((lech, y), dong, font=f, fill=(255, 255, 255, 125),
                stroke_width=1, stroke_fill=(110, 110, 110, 55))
    lop = lop.rotate(25, resample=Image.BICUBIC)
    lop = lop.crop(((d - w) // 2, (d - h) // 2, (d - w) // 2 + w, (d - h) // 2 + h))
    goc = im.convert('RGBA')
    goc.alpha_composite(lop)
    return goc.convert('RGB')


def the_tu(im, chu):
    """Thẻ từ 600×600: viền xanh 14px, nền trắng bo góc, ảnh ở trên, chữ tiếng Việt ở dưới."""
    S, V = 600, 14
    the = Image.new('RGB', (S, S), XANH_VIEN)
    nen = Image.new('L', (S, S), 0)
    ImageDraw.Draw(nen).rounded_rectangle((V, V, S - V - 1, S - V - 1), radius=20, fill=255)
    the.paste((255, 255, 255), (0, 0), nen)
    anh = cat_ty_le(im, 400, 400)
    the.paste(anh, ((S - 400) // 2, 38))
    ve = ImageDraw.Draw(the)
    co = 58
    while True:
        f = tim_phong(PHONG_CHU, co)
        x0, y0, x1, y1 = ve.textbbox((0, 0), chu, font=f)
        if x1 - x0 <= 520 or co <= 30:
            break
        co -= 2
    ve.text(((S - (x1 - x0)) // 2 - x0, 505 - (y1 + y0) // 2), chu, font=f, fill=(20, 20, 20))
    return the


def luu_jpg(im, duong, muc_kb):
    """Lưu JPG, chọn chất lượng cao nhất mà vẫn ≤ muc_kb."""
    tot = None
    lo, hi = 40, 92
    while lo <= hi:
        q = (lo + hi) // 2
        b = io.BytesIO()
        im.save(b, 'JPEG', quality=q, optimize=True, progressive=True)
        if b.tell() <= muc_kb * 1024:
            tot, lo = b.getvalue(), q + 1
        else:
            hi = q - 1
    if tot is None:
        b = io.BytesIO(); im.save(b, 'JPEG', quality=40, optimize=True, progressive=True); tot = b.getvalue()
    os.makedirs(os.path.dirname(duong), exist_ok=True)
    with open(duong, 'wb') as fp:
        fp.write(tot)
    return len(tot)


# ---------- tìm ảnh tải về ----------
def tim_tep(thu_muc):
    ds = []
    for r, _, fs in os.walk(thu_muc):
        for t in fs:
            if t.lower().endswith(DUOI_ANH) and not t.startswith('.'):
                ds.append(os.path.join(r, t))
    return ds


def khop(tep_list, row):
    mid = row['media_id']
    goc = os.path.splitext(os.path.basename(row['tep_dich']))[0].lower()
    for p in tep_list:
        ten = os.path.splitext(os.path.basename(p))[0]
        if mid and mid in ten:
            return p
    for p in tep_list:
        ten = nfc(os.path.splitext(os.path.basename(p))[0]).lower()
        ten = re.sub(r'\s*\(\d+\)$', '', ten)
        if ten == goc:
            return p
    return None


# ---------- sửa MON_AN và DISHES ----------
def sua_mon_an(html, mon, img, photos, wimg, cu):
    m = re.search(r"^ \{ id:'%s',[^\n]*\n" % re.escape(mon), html, re.M)
    if not m:
        print('  ! không thấy món %s trong MON_AN' % mon); return html
    dau, sau = m.start(), m.end()
    dong = m.group(0).rstrip('\n')
    if img:
        if re.search(r"img:'[^']*'", dong):
            dong = re.sub(r"img:'[^']*'", "img:'%s'" % img, dong)
        else:
            dong = dong + " img:'%s'," % img
    them = ''
    duoi = html[sau:]
    if not cu:
        # bỏ wimg/photos cũ (nếu chạy lại) rồi thêm bản mới
        while True:
            m2 = re.match(r"   (wimg|photos):\[[^\]]*\],\n", duoi)
            if not m2:
                break
            duoi = duoi[m2.end():]
        if wimg:
            them += "   wimg:[%s],\n" % ','.join("'%s'" % x for x in wimg)
        if photos:
            them += "   photos:[%s],\n" % ','.join("'%s'" % x for x in photos)
    return html[:dau] + dong + '\n' + them + duoi


def sua_dishes(html, mon, img):
    m = re.search(r'var DISHES=(\[.*?\]);\n', html)
    if not m:
        print('  ! không thấy DISHES trong index.html'); return html
    ds = json.loads(m.group(1))
    for d in ds:
        if d.get('game') == 'vao-bep/#' + mon:
            d['img'] = img
    moi = 'var DISHES=' + json.dumps(ds, ensure_ascii=False) + ';\n'
    return html[:m.start()] + moi + html[m.end():]


SAP_CO = 'img/dish/sap-co/'


def sua_danh_sach(js, mon, img):
    m = re.search(r"^([ \t]*\{ id: '%s',[^\n]*?)(?: img: '[^']*',)?\n" % re.escape(mon), js, re.M)
    if not m:
        print('  ! không thấy món %s trong data/danh-sach-mon.js' % mon); return js
    return js[:m.start()] + m.group(1) + " img: '%s',\n" % img + js[m.end():]


def main():
    ap = argparse.ArgumentParser(description='Gắn ảnh AI vào Vào Bếp Nhà Em')
    ap.add_argument('thu_muc')
    ap.add_argument('--kho', default='.', help='gốc kho venhaem (mặc định: thư mục hiện tại)')
    ap.add_argument('--bang', default=os.path.join(DAY, 'danh-sach.tsv'))
    ap.add_argument('--v', default=datetime.date.today().strftime('%Y%m%d'), help='số ?v= cho ảnh đại diện')
    ap.add_argument('--thu', action='store_true', help='chỉ in, không ghi')
    a = ap.parse_args()
    kho = os.path.abspath(a.kho)
    trang = os.path.join(kho, 'vao-bep', 'index.html')
    chu_trang = os.path.join(kho, 'index.html')
    if not os.path.isfile(trang):
        sys.exit('Không thấy vao-bep/index.html trong %s (dùng --kho)' % kho)

    with open(a.bang, encoding='utf-8') as fp:
        rows = [{k: nfc(v) for k, v in r.items()} for r in csv.DictReader(fp, delimiter='\t')]
    teps = tim_tep(a.thu_muc)
    print('Có %d tệp ảnh trong %s, %d dòng trong bảng.' % (len(teps), a.thu_muc, len(rows)))

    html = open(trang, encoding='utf-8').read()
    # món cũ (8 món có ảnh chụp từ trước) là dòng MON_AN không có ve:; chỉ đổi ảnh đại diện, giữ photos/wimg
    cu_set = {m for m, d in re.findall(r"^ \{ id:'([^']+)',([^\n]*)$", html, re.M) if 've:' not in d}
    xong, da_lam, thieu = set(), set(), []
    for r in rows:
        if r['tep_dich'] in xong or (not r['media_id'] and 'dùng lại' in r['mo_ta']):
            continue  # dòng "dùng lại ảnh có sẵn" hoặc đã xử lý
        p = khop(teps, r)
        if not p:
            if r['media_id']:
                thieu.append(r)  # ảnh CHƯA TẠO (không có media_id) thì không báo thiếu
            continue
        dich = os.path.join(kho, r['tep_dich'])
        print('  %s  ←  %s' % (r['tep_dich'], os.path.basename(p)))
        xong.add(r['tep_dich']); da_lam.add(r['mon'])
        if a.thu:
            continue
        im = Image.open(p)
        im = ImageOps.exif_transpose(im)
        if r['loai'] == 'word':
            luu_jpg(dong_dau(the_tu(im, r['chu'])), dich, 50)
        else:
            out = dong_dau(cat_ty_le(im, 800, 600))
            luu_jpg(out, dich, 112)
            if r['loai'] == 'dish' and not r['tep_dich'].startswith(SAP_CO):
                luu_jpg(out, os.path.join(kho, 'img', 'dish', os.path.basename(dich)), 112)

    if thieu:
        print('\nChưa có ảnh cho %d tệp (bỏ qua):' % len(thieu))
        for r in thieu:
            print('  - %s  (%s)' % (r['tep_dich'], r['media_id']))

    # cập nhật MON_AN / DISHES cho các món có ảnh mới
    chu = open(chu_trang, encoding='utf-8').read() if os.path.isfile(chu_trang) else None
    co = lambda t: os.path.isfile(os.path.join(kho, t)) or (a.thu and t in xong)
    rel = lambda t: t[len('vao-bep/'):] if t.startswith('vao-bep/') else t
    ds_tep = os.path.join(kho, 'data', 'danh-sach-mon.js')
    ds_js = open(ds_tep, encoding='utf-8').read() if os.path.isfile(ds_tep) else None
    sap_xong = 0
    for mon in sorted(da_lam):
        mr = [r for r in rows if r['mon'] == mon]
        sap = [r['tep_dich'] for r in mr if r['loai'] == 'dish' and r['tep_dich'].startswith(SAP_CO)]
        if sap:
            if ds_js is not None and co(sap[0]):
                print('  Sắp có %-24s img:có' % mon)
                ds_js = sua_danh_sach(ds_js, mon, sap[0] + '?v=' + a.v); sap_xong += 1
            continue
        dish = [r['tep_dich'] for r in mr if r['loai'] == 'dish']
        steps = sorted({r['tep_dich'] for r in mr if r['loai'] == 'step'},
                       key=lambda t: int(re.search(r'-(\d+)\.jpg$', t).group(1)))
        words = [r['tep_dich'] for r in sorted((r for r in mr if r['loai'] == 'word'), key=lambda r: int(r['thu_tu'] or 0))]
        cu = mon in cu_set
        img = None
        if dish and co(dish[0]):
            img = rel(dish[0]) + '?v=' + a.v
        photos = [rel(t) for t in steps] if steps and all(co(t) for t in steps) else None
        wimg = [rel(t) for t in words] if len(words) == 8 and all(co(t) for t in words) else None
        print('  MON_AN %-13s img:%s  photos:%s  wimg:%s' % (mon, 'có' if img else '–',
              len(photos) if photos else '–', len(wimg) if wimg else '–'))
        html = sua_mon_an(html, mon, img, photos, wimg, cu)
        if chu and img:
            chu = sua_dishes(chu, mon, img)
    if not a.thu:
        open(trang, 'w', encoding='utf-8').write(html)
        if chu and sap_xong:
            chu = re.sub(r'data/danh-sach-mon\.js\?v=\w+', 'data/danh-sach-mon.js?v=' + a.v, chu)
        if chu:
            open(chu_trang, 'w', encoding='utf-8').write(chu)
        if ds_js is not None and sap_xong:
            open(ds_tep, 'w', encoding='utf-8').write(ds_js)
    print('\nXong: %d ảnh%s. Kiểm tra: node tests/ipa.test.js, mở vao-bep/ trên iPad.' % (
        len(xong), ' (chạy thử, chưa ghi)' if a.thu else ''))


if __name__ == '__main__':
    main()
