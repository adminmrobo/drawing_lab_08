# -*- coding: utf-8 -*-
"""부마다 '프롬프트 연습 과제' 3개. 과제마다 그림 2장(a·b)의 명세(DRILL_SPEC)도 여기서 정한다."""
BUST = "Layout: one bust portrait (head and shoulders), facing three-quarter toward the viewer."
UPPER = "Layout: one upper-body portrait (head to waist), three-quarter view, hands visible."
PROF = "Layout: one bust portrait in clean side profile."
ROW3 = "Layout: three bust portraits side by side in one row, identical framing and lighting, plain white background, thin light-gray borders."
DRILL_SPEC = []
DRILL = {}
REF = {"haru": "refs/haru_anime_base.png, refs/haru_sheet.png", "sia": "refs/sia_anime_base.png, refs/sia_sheet.png", "moa": "refs/moa_anime_base.png, refs/moa_sheet.png", "doctor": "refs/doctor_sheet.png"}

def D(no, i, who, title, goal, why, steps, a, b, check, expect, trouble, more, lay=BUST, bg=None, ratio="2:3", style="anime", who_b=None):
    """a, b = (단계 이름, 그림 설명, 표정 영어)"""
    ka, kb = f"d{no}_{i}a", f"d{no}_{i}b"
    DRILL_SPEC.append((ka, no, f"{no}부 연습 {i} a", a[1], ratio, lay, [(who, a[2])], style, bg))
    DRILL_SPEC.append((kb, no, f"{no}부 연습 {i} b", b[1], ratio, lay, [(who_b or who, b[2])], style, bg))
    att = REF[who] + ((", " + REF[who_b]) if who_b and who_b != who else "")
    DRILL.setdefault(no, []).append(dict(id=f"drill{i}", title=title, goal=goal, why=why, attach=att, steps=steps,
        prompts=[(a[0], ka), (b[0], kb)], check=check, expect=expect, trouble=trouble, more=more))

STD = lambda who: [f"새 대화에 {who} 참고 그림을 첨부합니다.", "a 프롬프트로 첫 장을 만듭니다.", "새 대화에서 같은 참고 그림을 첨부하고 b 프롬프트로 둘째 장을 만듭니다.", "두 장을 나란히 놓고 확인표로 점검합니다."]

# ---------------- 1부 기쁨
D(1, 1, "moa", "무표정에서 세 신호로", "무표정 기준 한 장을 만들고, 기쁨의 세 신호만 더해 웃음을 만듭니다.",
  "기준 얼굴이 있어야 세 신호가 무엇을 바꿨는지 보입니다. 1단계(세 신호)를 손으로 익히는 연습입니다.", STD("모아"),
  ("a — 기준: 무표정", "모아의 무표정 상반신 — 눈썹 수평, 보통으로 뜬 눈, 다문 입", "neutral: eyebrows level and relaxed, eyes normally open looking at the viewer, lips closed and straight, no blush"),
  ("b — 세 신호 더하기", "모아의 웃는 상반신 — 아래 눈꺼풀 올림, 눈썹 꼬리 내림, 입꼬리 올림", "joy written part by part: lower eyelids — lifted by raised cheeks; eyebrows — outer ends slightly lowered; mouth — corners pulled up toward the ears, lips slightly open; upper eyelids — unchanged"),
  [("a는 웃지 않는 평온한 얼굴인가", "#s1"), ("b에서 위 눈꺼풀은 그대로이고 아래 눈꺼풀만 올라갔나", "#s1"), ("두 장의 머리띠·리본 자리가 같은가", "07_shadow_ai.html#s4")],
  "a는 아무 감정 없는 얼굴, b는 같은 얼굴에서 눈 밑과 입꼬리가 올라간 웃음입니다. 겹쳐 보면 세 군데만 바뀌었습니다.",
  [("a가 살짝 웃고 나온다", "'no smile, mouth corners level'을 덧붙입니다."), ("b에서 눈이 감겨 버린다", "'eyes still open, gently curved'를 적어 세기를 중으로 붙잡습니다.")],
  "같은 기준에서 세기 2와 세기 8을 만들어 세 장짜리 기쁨 줄을 완성해 보세요.")
D(1, 2, "moa", "같은 기쁨, 세기 2와 세기 5", "손잡이 원리대로 모든 부품을 같은 비율로 줄인 세기 2와, 기준이 되는 세기 5를 만듭니다.",
  "2단계(세기 손잡이)를 문장으로 옮기는 연습입니다. 세기 2는 모든 부품이 40%만 움직입니다.", STD("모아"),
  ("a — 세기 2", "모아의 상반신 — 입꼬리와 아래 눈꺼풀이 조금씩만 올라간 살짝 미소", "joy at intensity 2 of 10: every part moves only a little — mouth corners slightly lifted, lips closed, lower eyelids barely raised, eyebrows almost level"),
  ("b — 세기 5", "모아의 상반신 — 입꼬리와 아래 눈꺼풀이 분명히 올라간 웃음", "joy at intensity 5 of 10: mouth corners clearly lifted, lips slightly open, lower eyelids clearly raised so the eyes curve, outer ends of the eyebrows lowered"),
  [("a에서 모든 부품이 조금씩 움직였나(한 부품만 움직이지 않았나)", "#s2"), ("b가 a보다 세 부품 모두 더 움직였나", "#s2"), ("두 장 모두 같은 사람인가", None)],
  "a는 엘리베이터 눈인사 같은 미소, b는 친구의 농담에 웃는 얼굴입니다. 두 장의 부품 방향은 같고 크기만 다릅니다.",
  [("a가 무표정으로 나온다", "'mouth corners clearly up, but lips closed'처럼 방향은 분명히 적습니다."), ("b가 환희까지 간다", "'head straight, eyes still open, no hands raised'로 번짐을 막습니다.")],
  "세기 8(번짐 2층)도 만들어 세 장을 나란히 놓아 보세요.")
D(1, 3, "doctor", "엄격한 캐릭터의 큰 기쁨", "눈은 웃지 않고 입꼬리만 힘 있게 올린 박사의 기쁨과, 눈까지 웃는 박사를 비교합니다.",
  "3단계(입꼬리 두 끝)의 응용입니다. 성격이 '어느 부품을 쓰나'를 정합니다.", STD("박사"),
  ("a — 엄격한 기쁨", "박사의 상반신 — 눈은 웃지 않고 입꼬리만 힘 있게 올라간, 뿌듯한 기쁨", "strong but restrained joy of a stern man: eyes NOT smiling (lower lids not raised), eyebrows steady, but the mouth corners pulled up firmly in a proud closed smile"),
  ("b — 눈까지 웃는 기쁨", "박사의 상반신 — 눈이 반달로 휘고 입을 벌려 웃는 얼굴", "open joy: eyes curved into crescents, lower lids raised, mouth open with corners up, eyebrows relaxed"),
  [("a는 눈이 그대로인데 기뻐 보이나", "#s3"), ("b와 a가 같은 사람의 다른 성격처럼 보이나", None), ("안경과 흰 머리 줄이 두 장 모두 있나", None)],
  "a는 '음, 잘했군' 하는 뿌듯함, b는 마음 놓고 웃는 얼굴입니다. 같은 세기라도 캐릭터에 따라 쓰는 부품이 다릅니다.",
  [("a가 무표정처럼 보인다", "'mouth corners pulled up FIRMLY'처럼 입꼬리를 세게 적습니다."), ("a에서 눈이 저절로 웃는다", "'lower eyelids NOT raised, eyes steady'를 적습니다.")],
  "모아로도 같은 두 장을 만들어 보고, 어느 쪽이 모아다운지 골라 보세요.")

# ---------------- 2부 분노
D(2, 1, "doctor", "불쾌에서 노려봄으로", "입을 다문 불쾌와, 흰자가 넓어진 노려봄을 만들어 세기 차이를 봅니다.",
  "2·3단계를 잇는 연습입니다. 불쾌는 입을 다물고, 노려봄은 검은자를 줄입니다.", STD("박사"),
  ("a — 불쾌(약)", "박사의 상반신 — 입을 꽉 다물고 미간을 조금 모은 불쾌한 얼굴", "displeasure (intensity 2): mouth firmly closed, slight furrow, brows a little lowered, eyes normal"),
  ("b — 노려봄(중)", "박사의 상반신 — 검은자가 작아지고 흰자가 넓은 쏘아보는 눈, 미간 주름이 이마까지, 한쪽 송곳니", "glaring (intensity 5): brows pressed low onto the eyes, SMALL irises with lots of white showing around them, no sparkle highlights, long furrow lines up the forehead, one side of the mouth open showing a canine tooth"),
  [("a는 입을 다물었나", "#s2"), ("b의 흰자가 넓은가 — 흰자 비율 0.45 이상으로 보이나", "#s3"), ("안경 위로 눈썹이 보이나", "#s1")],
  "a는 회의 중 꾹 참는 얼굴, b는 상대를 쏘아보는 얼굴입니다. 눈썹 방향은 같고 눈과 입이 다릅니다.",
  [("b의 눈이 반짝인다", "'no sparkle highlights, small irises'를 적습니다."), ("b가 놀람처럼 보인다", "'brows pressed LOW onto the eyes'를 앞에 둡니다.")],
  "격노(입꼬리 아래, 몸 앞으로)까지 만들어 세 장을 완성해 보세요.")
D(2, 2, "doctor", "옆얼굴의 분노", "옆얼굴에서 눈썹 꼬리를 치켜올린 분노와, 꼬리를 그대로 둔 옆얼굴을 비교합니다.",
  "옆얼굴은 눈썹 머리가 잘 안 보여, 눈썹 꼬리와 입이 분노를 맡습니다.", STD("박사"),
  ("a — 꼬리를 치켜올린 옆얼굴", "박사의 옆얼굴 — 눈썹 꼬리를 확실히 치켜올리고 입을 꽉 다문 분노", "anger in profile: the outer end of the eyebrow clearly raised and sharp, brow pressed down toward the eye, mouth firmly closed with the corner down, jaw tense"),
  ("b — 꼬리 그대로", "박사의 옆얼굴 — 눈썹 꼬리는 그대로이고 입만 다문 옆얼굴", "profile: eyebrow level and relaxed, mouth closed, no other change"),
  [("a의 눈썹 꼬리가 치켜 올라갔나", "#s3"), ("a의 입꼬리가 아래인가", "#s2"), ("b가 그냥 무표정 옆얼굴인가", None)],
  "a는 옆에서 봐도 화가 보이는 얼굴, b는 같은 각도의 무표정입니다.",
  [("옆얼굴이 아니라 비스듬하게 나온다", "'clean side profile, facing left'처럼 방향을 적습니다."), ("안경이 사라진다", "'teal rectangular glasses visible in profile'을 적습니다.")],
  "같은 옆얼굴로 입을 열어 송곳니를 보인 공격적인 버전도 만들어 보세요.")
D(2, 3, "moa", "울먹이는 분노", "눈물을 머금은 채 화내는 얼굴과, 그냥 소리치는 얼굴을 비교합니다.",
  "4단계의 응용입니다. 캐릭터에 따라 소리치는 것보다 눈물을 참는 화가 더 강하게 전해집니다.", STD("모아"),
  ("a — 울먹이는 화", "모아의 상반신 — 눈썹 머리를 내리고 눈에 눈물이 맺힌 채 입을 꽉 다물고 볼을 살짝 부풀린 화", "angry while holding back tears (intensity 7): inner brows pressed down, eyes glistening with welling tears, lips pressed tightly, one cheek slightly puffed, light flush on the cheeks, adult proportions"),
  ("b — 소리치는 화", "모아의 상반신 — 입꼬리를 아래로 한 채 크게 소리치는 화", "shouting anger (intensity 7): brows pressed low, mouth wide open with the corners pulled down, leaning forward"),
  [("a의 눈썹 머리가 내려갔나(슬픔의 八자가 아닌가)", "#s1"), ("a에 눈물이 맺혔지만 흐르지 않나", "03_sad.html#s3"), ("두 장 가운데 어느 쪽이 모아에게 어울리나", None)],
  "a는 억울함이 섞인 화, b는 터뜨리는 화입니다. 같은 세기라도 a가 더 애틋하게 읽힐 수 있습니다.",
  [("a가 슬픔으로 보인다", "'inner brows pressed DOWN (not raised)'를 적습니다."), ("a가 어려 보인다", "'adult in her twenties, adult proportions, only ONE cheek slightly puffed'를 적습니다(8부 쏠림).")],
  "하루로도 같은 두 장을 만들어, 캐릭터에 따라 어느 쪽이 나은지 비교해 보세요.")

# ---------------- 3부 슬픔
D(3, 1, "haru", "무표정에서 八자로", "무표정 기준에서 눈썹 머리만 올려 슬픔을 만듭니다.",
  "1단계(八자는 머리를 올린다)를 손으로 익히는 연습입니다.", STD("하루"),
  ("a — 기준: 무표정", "하루의 무표정 상반신", "neutral: eyebrows level, eyes normally open, lips closed and straight"),
  ("b — 눈썹 머리만 올림", "하루의 상반신 — 눈썹 머리만 올라가고 입꼬리가 살짝 내려간 슬픔", "the same face with ONLY the inner ends of the eyebrows raised and drawn together (outer ends unchanged), a faint crease in the middle of the forehead, mouth corners slightly down"),
  [("b의 눈썹 꼬리가 a와 같은 자리인가", "#s1"), ("b의 이마 가운데에 주름이 보이나", "#s1"), ("번 두 개와 남색 줄이 두 장 모두 있나", "07_shadow_ai.html#s4")],
  "a는 평온한 하루, b는 눈썹 머리만 올라가 곤란하고 슬픈 하루입니다.",
  [("앞머리가 눈썹을 가린다", "'eyebrows visible between the bangs'를 적습니다."), ("b의 꼬리까지 내려간다", "'outer ends of the eyebrows stay at the same height'를 적습니다.")],
  "같은 기준에서 눈썹 꼬리만 내린 얼굴도 만들어 졸음과 비교해 보세요.")
D(3, 2, "haru", "쓸쓸함과 분함", "눈물을 참는 같은 장면을 쓸쓸한 쪽과 분한 쪽으로 만듭니다.",
  "3단계(힘을 줄 곳)를 문장으로 옮기는 연습입니다.", STD("하루"),
  ("a — 쓸쓸함", "하루의 상반신 — 입을 꼭 다물고 아래 눈꺼풀을 낮게 둔 채 눈물 한 방울이 맺힌 얼굴", "holding back tears, lonely: lips pressed tightly together, lower eyelids relaxed and low, one tear welling at the lower lid but not falling, inner brows slightly raised"),
  ("b — 분함", "하루의 상반신 — 이를 악물고 입을 옆으로 당긴 채 눈물이 맺힌 얼굴", "holding back tears, frustrated: teeth clenched and visible, mouth stretched sideways, jaw tense, tears welling, inner brows raised"),
  [("a는 이가 보이지 않나", "#s3"), ("b는 이를 악물었나", "#s3"), ("두 장 모두 눈물이 '맺힌' 상태인가(흐르지 않나)", "#s3")],
  "a는 혼자 남은 쓸쓸함, b는 아깝게 진 분함입니다.",
  [("눈물이 흘러내린다", "'tears welling up but NOT falling'을 적습니다."), ("b가 화난 얼굴이 된다", "'inner brows RAISED (sad shape)'를 남깁니다.")],
  "같은 장면을 시아로 만들어, 차분한 캐릭터는 어느 쪽이 어울리는지 보세요.")
D(3, 3, "sia", "차분한 캐릭터의 강한 슬픔", "눈물 한 줄만 흘리는 강한 슬픔과, 소리 내어 우는 오열을 비교합니다.",
  "4단계(눈물은 눈금이 아니다)의 응용입니다. 차분한 캐릭터는 눈물을 줄여야 속의 큰 감정이 상상됩니다.", STD("시아"),
  ("a — 조용한 강한 슬픔", "시아의 상반신 — 얼굴은 무너지기 직전이지만 소리 없이 눈물 한 줄만 흐르는 얼굴", "strong but quiet sadness: inner brows raised high, lips slightly parted and trembling, eyes glistening with a single tear line on one cheek, no sobbing"),
  ("b — 오열", "시아의 상반신 — 눈을 질끈 감고 입이 옆으로 벌어져 소리 내어 우는 얼굴", "sobbing: eyes squeezed shut, mouth stretched wide sideways showing teeth, nose and cheeks flushed, two-line tear streaks"),
  [("a는 눈물이 한 줄뿐인데 강하게 슬픈가", "#s4"), ("b의 얼굴이 무너졌나", "#s4"), ("어느 쪽이 시아다운가", None)],
  "a는 영화의 클라이맥스처럼 조용히 무너지는 얼굴, b는 감정이 터진 얼굴입니다.",
  [("a가 약하게 보인다", "'inner brows raised HIGH, lips trembling'으로 얼굴 세기를 올립니다."), ("b에서 귀걸이가 사라진다", "'small silver earrings'를 적습니다.")],
  "같은 두 장을 하루로 만들어, 캐릭터에 따라 무엇이 더 슬퍼 보이는지 비교해 보세요.")

# ---------------- 4부 놀람
D(4, 1, "sia", "멈칫에서 깜짝으로", "입을 다문 멈칫과, 턱이 내려가 얼굴이 길어진 깜짝을 만듭니다.",
  "2·3단계를 잇는 연습입니다. 입을 벌리는 만큼 턱을 내립니다.", STD("시아"),
  ("a — 멈칫(약)", "시아의 상반신 — 입을 다문 채 양쪽 눈썹이 올라간 얼굴", "slight surprise (intensity 2): lips closed, both eyebrows lifted above the eyes, eyes a little wider"),
  ("b — 깜짝(중)", "시아의 상반신 — 턱이 내려가 얼굴이 조금 길어지고 입이 세로로 벌어진 놀람", "surprise (intensity 5): eyebrows high, small irises with white around them, jaw dropped so the face looks a little longer, mouth open vertically, relaxed lips"),
  [("b에서 턱이 내려가 얼굴이 길어졌나", "#s3"), ("b의 윗입술과 코는 제자리인가", "#s3"), ("두 장의 눈썹이 모두 눈에서 멀어졌나", "#s1")],
  "a는 '어?' 하는 순간, b는 '앗!' 하는 순간입니다. 입을 벌린 만큼 턱이 내려갔습니다.",
  [("b의 입이 얼굴을 다 차지한다", "'natural adult face proportions, jaw dropped'를 적습니다."), ("a가 무표정이다", "'both eyebrows clearly lifted'를 적습니다.")],
  "경악(몸이 뒤로, 손)까지 만들어 세 장을 완성해 보세요.")
D(4, 2, "sia", "놀라 돌아보기", "부름을 듣고 돌아보며 놀라는 한 장을, 머리카락 흐름이 있는 것과 없는 것으로 비교합니다.",
  "4단계의 응용입니다. 한 장에 '듣고 → 돌아보고 → 놀라는' 동작을 담습니다.", STD("시아"),
  ("a — 머리카락 흐름 있음", "시아의 상반신 — 어깨 너머로 돌아보며 눈썹이 올라가고, 긴 흑발이 돌아보는 쪽으로 흔들리는 얼굴", "turning back over her shoulder in surprise: eyebrows raised, eyes wide toward the viewer, lips parted, long black hair swinging in an arc following the turn"),
  ("b — 흐름 없음", "시아의 상반신 — 같은 자세에서 머리카락이 가만히 늘어진 얼굴", "the same turning pose and expression, but the hair hangs still with no motion"),
  [("a의 머리카락이 돌아보는 쪽으로 흔들리나", "#s4"), ("시선이 부른 쪽(보는 사람)을 향하나", "#s2"), ("b가 사진처럼 멈춘 느낌인가", None)],
  "a는 방금 돌아본 순간, b는 돌아본 채로 멈춘 사진입니다. 머리카락 하나로 시간이 생깁니다.",
  [("머리 장식이 생긴다", "'no headdress'를 적습니다(시아 고정값)."), ("돌아보는 방향이 반대로 나온다", "'turning over her LEFT shoulder'처럼 어깨를 정합니다.")],
  "같은 장면을 하루로 만들어 번 두 개가 흔들려도 지켜지는지 보세요.")
D(4, 3, "sia", "흥미 섞인 경악과 충격", "몸을 앞으로 내민 놀람과, 뒤로 물러난 충격을 비교합니다.",
  "4단계(몸의 방향)를 문장으로 옮기는 연습입니다.", STD("시아"),
  ("a — 앞으로(흥미)", "시아의 상반신 — 몸을 앞으로 내밀고 눈을 크게 뜬 흥미 섞인 놀람", "surprise mixed with excitement (intensity 8): leaning forward toward something, eyes wide and bright, eyebrows high, mouth open, both hands on a desk edge"),
  ("b — 뒤로(충격)", "시아의 상반신 — 상체가 뒤로 물러나며 한 손이 가슴으로 올라온 충격", "shock (intensity 8): upper body recoiling backward, eyebrows high, small irises, jaw dropped, one hand pressed to the chest"),
  [("a는 몸이 앞으로 쏠렸나", "#s4"), ("b는 몸이 뒤로 물러났나", "#s4"), ("얼굴 부품은 두 장이 비슷한가", None)],
  "a는 '대박!', b는 '설마…'. 얼굴은 비슷해도 몸의 방향이 결을 가릅니다.",
  [("두 장 모두 차렷 자세다", "'upper body leaning forward / recoiling backward'를 문장 맨 앞에 둡니다."), ("손이 이상하게 그려진다", "'loosely bent fingers'를 적습니다.")],
  "같은 두 장에 머리카락 튀어 오름을 더해 보세요.", lay=UPPER)

# ---------------- 5부 공포
D(5, 1, "moa", "불안의 두 손잡이", "눈을 크게 뜨고 꼬리를 그대로 둔 불안과, 꼬리를 치켜올린 얼굴을 비교합니다.",
  "2단계 지도의 경계를 문장으로 확인하는 연습입니다.", STD("모아"),
  ("a — 불안(꼬리 그대로)", "모아의 상반신 — 눈을 크게 뜨고 눈썹 머리만 모은 채 꼬리는 그대로, 시선을 피한 불안", "anxiety: eyes open wider than usual, inner brows slightly raised and drawn together, outer ends of the brows unchanged, gaze aside, mouth closed with the corners slanting down"),
  ("b — 꼬리를 치켜올림", "모아의 상반신 — 같은 얼굴에 눈썹 꼬리만 치켜 올라간 얼굴", "the same face, but the OUTER ends of the eyebrows raised sharply"),
  [("a의 눈이 크게 뜨였나", "#s2"), ("b가 불안보다 화·짜증 쪽으로 보이나", "#s2"), ("리본이 왼쪽 귀 위(보는 쪽 오른쪽)인가", None)],
  "a는 걱정하는 모아, b는 같은 눈썹 머리인데 꼬리 때문에 날카로워진 모아입니다.",
  [("a가 슬퍼 보인다", "'eyes open WIDER'를 적습니다."), ("b의 변화가 약하다", "'outer ends raised SHARPLY, pointing up'처럼 세게 적습니다.")],
  "a에 땀 한 방울을 더한 얼굴도 만들어 보세요.")
D(5, 2, "moa", "질끈 감는 공포", "두 눈을 질끈 감은 겁먹은 얼굴과, 한쪽 눈만 감고 곁눈질하는 얼굴을 비교합니다.",
  "3단계(도피 신호)의 연습입니다. 기가 약한 캐릭터는 눈을 감는 것만으로 공포가 전해집니다.", STD("모아"),
  ("a — 두 눈 질끈", "모아의 상반신 — 두 눈을 질끈 감아 눈가에 주름이 생기고, 미간이 모이고, 입이 떨리는 얼굴", "frightened: both eyes squeezed shut with creases at the eye corners, worried brows with furrow, trembling wavy lips, shoulders raised"),
  ("b — 한쪽 눈 + 곁눈", "모아의 상반신 — 고개를 돌리고 한쪽 눈은 감고 다른 눈으로 곁눈질하는 얼굴", "frightened: head turned away, one eye squeezed shut, the other eye peeking toward the threat, worried brows, trembling lips"),
  [("a의 미간과 눈가에 주름이 있나", "#s3"), ("b의 시선이 대상을 향하나", "#s3"), ("두 장 모두 공포로 읽히나(아픔이 아닌가)", None)],
  "a는 아무것도 보고 싶지 않은 얼굴, b는 보고 싶지 않은데 보게 되는 얼굴입니다.",
  [("a가 웃는 눈처럼 보인다", "'brows worried and furrowed, mouth corners DOWN'을 적습니다."), ("b가 윙크처럼 보인다", "'squeezed shut with tension, not a wink'를 적습니다.")],
  "두 장에 그림자(7부 1단계)를 더해 무서움이 커지는지 보세요.")
D(5, 3, "moa", "절망의 비율", "공포가 앞선 절망과 슬픔이 앞선 절망을 비율로 나눠 만듭니다.",
  "4단계(섞기)를 문장으로 옮기는 연습입니다.", STD("모아"),
  ("a — 공포 0.8", "모아의 상반신 — 눈을 크게 뜨고 두 손으로 볼을 감싼 겁에 질린 절망", "despair, 80% fear + 20% sadness: eyes wide with small trembling irises, worried brows with deep furrow, both hands gripping the cheeks, face pale"),
  ("b — 공포 0.2", "모아의 상반신 — 눈이 반쯤 감기고 눈물이 맺힌 채 핏기가 빠진 넋 나간 절망", "despair, 20% fear + 80% sadness: eyes half-closed and unfocused, tears welling, inner brows raised, lips parted, face drained of color with gray shadows under the eyes"),
  [("a의 눈이 b보다 크게 뜨였나", "#s4"), ("b에 눈 밑 그늘이 있나", "#s4"), ("두 장이 같은 '절망'의 다른 결로 보이나", None)],
  "a는 '어떡해!', b는 '…끝났어'. 섞은 비율이 결을 바꿉니다.",
  [("a가 놀람으로 보인다", "'worried brows with deep furrow'를 앞에 둡니다."), ("b가 졸음처럼 보인다", "'inner brows raised, tears welling'을 적습니다.")],
  "비율 0.5의 절망도 만들어 세 장을 나란히 놓아 보세요.")

# ---------------- 6부 혐오
D(6, 1, "haru", "무표정에서 세 점으로", "무표정 기준에서 혐오의 세 점을 더해 봅니다.",
  "1단계(세 점)를 손으로 익히는 연습입니다.", STD("하루"),
  ("a — 기준: 무표정", "하루의 무표정 상반신", "neutral: eyebrows level, eyes normally open, lips closed"),
  ("b — 세 점 더하기", "하루의 상반신 — 미간 주름·눈 밑 곡선·아랫입술 아래 주름이 생긴 역겨운 얼굴", "the same face with disgust written as three points: vertical furrow between the brows; eyes narrowed with a curved line under each eye; chin pushed up with a crease below the lower lip; upper lip slightly raised"),
  [("b에 세 점이 모두 있나", "#s1"), ("b의 눈이 가는가(분노처럼 부릅뜨지 않았나)", "#s3"), ("번 두 개와 남색 줄이 있나", None)],
  "a는 평온한 하루, b는 같은 얼굴 가운데로 주름이 모인 역겨운 하루입니다.",
  [("주름이 너무 많아 나이 들어 보인다", "'short subtle crease lines, adult in her twenties'를 적습니다."), ("b가 화난 얼굴이다", "'eyes NARROWED'를 앞에 둡니다.")],
  "같은 세 점에 고개를 비킨 얼굴도 만들어 보세요.")
D(6, 2, "haru", "질림과 어이없음", "반쯤 뜬 눈으로 시선을 피한 질림과, 눈을 감고 한숨 쉬는 어이없음을 비교합니다.",
  "2단계(시선과 고개의 방향)를 문장으로 옮기는 연습입니다.", STD("하루"),
  ("a — 질림", "하루의 상반신 — 위 눈꺼풀이 수평으로 내려온 반쯤 뜬 눈으로 옆을 보고 땀 한 방울", "fed up: upper eyelids lowered flat (half-lidded), gaze turned to the side, mouth closed, one sweat drop"),
  ("b — 어이없음", "하루의 상반신 — 눈을 감고 입을 조금 벌려 한숨 쉬는 얼굴", "exasperated: eyes closed, brows slightly raised, mouth slightly open in a sigh, head tilted a little"),
  [("a의 위 눈꺼풀이 수평인가", "#s2"), ("b는 눈을 감고 한숨을 쉬나", "#s2"), ("두 장 모두 화나 보이지 않나", "#s3")],
  "a는 잔소리 세 번째, b는 말이 안 나오는 순간입니다. 얼굴 부품은 거의 같고 시선이 다릅니다.",
  [("a가 졸려 보인다", "'gaze turned to the side'와 땀 한 방울을 적습니다."), ("b가 잠든 얼굴 같다", "'mouth slightly open in a sigh, brows slightly raised'를 적습니다.")],
  "고개를 들어 내려다보는 경멸도 만들어 세 장을 완성해 보세요.")
D(6, 3, "haru", "화가 섞인 혐오의 비율", "혐오 0.8과 혐오 0.2를 만들어, 섞기 비율이 눈과 방향을 바꾸는지 봅니다.",
  "4단계(섞기)를 문장으로 옮기는 연습입니다.", STD("하루"),
  ("a — 혐오 0.8", "하루의 상반신 — 눈을 가늘게 뜨고 얼굴을 비킨 채 이를 악물어 드러낸 역겨움", "80% disgust + 20% anger: eyes narrowed, head pulled back and turned away, bared clenched teeth, nose wrinkled"),
  ("b — 혐오 0.2", "하루의 상반신 — 눈을 크게 뜨고 정면을 노려보며 이를 드러낸 화", "20% disgust + 80% anger: eyes wide and glaring straight ahead, bared clenched teeth, brows pressed low"),
  [("a의 눈이 b보다 가는가", "#s4"), ("a는 얼굴을 비켰고 b는 정면인가", "#s3"), ("a는 역겨움, b는 화로 읽히나", None)],
  "a는 '으, 싫어!', b는 '너 지금 뭐라고 했어?'. 이를 드러낸 건 같은데 눈과 방향이 다릅니다.",
  [("두 장이 똑같이 나온다", "비율 대신 눈과 방향을 낱말로 적습니다(narrowed / wide, turned away / straight)."), ("하루의 남색 줄이 사라진다", "'ONE navy streak in the CENTER of the bangs'를 적습니다.")],
  "구역질 갈래(손으로 입)도 만들어 세 장을 비교해 보세요.")

# ---------------- 7부 그림자와 AI
D(7, 1, "haru", "슬픔의 반쪽 그림자", "고개 숙인 슬픔에 반쪽 그림자를 넣은 것과 넣지 않은 것을 비교합니다.",
  "1단계(그림자 자리)를 문장으로 옮기는 연습입니다.", STD("하루"),
  ("a — 그림자 없음", "하루의 상반신 — 고개를 숙인 슬픔, 밝고 고른 빛", "sadness with the head lowered, eyes looking down, inner brows raised, lips trembling; even soft frontal light, no strong shadows"),
  ("b — 반쪽 그림자", "하루의 상반신 — 같은 표정에 얼굴 반쪽이 짙은 그림자에 든 슬픔", "the same sad expression; light from one high side so that half of the face falls into a deep shadow"),
  [("표정은 두 장이 같은가", None), ("b에서 얼굴 반쪽이 그림자인가", "#s1"), ("b가 더 슬퍼 보이나", "#s1")],
  "a는 슬픈 얼굴, b는 같은 얼굴이 한 단계 더 슬퍼 보이는 장면입니다.",
  [("그림자가 지저분하다", "'one clean shadow shape'를 적습니다."), ("b의 표정까지 바뀐다", "'the same expression as before; change only the lighting'을 적습니다.")],
  "공포(눈두덩·코·목)와 분노(비스듬한 뒤쪽 빛)로도 해 보세요.")
D(7, 2, "doctor", "박사의 꿍꿍이 미소", "같은 미소를 위쪽 빛과 아래쪽 빛으로 비교합니다.",
  "2단계(아래에서 오는 빛)를 문장으로 옮기는 연습입니다.", STD("박사"),
  ("a — 위쪽 빛", "박사의 상반신 — 입을 다문 작은 미소, 위쪽 옆에서 오는 부드러운 빛", "a small closed-mouth smile; soft light from above and to the side"),
  ("b — 아래쪽 빛", "박사의 상반신 — 같은 미소, 턱 아래 빛으로 코 위·눈 위가 어둡고 안경에 빛이 비침", "the same small closed-mouth smile; lit only from below, shadows above the nose and over the eyes, a glint on the glasses hiding the eyes a little"),
  [("미소 모양이 두 장 같은가", None), ("b에서 코 위가 어두운가", "#s2"), ("b가 꿍꿍이·악역처럼 보이나", "#s2")],
  "a는 다정한 박사, b는 무언가 꾸미는 박사입니다. 표정은 바꾸지 않았습니다.",
  [("b에서 표정까지 일그러진다", "'face and smile unchanged'를 적습니다."), ("안경이 사라진다", "'teal rectangular glasses'를 적습니다.")],
  "같은 b에 눈 하이라이트를 빼 섬뜩함을 더해 보세요.", bg="Dark lab room, background as described.")
D(7, 3, "haru", "표정 시트 한 줄", "하루의 기쁨 약·중·강 한 줄과 공포 약·중·강 한 줄을 만들어, 같은 얼굴이 지켜지는지 봅니다.",
  "4단계(표정 시트 18장)의 축소판입니다. 한 줄에 세 장, 고정값을 개수와 자리까지 적습니다.", ["새 대화에 하루 참고 그림을 첨부합니다.", "a(기쁨 한 줄)를 만듭니다.", "새 대화에서 b(공포 한 줄)를 만듭니다.", "여섯 장에서 번 두 개와 남색 줄을 하나씩 셉니다."],
  ("a — 기쁨 약·중·강", "하루의 기쁨 세 장 — 살짝 미소, 웃음, 고개를 젖힌 환희", "in reading order: joy intensity 2 (lips closed, corners slightly up), joy intensity 5 (lower lids raised, mouth slightly open), joy intensity 9 (head tilted back, eyes closed in upward crescents, hands clasped); EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs in all three"),
  ("b — 공포 약·중·강", "하루의 공포 세 장 — 불안, 오싹, 절망", "in reading order: fear intensity 2 (eyes slightly wide, inner brows drawn together, gaze aside), fear intensity 5 (head turned away, one eye squeezed, trembling lips), fear intensity 9 (eyes wide, both hands gripping the cheeks, pale face); EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs in all three"),
  [("여섯 장 모두 번이 두 개인가", "#s4"), ("여섯 장 모두 남색 줄이 앞머리 가운데인가", "#s4"), ("약·중·강이 한눈에 구별되나", "#s3")],
  "a는 위로 번지는 기쁨, b는 움츠러드는 공포. 여섯 장이 모두 같은 하루입니다.",
  [("세 번째 장에서 번이 하나로 준다", "그 장만 기준 그림을 첨부해 부분 수정으로 다시 만듭니다."), ("세 장의 크기가 제각각이다", "'identical framing'을 문장 맨 앞에 둡니다.")],
  "나머지 네 감정도 한 줄씩 만들어 18장 시트를 완성해 보세요(빈 표정 시트에 붙여 정리).", lay=ROW3, ratio="16:9")
