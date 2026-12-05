# 런웨이 — AI에게 건네는 드로잉 규칙 v1.0

> 구조 먼저 그리기 연구실 08 · 감정 세기 편 · 1관 마지막 장. 페이지: https://adminmrobo.github.io/drawing_lab_08/runway.html

## 기준선

- 모든 인물은 20대 성인이다. 성인 비율(약 7두신)로 그린다.  
  `All characters are adult women in their twenties, adult proportions of about 7 heads tall.`
- 노출·속옷·몸에 비치는 옷, 특정 신체 부위 강조를 그리지 않는다.  
  `No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.`
- 학교 교복과 학교 옷 이름을 쓰지 않는다. 치마는 무릎 길이 이상.  
  `No school uniforms or school clothing; skirts at knee length or longer.`
- 실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.  
  `Not resembling any real person or famous character; no text, numbers or logos in the image.`

## 하루 · 형태 카드

고정값: 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈

1. 감정마다 열쇠 신호 하나를 먼저 넣는다 — 기쁨은 눈 아래 볼이 올라간다.  
   1세트: `Joy's key signal: cheeks pushed up under the eyes.`  
   2세트: `Key signal of joy first: cheeks pushed up under the eyes; then the rest of the face follows.`
2. 세기는 손잡이 하나 — 같은 신호의 크기만 키운다.  
   1세트: `Intensity is one dial: enlarge the same signal.`  
   2세트: `Strong intensity (1.0, example value) = the SAME joy signal at maximum: eyes squeezed into upward arcs, mouth wide open laughing; never switch to another emotion.`
3. 강한 감정은 얼굴 밖(어깨·손)으로 번진다.  
   1세트: `Strong emotion spreads beyond the face.`  
   2세트: `At strong intensity joy spreads to the body: shoulders up, both fists raised above the shoulders.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (camera flashes from the audience), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.
Outfit: yellow blouse and white wide trousers.
Pose: joy at strong intensity: laughing, eyes squeezed into arcs, both fists up.
PRIORITY DRAWING RULES — follow each one exactly:
1. Key signal of joy first: cheeks pushed up under the eyes; then the rest of the face follows.
2. Strong intensity (1.0, example value) = the SAME joy signal at maximum: eyes squeezed into upward arcs, mouth wide open laughing; never switch to another emotion.
3. At strong intensity joy spreads to the body: shoulders up, both fists raised above the shoulders.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 시아 · 표현 카드

고정값: 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이

1. 놀람은 세 개의 산과 내려가는 턱.  
   1세트: `Surprise: three arches and a dropping jaw.`  
   2세트: `Surprise key signal: both eyebrows raised into arches, upper lids fully open showing white above the iris, jaw dropped.`
2. 중간 세기는 또렷하되 최대는 아니다.  
   1세트: `Medium intensity is clear but not maximum.`  
   2세트: `Medium intensity (0.6, example value): jaw dropped about one finger width only, one hand raised to chest height, body otherwise still.`
3. 세기에 맞춰 그림자 대비를 정한다.  
   1세트: `Match the shadow contrast to the intensity.`  
   2세트: `Medium intensity = normal contrast: clear but soft shadows under the brows and chin.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (camera flashes from the audience), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Sia: woman in her twenties, long jet-black straight hair, no hair accessories, gray eyes, small silver earrings.
Outfit: black blazer dress below the knee.
Pose: surprise at medium intensity: eyebrows up, eyes wide, jaw dropped a little, one hand raised.
PRIORITY DRAWING RULES — follow each one exactly:
1. Surprise key signal: both eyebrows raised into arches, upper lids fully open showing white above the iris, jaw dropped.
2. Medium intensity (0.6, example value): jaw dropped about one finger width only, one hand raised to chest height, body otherwise still.
3. Medium intensity = normal contrast: clear but soft shadows under the brows and chin.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 모아 · 마감 카드

고정값: 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈

1. 공포는 놀람의 눈에 슬픔의 눈썹.  
   1세트: `Fear: surprised eyes with sad eyebrows.`  
   2세트: `Fear key signal: eyes a little wider than normal, inner eyebrow ends raised and pulled together, lips tense.`
2. 약한 세기는 몸이 거의 움직이지 않는다.  
   1세트: `At light intensity the body barely moves.`  
   2세트: `Light intensity (0.3, example value): only a small step back and hands together at the chest; soft flat light, no dramatic shadows.`
3. 감정을 바꿔도 얼굴형과 고정값은 그대로.  
   1세트: `Face shape and fixed features stay the same.`  
   2세트: `The face shape, amber eyes, headband and the ribbon on her LEFT side stay identical to the character sheet.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (camera flashes from the audience), soft daylight, a few audience silhouettes far in the background. Framing: knee-up shot, the face large and clearly visible.
Character: Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.
Outfit: cream knit sweater and long skirt.
Pose: fear at light intensity: a small step back, hands together at the chest.
PRIORITY DRAWING RULES — follow each one exactly:
1. Fear key signal: eyes a little wider than normal, inner eyebrow ends raised and pulled together, lips tense.
2. Light intensity (0.3, example value): only a small step back and hands together at the chest; soft flat light, no dramatic shadows.
3. The face shape, amber eyes, headband and the ribbon on her LEFT side stay identical to the character sheet.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

규칙 속 숫자는 모두 예시값입니다.
