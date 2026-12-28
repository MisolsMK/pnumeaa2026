#!/usr/bin/env python3
# 카드에 쓰는 작은 사진(-t.jpg, 폭 400)을 만듭니다. assets/events, assets/posts 와 assets 바로 아래 사진이 대상입니다.
# 사진을 새로 넣었으면 리포 맨 위에서  python3 tools/thumbs.py  를 한 번 돌리고 함께 올립니다.
# 작은 사진이 없어도 화면은 원본으로 나옵니다(board.js가 원본으로 바꿔 부릅니다). 다만 휴대폰에서 느려집니다.
import glob, os, sys
from PIL import Image, ImageOps
W = 400
made = 0
for f in sorted(glob.glob('assets/events/*.jpg') + glob.glob('assets/posts/*.jpg') + glob.glob('assets/*.jpg')):
    if f.endswith(('-s.jpg', '-t.jpg')) or os.path.basename(f).startswith('popup-'):
        continue
    t = f[:-4] + '-t.jpg'
    if os.path.exists(t) and os.path.getmtime(t) >= os.path.getmtime(f) and '--all' not in sys.argv:
        continue
    im = ImageOps.exif_transpose(Image.open(f))
    icc = im.info.get('icc_profile')
    im = im.convert('RGB')
    if im.width > W:
        im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    im.save(t, 'JPEG', quality=76, progressive=True, optimize=False, **({'icc_profile': icc} if icc else {}))
    made += 1
    print(t, im.size, os.path.getsize(t) // 1024, 'K')
print('만든 것', made, '장')
