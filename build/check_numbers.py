# -*- coding: utf-8 -*-
"""본문 '숫자로 한 번 해 보기'·퀴즈 숫자와 평가 점수 검산. python3 build/check_numbers.py"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, FAILS
from content_make import MAKE
from content_drill import DRILL
ok = True
def chk(name, got, want, tol=0.01):
    global ok
    good = abs(got - want) <= tol
    ok &= good
    print(("OK " if good else "XX "), name, round(got, 4), "기대", want)
# 실험 얼굴의 감정 값(js_face.js EMO6)과 같은 숫자
JOY_MC, JOY_LOW = 0.9, 0.7
FEAR_OPEN, SAD_OPEN, DIS_OPEN, ANG_OPEN = 1.3, 0.7, 0.6, 1.05
SAD = (0.85, -0.5); ANGER = (-0.9, 0.45)
knob = lambda t, v: t / 5 * v
# 1부
chk("1-2 세기2", knob(2, JOY_MC), 0.36); chk("1-2 세기5", knob(5, JOY_MC), 0.9); chk("1-2 세기8", knob(8, JOY_MC), 1.44); chk("1-2 넘침", knob(8, JOY_MC) - 1, 0.44)
chk("1-2 아래 눈꺼풀 세기2", knob(2, JOY_LOW), 0.28); chk("1-2 퀴즈 세기4", knob(4, JOY_MC), 0.72)
spread = lambda t: max(0, t - 6)
chk("1-4 세기7", spread(7), 1); chk("1-4 세기9", spread(9), 3); chk("1-4 세기5", spread(5), 0); chk("1-4 퀴즈", spread(8), 2)
# 2부
chk("2-1 5/17", 5 / 17, 0.29); chk("2-1 27/17", 27 / 17, 1.59); chk("2-1 퀴즈", 8 / 20, 0.4)
white = lambda h, d: (h - d) / h
chk("2-3 0.3", white(10, 7), 0.3); chk("2-3 0.5", white(10, 5), 0.5); chk("2-3 12/6", white(12, 6), 0.5); chk("2-3 퀴즈", white(10, 4), 0.6)
chk("2-3 패널 0.9", white(10, 7.8 * 0.9), 0.298); chk("2-3 패널 0.65", white(10, 7.8 * 0.65), 0.493, 0.002)
# 2-1 패널: 거리 비율 공식 (0.37 − 0.2·open + 0.18·bIn − 0.02·bGap) ÷ 0.17
gap = lambda b, o, g=0: (0.37 - 0.2 * o + 0.18 * b - 0.02 * g) / 0.17
chk("2-1 패널 무표정", gap(0, 1), 1.0); chk("2-1 패널 −0.6", gap(-0.6, 1), 0.365, 0.005)
# 3부
chk("3-1 슬픔", SAD[0] - SAD[1], 1.35); chk("3-1 분노", ANGER[0] - ANGER[1], -1.35); chk("3-1 꼬리만", 0 - (-0.5), 0.5); chk("3-1 퀴즈", 0.6 - (-0.2), 0.8)
read = lambda f, t: 0.8 * f + 0.2 * t
chk("3-4 3+10", read(3, 10), 4.4); chk("3-4 9+0", read(9, 0), 7.2); chk("3-4 9+10", read(9, 10), 9.2); chk("3-4 퀴즈", read(5, 5), 5)
# 4부
jaw = lambda m: 100 + 0.7 * m
chk("4-3 20", jaw(20), 114); chk("4-3 30", jaw(30), 121); chk("4-3 10", jaw(10), 107); chk("4-3 퀴즈", jaw(40), 128)
# 5부
mixv = lambda w, a, b: w * a + (1 - w) * b
chk("5-4 0.5", mixv(0.5, FEAR_OPEN, SAD_OPEN), 1.0); chk("5-4 0.8", mixv(0.8, FEAR_OPEN, SAD_OPEN), 1.18); chk("5-4 0.2", mixv(0.2, FEAR_OPEN, SAD_OPEN), 0.82); chk("5-4 퀴즈", mixv(0.25, FEAR_OPEN, SAD_OPEN), 0.85)
# 6부
chk("6-4 0.5", mixv(0.5, DIS_OPEN, ANG_OPEN), 0.825); chk("6-4 0.8", mixv(0.8, DIS_OPEN, ANG_OPEN), 0.69); chk("6-4 0.2", mixv(0.2, DIS_OPEN, ANG_OPEN), 0.96); chk("6-4 퀴즈", mixv(0.4, DIS_OPEN, ANG_OPEN), 0.87)
# 6-3 지도 경계: 눈 0.75·비킴 0.6 → 혐오, 눈 1.05·비킴 0 → 분노, 눈 0.9·비킴 0.5 → 섞임
sc = lambda o, t: (o - 0.85) * 2 - (t - 0.5) * 1.2
chk("6-3 혐오 땅", sc(0.75, 0.6), -0.32); chk("6-3 분노 땅", sc(1.05, 0), 1.0); chk("6-3 섞임", sc(0.9, 0.5), 0.1)
# 7부
pull = lambda r: 5 + 0.5 * (r - 5)
chk("7-3 요청2", pull(2), 3.5); chk("7-3 요청9", pull(9), 7); chk("7-3 요청5", pull(5), 5); chk("7-3 퀴즈", pull(10), 7.5)
chk("7-4 0.9^18", 0.9 ** 18, 0.15, 0.005); chk("7-4 0.97^18", 0.97 ** 18, 0.58, 0.005); chk("7-4 0.99^18", 0.99 ** 18, 0.83, 0.005); chk("7-4 퀴즈", 0.8 * 0.8, 0.64)
# 평가 점수 합계가 박사의 말과 같은가
for P in (P1, P2, P3, P4, P5, P6, P7, P8):
    J = P["judge"]; sa, sb = sum(J["a"][1]), sum(J["b"][1]); txt = J["result"][0][2]
    good = f"초파리 {sb} : 주판봇 {sa}" in txt; ok &= good
    print(("OK " if good else "XX "), P["no"], "부 평가", sb, ":", sa, txt[:24])
# 부마다 직접 만들기 3개, 연습 과제 3개(1~7부), 부마다 4단계(1~7부)
for no, P in zip(range(1, 8), (P1, P2, P3, P4, P5, P6, P7)):
    good = len(MAKE[no]) == 3 and len(DRILL[no]) == 3 and len(P["steps"]) == 4; ok &= good
    print(("OK " if good else "XX "), no, "부 단계", len(P["steps"]), "· 직접 만들기", len(MAKE[no]), "· 연습 과제", len(DRILL[no]))
# 실패 8종이 점검표 다섯 줄에 나뉘어 처음 걸리는가(①②③ 둘씩, ④⑤ 하나씩), 퀴즈 정답이 그 줄인가
from collections import Counter
cnt = Counter(f["item"] for f in FAILS); good = cnt == Counter({1: 2, 2: 2, 3: 2, 4: 1, 5: 1}); ok &= good; print(("OK " if good else "XX "), "실패 분포", dict(cnt))
for f in FAILS:
    good = f["opts"][f["ans"]].startswith("①②③④⑤"[f["item"] - 1]); ok &= good
    if not good: print("XX 실패 정답 줄", f["key"])
# 퀴즈 정답 번호가 보기 안에 있는가
for P in (P1, P2, P3, P4, P5, P6, P7, P8):
    for s in P["steps"]:
        q = s["quiz"]; good = 0 <= q[2] < len(q[1]); ok &= good
        if not good: print("XX 퀴즈 정답 번호", P["no"], s["id"])
print("전체 통과" if ok else "검산 실패"); sys.exit(0 if ok else 1)
