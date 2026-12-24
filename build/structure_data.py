# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
def hx(*ps): return [("poly",p,"eye",.16) for p in ps]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
CLOSE="Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture."
UP="Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."
FULL="Framing: full body, head to toe inside the frame, front view."
FACE_EN="It is a facial expression map: red lines = eyebrows, blue shapes = eyes with filled blue irises, orange shape = mouth, golden dots = sweat drops, golden lines = tears, magenta lines = symbols such as blush, gloom or trembling, golden arrow = gaze direction, yellow = the character's right arm and hand, red limb with dots = left arm and hand, teal = face center and eye level, gray = outlines."
META = dict(repo="drawing_lab_08", series="구조 먼저 그리기 연구실 08 · 감정 세기 편", short="감정 세기 편", h1="구조 분해 — 강한 감정에서 신호를 꺼낸다",
 desc="강한 감정을 그린 완성 그림 6장에서 눈, 눈썹, 입의 크기를 재고, 그 값을 문장으로 옮겨 다시 만듭니다.",
 lead="감정이 세지면 부품이 얼마나 움직일까요? 기쁨, 분노, 슬픔, 놀람, 공포, 혐오의 강한 얼굴을 하나씩 골라 어느 부품이 가장 크게 움직였는지 찾아봅니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 빨간 선이 눈썹, 파란 도형이 눈, 주황이 입입니다. 그림마다 가장 크게 움직인 부품을 열쇠 신호로 적었습니다.",
 note="애니풍 표정의 값입니다. 앞머리에 가린 눈썹은 이어서 짐작했습니다.",
 key=[("con","눈썹"),("eye","눈"),("ten","입"),("sun","눈물"),("add","홍조·주름"),("T","안경"),("ln","얼굴 가운데와 눈 높이"),("out","얼굴 겉선")],guide_en=FACE_EN,foot=FT)
MJ=[(207,365),(302,359),(293,387),(263,403),(230,397),(220,380)]
MA=[(238,354),(269,348),(287,357),(296,375),(284,390),(263,394),(248,378)]
MS=[(242,348),(258,338),(309,335),(324,360),(300,367),(252,367)]
MP=[(294,374),(303,352),(330,352),(334,374),(324,376)]
MF=[(293,353),(342,356),(346,365),(330,365),(297,360)]
A1=[(162,288),(170,273),(200,282),(219,285),(215,314),(194,312),(176,300)];A2=[(281,279),(296,261),(326,255),(349,263),(338,288),(314,301),(290,294)]
P1=[(225,273),(236,254),(262,252),(277,268),(268,291),(240,294)];P2=[(344,266),(356,247),(384,246),(399,262),(390,285),(360,288)]
F1=[(240,268),(252,246),(276,248),(284,270),(275,294),(250,295)];F2=[(343,274),(355,251),(388,252),(402,268),(392,295),(358,297)]
H1=[(167,296),(182,290),(216,293),(219,308),(191,313)];H2=[(279,291),(301,275),(341,273),(327,293),(296,299)]
s1=P("out","M253,60 C190,70 160,120 163,193 L163,320 L200,413 L223,440 L257,448 L333,413 L357,360 C375,280 370,200 367,190 C360,100 310,55 253,60",w=3)+P("ln","M215,75 L206,330 L240,447","M150,285 L385,278",w=3)+P("eye","M172,284 Q188,262 208,283","M266,284 Q294,258 324,282",w=9)+P("con","M157,242 Q175,215 208,256","M248,250 Q305,195 345,236",w=13)+[("poly",MJ,"ten",.35)]+P("T","M147,267 L153,310 L207,313 L210,273 M243,273 L250,315 L325,312 L333,270 M210,273 L243,273",w=5)
s2=face_o(258,75,285,108,414,272)+P("ln","M250,75 L272,414","M150,300 L365,271",w=3)+hx(A1,A2)+dots("eye",13,(205,297),(312,281))+P("con","M164,249 L218,277","M254,273 L332,225",w=8)+[("poly",MA,"ten",.35)]
s3=face_o(290,45,272,115,413,279)+P("ln","M285,45 L279,413","M165,288 L400,260",w=3)+P("eye","M180,294 Q205,266 233,278","M294,270 Q327,247 363,266",w=9)+P("con","M183,252 Q215,248 240,228","M264,219 Q285,232 348,225",w=8)+[("poly",MS,"ten",.35)]+P("sun","M204,288 Q200,320 207,348 T237,387","M345,276 Q352,310 348,342 T330,387",w=5)+P("add","M190,315 L205,295","M215,315 L230,295","M300,300 L315,280","M325,298 L340,278",w=3)
s4=face_o(313,43,270,105,413)+L("ln",[(313,43),(313,420)],[(205,270),(425,266)])+hx(P1,P2)+dots("eye",7,(259,275),(362,269))+P("con","M219,233 Q255,226 282,215","M335,212 Q365,224 402,224",w=8)+[("poly",MP,"ten",.35)]
s5=face_o(322,67,272,100,404,315)+P("ln","M322,67 L315,404","M222,270 L425,276",w=3)+hx(F1,F2)+dots("eye",12,(271,275),(371,278))+P("con","M234,233 Q265,232 291,213","M329,213 Q360,232 414,239",w=8)+[("poly",MF,"ten",.35)]
s6=face_o(268,55,287,100,425,262)+P("ln","M255,60 L230,347 L262,425","M158,308 L372,272",w=3)+hx(H1,H2)+dots("eye",11,(206,302),(313,285))+P("con","M171,271 L213,279","M250,274 L335,243",w=8)+P("ten","M236,377 Q258,370 270,368 L281,376",w=7)+P("add","M226,335 L236,350","M282,305 L300,303",w=4)
def mh(m,top,chin): return ("입의 높이 ÷ 얼굴 높이",f"{eh(m)/(chin-top)*100:.0f}%","정수리에서 턱까지를 100%로 봅니다.")
ITEMS=[
dict(id="joy",key="st08_joy",img="d1_3b",vb="100 40 400 600",name="기쁨 — 눈이 감기고 입이 커진다",lead="강한 기쁨에서는 볼이 올라와 눈을 완전히 감깁니다.",**{"from":("01_joy.html","1부")},
 s=s1,n=[("열쇠 신호","위로 볼록하게 감긴 눈",""),mh(MJ,60,447),("입의 높이 ÷ 너비",f"{eh(MJ)/ew(MJ):.2f}배","1보다 작으면 옆으로 넓은 입입니다.")],
 pr=[("눈","위로 볼록하게 감습니다.","Eyes: fully closed in two thick upward arcs, cheeks pushed up."),("눈썹","둥글게 올라갑니다.","Eyebrows: raised in relaxed round arches, no frown."),("입","옆으로 넓게 벌립니다.","Mouth: wide open laugh, wider than it is tall, corners pulled up, upper teeth in one clean band.")],
 fix=("눈썹 안쪽이 내려와 얼핏 장난스러운 악당처럼 보입니다.","The inner ends of the eyebrows stay high and soft, away from the eyes."),
 to="하루로 옮기기",who=HARU+HOOD,ref="haru_anime_base.png",fr=CLOSE,why="굵은 눈썹이 없는 인물에서도 같은 세기의 기쁨이 나오는지 봅니다."),
dict(id="anger",key="st08_anger",img="d2_3b",vb="80 30 360 540",name="분노 — 눈썹이 눈을 누른다",lead="눈은 크게 뜨는데 눈썹이 위에서 비스듬히 누릅니다.",**{"from":("02_anger.html","2부")},
 s=s2,n=[("열쇠 신호","가운데로 내려가는 눈썹",""),("눈썹 기울기",f"{br((164,249),(218,277))}, {br((254,273),(332,225))}","화면 왼쪽과 오른쪽 눈썹입니다."),mh(MA,75,414)],
 pr=[("눈썹","가운데로 가파르게 내려갑니다.","Eyebrows: slanted sharply down toward the nose at about 30 degrees, pressing on the upper eyelids."),("눈","크게 뜨고 앞을 쏘아봅니다.","Eyes: wide open, staring straight at the viewer, upper eyelid cut flat by the eyebrow."),("입","한쪽이 더 벌어지게 소리칩니다.","Mouth: shouting, slightly slanted, upper teeth visible.")],
 fix=("볼에 남은 홍조가 부드러운 느낌을 줍니다.","No blush; a short crease appears between the eyebrows."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",fr=CLOSE,why="차분한 인물에게서도 분노가 강하게 읽히는지 봅니다."),
dict(id="sad",key="st08_sad",img="d3_3b",vb="120 30 360 540",name="슬픔 — 눈물이 볼을 타고 흐른다",lead="눈은 기쁨처럼 감겼는데 눈썹과 입이 슬픔을 알려 줍니다.",**{"from":("03_sad.html","3부")},
 s=s3,n=[("열쇠 신호","안쪽이 올라간 눈썹과 눈물",""),("눈썹 기울기",br((183,252),(240,228))+" (안쪽이 높음)","화면 왼쪽 눈썹입니다."),mh(MS,45,413),("눈물","두 줄","눈에서 턱까지 이어집니다.")],
 pr=[("눈","꼭 감고 눈물을 흘립니다.","Eyes: squeezed shut, tears streaming from both eyes down to the jaw in two clear lines."),("눈썹","안쪽이 올라갑니다.","Eyebrows: inner ends pulled up, wrinkled together."),("입","네모나게 벌리고 떨립니다.","Mouth: sobbing, open in a trembling rectangular shape, both rows of teeth partly visible, corners pulled down.")],
 fix=("감은 눈이 위로 볼록해 웃는 눈과 헷갈릴 수 있습니다.","The closed eyelids are tight and wrinkled, almost straight lines, not happy arcs."),
 to="모아로 옮기기",who=MOA+CARD,ref="moa_anime_base.png",fr=CLOSE,why="감은 눈을 곧게 바꾸면 슬픔이 더 또렷해지는지 봅니다."),
dict(id="wow",key="st08_wow",img="m4_1a",vb="120 20 360 540",name="놀람 — 흰자가 눈동자를 둘러싼다",lead="눈이 커지고 눈동자는 작아져 둘 사이에 흰자가 드러납니다.",**{"from":("04_surprise.html","4부")},
 s=s4,n=[("열쇠 신호","작아진 눈동자",""),("눈동자 ÷ 눈 너비",f"{14/ew(P1):.2f}배","화면 왼쪽 눈으로 쟀습니다."),("눈 높이 ÷ 눈 너비",f"{eh(P1)/ew(P1):.2f}배",""),mh(MP,43,413)],
 pr=[("눈","둥글게 크게 뜹니다.","Eyes: round and wide open, small irises about one quarter of the eye width, white visible all around."),("눈썹","높이 올라갑니다.","Eyebrows: raised high, far from the eyes."),("입","작은 동그라미로 벌립니다.","Mouth: small open oval, jaw dropped.")],
 fix=("눈썹 안쪽이 올라가 두려움도 조금 섞여 보입니다.","Both eyebrows are raised evenly in smooth arcs, no worry wrinkle."),
 to="하루로 옮기기",who=HARU+HOOD,ref="haru_anime_base.png",fr=CLOSE,why="눈썹만 고르게 올리면 두려움 없이 놀람만 남는지 봅니다."),
dict(id="fear",key="st08_fear",img="m5_1a",vb="120 20 360 540",name="공포 — 입이 옆으로 당겨진다",lead="놀람과 눈은 비슷한데 눈썹과 입이 다릅니다.",**{"from":("05_fear.html","5부")},
 s=s5,n=[("열쇠 신호","옆으로 당겨진 입",""),("입의 높이 ÷ 너비",f"{eh(MF)/ew(MF):.2f}배",f"놀람은 {eh(MP)/ew(MP):.2f}배였습니다."),("눈썹 기울기",br((329,213),(414,239))+" (안쪽이 높음)","화면 오른쪽 눈썹입니다.")],
 pr=[("입","옆으로 당기고 떨립니다.","Mouth: lips stretched sideways, thin trembling opening, one corner lower."),("눈썹","안쪽이 올라가 서로 가까워집니다.","Eyebrows: inner ends raised and drawn together."),("눈","크게 뜨고 굳습니다.","Eyes: wide open and frozen, irises slightly small, no smile at all.")],
 fix=("볼의 홍조가 따뜻해 보여 공포가 약해집니다.","Pale face without any blush, a faint bluish shade on the forehead."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",fr=CLOSE,why="홍조를 빼고 이마를 창백하게 하면 공포가 세지는지 봅니다."),
dict(id="yuck",key="st08_yuck",img="d6_1b",vb="120 30 340 510",name="혐오 — 한쪽만 찌푸린다",lead="여섯 감정 가운데 좌우가 가장 다른 표정입니다.",**{"from":("06_disgust.html","6부")},
 s=s6,n=[("열쇠 신호","한쪽만 올라간 윗입술",""),("눈썹 기울기",f"{br((171,271),(213,279))}, {br((250,274),(335,243))}","화면 왼쪽과 오른쪽이 다릅니다."),("눈 높이 ÷ 눈 너비",f"{eh(H1)/ew(H1):.2f}배","가늘게 뜬 눈입니다.")],
 pr=[("입","한쪽 윗입술만 들립니다.","Mouth: only the upper lip on the viewer's right is lifted, showing a little of the teeth."),("코와 눈","콧등을 찡그리고 눈을 가늘게 뜹니다.","Nose and eyes: wrinkled nose bridge, narrowed eyes with raised lower eyelids."),("눈썹","한쪽이 더 내려갑니다.","Eyebrows: both lowered, the one on the viewer's right steeper than the other.")],
 fix=("고개가 정면에 가까워 피하는 느낌이 약합니다.","The head is turned slightly away while the eyes look back at the viewer."),
 to="모아로 옮기기",who=MOA+CARD,ref="moa_anime_base.png",fr=CLOSE,why="부드러운 인물에게서도 한쪽만 찌푸린 표정이 나오는지 봅니다."),
]

# 결과
for _i in ITEMS:
    if _i["id"] in ['joy']: _i["g"] = [x for x in _i["s"] if not (x[0] == "path" and x[2] == "T" and x[3] == 5)]  # 안경 없는 인물로 옮기므로 안경 선을 뺀다

# 4차 결과
_R=dict(
anger=("=","둘 다 눈썹이 가운데로 가파르게 내려오고 홍조가 사라져 분노가 또렷합니다. 구조도의 고개 기울기는 B에도 거의 옮겨지지 않았습니다."),
sad=("=","둘 다 감은 눈 위로 눈썹 안쪽이 올라가 웃는 눈과 헷갈리지 않습니다. 눈물이 흐르는 자리도 비슷합니다. B의 입은 구조도보다 크게 벌어졌습니다."),
fear=("B","B의 눈썹, 눈, 입이 구조도와 거의 겹칩니다. 한쪽으로 기운 입까지 옮겨졌습니다. 두 그림 모두 이마에 푸른 그늘이 생겨 공포가 세졌습니다."),
yuck=("A","B는 눈썹 높이가 어긋난 것과 들린 윗입술을 지켰지만 고개는 거의 정면입니다. A는 고개를 돌리고 몸까지 틀어 피하는 느낌이 더 강합니다."))
for _i in ITEMS:
    if _i["id"] in _R: _i["res"]=_R[_i["id"]]; _i["frb"]="fr"
    if _i["id"]=="joy": _i["old"]=("st08_joy_try1","하루에게 없던 초록 안경이 생겼습니다. 박사의 안경을 지우지 않은 구조도를 그대로 썼기 때문입니다. 안경 선과 설명을 빼고 다시 만들고 있습니다.")
META["found"]=["지금까지 배운 것","공포처럼 눈썹, 눈, 입이 조금씩 어긋나는 표정에서는 구조도가 도움이 되었습니다. 분노와 슬픔처럼 모양이 널리 알려진 표정은 문장만으로도 비슷하게 나왔습니다.","피하는 몸짓은 구조도보다 문장이 나았습니다. 얼굴만 그린 구조도에는 몸의 방향이 들어 있지 않기 때문입니다.","한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다."]

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={}
_F={'joy': ('=', '이번에는 안경 없이 나왔습니다. 두 그림 모두 감은 눈과 크게 벌린 입으로 같은 세기의 기쁨이 느껴집니다. B는 얼굴이 살짝 돌아가 구조도의 방향을 따랐습니다.'), 'wow': ('=', '두 그림 모두 눈썹이 고르게 올라가 두려움 없이 놀람만 남았습니다. 눈동자의 자리와 크기는 B가 구조도와 거의 겹칩니다. 다만 B의 눈썹에는 구조도의 빨간색이 조금 남았습니다.')}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 감정을 견주어 보니', '기쁨, 분노, 슬픔, 놀람처럼 모양이 널리 알려진 표정은 문장만으로도 비슷하게 나왔습니다. 눈썹, 눈, 입이 조금씩 어긋나는 공포에서는 구조도가 도움이 되었습니다.', '피하는 몸짓은 구조도보다 문장이 나았습니다. 얼굴만 그린 구조도에는 몸의 방향이 들어 있지 않기 때문입니다.', '빨간 선으로 그린 눈썹은 ‘색은 표시일 뿐’이라고 적어도 조금 붉게 나올 때가 있습니다. 다음에는 눈썹을 인물의 머리색으로 그리는 편이 낫겠습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
