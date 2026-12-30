# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 08 · 감정 세기 편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~08 페이지, practice/index.html, practice/sheet.html 을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8
from content_make import MAKE
from content_drill import DRILL
from make_requests import PROMPTS, CONV_OF, ATTACH_OF
from img_notes import ALT, DRILL_RES, MAKE_RES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.0"
DATE = "2026-12-01"
SITE = "https://adminmrobo.github.io/drawing_lab_08/"
EXPR_SITE = "https://adminmrobo.github.io/drawing_lab_06/"
UNSUP_SITE = "https://adminmrobo.github.io/drawing_lab_07/"
CONTI_SITE = "https://adminmrobo.github.io/drawing_lab_05/"
FACE_SITE = "https://adminmrobo.github.io/drawing_lab_03/"
FIRST_SITE = "https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"
REPO = "https://github.com/adminmrobo/drawing_lab_08"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 08 · 감정 세기 편"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, P7, P8]

CH = {
 "doctor": ("박사", "해설 · 감독 + 모델(2부). 짙은 머리의 흰 줄, 굵은 눈썹, 청록 사각 안경"),
 "haru": ("조수 하루", "모델(3부·6부) + 수식 상자 담당. 정수리 번 2개와 앞머리 가운데 남색 줄"),
 "sia": ("시아", "인턴1 · 모델(4부). 흑발, 머리 장식 없음"),
 "moa": ("모아", "인턴2 · 모델(1부·5부). 흰 프릴 머리띠와 왼쪽 귀 위 흰 리본"),
 "jupanbot": ("주판봇", "화가 A. 한 부품(입 크기·눈물 개수)으로 세기를 정하려다 틀린다 — 흔한 실수 담당"),
 "fruitfly": ("초파리 연구원", "화가 B. 열쇠 신호와 번짐을 하나씩 의심한다. \"이걸 움직여 봐\""),
 "x1": ("X1", "평가단. 감정과 세기가 읽히는지 본다"),
 "x2": ("X2", "평가단. 원리를 본다"),
 "x3": ("X3", "평가단. 같은 사람으로 보이는지(자연스러움)를 본다"),
}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "x1": "x", "x2": "x", "x3": "x"}

ABBR = [("기본 감정 여섯", "기쁨 · 분노 · 슬픔 · 놀람 · 공포 · 혐오. 이 편은 이 여섯의 세기를 다룬다"),
        ("세기", "같은 감정을 얼마나 강하게 보이나. 0~10 예시값. 1~3 약, 4~6 중, 7~10 강. 세기 5가 기준"),
        ("세기 손잡이", "모든 부품을 무표정에서 기준 얼굴까지 같은 비율(세기 ÷ 5)로 함께 움직이는 방법"),
        ("번짐", "부품이 한계에 닿은 뒤 고개 → 눈 감김(또는 몸) → 손 → 기호 순서로 얼굴 밖이 움직이는 것"),
        ("열쇠 신호", "이웃 감정과 가르는 부품. 기쁨은 아래 눈꺼풀, 분노는 눈썹–눈 거리, 슬픔은 눈썹 머리 올림, 놀람은 세 개의 산, 공포는 큰 눈 + 八자, 혐오는 가는 눈"),
        ("눈썹 머리·꼬리", "콧등 쪽 끝이 머리(안쪽), 귀 쪽 끝이 꼬리(바깥쪽). 머리가 올라가면 八자(슬픔·공포)"),
        ("미간 주름", "두 눈썹 사이의 세로 주름. 분노·공포·혐오에서 생긴다"),
        ("흰자 비율", "(눈 높이 − 검은자 지름) ÷ 눈 높이. 클수록 노려보거나 놀란 눈"),
        ("입꼬리", "입의 양 끝. 웃음은 위, 외침·슬픔은 아래, 한쪽만 올라가면 경멸"),
        ("세 개의 산", "놀람에서 눈썹·위 눈꺼풀·윗입술이 모두 위로 둥글게 휘는 모양"),
        ("혐오의 세 점", "미간 세로 주름 · 눈 밑 곡선 · 아랫입술 아래 주름"),
        ("부감·앙각", "위에서 내려다보는 구도와 아래에서 올려다보는 구도. 격노는 몸이 앞으로 쏠려 부감, 슬픔은 고개를 숙여 부감이 된다"),
        ("데포르메", "만화식 과장. 눈을 ><로, 입을 뼈대보다 크게. 이 편에서는 번짐의 마지막 층(기호)으로만 쓴다"),
        ("기준 시트", "캐릭터의 얼굴·머리·옷을 모은 기준 그림. 표정을 바꿔도 같은 사람이게 붙인다"),
        ("부분 수정(인페인팅)", "칠한 영역(얼굴)만 다시 그리고 나머지는 그대로 두는 AI 기능")]

KG = [
 ("concept/joy-signals", "Concept", "기쁨의 세 신호", "Three signals of joy", "01_joy.html", "#s1", "아래 눈꺼풀·눈썹 꼬리·입꼬리가 함께 올라간다. 위 눈꺼풀은 거의 그대로"),
 ("method/intensity-knob", "Method", "세기 손잡이", "Intensity knob", "01_joy.html", "#s2", "부품값 = 무표정 값 + (세기 ÷ 5) × (중간 값 − 무표정 값)"),
 ("concept/weak-joy", "Concept", "약한 기쁨 — 미소", "Slight joy", "01_joy.html", "#s3", "입꼬리 두 끝이면 미소. 고개 기울임·입 폭은 양념"),
 ("method/spread", "Method", "번짐", "Spreading beyond the face", "01_joy.html", "#s4", "번짐 층 수 = 최대(0, 세기 − 6). 고개 → 눈 감김 → 몸·손 → 기호"),
 ("concept/brow-eye-gap", "Concept", "눈썹–눈 거리", "Brow-to-eye distance", "02_anger.html", "#s1", "거리 비율 = 지금 거리 ÷ 무표정 거리. 0.5 이하면 분노 쪽"),
 ("concept/weak-anger", "Concept", "약한 분노 — 불쾌", "Mild displeasure", "02_anger.html", "#s2", "입은 다문다. 미간·입·시선 가운데 둘"),
 ("method/white-ratio", "Method", "흰자 비율과 노려봄", "Sclera ratio and glaring", "02_anger.html", "#s3", "흰자 비율 = (눈 높이 − 검은자 지름) ÷ 눈 높이"),
 ("concept/rage", "Concept", "격노 — 입꼬리 아래", "Fury", "02_anger.html", "#s4", "외치는 입은 입꼬리가 아래, 몸은 앞으로, 위에서 내려다본 구도"),
 ("concept/sad-brow", "Concept", "八자 눈썹", "Raised inner brows", "03_sad.html", "#s1", "눈썹 기울기 = 안쪽 − 바깥쪽. 안쪽이 올라가야 슬픔"),
 ("concept/weak-sad", "Concept", "약한 슬픔 — 시무룩", "Downcast", "03_sad.html", "#s2", "고개와 시선이 먼저 내려간다"),
 ("concept/holding-tears", "Concept", "눈물 참기", "Holding back tears", "03_sad.html", "#s3", "힘을 입에 주면 분함, 눈에서 빼면 쓸쓸함"),
 ("method/tear-weight", "Method", "눈물은 눈금이 아니다", "Tears are not the scale", "03_sad.html", "#s4", "읽힌 세기 = 0.8 × 얼굴 세기 + 0.2 × 눈물 양(예시)"),
 ("concept/three-arches", "Concept", "놀람의 세 개의 산", "Three arches of surprise", "04_surprise.html", "#s1", "눈썹·위 눈꺼풀·윗입술이 위로 둥글게, 검은자는 작게"),
 ("concept/weak-surprise", "Concept", "약한 놀람 — 멈칫", "A slight start", "04_surprise.html", "#s2", "입을 다물어도 양쪽 눈썹이 멀면 놀람, 한쪽만이면 의문"),
 ("method/jaw-drop", "Method", "턱이 내려간 얼굴", "Dropped jaw", "04_surprise.html", "#s3", "얼굴 길이 = 원래 + 0.7 × 입 세로 크기(예시)"),
 ("concept/body-direction", "Concept", "경악과 몸의 방향", "Shock and body direction", "04_surprise.html", "#s4", "흥미면 앞으로, 충격이면 뒤로, 손이 올라온다"),
 ("concept/fear-pieces", "Concept", "공포의 세 조각", "Three pieces of fear", "05_fear.html", "#s1", "놀람의 눈 + 슬픔의 八자 + 미간 주름"),
 ("concept/anxiety-map", "Concept", "불안의 지도", "Anxiety map", "05_fear.html", "#s2", "八자라도 눈이 크면 불안, 꼬리를 올리면 분노"),
 ("concept/flight", "Concept", "오싹함과 도피", "Chills and flight", "05_fear.html", "#s3", "질끈·고개 돌림·떨림. 시선은 대상에"),
 ("method/despair-mix", "Method", "절망의 섞기", "Mixing despair", "05_fear.html", "#s4", "섞은 값 = 비율 × 공포 + (1 − 비율) × 슬픔"),
 ("concept/disgust-points", "Concept", "혐오의 세 점", "Three points of disgust", "06_disgust.html", "#s1", "미간 주름·눈 밑 곡선·아랫입술 아래 주름"),
 ("concept/gaze-direction", "Concept", "시선 방향과 약한 혐오", "Gaze and mild disgust", "06_disgust.html", "#s2", "피하면 질림, 감으면 어이없음, 내려다보면 경멸"),
 ("concept/disgust-vs-anger", "Concept", "혐오와 분노 가르기", "Disgust versus anger", "06_disgust.html", "#s3", "분노는 다가가며 크게, 혐오는 물러나며 가늘게"),
 ("method/disgust-branches", "Method", "강한 혐오의 두 갈래", "Two branches of strong disgust", "06_disgust.html", "#s4", "공격(분노 섞임) 또는 구역질"),
 ("method/emotion-shadow", "Method", "감정의 그림자 자리", "Shadows for emotion", "07_shadow_ai.html", "#s1", "슬픔은 반쪽, 공포는 움푹한 곳, 분노는 비스듬한 뒤쪽 빛"),
 ("concept/under-light", "Concept", "아래에서 오는 빛", "Light from below", "07_shadow_ai.html", "#s2", "표정은 그대로, 빛만 아래로 하면 섬뜩해진다"),
 ("method/four-line-prompt", "Method", "감정 × 세기 네 줄 문장", "Four-line emotion prompt", "07_shadow_ai.html", "#s3", "감정 · 세기 · 열쇠 부품 · 번짐(또는 금지). 나온 세기 ≈ 5 + 0.5 × (요청 − 5)(부품 없을 때, 예시)"),
 ("method/sheet-18", "Method", "표정 시트 18장", "Eighteen-expression sheet", "07_shadow_ai.html", "#s4", "모두 맞을 확률 = p^18. 기준 확정 후 한 장씩 부분 수정"),
 ("method/diagnosis-order", "Method", "진단 순서", "Diagnosis order", "08_failure_lab.html", "#s1", "① 감정 → ② 부품 방향 → ③ 세기 → ④ 빛·기호 → ⑤ 고정값"),
 ("application/failures", "Application", "감정 표정 실패 8종", "Eight emotion-face failures", "08_failure_lab.html", "#fails", "공포→슬픔·혐오→분노·웃는 격노·비웃는 미소·과한 미소·눈물만 오열·평평한 빛·바뀌는 얼굴"),
 ("open/age-drift", "OpenQuestion", "어려 보이는 쏠림", "Apparent age drift", "08_failure_lab.html", "#drift", "강한 표정의 과장이 겹치면 어려 보인다. 과장은 번짐으로, 성인 나이와 비율을 적는다"),
 ("application/practice", "Application", "실전 연습장", "Practice simulator", "practice/index.html", "#assemble", "세기 조립대·감정 감별대·감정 문장 공방·진단 데스크"),
 ("application/sheet", "Application", "빈 표정 시트 18장", "Blank 18-expression sheet", "practice/sheet.html", "#tpl", "6감정 × 약·중·강의 그림과 부품 메모를 적는 인쇄용 시트"),
 ("analogy/volume-knob", "Analogy", "볼륨 손잡이", "Volume knob", "01_joy.html", "#s2", "손잡이 하나를 돌리면 모든 소리가 함께 커지듯, 세기를 올리면 부품이 함께 움직인다"),
 ("analogy/overflow", "Analogy", "넘치는 물컵", "Overflowing cup", "01_joy.html", "#s4", "가득 찬 기쁨은 고개와 몸으로 넘친다"),
 ("analogy/yawn", "Analogy", "하품하는 얼굴", "Yawning face", "04_surprise.html", "#s3", "입을 크게 벌리면 턱이 내려가 얼굴이 길어진다"),
 ("analogy/flashlight", "Analogy", "손전등 괴담", "Flashlight under the chin", "07_shadow_ai.html", "#s2", "턱 아래에서 비추면 같은 웃음이 무섭게 보인다"),
 ("analogy/star-rating", "Analogy", "맛집 별점", "Star ratings", "07_shadow_ai.html", "#s3", "사람도 AI도 가운데 점수로 쏠린다. 끝 점수에는 이유(부품)가 필요하다"),
 ("analogy/group-photo", "Analogy", "단체 사진", "Group photo", "07_shadow_ai.html", "#s4", "모두가 눈 뜬 단체 사진은 어렵다 — 한 장씩"),
]
KG_EDGES = [("concept/joy-signals","motivates","method/intensity-knob"),("method/intensity-knob","motivates","concept/weak-joy"),("concept/weak-joy","motivates","method/spread"),
 ("method/spread","motivates","concept/brow-eye-gap"),("concept/brow-eye-gap","motivates","concept/weak-anger"),("concept/weak-anger","motivates","method/white-ratio"),("method/white-ratio","motivates","concept/rage"),
 ("concept/rage","motivates","concept/sad-brow"),("concept/sad-brow","motivates","concept/weak-sad"),("concept/weak-sad","motivates","concept/holding-tears"),("concept/holding-tears","motivates","method/tear-weight"),
 ("method/tear-weight","motivates","concept/three-arches"),("concept/three-arches","motivates","concept/weak-surprise"),("concept/weak-surprise","motivates","method/jaw-drop"),("method/jaw-drop","motivates","concept/body-direction"),
 ("concept/body-direction","motivates","concept/fear-pieces"),("concept/fear-pieces","motivates","concept/anxiety-map"),("concept/anxiety-map","motivates","concept/flight"),("concept/flight","motivates","method/despair-mix"),
 ("method/despair-mix","motivates","concept/disgust-points"),("concept/disgust-points","motivates","concept/gaze-direction"),("concept/gaze-direction","motivates","concept/disgust-vs-anger"),("concept/disgust-vs-anger","motivates","method/disgust-branches"),
 ("method/disgust-branches","motivates","method/emotion-shadow"),("method/emotion-shadow","motivates","concept/under-light"),("concept/under-light","motivates","method/four-line-prompt"),("method/four-line-prompt","motivates","method/sheet-18"),
 ("method/sheet-18","motivates","method/diagnosis-order"),("method/diagnosis-order","usedIn","application/failures"),("method/spread","explains","open/age-drift"),("method/sheet-18","explains","open/age-drift"),
 ("method/intensity-knob","explains","method/four-line-prompt"),("method/spread","explains","concept/body-direction"),("concept/brow-eye-gap","explains","concept/three-arches"),("concept/sad-brow","explains","concept/fear-pieces"),
 ("concept/three-arches","explains","concept/fear-pieces"),("concept/brow-eye-gap","explains","concept/disgust-vs-anger"),("method/despair-mix","explains","method/disgust-branches"),("method/tear-weight","explains","application/failures"),
 ("analogy/volume-knob","explains","method/intensity-knob"),("analogy/overflow","explains","method/spread"),("analogy/yawn","explains","method/jaw-drop"),("analogy/flashlight","explains","concept/under-light"),
 ("analogy/star-rating","explains","method/four-line-prompt"),("analogy/group-photo","explains","method/sheet-18"),("method/four-line-prompt","usedIn","application/practice"),("method/intensity-knob","usedIn","application/sheet")]
REFS = [
 dict(id="book_ch2_basic6", title="표정 그리기 작법서 2장 실천편 「6가지 기본 감정 그리는 법」(p.45~94) — 기쁨·분노·슬픔·놀람·공포·혐오의 표정 예, 표현 요소, 세기(약·중·강), 그림자를 쓴 과장", author="일본어 표정 작법서", year=2026, note="감정마다 열쇠 부품과 세기별 변화, 그림자 과장의 원리만 참고. 그림·문장·구성은 옮기지 않음."),
 dict(id="ekman_1978_facs", title="Facial Action Coding System: A Technique for the Measurement of Facial Movement", author="Paul Ekman, Wallace V. Friesen", year=1978, note="Consulting Psychologists Press — 얼굴 근육의 움직임 단위(눈썹 안쪽 올림, 입꼬리 당김 등)와 세기 표기"),
 dict(id="ekman_1992_basic", title="An argument for basic emotions", author="Paul Ekman", year=1992, note="Cognition and Emotion 6(3-4), 169-200 — 기쁨·분노·슬픔·놀람·공포·혐오 같은 기본 감정"),
 dict(id="plutchik_1980_wheel", title="Emotion: A Psychoevolutionary Synthesis", author="Robert Plutchik", year=1980, note="Harper & Row — 감정의 세기와 이웃 감정의 조합(감정 바퀴)"),
 dict(id="faigin_1990_expression", title="The Artist's Complete Guide to Facial Expression", author="Gary Faigin", year=1990, note="Watson-Guptill — 화가를 위한 표정 해부. 눈썹·눈꺼풀·입의 조합과 세기"),
 dict(id="thomas_1981_illusion", title="The Illusion of Life: Disney Animation", author="Frank Thomas, Ollie Johnston", year=1981, note="Abbeville Press — 과장과 연기, 몸으로 번지는 감정"),
 dict(id="rombach_2022_ldm", title="High-Resolution Image Synthesis with Latent Diffusion Models", author="Robin Rombach et al.", year=2022, note="CVPR 2022. arXiv:2112.10752 — 글 지시로 그림을 만드는 확산 모델(부분 수정 포함)"),
 dict(id="lugmayr_2022_repaint", title="RePaint: Inpainting using Denoising Diffusion Probabilistic Models", author="Andreas Lugmayr et al.", year=2022, note="CVPR 2022. arXiv:2201.09865 — 칠한 영역(얼굴)만 다시 그리는 방식"),
 dict(id="ruiz_2023_dreambooth", title="DreamBooth: Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation", author="Nataniel Ruiz et al.", year=2023, note="CVPR 2023. arXiv:2208.12242 — 여러 그림에서 같은 대상을 지키는 문제(캐릭터 일관성)"),
 dict(id="prev_06", title="구조 먼저 그리기 연구실 06 · 표정 편", author="안상선", year=2026, note="앞 편. 표정 부품과 기본 감정 섞기. https://adminmrobo.github.io/drawing_lab_06/"),
 dict(id="prev_03", title="구조 먼저 그리기 연구실 03 · 얼굴 편", author="안상선", year=2026, note="얼굴 기준선과 AI 얼굴 문장. https://adminmrobo.github.io/drawing_lab_03/"),
 dict(id="prev_series", title="구조 먼저 보는 캐릭터 그리기 연구실", author="안상선", year=2026, note="첫 시리즈. 구조·빛·주름 기초와 확산 모델 기초. https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"),
]
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS] + [("practice/index.html", "9부 실전 연습장"), ("practice/sheet.html", "빈 표정 시트 18장")]

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>실험 얼굴의 눈썹 높이·눈 뜬 정도·입꼬리 같은 값(−1~1), 기본 감정 여섯의 중간 세기 값, 세기(0~10)와 약·중·강의 경계, 부품의 한계값, 번짐 층의 순서(세기 7부터), 눈썹–눈 거리 비율의 경계(0.5), 흰자 비율, 턱이 내려가는 몫(0.7), 눈물의 무게(0.2), 섞기 비율, AI의 가운데 쏠림 식(5 + 0.5 × (요청 − 5)), 한 장 맞을 확률(0.8~0.99), 지도의 경계, 평가단 점수는 모두 원리를 보이기 위한 예시값입니다. 실제 사람의 표정·작품·도구마다 다릅니다. '평가단이 읽은 표정'은 실험 얼굴의 값과 가장 가까운 견본 표정을 고른 결과이며, 감정을 판정하는 검사가 아닙니다.</p>
<p>등장인물은 모두 성인 연구원입니다(하루·시아·모아는 20대, 박사는 30대 성인 남성). 실험 얼굴도 성인 얼굴로 그리며, 다른 작품의 캐릭터를 닮은 그림은 만들지 않습니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 감정 세기 편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    # 그림이 오기 전 픽셀 대체 표지: 네모 격자 + 픽셀 얼굴 표정 카드 + 픽셀 캐릭터
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    MOUTH = [(-1, 1), (0, 0), (1, -1), (1, 1), (-1, -1), (0, 1)]
    for i in range(6):
        fx, fy = 880 + (i % 3) * 210, 140 + (i // 3) * 270
        px.append(f'<rect x="{fx}" y="{fy}" width="180" height="200" fill="#ffffff" stroke="#1e2f6e" stroke-width="8"/>')
        px.append(f'<rect x="{fx+40}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/><rect x="{fx+120}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/>')
        b, m = MOUTH[i]
        px.append(f'<rect x="{fx+30}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/><rect x="{fx+110}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/>')
        px.append(f'<rect x="{fx+60}" y="{fy+140}" width="60" height="10" fill="#8a3442"/><rect x="{fx+50}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/><rect x="{fx+120}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/>')
        if i in (0, 3):
            px.append(f'<rect x="{fx+20}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/><rect x="{fx+130}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = art(s["img"][0], s["img"][1], s["img"][2], s["img"][1], cls="tall" if s["img"][2] == "2/3" else "") if s.get("img") else ""
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·애니메이션 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel'])}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""

def failcard(f):
    note = f'<p class="hint">{E(f["note"])}</p>' if f.get("note") else ""
    fixed = f'<div class="pair" style="margin-top:10px"><div>{art(f["key"], f["alt"], f["ar"], "실패 그림")}</div><div>{art(f["fix_key"], f["fix_alt"], f["ar"], "고친 그림 — 고치는 조각을 넣어 다시 만든 결과")}</div></div>'
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{fixed}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div>{note}</div>"""

# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_08")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""

REFS_DL = ["haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png", "pixel_style_ref_prev_cover.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(Genspark 등)로 직접 확인합니다. 실습은 세 가지입니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교용 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 <b>새 대화</b>에서 같은 참고 그림을 첨부하고 B 문장 전체를 넣어 만듭니다(05편에서 같은 대화에 한 줄만 이어 붙이면 엉뚱한 그림이 자주 나왔습니다). A 결과와 나란히 비교합니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = ATTACH_OF[CONV_OF[t["key"]]]
        ar = "16/9" if "16:9" in A.split("\n")[0] else "2/3"
        alt = PROMPTS[t["key"]][3]
        B = PROMPTS[t["b_key"]][4]
        balt = PROMPTS[t["b_key"]][3]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        tip = f'<p class="hint">{E(t["tip"])}</p>' if t.get("tip") else ""
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], alt, ar, "A 결과 — Genspark로 만든 그림")}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">첨부: {E(att)} · 새 대화에서</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], balt, ar, "B 결과")}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{resbox(MAKE_RES.get(t['key']))}{tip}</div>"""
    if not any(t['key'] in MAKE_RES for t in tasks):
        out += resbox("실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 실습마다 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 적습니다.")
    return out + "</div></section>"

def drill_section(P):
    ds = DRILL.get(P["no"])
    if not ds:
        return ""
    out = f"""<section class="room" id="drill"><div class="wrap"><div class="roomno">{P['no']}부 · 연습 과제</div><h2>프롬프트 연습 과제</h2>
<div class="box"><p>이 부의 원리를 내 손으로 프롬프트에 옮겨 보는 과제 세 개입니다. 과제마다 <b>목표 → 순서 → 넣을 프롬프트 → 확인할 것 → 예상 결과 → 자주 생기는 문제</b> 순서로 적었습니다. 예상 결과 그림 자리에는 아래 프롬프트로 Genspark에서 만든 그림이 들어가며(그림이 오기 전에는 '그림 준비 중' 자리), 요청과 다르게 나온 곳은 '실제 결과'에 그대로 적습니다. 결과는 매번 조금씩 다르니, 그림이 똑같지 않아도 '확인할 것'이 맞으면 성공입니다.</p></div>"""
    for i, d in enumerate(ds, 1):
        steps = "".join(f"<li>{E(x)}</li>" for x in d["steps"])
        prs = ""
        for lab, key in d["prompts"]:
            pr, alt = PROMPTS[key][4], PROMPTS[key][3]
            ar = "16/9" if "16:9" in pr.split("\n")[0] else "2/3"
            prs += f"""<div class="pair"><div class="promptbox"><b>{E(lab)}</b><pre>{E(pr)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(key, alt, ar, alt)}</div></div>"""
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in d["check"])
        tr = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in d["trouble"])
        out += f"""<div class="failcard" id="{d['id']}"><h3>연습 {i} · {E(d['title'])}</h3>
<p><span class="chip">목표</span>{E(d['goal'])}</p><p><span class="chip">왜 이 연습인가</span>{E(d['why'])}</p>
<p class="hint">첨부할 참고 그림: {E(d['attach'])} — 참고 그림은 위 <a href="#make">직접 만들어 보기</a>에서 내려받을 수 있습니다.</p>
<h4>순서</h4><ol>{steps}</ol>
<h4>넣을 프롬프트와 예상 결과</h4>{prs}
<h4>확인할 것</h4><ol>{chk}</ol>
<div class="easy"><b>예상 결과</b> — {E(d['expect'])}</div>{resbox(DRILL_RES.get(f"{P['no']}-{d['id']}"))}
<h4>자주 생기는 문제와 대처</h4><div class="tbl"><table><thead><tr><th>문제</th><th>이렇게 고칩니다</th></tr></thead><tbody>{tr}</tbody></table></div>
<p><span class="chip">더 해 보기</span>{E(d['more'])}</p></div>"""
    return out + "</div></section>"

FLOW = [
 (1, "기쁨", "세기를 바꾸면 무엇이 함께 움직이는지 모른다", "세 신호·세기 손잡이·미소·번짐"),
 (2, "분노", "손잡이를 알아도 V자 눈썹만으로는 화가 안 읽힌다", "눈썹–눈 거리·불쾌·흰자 비율·격노"),
 (3, "슬픔", "세기를 눈물 양으로 나누면 얼굴이 따라오지 않는다", "八자·시무룩·눈물 참기·눈물은 눈금이 아니다"),
 (4, "놀람", "입 크기만 키우면 놀람이 노래·하품과 헷갈린다", "세 개의 산·멈칫·턱·몸의 방향"),
 (5, "공포", "놀람·슬픔과 부품을 나눠 가져 하나만 빠져도 넘어간다", "세 조각·불안의 지도·도피·절망의 섞기"),
 (6, "혐오", "분노와 닮아 섞어 그리면 화난 얼굴이 된다", "세 점·시선 방향·분노와 가르기·두 갈래"),
 (7, "그림자와 AI", "부품을 맞춰도 빛이 평평하고, AI는 세기를 가운데로 끈다", "그림자 자리·아래 빛·네 줄 문장·표정 시트 18장"),
 (8, "실패 사례 실험실", "문장을 써도 표정은 틀릴 수 있다", "진단 순서·실패 8종·어려 보이는 쏠림"),
 (9, "실전 연습장", "배운 것을 한 화면에서 함께 다뤄 본다", "세기 조립대·감정 감별대·문장 공방·진단 데스크·빈 표정 시트 18장"),
]
def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[9] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    navl += [("#make", "직접 만들기"), ("#drill", "연습 과제"), ("#judge", "평가"), ("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 2단계</div><h2>감정 표정 실패 8종 진단</h2><p class="muted">요청한 표정과 실패한 그림을 나란히 보고, 처음 걸리는 점검 항목을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 오른쪽은 고치는 조각을 넣어 다시 만든 그림입니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + f'<div class="panel"><div class="ph"><b>실험 {P["no"]}-3</b><small>{E(d["panel"]["note"])}</small></div><div data-panel="{d["panel"]["key"]}"></div><div class="ctrl">{d["panel"]["ctrl"]}</div><div class="readout" aria-live="polite"></div></div><p><span class="chip">연결된 원리</span><a href="01_joy.html#s4">1부 4단계 번짐</a> · <a href="07_shadow_ai.html#s4">7부 4단계 표정 시트 18장</a></p></div></div></section>'
    s += make_section(P)
    s += drill_section(P)
    s += judge(P["judge"]) + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

def build_index():
    t = f"{SERIES} — 기본 감정 여섯을 약·중·강으로"
    d = "기쁨·분노·슬픔·놀람·공포·혐오, 기본 감정 여섯을 열쇠 신호로 읽고, 세기 손잡이 하나로 약·중·강을 그리고, 강한 감정이 얼굴 밖으로 번지는 순서와 그림자 과장을 실험으로 익힌 뒤, 감정 × 세기를 AI 문장으로 옮겨 같은 캐릭터의 표정 시트 18장을 만드는 방법까지."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#grid", "감정 × 세기 지도"), ("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구실 표정 무대 · 여섯 감정을 약·중·강으로 지어 보는 연구원들", [("fruitfly", "e09"), ("moa", "e19"), ("doctor", "e14"), ("haru", "e15"), ("sia", "e10"), ("jupanbot", "e16")])
    cards = [("moa","e19","1부 · 모델 모아","기쁨","세 신호, 세기 손잡이, 입꼬리 두 끝의 미소, 얼굴 밖으로 번지는 환희."),
             ("doctor","e14","2부 · 모델 박사","분노","눈썹–눈 거리, 입을 다문 불쾌, 흰자로 노려보기, 입꼬리가 아래인 격노."),
             ("haru","e15","3부 · 모델 하루","슬픔","머리가 올라가는 八자, 고개부터 시무룩, 눈물 참기, 눈물은 눈금이 아니다."),
             ("sia","e10","4부 · 모델 시아","놀람","세 개의 산, 입을 다문 멈칫, 턱이 내려가는 깜짝, 몸으로 번지는 경악."),
             ("moa","e15","5부 · 모델 모아","공포","놀람의 눈 + 슬픔의 눈썹, 불안의 지도, 도망치는 몸짓, 절망의 섞기."),
             ("haru","e24","6부 · 모델 하루","혐오","세 점, 시선 방향의 질림·경멸, 분노와 가르기, 공격과 구역질 두 갈래."),
             ("sia","e16","7부 · 모델 모두","그림자와 AI","감정의 그림자 자리, 아래에서 오는 빛, 네 줄 문장, 표정 시트 18장."),
             ("jupanbot","e20","8부 · 의도적 실패 8종","실패 사례 실험실","요청 → 실패 → 처음 걸린 곳 → 고치는 조각, 어려 보이는 쏠림."),
             ("x2","e16","9부 · 마지막 장","실전 연습장","세기 조립대·감정 감별대·감정 문장 공방·진단 데스크, 빈 표정 시트 18장.")]
    files = [P["file"] for P in PARTS] + ["practice/index.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 여덟 번째 편</span>
<h1>구조 먼저 그리기 연구실 08<br>감정 세기 편 — 기본 감정 여섯을 약·중·강으로</h1>
<p class="lead">06 표정 편에서 부품과 감정 섞기를 배웠다면, 이번에는 <b>세기</b>입니다. 같은 기쁨이라도 살짝 미소와 환희는 다른 얼굴입니다. 기본 감정 여섯마다 <b>열쇠 신호</b>를 찾고, <b>세기 손잡이</b> 하나로 모든 부품을 함께 움직이고, 한계를 넘으면 얼굴 밖(고개·몸·손·기호)으로 <b>번지는</b> 순서를 실험으로 익힙니다. 마지막에는 그림자로 감정을 키우고, 감정 × 세기를 AI 문장으로 옮겨 같은 캐릭터의 표정 시트 18장을 만듭니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("기쁨·분노·슬픔·놀람·공포·혐오의 열쇠 신호를 찾고, 세기 손잡이로 약·중·강을 그리고, 강한 감정이 얼굴 밖으로 번지는 순서와 그림자 과장을 익힌 뒤, 감정 × 세기를 AI 문장으로 옮겨 표정 시트 18장을 만듭니다.", "감정 이름만 알면 약·중·강이 입 크기나 눈물 개수 하나로만 달라져, 세 장이 같은 얼굴처럼 보이거나 이웃 감정(공포↔슬픔, 혐오↔분노)으로 넘어갑니다.", "캐릭터 표정 시트, 웹툰·애니메이션의 감정 연기와 반응 컷, AI에게 '살짝'과 '극도로'를 구별해 요청하는 문장에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 5시간 안팎입니다.</li>
<li><b>앞 편을 안 봤다면</b>: 바로 읽어도 됩니다. 낱말은 다시 설명합니다. 표정 부품과 감정 섞기는 <a href="{EXPR_SITE}">06 표정 편</a>, 얼굴 기준선은 <a href="{FACE_SITE}">03 얼굴 편</a>, 빛·확산 모델 기초는 <a href="{FIRST_SITE}">구조 먼저 보는 캐릭터 그리기 연구실</a>에 있습니다.</li>
<li><b>손으로 그리고 싶다면</b>: 1~6부와 <a href="practice/sheet.html">빈 표정 시트 18장</a>. <b>AI 표정이 급하다면</b>: 1부 2단계(세기 손잡이) → 7부 → 8부 → 9부, 막히는 낱말은 각 단계의 링크로 되짚어 보세요.</li>
<li>부마다 <b>프롬프트로 직접 만들어 보기 3개</b>와 <b>프롬프트 연습 과제 3개</b>가 있습니다. 그림은 Genspark로 만들어 싣습니다(그림이 오기 전에는 '그림 준비 중' 자리로 둡니다).</li>
<li>각 부 끝의 <b>평가단 채점</b>은 이야기 속 예시 점수입니다. 확인 퀴즈와 실전 연습장 미션으로 스스로 점검하세요.</li></ul></div></div></section>
<section id="grid"><div class="wrap"><h2>감정 × 세기 지도 — 여섯 감정의 약·중·강</h2>
<p class="muted">실험 얼굴 하나를 세기 손잡이(2·5·9)로 돌려 그린 18개 얼굴입니다. 얼굴을 누르면 그 표정의 이름과 배우는 부가 나옵니다. 강(세기 9)에서는 얼굴 밖으로 번짐이 붙습니다.</p>
<p class="hint">기본 감정을 여섯으로 볼지, 세기를 약·중·강 셋으로 나눌지는 그림 연습을 위한 이 편의 약속입니다. 연구자마다 감정을 나누는 방법은 다릅니다.</p>
<div class="panel"><div class="ph"><b>감정 × 세기 지도</b><small>기본 감정 여섯 × 약·중·강 · 얼굴을 눌러 보세요</small></div><div data-panel="p0_grid"></div><div class="ctrl"></div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2>
<p class="muted">모델은 모아(1·5부)·박사(2부)·하루(3·6부)·시아(4부)·모두(7부), 화가는 주판봇과 초파리, 평가단은 X1·X2·X3, 해설은 박사입니다. 부마다 두 화가가 같은 감정의 약·중·강 세 장을 그리고 평가단이 점수를 매깁니다.</p>
<div class="cards">{cardh}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 9부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 감정별 열쇠와 세기 (예시값)</h3>
<div class="tbl"><table><thead><tr><th>감정</th><th>열쇠 신호</th><th>약 → 중 → 강</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>기쁨</td><td>아래 눈꺼풀·눈썹 꼬리·입꼬리</td><td>미소(입꼬리만) → 웃음 → 환희(번짐)</td><td><a href="01_joy.html">1부</a></td></tr>
<tr><td>분노</td><td>눈썹–눈 거리 비율 0.5 이하</td><td>불쾌(입 다묾) → 노려봄(흰자) → 격노(입꼬리 아래)</td><td><a href="02_anger.html">2부</a></td></tr>
<tr><td>슬픔</td><td>눈썹 머리 올림(八자)</td><td>시무룩(고개) → 눈물 참기 → 오열(얼굴 무너짐)</td><td><a href="03_sad.html">3부</a></td></tr>
<tr><td>놀람</td><td>세 개의 산·작은 검은자</td><td>멈칫(입 다묾) → 깜짝(턱) → 경악(몸)</td><td><a href="04_surprise.html">4부</a></td></tr>
<tr><td>공포</td><td>큰 눈 + 八자 + 미간</td><td>불안 → 오싹(도피) → 절망(섞임)</td><td><a href="05_fear.html">5부</a></td></tr>
<tr><td>혐오</td><td>가는 눈 + 세 점</td><td>질림·경멸(방향) → 거부감 → 공격·구역질</td><td><a href="06_disgust.html">6부</a></td></tr>
<tr><td>세기 손잡이</td><td colspan="2">부품값 = 무표정 + (세기 ÷ 5) × (중간 − 무표정) · 번짐 층 = 최대(0, 세기 − 6)</td><td><a href="01_joy.html#s2">1부 2·4단계</a></td></tr>
<tr><td>AI 문장</td><td colspan="2">감정 · 세기 · 열쇠 부품 · 번짐(또는 금지) 네 줄 · 18장이 모두 맞을 확률 = p^18</td><td><a href="07_shadow_ai.html#s3">7부 3·4단계</a></td></tr>
</tbody></table></div>
<p class="hint">이 편은 기본 감정 여섯의 세기가 중심입니다. 감정을 섞은 복합 표정(쑥스러움·허세·당황 등)은 <a href="{EXPR_SITE}">06 표정 편</a>, 참고 그림을 모아 비슷한 것끼리 묶는 방법은 <a href="{UNSUP_SITE}">07 비지도학습 편</a>에서 다룹니다.</p></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01" if k in ("haru","sia","moa") else "e13")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["doctor","haru","sia","moa","jupanbot","fruitfly","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">하루·시아·모아는 20대 성인 연구원, 박사는 30대 성인 남성입니다. 실험 얼굴과 그림 속 인물도 모두 성인입니다.</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>표정 작법서 2장 실천편 「6가지 기본 감정 그리는 법」(p.45~94)을 참고해 원리를 정리했습니다. 감정마다 눈썹·눈·입의 열쇠 요소가 있고, 같은 감정도 약·중·강으로 얼굴이 달라지며, 강해질수록 몸과 기호로 번지고, 그림자로 감정을 키울 수 있다는 원리입니다. 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 원리만 가져와 연구실 캐릭터와 직접 움직이는 실험으로 새로 만들었습니다. 책의 예시 가운데 어린 인물과 교복은 쓰지 않았습니다.</p>
<p>세기 손잡이·번짐 층·눈썹–눈 거리 비율·눈물의 무게·턱이 내려가는 몫·AI의 가운데 쏠림 식은 이 편이 원리를 보이려고 만든 예시 모형입니다. 기본 감정과 얼굴 근육 단위는 Ekman·Friesen(1978)과 Ekman(1992), 감정의 세기와 이웃 감정은 Plutchik(1980), 화가를 위한 표정 해부는 Faigin(1990), 과장과 몸으로 번지는 연기는 Thomas·Johnston(1981)을 참고해 쉽게 풀었습니다. AI 부분 수정과 캐릭터 일관성은 Rombach 외(2022), Lugmayr 외(2022), Ruiz 외(2023)를 참고했습니다.</p>
<p>실험 얼굴은 모두 페이지 안에서 직접 계산해 그립니다. 그림 138장(표지 10장은 16비트 RPG 픽셀풍, 본문 28·실습 A·B 42·연습 42·실패와 고친 그림 16장은 애니풍)은 Genspark로, 실패와 고친 그림 16장은 GPT 이미지로 만들었습니다. 지금은 138장을 모두 실었습니다(122장 2026-12-01, 실패와 고친 그림 16장은 2026-12-04 GPT 이미지로 추가). 요청과 다르게 나온 그림은 설명과 '실제 결과'에 그대로 적었습니다. 페이지와 실험은 그림 없이도 모두 동작합니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html", "practice/sheet.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

R6 = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
def build_practice():
    pre = "../"
    t = f"{SERIES} 9부 — 실전 연습장"
    d = "세기 조립대(부품으로 감정 × 세기 맞추기), 감정 감별대(얼굴 보고 감정과 세기 맞히기), 감정 문장 공방(AI 네 줄 문장), 진단 데스크(실패 원인 맞히기) 네 곳을 직접 운영하며 1~8부를 함께 연습합니다. 인쇄용 빈 표정 시트 18장도 있습니다."
    s = head(t, d, "og_09.jpg", "practice/index.html", pre)
    s += nav([("#assemble", "세기 조립대"), ("#guess", "감정 감별대"), ("#workshop", "공방"), ("#desk", "진단 데스크"), ("#wrap", "마무리"), ("sheet.html", "빈 표정 시트")], pre)
    s += cover("cover_09", "연구실 표정 연습대 · 실전 연습장", [("haru", "e19"), ("doctor", "e16"), ("fruitfly", "e09"), ("jupanbot", "e16")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">9부 · 마지막 장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 목표, <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다. 다 하고 나면 <a href="sheet.html">빈 표정 시트 18장</a>에 내 캐릭터의 감정 × 세기를 정리해 보세요.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="assemble">세기 조립대</button><button type="button" data-t="guess">감정 감별대</button><button type="button" data-t="workshop">감정 문장 공방</button><button type="button" data-t="desk">진단 데스크</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back, extra_g1=""):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 목표 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1">{extra_g1}</div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    s += sc("assemble", "세기 조립대 — 부품으로 감정 × 세기 맞추기", "목표(감정과 세기)가 주어집니다. 눈썹·눈·입·눈물·땀을 움직여 평가단이 목표 표정으로 읽게 만듭니다. 왼쪽은 내 얼굴, 오른쪽은 목표 견본입니다.",
            '<label>목표 <select name="target"><option value="smile" selected>약한 기쁨 · 미소</option><option value="glare">중간 분노 · 노려봄</option><option value="anxious">약한 공포 · 불안</option><option value="sob">강한 슬픔 · 오열</option></select></label>',
            R6("bIn", "눈썹 안쪽(머리)", -1, 1, 0.05, 0) + R6("bOut", "눈썹 바깥쪽(꼬리)", -1, 1, 0.05, 0) + R6("bGap", "미간 모으기", 0, 1, 0.05, 0) + R6("open", "눈 뜬 정도", 0.05, 1.35, 0.05, 1) + R6("gy", "시선 위↔아래", -1, 1, 0.1, 0) + R6("mC", "입꼬리", -1, 1, 0.05, 0) + R6("mO", "입 벌림", 0, 1, 0.05, 0) + R6("tear", "눈물(0~2)", 0, 2, 1, 0) + R6("sweat", "땀(0~3)", 0, 3, 1, 0),
            ["약한 기쁨(미소) 맞추기 — 입은 다물고 입꼬리만", "강한 슬픔(오열) 맞추기 — 눈을 질끈, 입을 크게, 입꼬리는 아래", "목표 네 가지를 모두 한 번씩 맞추기"],
            [("01_joy.html#s3", "1부 3단계 약한 기쁨"), ("02_anger.html#s3", "2부 3단계 노려봄"), ("05_fear.html#s2", "5부 2단계 불안"), ("03_sad.html#s4", "3부 4단계 오열")])
    s += sc("guess", "감정 감별대 — 얼굴을 보고 감정과 세기 맞히기", "실험 얼굴이 무작위로 나옵니다. 감정 하나와 세기 하나를 고르세요. 열쇠 신호로 감정을, 번짐으로 세기를 읽습니다.",
            '<span class="hint">환경: 얼굴은 여섯 감정 × 약·중·강 가운데 무작위로 나옵니다.</span>',
            '<div class="gopts" style="width:100%"></div>',
            ["감정 3개 연속 맞히기", "여섯 감정을 모두 한 번 이상 맞히기", "세기까지 5번 맞히기"],
            [("index.html#grid", "목차 감정 × 세기 지도"), ("08_failure_lab.html#s1", "8부 진단 순서")])
    s += sc("workshop", "감정 문장 공방 — 감정 × 세기를 AI 문장으로", "요청 상황에 맞춰 표정 문장을 조립합니다. 일곱 조각을 채우고, 서로 부딪히는 조각을 빼고, 상황에 꼭 필요한 조각을 넣습니다.",
            '<label>요청 상황 <select name="job"><option value="key">기준 표정(같은 얼굴이 중요)</option><option value="edit">얼굴만 바꾸기(부분 수정)</option><option value="sheet">표정 시트 한 장 더(18장 맞추기)</option></select></label>',
            '<div class="ow" style="width:100%"></div>',
            ["점검표 7 / 7을 충돌 경고 없이 채우기", "약한 슬픔 문장 만들기 — 슬픔 · 약 · 눈썹 머리 올림 · 금지 줄", "강한 공포 문장 만들기 — 공포 · 강 · 큰 눈 + 八자 + 미간 · 번짐 · 감정에 맞는 그림자"],
            [("07_shadow_ai.html#s3", "7부 3단계 네 줄 문장"), ("07_shadow_ai.html#s4", "7부 4단계 표정 시트 18장"), ("03_sad.html#s2", "3부 2단계 시무룩")],
            '<div class="promptbox"><b>조립된 표정 문장</b><pre aria-live="polite"></pre><button type="button" class="btn copy">복사하기</button></div>')
    s += sc("desk", "진단 데스크 — 원인 맞히기", "감정 표정 실패의 증상이 하나씩 들어옵니다. 원인을 고르세요. 순서: ① 감정 → ② 부품 방향 → ③ 세기 → ④ 빛·기호 → ⑤ 고정값.",
            '<span class="hint">환경: 증상은 무작위로 들어옵니다.</span>',
            '<div style="width:100%"><p class="sym" style="font-weight:600"></p><div class="opts deskopts"></div></div>',
            ["3개 연속 정답", "8종 원인을 모두 한 번 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("08_failure_lab.html#s1", "8부 진단 순서"), ("08_failure_lab.html#fails", "8부 실패 8종")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>세기 조립대에서 움직인 부품은 감정 감별대에서 '왜 그 감정·세기로 읽히는지'로 되돌아옵니다. 감별대에서 본 열쇠 신호와 번짐은 공방의 '열쇠 부품'과 '번짐·금지' 조각이 됩니다. 진단 데스크에서 틀린 원인은 대부분 앞의 세 곳 가운데 하나에서 빠진 조각입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① <a href="sheet.html">빈 표정 시트 18장</a>에 내 캐릭터의 감정 × 세기와 부품 메모를 적습니다. ② 감정 문장 공방에서 장마다 네 줄 문장을 조립해 그림 생성 AI에 넣습니다. ③ 기준 표정(세기 5)을 먼저 확정하고, 나머지는 그 그림을 첨부해 얼굴만 부분 수정으로 한 장씩 만듭니다. ④ 나온 그림을 8부 진단 순서로 점검합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(부품 값의 허용 범위, 세기 경계, 판정 방식)은 원리를 보이기 위한 예시입니다. 실제 사람의 표정과 도구마다 다릅니다.</p></div>
<div class="next"><a href="{pre}08_failure_lab.html">← 8부 실패 사례 실험실</a><a href="sheet.html">빈 표정 시트 18장 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

def build_sheet():
    pre = "../"
    t = f"{SERIES} — 빈 표정 시트 18장(인쇄용)"
    d = "한 캐릭터의 기본 감정 여섯 × 약·중·강, 18가지 표정과 부품 메모(눈썹·눈·입·번짐·기호)를 적는 인쇄용 빈 표정 시트. 견본 표정으로 채워 볼 수도 있습니다."
    s = head(t, d, "og_09.jpg", "practice/sheet.html", pre)
    s += nav([("index.html", "실전 연습장"), (pre + "07_shadow_ai.html#s4", "7부 표정 시트 18장")], pre)
    s += f"""<header class="hero noprint"><div class="wrap"><span class="kicker">9부 · 부록</span><h1>빈 표정 시트 18장</h1>
<p class="lead">감정 여섯 × 약·중·강, 표정 18가지를 적는 시트입니다. 얼굴 자리에는 같은 캐릭터의 표정을 그리고, 아래에 눈썹·눈·입·번짐과 기호를 짧게 적습니다. 가로 A4로 인쇄됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="tpl"><div class="wrap">
<div class="tbtns"><button type="button" class="btn on" data-mode="blank">빈 시트</button><button type="button" class="btn" data-mode="sample">견본 표정으로 채우기</button><button type="button" class="btn" data-print>인쇄하기</button></div>
<div class="thead"><div><b>캐릭터</b><span data-sample="하루(20대 연구 조수)"></span></div><div><b>고정값</b><span data-sample="번 두 개 · 앞머리 가운데 남색 줄"></span></div><div><b>작성</b><span data-sample="초파리 연구원"></span></div><div><b>날짜</b><span data-sample="{DATE}"></span></div></div>
<div class="tsheet"></div>
<p class="hint noprint" style="margin-top:12px">적는 요령 — 눈썹: 머리·꼬리 높이, 미간 · 눈: 뜬 정도, 아래 눈꺼풀, 시선 · 입: 입꼬리 방향, 벌림 · 번짐·기호: 고개·손·그림자, 눈물·땀. 다 적었으면 <a href="index.html#workshop">감정 문장 공방</a>에서 장마다 네 줄 문장을 조립해 보세요.</p>
</div></section>
"""
    s += f"""<footer class="noprint"><div class="wrap"><p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER} · 시트는 자유롭게 인쇄해 쓰셔도 됩니다. 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.</p>
<p>{" · ".join(f'<a href="{pre}{h}">{E(tt)}</a>' for h, tt in FOOT_LINKS)} · <a href="{REPO}">저장소</a></p></div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""
    open(os.path.join(ROOT, "practice", "sheet.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "js_practice_util.js", "js_tools.js", "js_face.js", "js_panels.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(open(os.path.join(ROOT, "build", f)).read() for f in JS))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    build_sheet()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 3, "pages")
