# -*- coding: utf-8 -*-
"""Genspark 그림 요청 꾸러미(docs/image_requests) 생성 — 08 감정 세기 편. python3 build/make_requests.py
페이지의 A 프롬프트·B 프롬프트·연습 과제 프롬프트도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)"""
import os, csv, sys
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "docs", "image_requests")

PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime laboratory mood, soft natural sunlight through large windows, clean white walls, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime illustration, clean confident lineart, two-tone cel shading, natural adult proportions.\nMatch the attached reference images exactly (face shape, hair, colors, accessories). All characters are adults in their twenties (the Professor is an adult man in his thirties); modest outfits exactly as described."
SEMI = "Art style: semi-realistic anime illustration, soft painterly shading, realistic skin tones, natural adult proportions.\nMatch the attached reference images (hair, colors, accessories). The character is an adult in her twenties."
REAL = "Art style: photorealistic cosplay photograph of a FICTIONAL adult model (in her twenties) dressed as the character in the attached reference, soft studio light. The model must not resemble any real person or celebrity."
END = "No text, no letters, no numbers, no logos, no watermark, no speech bubbles, no revealing clothing, not childlike, no school uniform, not resembling any famous anime character."
ENDC = "No text, no letters, no numbers, no logos, no weapons, no alcohol, no blood, no real brands."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
CH = {
 "haru": "Haru (adult lab assistant in her twenties, long straight pink hair with navy streaks and EXACTLY ONE thick navy streak down the CENTER of the bangs, EXACTLY TWO round hair buns on top, small ahoge, big blue eyes)",
 "sia": "Sia (adult intern in her twenties, long straight jet-black hair, no headdress, gray eyes, small silver earrings)",
 "moa": "Moa (adult intern in her twenties, long ash-beige wavy hair, EXACTLY ONE white frilled maid headband and ONE white ribbon over her LEFT ear (viewer's right side), amber eyes)",
 "doctor": "the Professor (adult male scientist in his thirties, adult male build, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses)",
 "fly": "the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, colorful dangling cables, tiny white lab coat, translucent wings)",
 "bot": "AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, gray segmented arms, small tank treads)",
 "judges": "three small cute dark navy silhouette judges with white dot eyes (one with a pink side-ponytail bow, one with a beret and teal round glasses, one with a cat-ear hood and yellow pompoms) holding blank score paddles",
}
OUT = {"haru": "lavender hoodie with white drawstrings over a white t-shirt, open white knee-length lab coat",
       "sia": "charcoal-black long-sleeved maid dress, large gray bow at the collar, long white frilled apron",
       "moa": "camel knit cardigan over a white blouse, red and navy plaid bow tie, white frilled apron",
       "doctor": "white lab coat over a black vest, white shirt and black tie"}
STAGE = {"haru": "a homemade knight stage costume: a felt tabard over her lavender hoodie and a round cardboard paper shield (no weapon)",
         "sia": "a homemade wizard stage costume: a dark navy cape over her maid dress and a toy wand with a glowing star on the tip"}
REFS = {"haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"], "moa": ["moa_anime_base.png", "moa_sheet.png"],
        "doctor": ["doctor_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"], "judges": []}
PAGE = {0: "index.html", 1: "01_joy.html", 2: "02_anger.html", 3: "03_sad.html", 4: "04_surprise.html", 5: "05_fear.html", 6: "06_disgust.html", 7: "07_shadow_ai.html", 8: "08_failure_lab.html", 9: "practice/index.html"}

def who(k, outfit=None):
    return CH[k] + ", wearing " + (outfit or OUT[k])

PROMPTS, CONV_OF, ATTACH_OF, WHO_OF = {}, {}, {}, {}
def add(key, page, part, alt, prompt, style, chars):
    PROMPTS[key] = (key + ".webp", page, part, alt, prompt, style)
    WHO_OF[key] = chars

def cover(key, no, alt, scene, chars, meta, mood):
    p = f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {scene}\nCharacters:\n  " + ";\n  ".join(who(c) if c in OUT else CH[c] for c in chars) + f".\nVisual metaphor: {meta}\n{SAFE}\nMood: {mood}\n{ENDC}"
    add(key, PAGE[no], f"{no}부 표지" if no else "목차 표지", alt, p, "pixel", chars)

def face_img(key, no, part, alt, ratio, layout, panels, chars, style="anime", bg="Plain off-white studio background, soft even front light.", outfit=None, extra=""):
    """panels: [(누구, 표정 설명 영어)] 한 그림 안에 나란히 놓는 얼굴들"""
    st = {"anime": ANI, "semi": SEMI, "real": REAL}[style]
    head = "Illustration, wide 16:9." if ratio == "16:9" else "Illustration, vertical 2:3."
    if style == "real":
        head = head.replace("Illustration", "Photograph")
    lines = []
    for i, (c, ex) in enumerate(panels, 1):
        o = (outfit or {}).get(c) if outfit else None
        tag = f"Panel {i}" if len(panels) > 1 else "Character"
        lines.append(f"{tag}: {who(c, o) if c in OUT else CH[c]}. Expression: {ex}")
    p = f"{head}\n{st}\n{layout}\n" + "\n".join(lines) + (f"\n{extra}" if extra else "") + f"\n{bg}\n{END}"
    add(key, PAGE[no], part, alt, p, style, chars)

# ---------------- 표지 10장
cover("cover_index", 0, "연구실 표정 무대에서 여섯 감정을 약·중·강으로 지어 보는 연구원들 — 픽셀풍 표지",
      "a bright lab with a big wall chart of six columns of small simple drawn faces (joy, anger, sadness, surprise, fear, disgust) growing from small to large in three rows, no text. Moa laughs, the Professor frowns with arms crossed, Haru wipes a tear, Sia raises her eyebrows in surprise; the Fruit Fly turns a big round volume knob labelled with dots only; AbaBot's screen shows a pixel face changing size.",
      ["haru", "sia", "moa", "doctor", "fly", "bot"], "a volume knob that turns every feeling from small to large", "playful, curious, warm")
COVERS = [(1, "연구실 창가 · 선물 상자를 연 모아와 세기 손잡이를 돌리는 초파리", "Moa by a sunny window opening a small gift box, laughing with her head tilted back and eyes closed in happy crescents, hands clasped; the Fruit Fly turns a big round knob on a small console; AbaBot copies her with a tiny pixel smile on its screen.", ["moa", "fly", "bot"], "a smile growing like a volume knob turned up"),
          (2, "연구실 냉장고 앞 · 빈 푸딩 그릇을 든 박사와 자를 든 초파리", "In front of a lab fridge: the Professor holds an empty dessert cup, eyebrows pressed low onto his eyes behind teal glasses, a small comic steam puff above his head; the Fruit Fly measures the gap between his eyebrow and eye with a tiny ruler; Haru hides behind the fridge door.", ["doctor", "fly", "haru"], "a ruler measuring the distance between brow and eye"),
          (3, "연구실 창가 · 시든 화분 앞에 쪼그려 앉은 하루와 손수건을 든 초파리", "Haru squats beside a wilted potted plant on a bright window ledge, head lowered, inner brows raised, a single tear; the Fruit Fly offers a tiny handkerchief; a watering can nearby; soft daylight.", ["haru", "fly"], "a gentle rain of tiny pixel droplets only around the plant"),
          (4, "연구실 문 앞 · 깜짝 파티에 놀란 시아와 종이 꽃가루를 뿌리는 하루와 모아", "Sia opens the lab door and freezes in surprise, eyebrows high, jaw dropped, one hand raised; Haru and Moa throw paper confetti; a small cake on a cart; the Fruit Fly wears a party hat.", ["sia", "haru", "moa", "fly"], "three arches — brows, eyelids and lips — echoed by paper garlands"),
          (5, "정전된 연구실 복도 · 손전등을 든 모아와 그 뒤에 숨은 주판봇", "A dim lab corridor during a power cut: Moa holds a flashlight with wide eyes and worried slanted brows, shoulders raised; AbaBot hides behind her with a pixel sweat drop on its screen; the Fruit Fly peeks from her shoulder; soft cool moonlight from a window keeps the scene readable and cute.", ["moa", "bot", "fly"], "a long shadow that is just a coat on a hanger"),
          (6, "연구실 냉장고 앞 · 집게로 오래된 샌드위치를 든 하루와 코를 막은 초파리", "Haru holds an old sandwich at arm's length with long tongs, eyes narrowed, nose wrinkled, leaning away; the Fruit Fly pinches its nose; Sia watches with half-lidded eyes; a clean fridge and a trash bin.", ["haru", "fly", "sia"], "everything leaning away from one small sandwich"),
          (7, "연구실 촬영 구석 · 조명 스탠드를 옮기는 초파리와 모니터의 표정 시트를 보는 하루·시아", "A small photo corner in the lab: the Fruit Fly drags a light stand low; Moa sits on a stool lit from below, smiling mysteriously; Haru and Sia check a monitor showing a 3-row grid of small simple faces (no text); the Professor holds a reflector board.", ["fly", "moa", "haru", "sia", "doctor"], "one face, eighteen expressions, one light that changes the mood"),
          (8, "연구실 진단 책상 · 실패작 여덟 장 앞의 주판봇과 다섯 줄 점검표를 든 초파리", "A diagnosis desk with eight slightly-wrong face drawings pinned up (a laugh that looks like shouting, a smile that looks like a sneer, tears with a calm face); AbaBot looks embarrassed; the Fruit Fly holds a clipboard with five blank lines; the three small judges peek over the desk.", ["bot", "fly", "judges"], "finding the first thing that went wrong"),
          (9, "연구실 표정 연습대 · 실전 연습장", "A practice desk with a mirror and a mixing console of six sliders and one big knob; Haru turns the knob and her reflection grows from a small smile to a big laugh; the Professor watches with arms crossed and a small smile; the Fruit Fly and AbaBot cheer.", ["haru", "doctor", "fly", "bot"], "a mixing console for six feelings and their strength")]
for no, alt, scene, chars, meta in COVERS:
    cover(f"cover_{no:02d}", no, alt + " — 픽셀풍 표지", scene, chars, meta, "bright, friendly, curious")

# ---------------- 본문 단계 그림 28장
L3 = "Layout: three bust portraits side by side, same size and same framing, same lighting."
L2 = "Layout: two bust portraits side by side, same size and same framing, same lighting."
L2U = "Layout: two upper-body portraits side by side (head to waist), same size and framing, hands visible."
STEP = [
 ("s1_1_signals", 1, "1부 1단계", L3, [("moa", "forced smile: ONLY the mouth corners lifted, eyes round and unchanged, eyebrows level"), ("moa", "the same mouth, plus lower eyelids lifted by raised cheeks so the eyes curve gently"), ("moa", "the same, plus the outer ends of the eyebrows slightly lowered and rounded — a genuine, warm smile")], "Keep the face, framing and lighting identical; add one signal per panel."),
 ("s1_2_knob", 1, "1부 2단계", L3, [("moa", "joy intensity 2: lips closed, corners slightly lifted, lower lids barely raised"), ("moa", "joy intensity 5: lips slightly open, corners clearly lifted, lower lids raised so the eyes curve, brow tails lowered"), ("moa", "joy intensity 8: mouth open in a big smile, eyes almost closed in crescents, head tilted back a little")], "All parts grow together from left to right."),
 ("s1_3_smile", 1, "1부 3단계", L3, [("moa", "calm eyes NOT curved, only the mouth corners lifted in a small closed smile"), ("moa", "the same small smile with the head tilted to one side"), ("moa", "the same small smile with the chin slightly lowered and the eyes looking up at the viewer")], None),
 ("s1_4_burst", 1, "1부 4단계", L2U, [("moa", "only the mouth opened as wide as possible, eyes wide open and round, head straight, hands down (looks surprised rather than happy)"), ("moa", "overwhelming joy spreading beyond the face: head tilted back, eyes closed in upward crescents with lashes pointing up, mouth open with the corners up, both hands clasped near the chest, light sparkles")], None),
 ("s2_1_gap", 2, "2부 1단계", L2, [("doctor", "eyebrows drawn in a sharp V shape but the eyes normal and relaxed (reads as serious, not angry)"), ("doctor", "anger: inner ends of the eyebrows pulled down close to the eyes above the glasses, eyes wide with the upper lids touching the irises, lower lids tense and straight, vertical furrow lines")], None),
 ("s2_2_weak", 2, "2부 2단계", L3, [("doctor", "displeasure: mouth firmly closed, corners slightly down, brows slightly drawn together"), ("doctor", "sullen: the same closed mouth, glancing away to the side"), ("doctor", "mild sulk: lips pushed out a little, one cheek slightly puffed, sidelong glance (adult man, subtle)")], None),
 ("s2_3_glare", 2, "2부 3단계", L2, [("doctor", "angry brows pressed low, but LARGE irises with highlights (looks mild)"), ("doctor", "glaring: brows pressed low, SMALL irises with lots of white around them, no highlights, long furrow lines up the forehead, one canine tooth showing at the side of the mouth")], None),
 ("s2_4_rage", 2, "2부 4단계", L2U, [("doctor", "brows pressed low, mouth wide open with the corners pulled UP (looks like laughing) — a deliberate wrong example"), ("doctor", "fury: brows pressed low, mouth wide open in a shout with the corners pulled DOWN, body leaning forward toward the viewer, seen slightly from above, strong shadows between the brows and on the neck")], None),
 ("s3_1_brow", 3, "3부 1단계", L2, [("haru", "only the outer ends of the eyebrows lowered, inner ends level, eyes half-lidded (looks sleepy)"), ("haru", "sadness: inner ends of the eyebrows raised and drawn together, faint crease in the middle of the forehead, mouth corners down")], "Eyebrows must be visible between the bangs in both panels."),
 ("s3_2_down", 3, "3부 2단계", L2, [("haru", "facing straight at the viewer, mouth bent into a big exaggerated frown (looks comical)"), ("haru", "slight sadness: head lowered, seen slightly from above, eyes looking down, small closed mouth, inner brows slightly raised, no tears")], None),
 ("s3_3_hold", 3, "3부 3단계", L2, [("haru", "holding back tears, frustrated: teeth clenched and visible, mouth stretched sideways, tears welling, inner brows raised"), ("haru", "holding back tears, lonely: lips pressed tightly together, lower lids relaxed, one tear welling but not falling")], None),
 ("s3_4_tears", 3, "3부 4단계", L2, [("haru", "calm face with slightly raised inner brows and closed mouth, but HUGE waterfalls of tears (awkward)"), ("haru", "sobbing: eyes squeezed shut, inner brows raised high, mouth stretched wide sideways showing upper and lower teeth, nose and cheeks flushed red, two-line tear streaks")], None),
 ("s4_1_arch", 4, "4부 1단계", L2, [("sia", "only a round O-shaped open mouth, eyebrows and eyes neutral (looks blank)"), ("sia", "surprise: eyebrows raised high and arched, upper eyelids lifted so white shows around SMALL irises, upper lip arched, jaw dropped")], None),
 ("s4_2_still", 4, "4부 2단계", L2, [("sia", "slight surprise: lips closed, BOTH eyebrows lifted above the eyes, gaze turned to the side, head pulled back a little"), ("sia", "doubt: lips closed, ONLY ONE eyebrow raised, head tilted")], None),
 ("s4_3_jaw", 4, "4부 3단계", L2, [("sia", "mouth opened wide but the face outline kept short, so the jaw looks squashed (awkward)"), ("sia", "surprise with the jaw dropped so the face is naturally longer; upper lip and nose stay in place; relaxed lips")], None),
 ("s4_4_body", 4, "4부 4단계", L2U, [("sia", "shock: upper body recoiling backward, one hand raised to the mouth with loosely bent fingers, eyebrows high, small irises"), ("sia", "surprise mixed with excitement: leaning forward, eyes wide and bright, mouth open, hair flicking up")], None),
 ("s5_1_mix", 5, "5부 1단계", L3, [("moa", "surprise: eyes wide, eyebrows simply raised, round open mouth"), ("moa", "sadness: worried slanted brows, eyes half-lidded, mouth corners down"), ("moa", "fear: eyes WIDE with white above and below small irises, worried slanted brows pulled together with furrow lines, mouth stretched sideways with corners down")], None),
 ("s5_2_map", 5, "5부 2단계", L3, [("moa", "the same worried slanted brows with eyes half-lidded (reads as sad)"), ("moa", "the same brows with eyes open WIDE and gaze darting aside (reads as anxious)"), ("moa", "the same inner brows but the OUTER ends raised sharply (reads as annoyed or angry)")], None),
 ("s5_3_flee", 5, "5부 3단계", L2, [("moa", "frightened, eyes wide, staring straight at the viewer, no other movement"), ("moa", "chilling fear: head turned away while the eyes still look toward the threat, one eye squeezed shut, trembling wavy lips")], None),
 ("s5_4_despair", 5, "5부 4단계", L2U, [("moa", "despair led by fear: eyes wide with small trembling irises, worried brows with deep furrow, both hands gripping the cheeks, face pale"), ("moa", "despair led by sadness: eyes half-closed and unfocused, tears welling, inner brows raised, lips parted, gray shadows under the eyes")], None),
 ("s6_1_three", 6, "6부 1단계", L2, [("haru", "furrowed brows with eyes WIDE open glaring straight ahead (reads as anger)"), ("haru", "disgust: eyes narrowed with a curved line under each eye, vertical furrow between the brows, upper lip raised, nose wrinkled, crease below the lower lip")], None),
 ("s6_2_gaze", 6, "6부 2단계", L3, [("haru", "fed up: half-lidded eyes glancing to the side, one sweat drop"), ("haru", "exasperated: eyes closed, mouth slightly open in a sigh"), ("haru", "contempt: head tilted back, looking down with half-lidded eyes, ONLY ONE mouth corner raised")], None),
 ("s6_3_map", 6, "6부 3단계", L2, [("haru", "anger: facing straight ahead, eyes wide, brows pressed low, leaning forward"), ("haru", "disgust: head pulled back and turned away, eyes narrowed, shoulders hunched")], None),
 ("s6_4_strong", 6, "6부 4단계", L2U, [("haru", "aggressive disgust: eyes narrowed and glaring, bared clenched teeth, mouth stretched sideways, head pulled back"), ("haru", "nausea: one hand pressed over the mouth, eyebrows slanted in a worried shape, eyes wide, face slightly pale")], None),
 ("s7_1_shadow", 7, "7부 1단계", "Layout: three pairs of bust portraits in one image (before and after lighting), clearly separated.", [("haru", "pair 1 — sadness with the head lowered: left even light, right half of the face in deep shadow"), ("moa", "pair 2 — fear: left flat light, right deep shadows in the eye sockets, beside the nose and under the chin"), ("doctor", "pair 3 — glaring anger: left flat light, right lit from behind at an angle so the tense creases stand out in shadow")], "Expressions stay identical within each pair; only the lighting changes."),
 ("s7_2_under", 7, "7부 2단계", L2, [("sia", "gentle closed-mouth smile, soft warm light from above and to the side"), ("sia", "the SAME smile, lit only from below by a flashlight under the chin, shadows above the nose and over the eyes, no eye highlights")], None),
 ("s7_3_prompt", 7, "7부 3단계", "Layout: two rows of three bust portraits, identical framing.", [("moa", "top row: three sadness portraits that all look almost the same medium sadness; bottom row: slight sadness (head lowered, no tears), holding back tears (lips pressed, tear welling), sobbing (eyes squeezed shut, mouth wide sideways, flushed nose)")], None),
 ("s7_4_sheet", 7, "7부 4단계", "Layout: an expression sheet of 18 small bust portraits of the same character in 3 rows of 6, identical framing, plain white background, thin light-gray borders.", [("haru", "columns: joy, anger, sadness, surprise, fear, disgust; rows: weak, medium, strong; EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs in all eighteen")], None),
]
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, FAILS
for key, no, part, lay, panels, extra in STEP:
    P = [P1, P2, P3, P4, P5, P6, P7][no - 1]
    alt = [s["img"][1] for s in P["steps"] if s.get("img") and s["img"][0] == key][0]
    bg = "Dim corridor, background as described in the layout." if key in ("s5_3_flee",) else "Plain off-white studio background, soft even front light."
    if key in ("s7_1_shadow", "s7_2_under"):
        bg = "Plain neutral background; lighting exactly as described per panel."
    chars = sorted({c for c, _ in panels})
    face_img(key, no, part, alt, "16:9", lay, panels, chars, "anime", bg, None, extra or "")

# ---------------- 실패 8종 + 고친 그림
for f in FAILS:
    ratio = f["ar"].replace("/", ":")
    if f["key"].startswith("f8"):
        lay = "Layout: three bust portraits side by side, same framing."
        bad = [("haru", "in reading order: overwhelming joy (head back, eyes closed in crescents), utter shock (jaw dropped, hand to mouth), sobbing (eyes squeezed shut, mouth wide); deliberately inconsistent identity: in panel 2 only ONE hair bun, in panel 3 NO navy streak in the bangs (intentional failure example)")]
        good = [("haru", "in reading order: overwhelming joy (head back, eyes closed in crescents), utter shock (jaw dropped, hand to mouth), sobbing (eyes squeezed shut, mouth wide); EXACTLY TWO round hair buns and EXACTLY ONE navy streak in the CENTER of the bangs in all three panels")]
    else:
        lay = "Layout: one bust portrait (head and shoulders), facing three-quarter toward the viewer."
        bad = [(f["who"], f["bad"] + " (intentional failure example)")]
        good = [(f["who"], f["good"])]
    chars = sorted({c for c, _ in bad})
    bgf = "Dim lab corridor at night, lighting as described." if f["key"].startswith("f7") else "Plain off-white studio background, soft even front light."
    bgb = "Plain off-white studio background, flat bright frontal studio light." if f["key"].startswith("f7") else bgf
    face_img(f["key"], 8, "8부 실패 " + f["key"].split("_")[0], f["alt"], ratio, lay, bad, chars, "anime", bgb, None, "This picture is a deliberate failure example for a tutorial; draw it cleanly and clearly.")
    face_img(f["fix_key"], 8, "8부 고친 그림 " + f["key"].split("_")[0], f["fix_alt"], ratio, lay, good, chars, "anime", bgf)

# ---------------- 직접 만들기 A·B, 연습 과제 (content_make·content_drill의 명세에서)
from content_make import MAKE_SPEC
from content_drill import DRILL_SPEC
for key, no, part, alt, ratio, lay, panels, style, bg in MAKE_SPEC + DRILL_SPEC:
    chars = sorted({c for c, _ in panels})
    face_img(key, no, part, alt, ratio, lay, panels, chars, style, bg or "Plain off-white studio background, soft even front light.")

# ---------------- 대화(요청문 파일) 묶기: 한 대화 = 같은 부·같은 쓰임, 3~6장
GROUPS = []
def group(name, keys, size=6):
    for i in range(0, len(keys), size):
        GROUPS.append((f"{name}{chr(65 + i // size) if len(keys) > size else ''}", keys[i:i + size]))
group("C01_covers_", [k for k in PROMPTS if k.startswith("cover")], 5)
for no in range(1, 8):
    group(f"P{no}_1_steps", [k for k in PROMPTS if k.startswith(f"s{no}_")])
    group(f"P{no}_2_make", [k for k in PROMPTS if k.startswith(f"m{no}_")])
    group(f"P{no}_3_drill", [k for k in PROMPTS if k.startswith(f"d{no}_")])
fk = [k for f in FAILS for k in (f["key"], f["fix_key"])]
group("P8_fails_", fk, 4)
for g, keys in GROUPS:
    att = []
    for k in keys:
        for c in WHO_OF[k]:
            for r in REFS[c]:
                if r not in att:
                    att.append(r)
    if any(PROMPTS[k][5] == "pixel" for k in keys):
        att.append("pixel_style_ref_prev_cover.png")
    ATTACH_OF[g] = ", ".join("refs/" + a for a in att) if att else "(첨부 없음)"
    for k in keys:
        CONV_OF[k] = g

def write():
    import shutil, zipfile
    if os.path.exists(D):
        shutil.rmtree(D)
    os.makedirs(os.path.join(D, "prompts"))
    os.makedirs(os.path.join(D, "refs"))
    for f in os.listdir(os.path.join(ROOT, "assets", "refs")):
        shutil.copy(os.path.join(ROOT, "assets", "refs", f), os.path.join(D, "refs", f))
    rows = []
    for g, keys in GROUPS:
        out = [f"# {g} — Genspark 대화 하나\n", f"첨부할 참고 그림: {ATTACH_OF[g]}\n",
               "요령: 그림마다 아래 프롬프트 전체를 붙여 넣습니다. ★표시(B·비교 그림)는 같은 첨부로 **새 대화**에서 만듭니다. 고칠 그림은 첨부하지 않습니다. 받은 그림은 '저장 이름' 그대로 저장해 주세요.\n"]
        for i, k in enumerate(keys, 1):
            fn, page, part, alt, pr, st = PROMPTS[k]
            star = " ★새 대화" if (k.endswith("b") and (k.startswith("m") or k.startswith("d"))) or k.endswith("_fixed") else ""
            out.append(f"\n## {i}. {fn}{star}\n- 쓰는 곳: {page} · {part}\n- 그림 설명: {alt}\n\n```\n{pr}\n```\n")
            rows.append([fn, page, part, st, g, alt])
        open(os.path.join(D, "prompts", g + ".md"), "w").write("".join(out))
    with open(os.path.join(D, "checklist.csv"), "w", newline="") as fh:
        w = csv.writer(fh); w.writerow(["저장 이름", "페이지", "쓰는 곳", "화풍", "요청문 파일", "그림 설명"]); w.writerows(rows)
    n = len(rows)
    open(os.path.join(D, "README.md"), "w").write(f"""# 구조 먼저 그리기 연구실 08 · 감정 세기 편 — 그림 요청 꾸러미

- 모두 **{n}장**: 표지 {sum(1 for r in rows if r[3]=='pixel')}장(16비트 RPG 픽셀풍) · 본문 단계 28장 · 직접 만들기 A·B 42장 · 연습 과제 42장 · 실패 8장 + 고친 그림 8장.
- `prompts/` 의 파일 하나 = Genspark 대화 하나(3~6장). 파일 맨 위의 참고 그림(`refs/`)을 첨부하고, 그림마다 프롬프트 **전체**를 붙여 넣습니다.
- ★새 대화 표시(B 비교 그림, 고친 그림)는 같은 참고 그림을 첨부한 **새 대화**에서 만듭니다. 05편에서 같은 대화에 한 줄만 이어 붙이면 엉뚱한 그림이 나온 일이 많았습니다.
- 고칠 그림(실패 그림)은 첨부하지 않습니다. 첨부하면 그대로 따라 그립니다.
- 고정값은 개수와 자리까지 적었습니다(하루: 번 EXACTLY TWO, 남색 줄 CENTER / 모아: 리본은 LEFT ear = 보는 사람의 오른쪽).
- 받은 그림은 `checklist.csv` 의 '저장 이름'(WebP 또는 PNG) 그대로 보내 주세요. 크기: 표지 1600×900, 가로 1200×675, 세로 600×900으로 맞춰 넣습니다.
- 받는 순서(권장): ① 1번 zip 표지와 본문 단계 그림(38장) → ② 4번 zip 실패와 고친 그림(16장) → ③ 2번 zip 직접 만들기 A·B(42장) → ④ 3번 zip 연습 과제(42장). 한 번에 다 못 만들면 앞 묶음부터 보내 주세요. 받은 만큼 바로 반영합니다.
- 모든 인물은 성인입니다. 실사풍은 가상의 성인 모델이며 실존 인물을 닮으면 다시 만듭니다. 무기·피·상처·술병은 그리지 않습니다.
""")
    # 요청문을 나눠 zip으로
    zips = [("구조먼저그리기연구실_08_감정세기편_그림요청_1_표지와본문.zip", lambda g: g.startswith("C01") or g.endswith("steps")),
            ("구조먼저그리기연구실_08_감정세기편_그림요청_2_직접만들기.zip", lambda g: "_make" in g),
            ("구조먼저그리기연구실_08_감정세기편_그림요청_3_연습과제.zip", lambda g: "_drill" in g),
            ("구조먼저그리기연구실_08_감정세기편_그림요청_4_실패와고친그림.zip", lambda g: g.startswith("P8_fails"))]
    for zn, cond in zips:
        zp = os.path.join(ROOT, "docs", zn)
        with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
            z.write(os.path.join(D, "README.md"), "README.md")
            z.write(os.path.join(D, "checklist.csv"), "checklist.csv")
            used = set()
            for g, keys in GROUPS:
                if cond(g):
                    z.write(os.path.join(D, "prompts", g + ".md"), "prompts/" + g + ".md")
                    for a in ATTACH_OF[g].split(", "):
                        if a.startswith("refs/") and a not in used:
                            used.add(a); z.write(os.path.join(D, a), a)
    print("requests", n, "images in", len(GROUPS), "conversations")

if __name__ == "__main__":
    write()
