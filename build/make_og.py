# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 08 · 감정 세기 편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 08 · 감정 세기 편", "기본 감정 여섯을 약·중·강으로", ["fruitfly", "moa", "doctor", "haru", "sia"]),
 ("og_01", "cover_01", "1부 기쁨", "세 신호·세기 손잡이·번짐", ["doctor", "moa", "fruitfly"]),
 ("og_02", "cover_02", "2부 분노", "눈썹–눈 거리·흰자·격노", ["doctor", "haru", "fruitfly"]),
 ("og_03", "cover_03", "3부 슬픔", "八자·시무룩·눈물은 눈금이 아니다", ["doctor", "haru", "fruitfly"]),
 ("og_04", "cover_04", "4부 놀람", "세 개의 산·턱·몸의 방향", ["doctor", "sia", "fruitfly"]),
 ("og_05", "cover_05", "5부 공포", "세 조각·불안의 지도·절망", ["moa", "jupanbot", "fruitfly"]),
 ("og_06", "cover_06", "6부 혐오", "세 점·시선 방향·두 갈래", ["haru", "sia", "fruitfly"]),
 ("og_07", "cover_07", "7부 그림자와 AI", "그림자·아래 빛·네 줄 문장·18장", ["haru", "sia", "moa"]),
 ("og_08", "cover_08", "8부 실패 사례 실험실", "감정 표정 실패 8종", ["jupanbot", "fruitfly", "x2"]),
 ("og_09", "cover_09", "9부 실전 연습장", "조립대·감별대·공방·진단", ["haru", "doctor", "x1"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
