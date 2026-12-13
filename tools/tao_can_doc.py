#!/usr/bin/env python3
"""Cập nhật giong-ai/can-doc.tsv (danh sách câu tiếng Việt cần giọng đọc) từ MON_AN trong vao-bep/index.html.

Chỉ THÊM câu mới và bổ sung cột "bai"; không xoá, không đổi mã câu đã có (mã = 12 ký tự đầu sha1("Kore|" + câu)).
Không gọi robot: tệp giọng VieNeu-TTS "Ngọc Huyền" do GitHub Actions (tools/giong_vieneu.py) tạo khi can-doc.tsv đổi.
Giữ GIONG = "Kore" chỉ để mã câu (tên tệp) không đổi.
Cách chạy:  python3 tools/tao_can_doc.py   (cần node để đọc MON_AN), rồi python3 tools/gan_am.py
"""
import hashlib, json, pathlib, subprocess, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
TSV = ROOT / 'giong-ai/can-doc.tsv'
GIONG = 'Kore'
JS = r"""
const s=require('fs').readFileSync(process.argv[1],'utf8');
const a=s.indexOf('const MON_AN'), b=s.indexOf("if (typeof module!=='undefined') module.exports={MON_AN};");
const MON_AN=new Function(s.slice(a,b)+';return MON_AN;')();
process.stdout.write(JSON.stringify(MON_AN.map(d=>({id:d.id,vi:d.vi,words:d.words.map(w=>w[0]),steps:d.steps.map(x=>x[0])}))));
"""


def nfc(t):
    return unicodedata.normalize('NFC', t)


def ma_cua(chu):
    return hashlib.sha1((GIONG + '|' + chu).encode('utf-8')).hexdigest()[:12]


def main():
    mon = json.loads(subprocess.check_output(['node', '-e', JS, str(ROOT / 'vao-bep/index.html')]))
    dong = {}  # mã → [giọng, câu, set(bài)]
    lines = TSV.read_text(encoding='utf-8').splitlines()
    dau = lines[0]
    for l in lines[1:]:
        ma, giong, chu, bai = (l.split('\t') + ['', '', '', ''])[:4]
        if ma:
            dong[ma] = [giong, chu, set(x for x in bai.split(',') if x)]
    theo_chu = {nfc(v[1]): k for k, v in dong.items()}
    them = 0
    so_buoc = ['một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám']
    for d in mon:
        bai = 'vao-bep/' + d['id']
        cau = [d['vi'], 'Cách làm ' + d['vi'] + '.'] + d['words'] + d['steps']
        for c in cau:
            c = nfc(c)
            ma = theo_chu.get(c)
            if not ma:
                ma = ma_cua(c)
                dong[ma] = [GIONG, c, set()]
                theo_chu[c] = ma
                them += 1
            dong[ma][2].add(bai)
        for i in range(len(d['steps'])):  # "Bước một." … dùng chung mọi món
            c = 'Bước ' + so_buoc[i] + '.'
            if c not in theo_chu:
                ma = ma_cua(c); dong[ma] = [GIONG, c, {'vao-bep/chung'}]; theo_chu[c] = ma; them += 1
    out = [dau] + ['\t'.join([k, v[0], v[1], ','.join(sorted(v[2]))]) for k, v in sorted(dong.items())]
    TSV.write_text('\n'.join(out) + '\n', encoding='utf-8')
    print(len(dong), 'câu trong danh sách, thêm mới', them)


if __name__ == '__main__':
    main()
