# -*- coding: utf-8 -*-
"""부마다 '프롬프트로 직접 만들어 보기' 실습 3개(A·B). 그림 명세(MAKE_SPEC)도 여기서 정하고 make_requests.py가 프롬프트를 만든다.
res: 실제 결과 기록. 그림을 받기 전에는 PENDING을 그대로 적는다."""

PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
BUST = "Layout: one bust portrait (head and shoulders), facing three-quarter toward the viewer."
UPPER = "Layout: one upper-body portrait (head to waist), three-quarter view, hands visible."
MAKE_SPEC = []
MAKE = {}

def T(no, i, who, title, goal, a_alt, a_ex, b_title, b_alt, b_ex, check, tip=None, lay=BUST, style="anime", b_style=None, ratio="2:3", bg=None, b_bg=None):
    ka, kb = f"m{no}_{i}a", f"m{no}_{i}b"
    MAKE_SPEC.append((ka, no, f"{no}부 직접 만들기 {i} A", a_alt, ratio, lay, [(who, a_ex)], style, bg))
    MAKE_SPEC.append((kb, no, f"{no}부 직접 만들기 {i} B", b_alt, ratio, lay, [(who, b_ex)], b_style or style, b_bg or bg))
    MAKE.setdefault(no, []).append(dict(key=ka, b_key=kb, title=title, goal=goal, b_title=b_title, check=check, tip=tip, res=PENDING))

# ---------------- 1부 기쁨 (모아)
T(1, 1, "moa", "세 신호가 모두 켜진 웃음", "아래 눈꺼풀·눈썹 꼬리·입꼬리를 모두 적은 웃음과, 입꼬리만 적은 B(억지웃음)를 비교합니다.",
  "모아의 상반신 — 볼이 솟아 아래 눈꺼풀이 올라가고 눈썹 꼬리가 내려온, 입꼬리가 귀 쪽으로 올라간 웃음",
  "genuine joy: lower eyelids lifted by raised cheeks (upper lids stay in place), eyes gently curved, outer ends of the eyebrows slightly lowered and rounded, mouth corners pulled up toward the ears, lips slightly open",
  "B — 원리 빼기: 입꼬리만", "모아의 상반신 — 입꼬리만 올라가고 눈과 눈썹은 무표정 그대로인 얼굴",
  "mouth corners lifted into a smile, but the eyes and eyebrows stay completely neutral (lower eyelids NOT raised, eyes round)",
  [("아래 눈꺼풀이 올라가 눈이 부드럽게 휘었나", "#s1"), ("눈썹 꼬리가 조금 내려왔나", "#s1"), ("B가 '사진용 억지웃음'처럼 보이나", None)])
T(1, 2, "moa", "약한 기쁨은 하지 않을 것까지", "'살짝 미소'를 부품과 금지로 적은 A와, 'slight smile' 낱말만 넣은 B의 세기를 비교합니다.",
  "모아의 상반신 — 입을 다물고 입꼬리만 살짝 올린 채 고개를 조금 기울인 편안한 미소",
  "a slight, calm smile (intensity 2 of 10): lips CLOSED, no teeth, only the mouth corners lifted a little, eyes calm and NOT curved, eyebrows relaxed, head tilted slightly",
  "B — 원리 빼기: 낱말만", "모아의 상반신 — 'slight smile' 낱말만 넣어 만든 얼굴",
  "slight smile",
  [("이가 보이지 않고 입을 다물었나", "#s3"), ("눈이 반달로 휘지 않았나(세기가 올라가지 않았나)", "#s2"), ("B는 A보다 세게 웃고 있나 — AI의 가운데 쏠림", "07_shadow_ai.html#s3")])
T(1, 3, "moa", "환희는 번짐으로", "강한 기쁨을 고개·눈 감김·손·기호 번짐으로 적은 A와, 입만 크게 벌리라고 한 B를 비교합니다.",
  "모아의 상반신 — 고개를 뒤로 젖히고 눈을 반달로 감은 채 두 손을 모아 환하게 웃는 얼굴, 옅은 반짝임",
  "overwhelming joy (intensity 9 of 10) shown by spreading beyond the face: head tilted back, eyes closed in upward crescents with the lashes pointing up, mouth open with the corners up, both hands clasped near the chest, light sparkles around her",
  "B — 원리 바꾸기: 입만 최대로", "모아의 상반신 — 고개와 손은 그대로, 눈을 뜬 채 입만 아주 크게 벌린 얼굴",
  "mouth opened as wide as possible, eyes wide open and round, head straight, hands down, no other change",
  [("고개가 젖혀지고 눈이 위로 휜 반달로 감겼나", "#s4"), ("손이 올라와 기쁨이 몸으로 번졌나", "#s4"), ("B가 웃음보다 놀람이나 외침처럼 보이나", "04_surprise.html#s1")], lay=UPPER)

# ---------------- 2부 분노 (박사)
T(2, 1, "doctor", "눈썹을 눈에 붙이기", "눈썹 머리가 내려와 눈에 붙고 눈을 크게 뜬 A와, V자 눈썹만 적은 B를 비교합니다.",
  "박사의 상반신 — 눈썹 머리가 안경 위에서 눈 바로 위까지 내려오고, 눈을 크게 떠 위 눈꺼풀이 검은자에 걸린 화난 얼굴",
  "anger: inner ends of the thick eyebrows pulled DOWN close to the eyes (visible above the glasses), eyes wide open with the upper lids touching the irises, lower lids tense and straight, short vertical furrow lines between the brows, lips pressed",
  "B — 원리 빼기: V자 각도만", "박사의 상반신 — 눈썹만 V자로 꺾이고 눈은 보통인 얼굴",
  "eyebrows drawn in a sharp V shape, but the eyes are normal and relaxed, no furrow",
  [("눈썹 머리와 눈 사이가 가까운가 — 거리 비율이 1보다 훨씬 작은가", "#s1"), ("안경 위로 눈썹이 보이나", "#s1"), ("B가 화보다 진지·집중처럼 보이나", None)])
T(2, 2, "doctor", "약한 분노는 입을 다문다", "입을 꽉 다물고 시선을 피한 불쾌(A)와, 'mildly annoyed' 낱말만 넣은 B를 비교합니다.",
  "박사의 상반신 — 입을 꽉 다물고 미간을 조금 모은 채 옆을 보는 떨떠름한 얼굴",
  "mild displeasure (intensity 2 of 10): mouth firmly CLOSED, NO teeth, mouth corners slightly down, brows only slightly drawn together, glancing away to the side",
  "B — 원리 빼기: 낱말만", "박사의 상반신 — 'mildly annoyed' 낱말만 넣어 만든 얼굴",
  "mildly annoyed",
  [("입을 다물었고 이가 보이지 않나", "#s2"), ("시선이 옆으로 피했나", "#s2"), ("B는 A보다 세게 화났나", "07_shadow_ai.html#s3")])
T(2, 3, "doctor", "외치는 입은 입꼬리가 아래", "입꼬리를 아래로 적은 격노(A)와 입꼬리를 위로 바꾼 B를 비교합니다.",
  "박사의 상반신 — 입꼬리가 아래로 향한 외치는 입, 몸이 앞으로 쏠려 살짝 위에서 내려다본 격노, 미간과 목에 짙은 그림자",
  "fury (intensity 9 of 10): brows pressed low onto the eyes, mouth wide open in a shout with the corners pulled DOWN (wide at the bottom), body leaning forward toward the viewer, seen slightly from above, strong shadows between the brows and on the neck",
  "B — 원리 바꾸기: 입꼬리를 위로", "박사의 상반신 — 같은 눈썹과 자세에서 입꼬리만 위로 올라간 크게 벌린 입",
  "brows pressed low onto the eyes, mouth wide open with the corners pulled UP, body leaning forward, seen slightly from above",
  [("입꼬리가 아래로 향해 입이 아래가 넓은 모양인가", "#s4"), ("몸이 앞으로 쏠려 위에서 내려다본 구도인가", "#s4"), ("B가 크게 웃는 것처럼 보이나", "08_failure_lab.html#f3")], lay=UPPER)

# ---------------- 3부 슬픔 (하루)
T(3, 1, "haru", "八자는 머리를 올린다", "눈썹 머리를 올린 슬픔(A)과 눈썹 꼬리만 내린 B를 비교합니다.",
  "하루의 상반신 — 눈썹 머리가 올라가 이마 가운데가 살짝 주름지고 입꼬리가 내려간 슬픈 얼굴",
  "sadness: the INNER ends of the eyebrows raised and drawn together while the outer ends stay in place, a faint crease in the middle of the forehead, upper eyelids a little lowered, mouth corners turned down",
  "B — 원리 바꾸기: 꼬리만 내림", "하루의 상반신 — 눈썹 꼬리만 내려가고 안쪽은 그대로인 얼굴",
  "only the OUTER ends of the eyebrows lowered (inner ends NOT raised), eyes half-lidded, mouth corners slightly down",
  [("눈썹 안쪽 끝이 올라갔나", "#s1"), ("앞머리 사이로 눈썹 머리가 보이나", "#s1"), ("B가 슬픔보다 졸음·피곤처럼 보이나", None)])
T(3, 2, "haru", "시무룩은 고개부터", "고개와 시선을 내린 시무룩(A)과, 정면을 보며 입만 크게 ヘ자로 꺾은 B를 비교합니다.",
  "하루의 상반신 — 고개를 숙이고 시선을 내린 채 입을 작게 다문 시무룩한 얼굴, 위에서 본 구도",
  "slight sadness (intensity 2 of 10): head lowered, seen slightly from above, eyes looking down, inner brows only slightly raised, small closed mouth, NO tears",
  "B — 원리 바꾸기: 고개 대신 입", "하루의 상반신 — 정면을 보며 입을 크게 ヘ자로 꺾은 얼굴",
  "facing straight at the viewer, head upright, mouth bent into a big exaggerated frown, eyebrows neutral",
  [("고개가 숙여지고 시선이 아래인가", "#s2"), ("눈물이 없고 입이 작은가", "#s2"), ("B가 슬프기보다 우스꽝스러운가", None)])
T(3, 3, "haru", "오열은 얼굴이 무너진다", "얼굴의 무너짐을 적은 오열(A)과, 눈물만 많게 적은 B를 비교합니다.",
  "하루의 상반신 — 눈을 질끈 감고 입이 옆으로 벌어져 위아래 이가 보이며 코와 볼이 붉어진 오열, 눈물 두 줄",
  "sobbing (intensity 9 of 10): face crumpled, eyes squeezed shut, inner brows raised high, mouth stretched wide sideways showing upper and lower teeth, nose and cheeks flushed red, two-line tear streaks",
  "B — 원리 바꾸기: 눈물만 많이", "하루의 상반신 — 얼굴은 잔잔한데 눈물만 폭포처럼 흐르는 그림",
  "calm face with slightly raised inner brows and a closed mouth, but HUGE waterfalls of tears",
  [("입이 옆으로 벌어지고 눈을 질끈 감았나", "#s4"), ("코와 볼이 붉은가", "#s4"), ("B가 A보다 덜 슬퍼 보이나 — 눈물은 눈금이 아니다", "08_failure_lab.html#f6")])

# ---------------- 4부 놀람 (시아)
T(4, 1, "sia", "세 개의 산", "눈썹·위 눈꺼풀·윗입술 산과 작은 검은자를 적은 A와, 동그란 입만 적은 B를 비교합니다.",
  "시아의 상반신 — 눈썹이 높이 둥글게 올라가고 흰자 속에 작은 검은자가 뜬, 윗입술이 산 모양이 되고 턱이 내려간 놀란 얼굴",
  "surprise: eyebrows raised high and arched far above the eyes, upper eyelids lifted so white shows around SMALL irises, fewer highlights, upper lip arched, jaw dropped",
  "B — 원리 빼기: 동그란 입만", "시아의 상반신 — 눈썹과 눈은 그대로이고 입만 동그랗게 벌린 얼굴",
  "only a small round O-shaped open mouth; eyebrows and eyes stay neutral",
  [("눈썹이 눈에서 멀어졌나", "#s1"), ("검은자가 작고 흰자 안에 떠 있나", "#s1"), ("B가 놀람보다 노래·하품처럼 보이나", None)])
T(4, 2, "sia", "멈칫과 의문", "입을 다문 채 양쪽 눈썹을 올린 멈칫(A)과, 한쪽 눈썹만 올린 B(의문)를 비교합니다.",
  "시아의 상반신 — 입을 다문 채 양쪽 눈썹이 올라가고 눈이 조금 커져 옆을 보는 멈칫한 얼굴",
  "slight surprise (intensity 2 of 10): lips closed, BOTH eyebrows lifted clearly above the eyes, eyes a little wider than usual, gaze turned to the side toward a sound, head pulled back slightly",
  "B — 원리 바꾸기: 한쪽 눈썹만", "시아의 상반신 — 입을 다문 채 한쪽 눈썹만 올라가고 고개를 갸웃한 얼굴",
  "lips closed, ONLY ONE eyebrow raised, the other level, head tilted, eyes normal",
  [("양쪽 눈썹이 함께 올라갔나", "#s2"), ("시선이 소리 쪽으로 돌아갔나", "#s2"), ("B가 놀람이 아니라 의문으로 읽히나", None)])
T(4, 3, "sia", "경악은 몸으로", "몸이 뒤로 물러나고 손이 올라온 경악(A)과, 얼굴만 과장하고 몸은 차렷인 B를 비교합니다.",
  "시아의 상반신 — 상체가 뒤로 물러나며 한 손이 입으로 올라오고 머리카락이 튀어 오른 경악",
  "utter shock (intensity 9 of 10): eyebrows high, eyes wide with small irises, jaw dropped, upper body recoiling backward, one hand raised to cover the mouth with loosely bent fingers, hair flicking up from the sudden movement",
  "B — 원리 바꾸기: 얼굴만 과장", "시아의 상반신 — 몸은 곧게 선 채 얼굴만 눈을 점처럼, 입을 아주 크게 과장한 얼굴",
  "body standing straight and still, hands down; ONLY the face exaggerated with tiny dot pupils and a huge open mouth",
  [("상체가 뒤로 물러났나", "#s4"), ("손이 입 쪽으로 올라왔나", "#s4"), ("B가 진지한 경악보다 개그처럼 보이나", None)], lay=UPPER)

# ---------------- 5부 공포 (모아)
T(5, 1, "moa", "공포의 세 조각", "크게 뜬 눈 + 八자 + 미간 주름을 적은 A와, 놀람에 땀만 더한 B를 비교합니다.",
  "모아의 상반신 — 눈을 크게 떠 검은자 위아래로 흰자가 보이고, 눈썹이 八자로 모여 미간이 주름지고, 입이 옆으로 당겨진 겁에 질린 얼굴",
  "fear: eyes open WIDE with white visible above and below small irises, eyebrows raised AND pulled together into a worried slant with vertical furrow lines between them, mouth stretched sideways with the corners pulled down",
  "B — 원리 빼기: 놀람 + 땀", "모아의 상반신 — 눈썹이 그냥 올라간 놀람에 땀 한 방울만 더한 얼굴",
  "surprised face (eyebrows simply raised, eyes wide, round open mouth) plus one sweat drop; no slant, no furrow",
  [("눈썹이 八자이고 미간 주름이 있나", "#s1"), ("눈을 크게 떴나", "#s1"), ("B가 공포보다 '놀라서 더운' 얼굴인가", None)])
T(5, 2, "moa", "불안은 눈을 크게", "눈을 크게 뜨고 시선을 피한 불안(A)과, 눈을 반쯤 감은 B를 비교합니다.",
  "모아의 상반신 — 눈을 조금 크게 뜨고 눈썹 머리만 살짝 모은 채 시선을 피하고 입꼬리가 비스듬히 내려간 불안한 얼굴",
  "anxiety (intensity 2 of 10): eyes open a little WIDER than usual, inner brows slightly raised and drawn together, outer ends of the brows NOT raised, gaze darting aside, mouth closed with the corners slanting down, one small sweat drop",
  "B — 원리 바꾸기: 눈을 반쯤", "모아의 상반신 — 같은 눈썹에 눈을 반쯤 감은 얼굴",
  "the same worried brows, but eyes HALF-lidded and looking down, mouth closed with the corners down",
  [("눈이 평소보다 크게 뜨였나", "#s2"), ("눈썹 꼬리가 치켜 올라가지 않았나", "#s2"), ("B가 불안보다 슬픔으로 보이나", "08_failure_lab.html#f1")])
T(5, 3, "moa", "오싹함은 도망치는 몸짓", "고개를 돌리고 곁눈으로 보는 오싹함(A)과, 정면을 크게 뜬 눈으로 보는 B를 비교합니다.",
  "모아의 상반신 — 고개를 돌리면서도 곁눈으로 대상을 보고, 한쪽 눈을 질끈 감고 입선이 떨리는 오싹한 얼굴",
  "chilling fear (intensity 5 of 10): head turned away from the threat while the eyes still look toward it, one eye squeezed shut, worried slanted brows with furrow, trembling wavy lips, lower teeth showing",
  "B — 원리 빼기: 도피 신호 없음", "모아의 상반신 — 정면을 보며 눈만 크게 뜬 얼굴",
  "facing straight at the viewer, both eyes wide open, worried brows, mouth slightly open; no turning, no squinting",
  [("고개는 돌렸는데 시선은 대상을 보나", "#s3"), ("입선이 떨리나", "#s3"), ("B가 덜 무서워 보이나", None)])

# ---------------- 6부 혐오 (하루)
T(6, 1, "haru", "혐오의 세 점", "세 점과 가는 눈을 적은 A와, 미간 주름에 크게 뜬 눈을 적은 B(분노)를 비교합니다.",
  "하루의 상반신 — 눈을 가늘게 떠 눈 밑에 곡선이 생기고 미간이 주름지며 윗입술이 들리고 턱에 주름이 생긴 역겨운 얼굴",
  "disgust: eyes narrowed with a curved line under each eye, vertical furrow lines between lowered brows, upper lip raised, nose wrinkled at the sides, chin pushed up with a crease below the lower lip",
  "B — 원리 바꾸기: 눈을 크게", "하루의 상반신 — 미간 주름은 같고 눈을 크게 부릅뜬 얼굴",
  "vertical furrow lines between lowered brows, but eyes WIDE open glaring straight ahead",
  [("눈이 가늘고 눈 밑 곡선이 있나", "#s1"), ("아랫입술 아래 주름이 있나", "#s1"), ("B가 혐오보다 분노로 읽히나", "08_failure_lab.html#f2")])
T(6, 2, "haru", "경멸은 내려다보며 한쪽만", "고개를 들고 내려다보며 한쪽 입꼬리를 올린 경멸(A)과, 정면에서 양쪽 입꼬리를 올린 B를 비교합니다.",
  "하루의 상반신 — 고개를 살짝 젖혀 반쯤 뜬 눈으로 내려다보며 한쪽 입꼬리만 올린 경멸",
  "contempt (intensity 3 of 10): head tilted back slightly, looking down at the viewer with half-lidded eyes, brows slightly furrowed, ONLY ONE mouth corner raised in a smirk",
  "B — 원리 바꾸기: 정면·양쪽", "하루의 상반신 — 정면을 보며 양쪽 입꼬리를 고르게 올린 얼굴",
  "head level, looking straight at the viewer with half-lidded eyes, BOTH mouth corners raised evenly",
  [("고개를 들어 내려다보는가", "#s2"), ("입꼬리가 한쪽만 올라갔나", "#s2"), ("B가 경멸보다 졸린 미소처럼 보이나", None)])
T(6, 3, "haru", "강한 혐오의 두 갈래", "구역질 갈래(A)와 공격 갈래(B)를 같은 강한 혐오로 만들어 비교합니다.",
  "하루의 상반신 — 한 손으로 입을 막고 눈썹이 八자가 되어 눈을 크게 뜬, 핏기가 조금 빠진 구역질하는 얼굴",
  "overwhelming disgust, nausea branch (intensity 9 of 10): one hand pressed over the mouth, eyebrows slanted in a worried shape, eyes wide, face slightly pale, shoulders hunched, leaning away",
  "B — 원리 바꾸기: 공격 갈래", "하루의 상반신 — 눈을 가늘게 치켜뜨고 이를 악물어 드러낸 공격적인 혐오",
  "overwhelming disgust, attack branch (intensity 9 of 10): eyes narrowed and glaring, bared clenched teeth, mouth stretched sideways, deep furrow, head pulled back",
  [("A는 손이 입으로 가고 눈썹이 八자인가", "#s4"), ("B는 눈이 가늘고 이를 드러냈나", "#s4"), ("두 장이 같은 '강한 혐오'인데 다른 갈래로 읽히나", None)], lay=UPPER)

# ---------------- 7부 그림자와 AI
T(7, 1, "moa", "공포의 그림자 자리", "눈두덩·코 옆·목 아래 그림자를 적은 공포(A)와, 밝은 정면 빛의 B를 비교합니다.",
  "모아의 상반신 — 겁에 질린 얼굴에 낮은 옆 빛, 눈두덩·코 옆·턱 아래 짙은 그림자와 식은땀",
  "fear (intensity 7 of 10): eyes wide, worried slanted brows with furrow, mouth stretched sideways; lighting: dim, low side light, deep shadows in the eye sockets, beside the nose and at the temples, dark shadow under the chin; two cold sweat drops",
  "B — 원리 빼기: 평평한 빛", "모아의 상반신 — 같은 표정에 밝고 평평한 정면 빛",
  "the same fear expression, but flat bright frontal studio light, no shadows, no sweat",
  [("눈두덩·코 옆·목 아래에 그림자가 있나", "#s1"), ("표정 부품은 A·B가 같은가", None), ("B가 '연습하는 표정'처럼 덜 무서운가", "08_failure_lab.html#f7")],
  bg="Dim lab corridor at night, background as described.", b_bg="Plain off-white studio background, soft even front light.")
T(7, 2, "sia", "아래에서 오는 빛", "같은 미소를 아래 빛으로 비춘 A와, 위쪽 옆 빛으로 비춘 B를 비교합니다.",
  "시아의 상반신 — 입을 다문 부드러운 미소, 턱 아래 손전등 빛으로 코 위와 눈 위가 어둡고 눈에 하이라이트가 없음",
  "the same gentle closed-mouth smile; lit ONLY from below by a flashlight under the chin, shadows above the nose and over the eyes, no highlights in the eyes; face proportions unchanged",
  "B — 원리 바꾸기: 위쪽 옆 빛", "시아의 상반신 — 같은 미소에 위쪽 옆에서 오는 부드러운 빛",
  "the same gentle closed-mouth smile; soft warm light from above and to the side, normal eye highlights",
  [("미소 모양이 A·B가 같은가", "#s2"), ("A에서 코 위와 눈 위가 어두운가", "#s2"), ("A가 같은 미소인데 섬뜩한가", None)],
  bg="Dark room, background as described.", b_bg="Plain off-white studio background.")
T(7, 3, "haru", "네 줄 문장으로 세기 지키기", "감정 · 세기 · 열쇠 부품 · 번짐 네 줄로 적은 강한 슬픔(A)과, 'extremely sad' 낱말만 넣은 B를 비교합니다.",
  "하루의 상반신 — 네 줄 문장으로 만든 오열: 눈을 질끈 감고 입이 옆으로 벌어지고 한 손이 볼을 감싼 얼굴",
  "Emotion: sadness. Intensity: 9 of 10 (overwhelming). Key parts: inner brows raised high, eyes squeezed shut, mouth stretched wide sideways showing teeth, nose and cheeks flushed. Spread: head tilted back slightly, one hand on the cheek, two-line tear streaks",
  "B — 원리 빼기: 세기 낱말만", "하루의 상반신 — 'extremely sad' 낱말만 넣어 만든 얼굴",
  "extremely sad",
  [("A의 얼굴이 무너졌나(입이 옆으로, 눈 질끈)", "03_sad.html#s4"), ("A에 번짐(손·고개)이 있나", "#s3"), ("B는 몇 쯤의 세기로 보이나 — 가운데로 끌려왔나", "#s3")], lay=UPPER)
